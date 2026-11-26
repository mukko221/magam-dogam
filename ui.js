/* 웹판 전용 — 「앱」 칩 · 앱 판 · 아래 띠(새 판 · 인터넷 없음).
   window.__pwa(register.js)가 없으면 아무것도 안 그린다. 원본 DOM 은 .tools 에 칩 하나 붙이는 것 말고 안 건드림. */
(function () {
  'use strict';
  var P = window.__pwa;
  if (!P || typeof P.onChange !== 'function' || !P.state) return;

  var doc = document;
  var IC = {
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 8.5v7M8.5 12h7"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5v11M8 7.5l4-4 4 4"/><path d="M8.5 10.5H6.5v9h11v-9h-2"/></svg>',
    tap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 9.5 17 19 7.5"/></svg>',
    redo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.05-4.95M19 4.5V9h-4.5"/></svg>'
  };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(v) { v = Number(v); return isFinite(v) && v > 0 ? v : 0; }
  function mb(b) {
    b = num(b);
    if (b >= 1e9) return (b / 1e9).toFixed(1).replace(/\.0$/, '') + 'GB';
    if (b >= 1e6) return (b >= 1e8 ? Math.round(b / 1e6) : (b / 1e6).toFixed(1).replace(/\.0$/, '')) + 'MB';
    if (b >= 1e3) return Math.round(b / 1e3) + 'KB';
    return b ? b + 'B' : '0';
  }
  function approxMB(b) { b = num(b); if (!b) return ''; return b >= 1e9 ? '약 ' + (b / 1e9).toFixed(1) + 'GB' : '약 ' + Math.max(1, Math.round(b / 1e6)) + 'MB'; }
  function pct(d, t) { d = num(d); t = num(t); return t ? Math.max(0, Math.min(100, (d / t) * 100)) : 0; }
  function pad(n, w) { n = String(Math.round(num(n))); while (n.length < w) n = '0' + n; return n; }

  /* ── 상태 → 낱말 ─────────────────────────────── */
  function S() { return P.state || {}; }
  function ph(s) { var p = s.photos || {}; return { done: num(p.done), total: num(p.total), bytes: num(p.bytes), running: !!p.running, failed: num(p.failed) }; }
  function pre(s) { var p = s.precache || {}; return { done: num(p.done), total: num(p.total) }; }
  function photosDone(s) { var p = ph(s); return p.total > 0 && !p.running && p.done >= p.total; }
  function dotState(s) {
    if (s.sw === 'unsupported') return 'none';
    if (s.sw === 'error') return 'err';
    if (s.online === false) return s.sw === 'ready' ? 'off' : 'err';
    if (s.sw === 'ready' && !ph(s).running) return 'ready';
    return 'busy';
  }
  function statusWord(s) {
    if (s.sw === 'unsupported') return '이 브라우저는 인터넷 없이 보기 안 됨';
    if (s.sw === 'error') return '인터넷 없이 보기 준비 실패';
    if (s.online === false) return s.sw === 'ready' ? '인터넷 없음 · 저장된 판으로 보는 중' : '인터넷 없음';
    if (s.sw === 'ready') return ph(s).running ? '사진 저장 중' : '인터넷 없이 열림';
    return '인터넷 없이 보기 준비 중';
  }

  /* ── 칩 ──────────────────────────────────────── */
  var chip = doc.createElement('button');
  chip.type = 'button';
  chip.className = 'pw-chip';
  chip.setAttribute('aria-haspopup', 'dialog');
  chip.setAttribute('aria-expanded', 'false');
  chip.setAttribute('aria-controls', 'pwPanel');
  chip.innerHTML = '<span class="pw-chip-in"><span class="pw-dot" aria-hidden="true"></span><span class="pw-chip-t">앱</span><span class="pw-chip-tag" hidden></span><span class="pw-chip-run" hidden><i></i></span></span>';
  var tools = doc.querySelector('.top .tools');
  var topIn = tools && tools.parentElement && tools.parentElement.classList.contains('top-in') ? tools.parentElement : null;
  var mqPhone = window.matchMedia('(max-width:560px)');
  /* PC·태블릿 = 찾기 줄 끝(.tools) · 폰 = 메뉴 줄 끝(머리줄 둘째 줄 오른쪽 칸) — 찾기 칸 너비를 안 뺏음 */
  function seat() {
    if (!tools) return;
    if (mqPhone.matches && topIn) { if (chip.parentNode !== topIn) topIn.appendChild(chip); topIn.classList.add('pw-r2'); }
    else { if (chip.parentNode !== tools) tools.appendChild(chip); if (topIn) topIn.classList.remove('pw-r2'); }
    /* 판을 연 채 돌리면 칩이 옮겨진 뒤 자리로 판을 다시 맞춤(resize 가 칩 옮기기보다 먼저 올 수 있음) */
    if (typeof place === 'function') place();
  }
  if (tools) seat(); else { chip.classList.add('pw-float'); doc.body.appendChild(chip); }
  if (mqPhone.addEventListener) mqPhone.addEventListener('change', seat); else if (mqPhone.addListener) mqPhone.addListener(seat);

  function paintChip(s) {
    var d = chip.querySelector('.pw-dot'); d.setAttribute('data-s', dotState(s));
    var tag = chip.querySelector('.pw-chip-tag');
    if (s.update) { tag.hidden = false; tag.setAttribute('data-t', 'new'); tag.textContent = 'NEW'; }
    else if (s.online === false) { tag.hidden = false; tag.setAttribute('data-t', 'off'); tag.textContent = 'OFF'; }
    else { tag.hidden = true; }
    var run = chip.querySelector('.pw-chip-run'), p = ph(s), q = pre(s);
    var busy = p.running ? pct(p.done, p.total) : (s.sw === 'registering' && q.total ? pct(q.done, q.total) : -1);
    run.hidden = busy < 0;
    if (busy >= 0) run.firstChild.style.width = busy + '%';
    var lab = '앱 · ' + statusWord(s) + (s.update ? ' · 새 판 있음' : '');
    chip.setAttribute('aria-label', lab);
    chip.title = lab;
  }

  /* ── 판 ──────────────────────────────────────── */
  var catcher = doc.createElement('div'); catcher.className = 'pw-catch'; catcher.hidden = true;
  var panel = doc.createElement('section');
  panel.className = 'pw-panel'; panel.id = 'pwPanel'; panel.hidden = true; panel.tabIndex = -1;
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-labelledby', 'pwTitle');
  doc.body.appendChild(catcher); doc.body.appendChild(panel);

  var local = { installMsg: '', photoErr: '' };

  function rowInstall(s) {
    var head, body = '', done = false;
    if (s.installed) {
      done = true;
      head = '홈 화면 앱 <span class="pw-ok">' + IC.ok + '설치됨</span>';
      body = '<p class="pw-s">지금 설치된 앱으로 열려 있어요. 주소창 없이 한 화면으로 봅니다.</p>';
    } else if (local.installMsg === 'accepted') {
      done = true;
      head = '홈 화면 앱 <span class="pw-ok">' + IC.ok + '설치함</span>';
      body = '<p class="pw-s">홈 화면(또는 앱 목록)의 <b>마감재 도감</b>으로 여세요.</p>';
    } else if (s.canInstall) {
      head = '홈 화면에 두기';
      body = '<p class="pw-s">한 번 설치하면 아이콘을 눌러 바로 열려요. 로그인 없음.</p>' +
        '<div class="pw-act"><button type="button" class="pw-btn pri" data-pw="install">' + IC.home + '홈 화면에 설치</button></div>';
    } else if (s.ios) {
      head = '홈 화면에 두기 <span class="pw-ok" data-t="mute">SAFARI</span>';
      body = '<p class="pw-s">아이폰은 사파리에서 세 번 누르면 됩니다.</p>' +
        '<ol class="pw-ios" aria-label="홈 화면에 추가하는 순서">' +
        '<li>' + IC.share + '<span>아래 <b>공유</b> 단추</span></li>' +
        '<li>' + IC.home + '<span><b>홈 화면에 추가</b></span></li>' +
        '<li>' + IC.tap + '<span>오른쪽 위 <b>추가</b></span></li></ol>';
    } else {
      head = '홈 화면에 두기';
      body = '<p class="pw-s">' + (local.installMsg === 'unavailable'
        ? '이 브라우저는 바로 설치를 지원하지 않아요. 메뉴(⋮)에서 <b>앱 설치</b> 또는 <b>홈 화면에 추가</b>를 누르세요.'
        : '브라우저 메뉴(⋮)에서 <b>앱 설치</b> 또는 <b>홈 화면에 추가</b>를 누르면 아이콘이 생겨요.') + '</p>';
    }
    return row('install', 'AP-01', head, body, done);
  }

  function rowOffline(s) {
    var q = pre(s), head, body = '', done = false;
    if (s.sw === 'unsupported') {
      head = '인터넷 없이 보기 <span class="pw-ok" data-t="mute">안 됨</span>';
      body = '<p class="pw-s">이 브라우저는 저장해 두고 보기를 지원하지 않아요. 크롬·사파리 최신판에서 열어 주세요.</p>';
    } else if (s.sw === 'error') {
      head = '인터넷 없이 보기 <span class="pw-ok" data-t="bad">실패</span>';
      body = '<p class="pw-s">' + (s.storageFull ? '기기 저장 공간이 모자라 기본 파일을 못 담았어요. 공간을 비운 뒤 새로 고침해 주세요.' : '기본 파일을 저장하지 못했어요. 인터넷이 될 때 새로 고침하면 다시 받습니다.') + '</p>' +
        '<div class="pw-act"><button type="button" class="pw-btn sm" data-pw="reload">' + IC.redo + '새로 고침</button></div>';
    } else if (s.sw === 'ready') {
      done = true;
      head = '인터넷 없이 보기 <span class="pw-ok">' + IC.ok + '준비됨</span>';
      body = '<p class="pw-s">' + (s.online === false ? '지금 인터넷이 없어 <b>저장된 판</b>으로 보는 중입니다.' : '인터넷이 끊겨도 도감·돌 이름·임장 화면이 열려요.') + '</p>' +
        (q.total ? meter(q.total, q.total, '기본 파일', pad(q.total, 3) + ' / ' + pad(q.total, 3)) : '');
    } else {
      head = '인터넷 없이 보기 <span class="pw-ok" data-t="wait">저장 중</span>';
      body = '<p class="pw-s">기본 파일과 작은 사진을 이 기기에 담는 중이에요. 창을 닫지 마세요.</p>' +
        meter(q.done, q.total, '기본 파일', (q.total ? pad(q.done, 3) + ' / ' + pad(q.total, 3) : '…'), 'wait');
    }
    return row('offline', 'AP-02', head, body, done);
  }

  function rowPhotos(s) {
    var p = ph(s), size = approxMB(p.bytes), head, body = '', done = false;
    var cnt = p.total ? p.total + '장' : '';
    if (photosDone(s) && !p.failed) {
      done = true;
      head = '사진 ' + p.total + '장 저장됨 <span class="pw-ok">' + IC.ok + '끝</span>';
      body = '<p class="pw-s">큰 사진까지 이 기기에 있어요. 현장에서 인터넷 없이 확대해 봐도 됩니다.</p>' +
        meter(p.total, p.total, '큰 사진', pad(p.total, 3) + ' / ' + pad(p.total, 3) + (size ? ' · ' + mb(p.bytes) : ''));
    } else if (p.running) {
      head = '사진 저장 중 <span class="pw-ok" data-t="wait">' + Math.floor(pct(p.done, p.total)) + '%</span>';
      body = '<p class="pw-s">화면을 다른 데로 옮겨도 계속 받아요.' + (p.failed ? ' <b>' + p.failed + '장</b>은 끝난 뒤 다시 시도합니다.' : '') + '</p>' +
        meter(p.done, p.total, '큰 사진', pad(p.done, 3) + ' / ' + pad(p.total, 3) + (p.bytes && p.total ? ' · ' + mb(p.bytes * p.done / p.total) + ' / ' + mb(p.bytes) : ''), 'wait');
    } else {
      var ready = s.sw === 'ready';
      var again = p.failed > 0; /* 한 장도 못 받은 꼴(연결은 됐는데 인터넷이 안 됨)도 알림 */
      head = again ? '사진 ' + p.failed + '장 못 받음' : '사진까지 저장';
      var sub = !ready
        ? (s.sw === 'unsupported' ? '이 브라우저에서는 쓸 수 없어요.' : '기본 파일 저장이 끝나면 누를 수 있어요.')
        : again && s.storageFull ? '기기 저장 공간이 모자라 ' + p.failed + '장을 못 담았어요. 공간을 비운 뒤 다시 누르면 빠진 사진만 받습니다.'
        : again ? (p.done > 0 ? '인터넷이 될 때 다시 누르면 빠진 사진만 받습니다.' : '한 장도 못 받았어요. 인터넷이 되는지 확인하고 다시 눌러 주세요.')
        : '지금은 작은 사진만 있어요. 큰 사진' + (cnt ? ' <b>' + cnt + '</b>' : '') + '까지 받아 두면 확대도 인터넷 없이 됩니다. 와이파이에서 권장.';
      body = '<p class="pw-s">' + sub + (local.photoErr ? ' <b>' + esc(local.photoErr) + '</b>' : '') + '</p>' +
        '<div class="pw-act"><button type="button" class="pw-btn ' + (again ? '' : 'pri ') + 'wide" data-pw="photos"' + (ready && s.online !== false ? '' : ' disabled') + '>' +
        '<span style="display:inline-flex;align-items:center;gap:8px">' + (again ? IC.redo + '빠진 사진 다시 받기' : IC.down + '사진까지 모두 저장') + '</span>' +
        (size ? '<em>' + (again ? p.failed + '장' : size) + '</em>' : '') + '</button></div>' +
        (again ? meter(p.done, p.total, '큰 사진', pad(p.done, 3) + ' / ' + pad(p.total, 3)) : '');
    }
    return row('photos', 'AP-03', head, body, done);
  }

  function rowStore(s) {
    var st = s.storage, body;
    if (st && num(st.quota)) {
      var u = num(st.usage), q = num(st.quota);
      body = '<p class="pw-s"><b>' + mb(u) + '</b> 쓰는 중 · 여유 ' + mb(Math.max(0, q - u)) + '</p>' +
        '<p class="pw-s" style="margin-top:2px">' + (st.persisted ? '보관 고정 — 공간이 모자라도 브라우저가 지우지 않아요.' : '공간이 아주 모자라면 브라우저가 지울 수 있어요. 지워지면 인터넷 될 때 다시 받습니다.') + '</p>';
    } else {
      body = '<p class="pw-s">이 브라우저는 저장 용량을 알려 주지 않아요.</p>';
    }
    return row('store', 'AP-04', '저장 용량', body, false);
  }

  function meter(d, t, name, nums, tone) {
    return '<div class="pw-meter"><div class="pw-bar"' + (tone ? ' data-t="' + tone + '"' : '') + ' role="progressbar" aria-label="' + esc(name) + '" aria-valuemin="0" aria-valuemax="' + num(t) + '" aria-valuenow="' + num(d) + '"><i style="width:' + pct(d, t) + '%"></i></div>' +
      '<div class="pw-meter-n"><span>' + esc(name) + '</span><b>' + esc(nums) + '</b></div></div>';
  }
  function row(k, code, head, body, done) {
    return '<li class="pw-row" data-k="' + k + '"' + (done ? ' data-done' : '') + '><div class="pw-code" aria-hidden="true"><span class="pw-tile"></span><b>' + code + '</b></div>' +
      '<div><h3 class="pw-t">' + head + '</h3>' + body + '</div></li>';
  }

  function paintPanel(s) {
    if (panel.hidden) return;
    var keep = doc.activeElement && panel.contains(doc.activeElement) ? doc.activeElement.getAttribute('data-pw') : null;
    panel.innerHTML =
      '<header class="pw-ph"><span class="pw-grab" aria-hidden="true"></span><div><span class="pw-lbl">APP · 현장용</span><h2 class="pw-h" id="pwTitle">앱으로 꺼내 보기</h2></div>' +
      '<button type="button" class="pw-x" data-pw="close" aria-label="닫기">' + IC.x + '</button></header>' +
      '<ol class="pw-list">' + rowInstall(s) + rowOffline(s) + rowPhotos(s) + rowStore(s) + '</ol>' +
      '<footer class="pw-pf"><span>판 · Version</span><code>' + esc(s.version || '—') + '</code></footer>';
    if (keep) { var b = panel.querySelector('[data-pw="' + keep + '"]'); if (b && !b.disabled) b.focus(); else panel.focus(); }
  }

  function place() {
    if (!panel || panel.hidden) return;
    if (window.matchMedia('(max-width:560px)').matches) { panel.style.top = panel.style.right = panel.style.maxHeight = ''; return; } /* 폰 = 아래 판(css) */
    var r = chip.getBoundingClientRect();
    panel.style.top = Math.round(r.bottom + 8) + 'px';
    panel.style.right = Math.max(12, Math.round(window.innerWidth - r.right)) + 'px';
    panel.style.maxHeight = 'calc(100dvh - ' + Math.round(r.bottom + 24) + 'px)';
  }

  var lastFocus = null;
  function open() {
    if (!panel.hidden) return;
    lastFocus = doc.activeElement;
    catcher.hidden = false; panel.hidden = false;
    chip.setAttribute('aria-expanded', 'true');
    paintPanel(S()); place();
    var first = panel.querySelector('.pw-list [data-pw]:not([disabled])') || panel.querySelector('[data-pw="close"]');
    (first || panel).focus({ preventScroll: true });
  }
  function close() {
    if (panel.hidden) return;
    panel.hidden = true; catcher.hidden = true; panel.innerHTML = '';
    chip.setAttribute('aria-expanded', 'false');
    var back = lastFocus && doc.contains(lastFocus) ? lastFocus : chip;
    try { (back === doc.body ? chip : back).focus({ preventScroll: true }); } catch (e) { chip.focus(); }
  }

  chip.addEventListener('click', function () { panel.hidden ? open() : close(); });
  catcher.addEventListener('click', close);
  panel.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-pw]'); if (!b || b.disabled) return;
    var k = b.getAttribute('data-pw');
    if (k === 'close') close();
    else if (k === 'reload') location.reload();
    else if (k === 'install') {
      b.disabled = true;
      Promise.resolve().then(function () { return P.install(); }).then(function (r) {
        local.installMsg = r === 'accepted' ? 'accepted' : r === 'unavailable' ? 'unavailable' : '';
      }, function () { local.installMsg = 'unavailable'; }).then(function () { paintPanel(S()); });
    } else if (k === 'photos') {
      local.photoErr = ''; b.disabled = true;
      Promise.resolve().then(function () { return P.cacheAllPhotos(); }).catch(function () {
        local.photoErr = '받다가 멈췄어요 — 다시 눌러 주세요.';
      }).then(function () { paintAll(S()); });
    }
  });
  /* 판이 열려 있으면 키는 판이 먼저 받는다(원본 Esc·/·Tab 처리보다 앞) */
  window.addEventListener('keydown', function (ev) {
    if (panel.hidden) return;
    if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); close(); return; }
    if (ev.key === 'Tab') {
      ev.stopPropagation();
      var fs = Array.prototype.filter.call(panel.querySelectorAll('button, a[href]'), function (x) { return !x.disabled && x.offsetParent !== null; });
      if (!fs.length) { ev.preventDefault(); return; }
      var a = fs[0], z = fs[fs.length - 1];
      if (!panel.contains(doc.activeElement)) { ev.preventDefault(); a.focus(); }
      else if (ev.shiftKey && doc.activeElement === a) { ev.preventDefault(); z.focus(); }
      else if (!ev.shiftKey && doc.activeElement === z) { ev.preventDefault(); a.focus(); }
      return;
    }
    var t = ev.target && ev.target.tagName;
    if (!/^(INPUT|TEXTAREA|SELECT)$/.test(t || '')) ev.stopPropagation(); /* 원본 「/」 찾기·←→ 넘기기 막음 */
  }, true);
  window.addEventListener('resize', place);

  /* ── 아래 띠 ─────────────────────────────────── */
  var dock = doc.createElement('div');
  dock.className = 'pw-dock';
  dock.setAttribute('role', 'status'); dock.setAttribute('aria-live', 'polite');
  doc.body.appendChild(dock);
  var bandUpd = null, bandOff = null, bandIns = null, foldT = 0, backT = 0, updLater = false, insT = 0, insGone = false;

  /* 설치 띠 「×」 기억 — 다시 안 띄움 */
  var UIKEY = 'magam-dogam.ui';
  function uiGet() { try { return JSON.parse(localStorage.getItem(UIKEY) || '{}') || {}; } catch (e) { return {}; } }
  function uiSet(k, v) { try { var o = uiGet(); o[k] = v; localStorage.setItem(UIKEY, JSON.stringify(o)); } catch (e) { /* 저장 못 해도 이번엔 닫힘 */ } }
  /* 차례: 인터넷 없음 > 새 판 > 설치 — 앞의 둘이 떠 있으면 설치 띠는 기다림(한 번에 하나만) */
  function wantInstall(s) {
    return mqPhone.matches && !insGone && (s.canInstall || s.ios) && !s.installed && local.installMsg !== 'accepted' &&
      s.online !== false && !(s.update && !updLater) && !bandOff && !uiGet().installBand;
  }

  function band(k, html) {
    var b = doc.createElement('div'); b.className = 'pw-band'; b.setAttribute('data-k', k); b.innerHTML = html; return b;
  }
  function paintBands(s, prev) {
    /* 새 판 */
    if (s.update && !updLater) {
      if (!bandUpd) {
        bandUpd = band('upd', '<span class="pw-dot" data-s="ready" aria-hidden="true"></span><span class="pw-band-t">새 판이 있어요</span>' +
          '<button type="button" class="pw-band-b" data-pw="apply">바꾸기</button><button type="button" class="pw-band-x" data-pw="later" aria-label="나중에">' + IC.x + '</button>');
        dock.appendChild(bandUpd);
      }
    } else if (bandUpd) { bandUpd.remove(); bandUpd = null; }
    /* 「바꾸기」 눌렀는데 다른 창(옛 판)이 저장 중이라 새 판이 아직 못 켜짐 */
    if (bandUpd && s.updateWait) { var bt = bandUpd.querySelector('.pw-band-t'); if (bt) bt.textContent = '다른 창이 쓰는 중 · 곧 바뀌어요(길면 5분)'; }
    if (!s.update) updLater = false;

    /* 인터넷 */
    var off = s.online === false, wasOff = prev ? prev.online === false : false;
    if (off && (!bandOff || bandOff.getAttribute('data-k') !== 'off')) {
      clearTimeout(backT); clearTimeout(foldT);
      if (bandOff) bandOff.remove();
      bandOff = band('off', '<span class="pw-dot" aria-hidden="true"></span><span class="pw-band-t">인터넷 없음<span class="pw-band-s"> · 저장된 판으로 보는 중</span></span>');
      bandOff.setAttribute('role', 'button'); bandOff.tabIndex = 0;
      bandOff.setAttribute('aria-label', '인터넷 없음 · 저장된 판으로 보는 중 · 앱 판 열기');
      dock.insertBefore(bandOff, dock.firstChild);
      foldT = setTimeout(function () { if (bandOff) bandOff.classList.add('pw-fold'); }, 4200);
    } else if (!off && wasOff && bandOff) {
      clearTimeout(foldT);
      var nb = band('back', '<span class="pw-dot" aria-hidden="true"></span><span class="pw-band-t">다시 연결됨</span>');
      dock.replaceChild(nb, bandOff); bandOff = nb;
      backT = setTimeout(function () { if (bandOff) { bandOff.remove(); bandOff = null; } paintBands(S(), S()); }, 2400);
    }

    /* 설치 권유(폰 · 크롬 자체 안내 대신 한 번) */
    if (wantInstall(s)) {
      if (!bandIns && !insT) insT = setTimeout(function () {
        insT = 0; if (!wantInstall(S()) || bandIns) return;
        bandIns = band('ins', '<span class="pw-mk" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="pw-band-t">홈 화면에 두면 인터넷 없이도 열려요</span>' +
          '<button type="button" class="pw-band-b" data-pw="ins">설치</button><button type="button" class="pw-band-x" data-pw="insx" aria-label="다시 안 보기">' + IC.x + '</button>');
        dock.appendChild(bandIns); lift();
      }, 1200);
    } else {
      if (insT) { clearTimeout(insT); insT = 0; }
      if (bandIns) { bandIns.remove(); bandIns = null; }
    }
    lift();
  }
  dock.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-pw]');
    if (b) {
      var k = b.getAttribute('data-pw');
      if (k === 'apply') { b.disabled = true; b.textContent = '바꾸는 중…'; try { P.applyUpdate(); } catch (e) { location.reload(); } }
      else if (k === 'later') { updLater = true; paintBands(S(), S()); }
      else if (k === 'insx') { uiSet('installBand', 'off'); insGone = true; paintBands(S(), S()); }
      else if (k === 'ins') {
        var s0 = S();
        if (s0.canInstall) {
          b.disabled = true;
          Promise.resolve().then(function () { return P.install(); }).then(function (r) {
            if (r === 'accepted') { local.installMsg = 'accepted'; insGone = true; } else b.disabled = false;
          }, function () { b.disabled = false; }).then(function () { paintAll(S()); });
        } else { open(); } /* iOS = 판의 「공유 → 홈 화면에 추가」 안내 */
      }
      return;
    }
    if (ev.target.closest('.pw-band[data-k="off"]')) open();
  });
  dock.addEventListener('keydown', function (ev) {
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches && ev.target.matches('.pw-band[data-k="off"]')) { ev.preventDefault(); open(); }
  });

  /* 원본 비교 트레이(아래 가운데)가 떠 있으면 띠를 그 위로 올림 */
  var tray = doc.getElementById('tray');
  function lift() {
    var h = 0;
    if (tray && !tray.hidden && dock.childElementCount) {
      var r = tray.getBoundingClientRect(), d = dock.getBoundingClientRect();
      var overlapX = !(r.right < d.left - 8 || r.left > d.right + 8) || window.innerWidth <= 560;
      if (overlapX && r.height) h = Math.round(r.height + 10);
    }
    doc.documentElement.style.setProperty('--pw-lift', h + 'px');
  }
  if (tray && window.MutationObserver) new MutationObserver(lift).observe(tray, { attributes: true, attributeFilter: ['hidden'], childList: true });
  window.addEventListener('resize', lift);

  /* ── 묶기 ────────────────────────────────────── */
  var prev = null;
  function snap(s) { return { online: s.online, update: s.update }; }
  function paintAll(s) { paintChip(s); paintPanel(s); paintBands(s, prev); prev = snap(s); }
  try {
    paintAll(S());
    P.onChange(function (s) { try { paintAll(s || S()); } catch (e) { if (window.console) console.warn('[pw-ui]', e); } });
  } catch (e) { if (window.console) console.warn('[pw-ui]', e); }
})();
