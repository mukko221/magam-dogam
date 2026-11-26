/* 건물 마감재 도감 — 웹 판 동작 (서비스 워커 등록 · 설치 · 사진 저장 · 새 판)
 * window.__pwa 약속:
 *   state  { sw, precache{done,total}, photos{done,total,bytes,running,failed}, online, update,
 *            canInstall, installed, ios, storage{usage,quota,persisted}|null, version }
 *   onChange(fn) → 그만두기 함수 (부르는 즉시 한 번 + 바뀔 때마다 fn(state))
 *   install() → Promise<'accepted'|'dismissed'|'unavailable'>
 *   cacheAllPhotos() → Promise<{done,total,failed}>
 *   applyUpdate() → 기다리는 새 판으로 바꾸고 새로 고침 */
(function () {
  'use strict';
  var BUILD = {"version":"6965055d95","photos":165,"photoBytes":36054264} || { version: 'dev', photos: 0, photoBytes: 0 };
  var LS = 'magam-dogam.pwa';
  var nav = navigator;
  var supported = 'serviceWorker' in nav && window.isSecureContext;
  var hadController = supported && !!nav.serviceWorker.controller;
  var ua = nav.userAgent || '';
  var mq = window.matchMedia ? window.matchMedia('(display-mode: standalone)') : null;

  var state = {
    sw: supported ? 'registering' : 'unsupported',
    precache: { done: 0, total: 0 },
    photos: { done: 0, total: BUILD.photos, bytes: BUILD.photoBytes, running: false, failed: 0 },
    online: nav.onLine !== false,
    update: false,
    canInstall: false,
    installed: !!((mq && mq.matches) || nav.standalone === true),
    ios: /iPad|iPhone|iPod/.test(ua) || (nav.platform === 'MacIntel' && nav.maxTouchPoints > 1),
    storage: null,
    storageFull: false, /* 기기 저장 공간이 모자라 못 담음(기본 파일·사진) */
    updateWait: false,  /* 「바꾸기」를 눌렀는데 다른 창의 옛 판 일이 끝나기를 기다리는 중 */
    version: BUILD.version
  };

  var subs = [];
  var queued = false;
  function emit() {
    if (queued) return;
    queued = true;
    Promise.resolve().then(function () {
      queued = false;
      subs.slice().forEach(function (fn) { try { fn(state); } catch (e) { setTimeout(function () { throw e; }); } });
    });
  }
  function set(patch) {
    var changed = false;
    for (var k in patch) {
      var v = patch[k];
      if (v && typeof v === 'object' && state[k] && typeof state[k] === 'object') {
        for (var j in v) if (state[k][j] !== v[j]) { state[k][j] = v[j]; changed = true; }
      } else if (state[k] !== v) { state[k] = v; changed = true; }
    }
    if (changed) emit();
  }
  function ls(get, val) {
    try {
      if (get) return JSON.parse(localStorage.getItem(LS) || '{}');
      localStorage.setItem(LS, JSON.stringify(val));
    } catch (_) { return {}; }
  }

  /* ---------- 연결 · 설치 상태 ---------- */
  window.addEventListener('online', function () {
    set({ online: true });
    /* 인터넷이 돌아옴 → 빠진 기본 파일 다시 채우기 · 덜 받은 글꼴 이어 받기 */
    if (supported && nav.serviceWorker.controller) syncStatus().then(afterReady);
    if (readyOnce && needFonts()) cacheFonts();
  });
  window.addEventListener('offline', function () { set({ online: false }); });
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); // 단추는 ui.js 가 그림
    deferred = e;
    set({ canInstall: true });
  });
  window.addEventListener('appinstalled', function () { deferred = null; set({ canInstall: false }); });
  if (mq) {
    var onMq = function () { set({ installed: !!(mq.matches || nav.standalone === true) }); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq);
  }

  function refreshStorage() {
    var st = nav.storage;
    if (!st || !st.estimate) return Promise.resolve();
    return Promise.all([st.estimate(), st.persisted ? st.persisted() : Promise.resolve(false)]).then(function (r) {
      state.storage = { usage: r[0].usage || 0, quota: r[0].quota || 0, persisted: !!r[1] };
      emit();
    }).catch(function () {});
  }

  /* ---------- 서비스 워커 ---------- */
  var reg = null;
  var reloading = false;
  var wantReload = false;

  function ask(worker) {
    return new Promise(function (resolve) {
      if (!worker) return resolve(null);
      var ch = new MessageChannel();
      var t = setTimeout(function () { resolve(null); }, 5000);
      ch.port1.onmessage = function (e) { clearTimeout(t); resolve(e.data); };
      try { worker.postMessage({ type: 'STATUS' }, [ch.port2]); } catch (_) { clearTimeout(t); resolve(null); }
    });
  }

  var missing = [];
  var repairing = false;
  /* 맡은 서비스 워커가 있는데 기본 파일이 빠짐(저장본만 지워짐) → 다시 채워 달라고 함 */
  function repair() {
    var w = nav.serviceWorker.controller;
    if (repairing || !w || state.online === false) return;
    repairing = true;
    var ch = new MessageChannel();
    ch.port1.onmessage = function (e) {
      repairing = false;
      var r = e.data || {};
      if (r.quota) set({ storageFull: true });
      if (r.ok) syncStatus().then(afterReady); else set({ sw: 'error' });
    };
    setTimeout(function () { repairing = false; }, 300000);
    try { w.postMessage({ type: 'PRECACHE' }, [ch.port2]); } catch (_) { repairing = false; }
  }
  function syncStatus() {
    var w = nav.serviceWorker.controller || (reg && reg.active);
    return ask(w).then(function (s) {
      if (!s) return null;
      missing = s.missingPhotos || [];
      if (nav.serviceWorker.controller && s.precache.done < s.precache.total) repair();
      var p = { precache: { done: s.precache.done, total: s.precache.total },
        photos: { done: s.photos.done, total: s.photos.total, bytes: s.photos.bytes } };
      if (s.version) p.version = s.version;
      if (nav.serviceWorker.controller && s.precache.done >= s.precache.total) p.sw = 'ready';
      set(p);
      return s;
    });
  }

  function watchWaiting(r) {
    if (r.waiting && nav.serviceWorker.controller) set({ update: true });
    r.addEventListener('updatefound', function () {
      var w = r.installing;
      if (!w) return;
      w.addEventListener('statechange', function () {
        if (w.state === 'installed' && nav.serviceWorker.controller) set({ update: true });
        if (w.state === 'redundant' && !nav.serviceWorker.controller) set({ sw: 'error' });
      });
    });
  }

  function start() {
    nav.serviceWorker.addEventListener('message', function (e) {
      var d = e.data || {};
      if (d.type === 'precache' && (!nav.serviceWorker.controller || repairing)) set({ precache: { done: d.done, total: d.total } });
      if (d.type === 'quota') set({ storageFull: true });
    });
    nav.serviceWorker.addEventListener('controllerchange', function () {
      if (wantReload && !reloading) { reloading = true; location.reload(); return; }
      /* 강제 새로 고침 뒤 맡겨진 창: 기다리는 새 판이 있으면 띠를 띄움 */
      if (reg && reg.waiting && nav.serviceWorker.controller) set({ update: true });
      syncStatus().then(afterReady);
    });
    nav.serviceWorker.register('./sw.js', { scope: './' }).then(function (r) {
      reg = r;
      watchWaiting(r);
      if (nav.serviceWorker.controller) syncStatus().then(afterReady);
      /* 이미 켜진 서비스 워커가 있는데 이 창을 안 맡음(강제 새로 고침) → 맡아 달라고 함 → controllerchange 로 이어짐 */
      else if (r.active) { try { r.active.postMessage({ type: 'CLAIM' }); } catch (_) {} }
      /* 다시 보일 때 새 판 확인 (1분에 한 번까지) */
      var lastCheck = Date.now();
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible' && Date.now() - lastCheck > 60000 && nav.onLine !== false) {
          lastCheck = Date.now();
          r.update().catch(function () {});
        }
      });
    }).catch(function () { set({ sw: 'error' }); });
  }

  var readyOnce = false;
  function afterReady(s) {
    if (!s || state.sw !== 'ready' || readyOnce) return;
    readyOnce = true;
    refreshStorage();
    if (!hadController) warmFirstVisit();
    /* 첫 방문 글꼴 저장이 끊겼거나(창 닫힘·인터넷 끊김) 첫 방문 저장이 없던 앞 판에서 올라옴 → 이 판에서 한 번 다 채움 */
    else if (needFonts() && state.online) cacheFonts();
    /* 「큰 사진 모두 저장」을 켰던 사람이면, 새 판에서 바뀐 사진만 다시 받음 */
    if (ls(true).allPhotos && missing.length && state.online) cacheAllPhotos();
  }

  /* 첫 방문: 서비스 워커가 켜지기 전에 받은 큰 사진·글꼴을 한 번 더 지나가게 해 저장 (브라우저 캐시에서 옴) */
  function warmFirstVisit() {
    var seen = {};
    var list = (performance.getEntriesByType ? performance.getEntriesByType('resource') : []).map(function (e) { return e.name; })
      .filter(function (u) {
        if (seen[u]) return false; seen[u] = 1;
        try { var x = new URL(u); } catch (_) { return false; }
        if (x.hostname === 'fonts.googleapis.com' || x.hostname === 'fonts.gstatic.com') return true;
        return x.origin === location.origin && /\/photos\/[^/]+\.webp$/.test(x.pathname);
      });
    var i = 0;
    function one() {
      if (i >= list.length) return Promise.resolve();
      var u = list[i++];
      var font = u.indexOf(location.origin) !== 0;
      return fetch(u, font ? { mode: 'cors', credentials: 'omit' } : { credentials: 'same-origin' })
        .then(function (r) { return r.arrayBuffer(); }).catch(function () {}).then(one);
    }
    /* 글꼴 파일은 크롬이 자원 목록에 안 올림 → 사이트 글자가 든 글꼴 조각(약 390개 · 5.5MB)을 여기서 저장
     * → 「모두 저장」 전에 끊고 열어도 어느 화면이든 글꼴이 붙음 */
    Promise.all([one(), one(), one(), one()]).then(function () { return cacheFonts(); }).then(syncStatus);
  }

  /* ---------- 약속 함수 ---------- */
  function install() {
    if (!deferred) return Promise.resolve('unavailable');
    var e = deferred;
    deferred = null;
    set({ canInstall: false });
    return Promise.resolve(e.prompt()).then(function () { return e.userChoice; }).then(function (c) {
      return c && c.outcome === 'accepted' ? 'accepted' : 'dismissed';
    }).catch(function () { return 'unavailable'; });
  }

  /* 글꼴 조각도 같이 저장 → 인터넷 없이도 처음 보는 화면 글자가 같은 글꼴로
   * 다 받으면(못 받은 것 0) 이 판 이름을 적어 둠 → 안 적혔으면 다음 열기에서 다시(받은 것은 건너뜀) */
  var fontsP = null;
  function needFonts() { return ls(true).fontsFor !== BUILD.version; }
  function cacheFonts() {
    if (fontsP) return fontsP;
    fontsP = new Promise(function (resolve) {
      var w = nav.serviceWorker.controller;
      if (!w) return resolve(null);
      var ch = new MessageChannel();
      var t = setTimeout(function () { resolve(null); }, 180000);
      ch.port1.onmessage = function (e) { clearTimeout(t); resolve(e.data); };
      try { w.postMessage({ type: 'CACHE_FONTS' }, [ch.port2]); } catch (_) { clearTimeout(t); resolve(null); }
    }).then(function (r) {
      fontsP = null;
      if (r && r.type === 'fonts' && r.total > 0 && r.failed === 0) { var o = ls(true); o.fontsFor = BUILD.version; ls(false, o); }
      return r;
    });
    return fontsP;
  }

  var running = null;
  function cacheAllPhotos() {
    if (running) return running;
    if (!supported || !nav.serviceWorker.controller) {
      return Promise.resolve({ done: state.photos.done, total: state.photos.total, failed: 0 });
    }
    var o = ls(true); o.allPhotos = true; ls(false, o);
    if (nav.storage && nav.storage.persist) {
      nav.storage.persist().then(refreshStorage).catch(function () {});
    }
    set({ photos: { running: true, failed: 0 } });
    set({ storageFull: false });
    var q0 = 0;
    running = syncStatus().then(function (s) {
      var list = (s && s.missingPhotos) || [];
      q0 = (s && s.quotaHits) || 0;
      var failed = 0, i = 0;
      function one() {
        if (i >= list.length) return Promise.resolve();
        var rel = list[i++];
        return fetch('./' + rel.split('/').map(encodeURIComponent).join('/'), { credentials: 'same-origin' })
          .then(function (r) { if (!r.ok || r.headers.get('x-dogam-fallback')) throw 0; return r.arrayBuffer(); })
          .then(function () { set({ photos: { done: Math.min(state.photos.total, state.photos.done + 1) } }); })
          .catch(function () { failed++; set({ photos: { failed: failed } }); })
          .then(one);
      }
      var lanes = [];
      for (var k = 0; k < 4; k++) lanes.push(one());
      return Promise.all(lanes).then(function () { return cacheFonts(); }).then(function () { return syncStatus(); }).then(function (s2) {
        var p = s2 ? s2.photos : state.photos;
        /* 받기는 됐는데 저장이 안 된 사진(기기 공간 모자람) → 「못 받음」에 셈 · 까닭도 남김 */
        if (s2 && (s2.quotaHits || 0) > q0) set({ storageFull: true });
        return { done: p.done, total: p.total, failed: Math.max(failed, p.total - p.done) };
      });
    }).then(function (r) {
      set({ photos: { running: false, failed: r.failed } });
      refreshStorage();
      running = null;
      return r;
    }, function () {
      set({ photos: { running: false } });
      running = null;
      return { done: state.photos.done, total: state.photos.total, failed: state.photos.failed };
    });
    return running;
  }

  function applyUpdate() {
    var w = reg && reg.waiting;
    if (!w) { location.reload(); return; }
    wantReload = true;
    w.postMessage({ type: 'SKIP_WAITING' });
    /* 다른 창(옛 판)이 사진·글꼴을 저장하는 중이면 크롬이 새 판 켜기를 그 일 끝날 때까지 미룸
     * → 3초 만에 새로 고침하면 옛 판으로 다시 열림. 새 판이 실제로 켜질 때까지 기다림(3초 넘으면 띠에 말함 · 크롬은 늦어도 5분 뒤엔 켬 → 6분 넘으면 그냥 새로 고침) */
    var t0 = Date.now();
    (function poll() {
      if (reloading) return;
      var gone = w.state === 'activated' || w.state === 'redundant' || (reg.waiting && reg.waiting !== w);
      if (gone || Date.now() - t0 > 360000) { reloading = true; location.reload(); return; }
      if (Date.now() - t0 > 3000 && !state.updateWait) set({ updateWait: true });
      setTimeout(poll, 1000);
    })();
  }

  window.__pwa = {
    state: state,
    onChange: function (fn) {
      if (typeof fn !== 'function') return function () {};
      subs.push(fn);
      try { fn(state); } catch (e) { setTimeout(function () { throw e; }); }
      return function () { var i = subs.indexOf(fn); if (i >= 0) subs.splice(i, 1); };
    },
    install: install,
    cacheAllPhotos: cacheAllPhotos,
    applyUpdate: applyUpdate
  };

  if (supported) {
    /* 처음 그리기가 늦어지지 않게 load 뒤에 등록 */
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start);
  }
})();
