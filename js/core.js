/* 건물 마감재 도감 — 바탕(core). 화면(view)들은 APP.views.<이름> = { render(el) } 로 붙는다.
   쓰는 법(화면 파일용):
   APP.D            : window.DOGAM 전체 (entries, groups, faces, types, modules, reads, photos, credits, missing, meta)
   APP.mod(key)     : 모듈 데이터 (예: APP.mod('pairs'))  · 없으면 null
   APP.byId(id)     : 마감재 항목 · APP.face(id) : 가공·쌓기 · APP.type(id) : 건물 유형 · APP.group(code)
   APP.esc(s)       : 글 안전 처리 — 데이터 글은 반드시 esc 로 감쌀 것
   APP.ph(id,{big,code,eager,fit}) : 4:3 사진 칸(<span class="ph">) · 사진 없으면 글자 견본 칸
   APP.card(e)      : 마감재 카드 단추 · APP.chip(id) : 작은 이름표(누르면 해당 곳으로) · APP.chips(ids)
   APP.fire(f) · APP.price(n) · APP.conf(c) · APP.lv(level) : 딱지
   APP.txt(v)       : 글/배열 → <p>/<ul>  · APP.srcs(src) : 출처 목록 · APP.head({lbl,title,lede,right})
   APP.go(view, after) · APP.goAnchor(view, elId) · APP.goModule(key) · APP.goFace(id) · APP.goType(id) · APP.goPair(i)
   APP.S (저장 상태 · m: 익힘 1모름 2헷갈림 3앎 · wrong · check · quiz · path) · APP.save()
   APP.ui (화면끼리 나누는 임시 상태 · 예: APP.ui.type) · APP.setList(ids) : 서랍 앞/뒤 넘김 순서
   APP.shuffle(arr) · APP.MODNAME[key] : 모듈 우리말 이름 · APP.open(id) : 서랍 열기
*/
(function () {
  'use strict';
  const D = window.DOGAM || { meta: { stats: {} }, groups: [], entries: [], faces: [], types: [], modules: {}, modSrc: {}, reads: [], photos: {}, credits: [], missing: [] };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = (u) => (/^https?:\/\//i.test(String(u || '')) ? esc(u) : '');

  // ── 저장 ──
  const KEY = 'dogam.v1';
  const S = {};
  /* 저장 글 → S 를 제자리에서 갈아 끼움(화면 파일들이 A.S 로 같은 그릇을 잡고 있음) · 다른 창이 저장할 때도 씀 */
  function adopt(raw) {
    let o = null; try { o = raw ? JSON.parse(raw) : null; } catch (e) { o = null; }
    const n = { m: {}, wrong: {}, check: {}, quiz: {}, path: {}, view: 'card', cmp: [] };
    if (o && typeof o === 'object' && !Array.isArray(o)) Object.assign(n, o);
    for (const k of ['m', 'wrong', 'check', 'quiz', 'path']) if (!n[k] || typeof n[k] !== 'object' || Array.isArray(n[k])) n[k] = {};
    if (!Array.isArray(n.cmp)) n.cmp = [];
    Object.keys(S).forEach((k) => delete S[k]); Object.assign(S, n);
  }
  adopt(null);
  try { adopt(localStorage.getItem(KEY)); } catch (e) { /* 저장 못 씀 */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 무시 */ } prog(); }

  // ── 찾아보기 표 ──
  const E = new Map(D.entries.map((e) => [e.id, e]));
  const F = new Map((D.faces || []).map((f) => [f.id, f]));
  const T = new Map((D.types || []).map((t) => [t.id, t]));
  const G = new Map(D.groups.map((g) => [g.code, g]));
  /* 돌 이름 사전(R8) — 상품 이름 하나 = 돌 하나 · SNE = 도감 항목 → 그 돌의 상품 이름들 */
  const SN = new Map((D.stones || []).map((s) => [s.id, s]));
  const SNE = new Map();
  (D.stones || []).forEach((s) => { if (s.entry) { if (!SNE.has(s.entry)) SNE.set(s.entry, []); SNE.get(s.entry).push(s.id); } });
  /* 색 낱말 → 평평한 색 한 칸(돌결·무늬는 그리지 않음 — 가짜 그림 금지) */
  const STONE_COLOR = { '흰': '#E9E6DF', '회백': '#CFCBC2', '회색': '#8F8F8A', '검정': '#2A2B2A', '분홍·빨강': '#B5746A', '노랑·베이지': '#CDB48A', '갈색': '#7E5B42', '초록': '#4F6B57', '파랑': '#4A5E78' };
  const stoneColor = (s, i = 0) => { const c = (s && s.color) || []; return STONE_COLOR[c[i]] || (i ? '' : '#9A958B'); };
  const mod =(k) => (D.modules[k] && D.modules[k].data) || null;
  const MODNAME = {
    finishes: '돌 표면 가공', quarries: '돌 산지·석종', install: '돌 붙이는 법 — 습식·건식',
    bonds: '벽돌 쌓기 무늬', sizes: '벽돌 크기', joints: '줄눈 모양', structure: '벽돌 건물인가, 벽돌 옷인가', efflorescence: '백화 — 벽의 흰 얼룩',
    fixing: '판재 고정 방식', metalTell: '금속판 가려내기', sandwichCore: '샌드위치 패널 속재료',
    windowRead: '창호 읽는 순서', roofCheck: '옥상 점검 순서', asbestosRoof: '석면 슬레이트 지붕',
    floorCompare: '바닥재 한눈 비교', floorTell: '바닥재 가려내기', wallpaperTell: '실크 벽지와 합지 가르기',
    asbestosCeiling: '석면 천장재(텍스)', moldingRead: '몰딩·천장 읽기', bathRead: '욕실 읽는 법', topCompare: '주방 상판 비교', doorRead: '문 읽는 법',
    pairs: '헷갈리는 짝', trends: '요즘 유행', checklist: '임장 체크리스트', myths: '흔한 오해 바로잡기', eras: '연대별 외관', laws: '법·제도 연표',
    slang: '현장 말', quiz: '퀴즈', path: '공부 순서', glossary: '낱말 풀이', types: '건물 유형',
  };
  const GROUPMOD = {
    ST: ['finishes', 'quarries', 'install'], BR: ['bonds', 'sizes', 'joints', 'structure', 'efflorescence'], PL: ['efflorescence'],
    PN: ['fixing', 'install'], MT: ['metalTell', 'sandwichCore', 'fixing'], WD: ['fixing'], GL: ['fixing'],
    RF: ['roofCheck', 'asbestosRoof'], WN: ['windowRead'], FL: ['floorCompare', 'floorTell'], WL: ['wallpaperTell'],
    CL: ['asbestosCeiling', 'moldingRead'], BK: ['bathRead', 'topCompare'], DR: ['doorRead'],
  };

  // ── 사진 ──
  const pics = (id) => D.photos[id] || [];
  const thumb = (id) => { const p = pics(id)[0]; return p ? p.t : ''; };
  function swatch(id) {
    const e = E.get(id); if (e) return (G.get(e.group) || {}).color || '#7D827E';
    const sn = SN.get(id); if (sn) return stoneColor(sn);
    if (String(id).startsWith('fin-')) return '#8C877C';
    if (String(id).startsWith('bond-')) return '#A0522D';
    return '#6E7570';
  }
  const RD = new Map((D.reads || []).map((r) => [r.id, { name: r.title }]));
  const XN = { 'ext-hwangdeung': { name: '황등석 (돌 산지 비교용)' } }; /* 항목은 아니지만 사진이 있는 것 */
  const nameOf = (id) => (E.get(id) || F.get(id) || T.get(id) || RD.get(id) || XN[id] || SN.get(id) || {}).name || '';
  const codeOf = (id) => (E.get(id) || F.get(id) || T.get(id) || {}).code || '';
  function ph(id, o = {}) {
    const p = pics(id)[o.n || 0];
    const code = o.code === false ? '' : codeOf(id);
    const tag = code ? `<span class="code">${esc(code)}</span>` : '';
    const mk = o.mark !== false && S.m[id] ? `<i class="mdot m${S.m[id]}" title="${['', '모름', '헷갈림', '앎'][S.m[id]]}"></i>` : '';
    if (!p) {
      return `<span class="ph"><span class="nophoto" style="--sw:${esc(swatch(id))}"><small>${esc(code)}</small><b>${esc(nameOf(id) || id)}</b><small>사진 준비 중</small></span>${mk}</span>`;
    }
    const src = o.big ? p.f : p.t;
    const fit = o.fit !== false && p.fit === 'similar' ? '<span class="fitb">비슷한 예</span>' : '';
    const w = o.big ? 1400 : 640, h = o.big ? 1050 : 480;
    return `<span class="ph"><img src="${esc(src)}" alt="${esc(o.alt || nameOf(id))}" width="${w}" height="${h}" ${o.eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">${tag}${mk}${fit}</span>`;
  }

  // ── 딱지 ──
  function fire(f) {
    if (!f) return '';
    /* 자료의 「해당 없음」 = 재료 이름만으로 등급이 안 정해짐(바탕·두께·제품 시험에 따라 갈림) → 화면엔 「제품마다」 */
    if (f === '해당 없음') return `<span class="tag f-해당" title="재료 이름만으로는 불 등급이 안 정해짐 — 바탕·두께·제품 시험성적서로 확인">제품마다</span>`;
    return `<span class="tag f-${esc(f)}" title="불에 타는 정도(건축 재료 분류)">${esc(f)}</span>`;
  }
  function price(n) {
    n = Math.max(0, Math.min(5, Number(n) || 0));
    if (!n) return '';
    let i = ''; for (let k = 1; k <= 5; k++) i += `<i class="${k <= n ? 'on' : ''}"></i>`;
    return `<span class="pr" title="값 수준 5단계 중 ${n}"><span>${i}</span>값</span>`;
  }
  const CONF = { high: '확인 많음', medium: '보통', mid: '보통', low: '확인 덜 됨' };
  function conf(c) { if (!c) return ''; const k = c === 'mid' ? 'medium' : c; return `<span class="tag cf-${esc(k)}" title="자료로 확인된 정도">${esc(CONF[c] || c)}</span>`; }
  function lv(l) { return l ? `<span class="lv lv-${esc(l)}">${esc(l)}</span>` : ''; }

  // ── 조각 ──
  function txt(v, cls = '') {
    if (v == null || v === '') return '';
    if (Array.isArray(v)) { const a = v.filter((x) => x != null && x !== ''); return a.length ? `<ul class="ul ${cls}">${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''; }
    return `<p>${esc(v)}</p>`;
  }
  function srcs(src) {
    if (!Array.isArray(src) || !src.length) return '';
    return `<ol class="srcs">${src.map((s) => { const u = safeUrl(s.u); return `<li>${u ? `<a href="${u}" target="_blank" rel="noopener noreferrer">${esc(s.t || s.u)}</a>` : esc(s.t || '')}</li>`; }).join('')}</ol>`;
  }
  function head(o) {
    return `<div class="wrap vhead"><div>${o.lbl ? `<span class="lbl">${esc(o.lbl)}</span>` : ''}<h1 class="h1">${esc(o.title)}</h1>${o.lede ? `<p class="lede">${esc(o.lede)}</p>` : ''}</div>${o.right || ''}</div>`;
  }
  function card(e) {
    return `<button type="button" class="card" data-open="${esc(e.id)}">${ph(e.id)}<span class="cb"><span class="en">${esc(e.en)}</span><span class="nm">${esc(e.name)}</span><span class="line">${esc(e.line)}</span><span class="meta">${fire(e.fire)}${price(e.price)}</span></span></button>`;
  }
  function chip(id) {
    id = String(id || '');
    const n = nameOf(id);
    const t = thumb(id);
    const pic = t ? `<img src="${esc(t)}" alt="" width="26" height="26" loading="lazy" decoding="async">` : `<span class="sq" style="background:${esc(swatch(id))}"></span>`;
    if (E.has(id)) return `<button type="button" class="idc" data-open="${esc(id)}">${pic}<span>${esc(n)}</span></button>`;
    if (F.has(id)) return `<button type="button" class="idc" data-face="${esc(id)}">${pic}<span>${esc(n)}</span></button>`;
    if (T.has(id)) return `<button type="button" class="idc" data-type="${esc(id)}">${pic}<span>${esc(n)}</span></button>`;
    if (SN.has(id)) return `<button type="button" class="idc" data-open="${esc(id)}">${pic}<span>${esc(n)}</span></button>`;
    return id ? `<span class="idc plain">${esc(id)}</span>` : '';
  }
  const chips = (ids) => (Array.isArray(ids) && ids.length ? `<div class="chips">${ids.map(chip).join('')}</div>` : '');
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // ── 길(라우터) ──
  const ROUTES = ['home', 'dogam', 'stones', 'gari', 'read', 'building', 'imjang', 'study', 'words', 'credits'];
  const views = {};
  let after = null, cur = '', first = true;
  /* 다른 창 저장을 따라 다시 그리는 화면들 · behind = 서랍·비교 시트가 열린 동안 다른 창이 저장해 밑 화면이 옛것 → 닫을 때 다시 그림 */
  const LIVE = ['home', 'dogam', 'imjang', 'study'];
  let behind = false;
  function catchUp(lf) {
    if (!behind) return lf;
    behind = false;
    if (!LIVE.includes(cur)) return lf;
    const s = lf && lf.getAttribute ? (lf.id ? '#' + CSS.escape(lf.id) : lf.dataset && lf.dataset.open ? `#view [data-open="${CSS.escape(lf.dataset.open)}"]` : '') : '';
    /* 임장처럼 같은 항목 칩이 여러 번 나오는 화면 → 첫 칩 말고 누른 그 순번 칩으로 */
    const k = s ? $$(s).indexOf(lf) : -1;
    const y = window.scrollY; after = () => window.scrollTo(0, y); render(cur);
    if (lf && document.contains(lf)) return lf; /* 머리줄·트레이처럼 다시 안 그린 곳은 그대로 */
    return (s && ($$(s)[k] || $(s))) || $('#view');
  }
  /* 트레이는 다른 창 저장 때마다 새로 그려짐 → 떨어져 나간 옛 트레이 단추 대신 새 단추로 */
  function retray(lf) {
    if (!lf || !lf.matches || document.contains(lf)) return lf;
    const t = lf.matches('[data-cmpopen]') ? $('#tray [data-cmpopen]') : lf.dataset && lf.dataset.uncmp ? $(`#tray [data-uncmp="${CSS.escape(lf.dataset.uncmp)}"]`) : null;
    return t && !t.disabled && !$('#tray').hidden ? t : lf;
  }
  function go(v, fn) {
    after = fn || null;
    if (location.hash === '#' + v && cur === v) {
      if (behind) { render(v); return; }
      const f = after; after = null;
      /* 같은 화면 안 이동: 서랍·비교를 먼저 닫아야 뒤에서 몰래 내려가지 않음 */
      if (!$('#sheet').hidden) sheetClose(true);
      if (!$('#drawer').hidden) close(true);
      /* 조용히 닫으면 서랍 안에 있던 포커스가 BODY 로 빠짐 → 다른 화면으로 갈 때처럼 화면 그릇으로 */
      const ae = document.activeElement; if (!ae || ae === document.body) $('#view').focus({ preventScroll: true });
      if (f) f(); return;
    }
    if (location.hash === '#' + v) { route(); return; }
    location.hash = v;
  }
  function goAnchor(v, elId) {
    go(v, () => {
      const el = document.getElementById(elId);
      if (!el) return;
      el.scrollIntoView({ block: 'start', behavior: 'auto' });
      el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
    });
  }
  /* 가리기 화면은 마감재·쌓기를 「얼굴 갈래」 칸(g-sf·g-bd)으로 보여 줌 — mod-finishes·mod-bonds 칸은 없음 */
  const MOD_AT = { finishes: 'g-sf', bonds: 'g-bd' };
  const goModule = (k) => goAnchor('gari', MOD_AT[k] || 'mod-' + k);
  const goFace = (id) => goAnchor('gari', 'f-' + id);
  const goPair = (i) => goAnchor('gari', 'pair-' + i);
  function goType(id) {
    APP.ui.type = id;
    const f = () => { const el = document.getElementById('types'); if (el) el.scrollIntoView({ block: 'start' }); };
    /* 이미 건물 유형 화면이면 탭이 고른 유형으로 바뀌게 다시 그림 */
    if (cur === 'building' && location.hash === '#building') { if (!$('#sheet').hidden) sheetClose(true); after = f; render('building'); return; }
    go('building', f);
  }
  function route() {
    let h = location.hash.slice(1);
    try { h = decodeURIComponent(h); } catch (e) { h = 'home'; } /* 깨진 %xx 해시 → 빈 화면 대신 처음 화면 */
    if (first && h.startsWith('m-')) { const id = h.slice(2); h = 'dogam'; render(h); if (E.has(id)) open(id); first = false; return; }
    if (!ROUTES.includes(h)) h = 'home';
    render(h);
    first = false;
  }
  function render(v) {
    behind = false;
    closeSearch();
    if (!$('#drawer').hidden) close(true);
    /* 뒤로 가기·길잡이로 화면이 바뀌면 비교 시트도 닫음(안 닫으면 새 화면을 덮은 채 남음) */
    if (!$('#sheet').hidden) sheetClose(true);
    const host = $('#view');
    cur = v;
    $$('#nav a').forEach((a) => (a.getAttribute('href') === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    const cn = $('#nav a[aria-current]'); if (cn && cn.scrollIntoView) { try { cn.scrollIntoView({ inline: 'nearest', block: 'nearest' }); } catch (e) { /* */ } }
    /* 화면마다 새 그릇 — 화면이 그릇에 단 이벤트가 다음 화면으로 새거나 다시 그릴 때 겹으로 쌓이지 않게 */
    host.innerHTML = '';
    const el = document.createElement('div'); el.className = 'vw'; el.dataset.view = v; host.appendChild(el);
    try {
      if (views[v] && views[v].render) views[v].render(el); else el.innerHTML = `<div class="wrap empty">이 화면은 준비 중입니다.</div>`;
    } catch (err) {
      el.innerHTML = `<div class="wrap empty">화면을 그리다 멈췄습니다 — ${esc(err && err.message)}</div>`;
      if (window.console) console.error(err);
    }
    const f = after; after = null;
    if (f) requestAnimationFrame(() => f()); else window.scrollTo(0, 0);
    if (!first) host.focus({ preventScroll: true });
  }

  // ── 서랍(자세히) ──
  let list = D.entries.map((e) => e.id), lastFocus = null, curId = null;
  const setList = (ids) => { if (Array.isArray(ids) && ids.length) list = ids.slice(); };
  const IC = {
    x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    l: '<svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>',
    r: '<svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  };
  function creditLine(p) {
    const c = D.credits[p.c]; if (!c) return '';
    const u = safeUrl(c.source), lu = safeUrl(c.licenseUrl);
    const sim = p.fit === 'similar' ? `<b>비슷한 예시 사진</b> — 같은 재료의 다른 현장일 수 있습니다${p.note ? ' · ' + esc(p.note) : ''}. ` : (p.note ? esc(p.note) + '. ' : '');
    return `${sim}사진: ${u ? `<a href="${u}" target="_blank" rel="noopener noreferrer">${esc(c.title || '원본')}</a>` : esc(c.title)}${c.author ? ' · ' + esc(c.author) : ''}${c.license ? ' · ' + (lu ? `<a href="${lu}" target="_blank" rel="noopener noreferrer">${esc(c.license)}</a>` : esc(c.license)) : ''}`;
  }
  function related(e) {
    const out = [];
    const mods = (GROUPMOD[e.group] || []).filter((k) => mod(k));
    const pairs = (mod('pairs') || []).map((p, i) => ({ p, i })).filter(({ p }) => p.a === e.id || p.b === e.id);
    const myths = (mod('myths') || []).filter((m) => (m.ids || []).includes(e.id));
    const ck = (mod('checklist') || []).filter((c) => (c.ids || []).includes(e.id));
    const tr = (mod('trends') || []).filter((t) => (t.ids || []).includes(e.id));
    if (pairs.length) out.push(`<div class="ds"><h4><em>Pair</em>헷갈리는 짝 — 나란히 놓고 가르기</h4><div class="chips">${pairs.map(({ p, i }) => `<button type="button" class="chip" data-pair="${i}">${esc(p.title)}</button>`).join('')}</div></div>`);
    if (myths.length) out.push(`<div class="ds"><h4><em>Myth</em>흔한 오해</h4><div class="defs">${myths.map((m) => `<div class="def"><p style="text-decoration:line-through;text-decoration-color:var(--sev);color:var(--ink-3)">${esc(m.myth)}</p><b>${esc(m.truth)}</b></div>`).join('')}</div></div>`);
    if (ck.length) out.push(`<div class="ds"><h4><em>Check</em>임장에서 볼 것</h4><div class="defs">${ck.map((c) => `<div class="def"><div class="top2">${lv(c.level)}<b>${esc(c.item)}</b></div><p>${esc(c.how)}</p></div>`).join('')}</div></div>`);
    if (tr.length) out.push(`<div class="ds"><h4><em>Trend</em>요즘 흐름</h4><div class="defs">${tr.map((t) => `<div class="def"><b>${esc(t.name)}</b><p>${esc(t.what)}</p></div>`).join('')}</div></div>`);
    if (mods.length) out.push(`<div class="ds"><h4><em>Deep</em>더 깊이 — 가리기 화면</h4><div class="chips">${mods.map((k) => `<button type="button" class="chip" data-mod="${esc(k)}">${esc(MODNAME[k] || k)}</button>`).join('')}</div></div>`);
    return out.join('');
  }
  /* 도감 항목 서랍 → 「이 돌의 상품 이름」 — 같은 재료를 현장에서 부르는 이름들 */
  function stoneNames(e) {
    const ids = SNE.get(e.id) || [];
    if (!ids.length) return '';
    return `<div class="ds dw-sn"><h4><em>Names</em>이 돌의 상품 이름 ${ids.length}</h4><p class="faint" style="font-size:13.5px;margin:-2px 0 10px">현장에서는 이 재료를 이런 이름으로 부릅니다. 누르면 이름 풀이로 갑니다.</p><div class="chips">${ids.slice(0, 12).map(chip).join('')}<button type="button" class="chip" data-snall="${esc(e.id)}">${ids.length > 12 ? `${ids.length}개 모두` : '돌 이름 사전에서 보기'} →</button></div></div>`;
  }
  /* 도감 항목이 아닌 서랍 꾸러미(돌 이름 사전 등) — open·step 만 이 길로 · 닫기·초점 되돌리기는 같은 길 */
  const XD = [];
  const addDrawer = (x) => { if (x && x.has && x.html) XD.push(x); };
  const xdOf = (id) => XD.find((x) => x.has(id)) || null;
  function drawerHTML(e) {
    const g = G.get(e.group) || {};
    const ps = pics(e.id);
    const p0 = ps[0];
    const photo = p0
      ? `<div class="dw-photo"><img id="dwImg" src="${esc(p0.f)}" alt="${esc(e.name)}" width="1400" height="1050" decoding="async">${ps.length > 1 ? `<div class="dw-thumbs">${ps.map((p, i) => `<button type="button" data-ph="${i}" aria-pressed="${i === 0}" aria-label="사진 ${i + 1}"><img src="${esc(p.t)}" alt="" width="54" height="40"></button>`).join('')}</div>` : ''}</div><p class="dw-credit" id="dwCredit">${creditLine(p0)}</p>`
      : `<div class="dw-photo"><span class="ph" style="aspect-ratio:16/9">${''}<span class="nophoto" style="--sw:${esc(g.color)}"><small>${esc(e.code)}</small><b>${esc(e.name)}</b><small>사진 준비 중 — 아래 「겉모습」 설명으로 먼저 익히세요</small></span></span></div>`;
    const where = e.where || {};
    const wk = ['다가구', '상가주택', '근생', '단독'];
    const mk = S.m[e.id] || 0;
    const inCmp = S.cmp.includes(e.id);
    const i = list.indexOf(e.id);
    return `
    <div class="dw-bar"><span class="grp"><i style="background:${esc(g.color)}"></i>${esc(e.code)} · ${esc(g.name)} · ${esc(e.area)}${i >= 0 ? ` · ${i + 1}/${list.length}` : ''}</span>
      <span class="dw-nav"><button type="button" class="icon" data-dw="prev" aria-label="앞 항목">${IC.l}</button><button type="button" class="icon" data-dw="next" aria-label="다음 항목">${IC.r}</button><button type="button" class="icon" id="dwClose" data-dw="close" aria-label="닫기">${IC.x}</button></span></div>
    ${photo}
    <div class="dw-in">
      <div class="dw-title"><span class="lbl">${esc(e.en)}</span><h2 class="h2" id="dwTitle">${esc(e.name)}</h2>${(e.aka || []).length ? `<p class="aka">다른 이름 · ${esc(e.aka.join(' · '))}</p>` : ''}<p class="lede" style="font-size:16px">${esc(e.line)}</p></div>
      <div class="mk"><span class="lbl">익힘</span>${[[1, '모름', 'var(--sev)'], [2, '헷갈림', 'var(--warn)'], [3, '앎', 'var(--accent)']].map(([v, l, c]) => `<button type="button" data-mk="${v}" style="--c:${c}" aria-pressed="${mk === v}">${l}</button>`).join('')}<span style="flex:1"></span><button type="button" class="btn sm ghost" data-cmp="${esc(e.id)}" aria-pressed="${inCmp}">${IC.plus}${inCmp ? '비교에 담김' : '비교에 담기'}</button></div>
      <div class="facts">
        <div><span class="lbl">불</span>${fire(e.fire) || '<span class="faint">—</span>'}</div>
        <div><span class="lbl">값</span>${price(e.price) || '<span class="faint">—</span>'}${e.priceNote ? `<p>${esc(e.priceNote)}</p>` : ''}</div>
        <div><span class="lbl">수명·관리</span><p>${esc(e.life || '—')}</p></div>
        <div><span class="lbl">자료 확인</span>${conf(e.conf)}</div>
      </div>
      ${e.study ? `<div class="study"><span class="lbl">한 줄 암기</span><b class="serif" style="font-size:16.5px;line-height:1.55">${esc(e.study)}</b></div>` : ''}
      ${stoneNames(e)}
      <div class="ds"><h4><em>Look</em>겉모습</h4>${txt(e.look)}</div>
      <div class="ds"><h4><em>Tell</em>현장에서 알아보는 법</h4>${Array.isArray(e.tell) ? `<ol class="steps">${e.tell.map((t) => `<li><div>${esc(t)}</div></li>`).join('')}</ol>` : txt(e.tell)}</div>
      ${(e.confuse || []).length ? `<div class="ds"><h4><em>Confuse</em>헷갈리는 것과 가르기</h4><div class="conf-list">${e.confuse.map((c) => { const has = E.has(c.id) || F.has(c.id); const t = thumb(c.id); const pic = t ? `<img src="${esc(t)}" alt="" width="72" height="54" loading="lazy">` : `<span class="sq" style="background:${esc(swatch(c.id))}"></span>`; return has ? `<button type="button" class="cf" ${E.has(c.id) ? 'data-open' : 'data-face'}="${esc(c.id)}">${pic}<span><b>${esc(c.name || nameOf(c.id))}</b><p>${esc(c.how)}</p></span></button>` : `<div class="cf">${pic}<span><b>${esc(c.name || c.id)}</b><p>${esc(c.how)}</p></span></div>`; }).join('')}</div></div>` : ''}
      <div class="ds"><h4><em>Where</em>건물마다 어디에 쓰나</h4><div class="where">${wk.map((k) => `<div><span>${k === '근생' ? '근생 건물' : k}</span><p class="${where[k] ? '' : 'no'}">${esc(where[k] || '자료에서 따로 확인하지 못함')}</p></div>`).join('')}</div></div>
      ${e.era || e.trend ? `<div class="two">${e.era ? `<div class="ds"><h4><em>Era</em>언제 많이 썼나</h4>${txt(e.era)}</div>` : ''}${e.trend ? `<div class="ds"><h4><em>Now</em>요즘 흐름</h4>${txt(e.trend)}</div>` : ''}</div>` : ''}
      <div class="pc"><div><h4 class="lbl" style="margin:0">좋은 점</h4>${txt(e.pros, 'plus')}</div><div><h4 class="lbl" style="margin:0">아쉬운 점</h4>${txt(e.cons, 'minus')}</div></div>
      ${(e.defects || []).length ? `<div class="ds"><h4><em>Defect</em>하자 신호 — 보이면 이렇게 읽기</h4><div class="defs">${e.defects.map((d) => `<div class="def"><div class="top2">${lv(d.level)}<b>${esc(d.sign)}</b></div><p>${esc(d.means)}</p></div>`).join('')}</div></div>` : ''}
      ${e.talk ? `<div class="talk"><span class="lbl" style="color:var(--accent)">손님에게 이렇게</span><p>“${esc(e.talk)}”</p></div>` : ''}
      ${related(e)}
      ${(e.src || []).length ? `<div class="ds"><h4><em>Source</em>출처 ${e.src.length}</h4>${srcs(e.src)}</div>` : ''}
      <div class="dw-foot"><button type="button" class="btn sm" data-dw="prev">${IC.l}앞 항목</button><button type="button" class="btn sm" data-dw="next">다음 항목${IC.r}</button></div>
    </div>`;
  }
  function open(id) {
    const e = E.get(id);
    const x = e ? null : xdOf(id);
    if (!e && !x) { if (F.has(id)) return goFace(id); if (T.has(id)) return goType(id); return; }
    const dw = $('#drawer');
    if (dw.hidden) lastFocus = document.activeElement;
    curId = id;
    dw.innerHTML = e ? drawerHTML(e) : x.html(id);
    dw.hidden = false; $('#scrim').hidden = false;
    document.documentElement.style.overflow = 'hidden';
    dw.scrollTop = 0;
    const c = $('#dwClose', dw); if (c) c.focus({ preventScroll: true });
  }
  function close(silent) {
    const dw = $('#drawer');
    dw.hidden = true; $('#scrim').hidden = true; dw.innerHTML = '';
    document.documentElement.style.overflow = '';
    curId = null;
    if (silent) return;
    let lf = retray(lastFocus);
    if ($('#sheet').hidden) { lf = catchUp(lf); if (!(lf && lf.focus && document.contains(lf)) || lf === document.body) lf = $('#view'); }
    if (lf && lf.focus && document.contains(lf)) lf.focus({ preventScroll: true });
  }
  function step(d) {
    if (!curId) return;
    const x = E.has(curId) ? null : xdOf(curId);
    if (x) {
      const L = (x.list && x.list(curId)) || [];
      const j = L.indexOf(curId);
      if (j >= 0 && L.length > 1) open(L[(j + d + L.length) % L.length]);
      return;
    }
    let i = list.indexOf(curId); if (i < 0) { list = D.entries.map((e) => e.id); i = list.indexOf(curId); }
    const n = list[(i + d + list.length) % list.length];
    if (n) open(n);
  }
  function refreshMarks() {
    // 화면 위 카드 점 다시 그리기(가벼운 방식: 같은 id 카드의 점만)
    $$('[data-open]').forEach((b) => {
      const id = b.dataset.open; const box = b.querySelector('.ph'); if (!box) return;
      let d = box.querySelector('.mdot');
      if (S.m[id]) { if (!d) { d = document.createElement('i'); box.appendChild(d); } d.className = 'mdot m' + S.m[id]; }
      else if (d) d.remove();
    });
  }

  // ── 비교 ──
  function tray() {
    const t = $('#tray');
    S.cmp = S.cmp.filter((id) => E.has(id)).slice(0, 3);
    if (!S.cmp.length) { t.hidden = true; t.innerHTML = ''; return; }
    t.hidden = false;
    t.innerHTML = `<span class="lbl" style="color:#B9BDB9">비교 ${S.cmp.length}/3</span><span class="ti">${S.cmp.map((id) => { const th = thumb(id); return `<button type="button" class="tc" data-uncmp="${esc(id)}" title="빼기">${th ? `<img src="${esc(th)}" alt="" width="26" height="26">` : `<span class="sq" style="background:${esc(swatch(id))}"></span>`}${esc(nameOf(id))} ✕</button>`; }).join('')}</span><button type="button" class="btn sm acc" data-cmpopen ${S.cmp.length < 2 ? 'disabled' : ''}>나란히 보기</button>`;
  }
  function cmpToggle(id) {
    const i = S.cmp.indexOf(id);
    if (i >= 0) S.cmp.splice(i, 1); else { if (S.cmp.length >= 3) S.cmp.shift(); S.cmp.push(id); }
    save(); tray();
    const b = $(`#drawer [data-cmp="${CSS.escape(id)}"]`);
    if (b) { const on = S.cmp.includes(id); b.setAttribute('aria-pressed', on); b.innerHTML = IC.plus + (on ? '비교에 담김' : '비교에 담기'); }
  }
  function sheet() {
    const es = S.cmp.map((id) => E.get(id)).filter(Boolean);
    if (es.length < 2) return;
    const rows = [
      ['사진', (e) => ph(e.id, { code: false, mark: false })],
      ['갈래', (e) => `${esc(e.code)} · ${esc((G.get(e.group) || {}).name)}`],
      ['한 줄', (e) => esc(e.line)],
      ['겉모습', (e) => txt(e.look)],
      ['알아보는 법', (e) => txt(e.tell)],
      ['불', (e) => fire(e.fire)],
      ['값', (e) => price(e.price) + (e.priceNote ? `<p class="faint" style="font-size:12.5px">${esc(e.priceNote)}</p>` : '')],
      ['수명·관리', (e) => esc(e.life)],
      ['좋은 점', (e) => txt(e.pros, 'plus')],
      ['아쉬운 점', (e) => txt(e.cons, 'minus')],
      ['하자 신호', (e) => (e.defects || []).map((d) => `<div style="margin-bottom:8px">${lv(d.level)} ${esc(d.sign)}</div>`).join('')],
      ['다가구에서', (e) => esc((e.where || {})['다가구'] || '—')],
      ['언제', (e) => esc(e.era)],
    ];
    const sh = $('#sheet');
    /* 다른 창 저장으로 열린 시트를 다시 그릴 때: 보던 「자세히 보기」 단추에 포커스를 그대로 */
    const was = !sh.hidden && sh.contains(document.activeElement) ? document.activeElement.dataset.open : null;
    sh.innerHTML = `<div class="sheet-in"><div class="sheet-h"><b class="h3">나란히 비교 — ${es.map((e) => esc(e.name)).join(' · ')}</b><button type="button" class="icon" data-sheetclose aria-label="닫기">${IC.x}</button></div><div style="overflow-x:auto"><table class="cmp"><tbody>${rows.map(([l, f]) => `<tr><th scope="row">${l}</th>${es.map((e) => `<td>${f(e)}</td>`).join('')}</tr>`).join('')}<tr><th scope="row">자세히</th>${es.map((e) => `<td><button type="button" class="btn sm" data-open="${esc(e.id)}" data-sheetclose>자세히 보기</button></td>`).join('')}</tr></tbody></table></div></div>`;
    if (sh.hidden) sheetLast = document.activeElement;
    sh.hidden = false;
    const c = (was && $(`[data-open="${CSS.escape(was)}"]`, sh)) || $('[data-sheetclose]', sh); if (c) c.focus({ preventScroll: true });
  }
  let sheetLast = null;
  const sheetClose = (silent) => {
    const sh = $('#sheet'); sh.hidden = true; sh.innerHTML = '';
    let lf = retray(sheetLast); sheetLast = null;
    if (silent) return;
    if ($('#drawer').hidden) { lf = catchUp(lf); if (!(lf && lf.focus && document.contains(lf)) || lf === document.body) lf = $('#view'); }
    if (lf && lf.focus && document.contains(lf)) lf.focus({ preventScroll: true });
  };

  // ── 찾기 ──
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const cho = (s) => Array.from(String(s || '')).map((c) => { const k = c.charCodeAt(0) - 0xAC00; return k >= 0 && k < 11172 ? CHO[Math.floor(k / 588)] : c; }).join('');
  const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, '');
  const IDX = [];
  D.entries.forEach((e) => IDX.push({ k: 'e', id: e.id, name: e.name, sub: `${e.code} · ${e.line}`, hay: norm([e.name, (e.aka || []).join(' '), e.en, e.line, e.id].join(' ')), ch: norm(cho([e.name, (e.aka || []).join(' ')].join(' '))) }));
  (D.faces || []).forEach((f) => IDX.push({ k: 'f', id: f.id, name: f.name, sub: `${f.code} · ${f.kind === 'SF' ? '돌 표면 가공' : '벽돌 쌓기'}`, hay: norm([f.name, (f.aka || []).join?.(' ') || f.aka, f.en].join(' ')), ch: norm(cho(f.name)) }));
  (D.types || []).forEach((t) => IDX.push({ k: 't', id: t.id, name: t.name, sub: '건물 유형', hay: norm(t.name), ch: norm(cho(t.name)) }));
  (mod('slang') || []).forEach((s, i) => IDX.push({ k: 's', i, name: s.word, sub: `현장 말 · ${s.plain || s.meaning}`, hay: norm([s.word, s.plain, s.meaning, s.from].join(' ')), ch: norm(cho(s.word)) }));
  (mod('glossary') || []).forEach((g, i) => IDX.push({ k: 'g', i, name: g.term, sub: `낱말 · ${g.meaning}`, hay: norm([g.term, g.meaning].join(' ')), ch: norm(cho(g.term)) }));
  /* 돌 이름 찾기 — 한글·한자·영어·G번호·초성 · nk = 띄어쓰기·하이픈·가운뎃점 무시(「G-603」 = 「g603」) */
  const nk = (s) => String(s || '').toLowerCase().replace(/[\s\-_·・.,'’"()/]/g, '');
  const SNX = (D.stones || []).map((s, i) => ({
    i, id: s.id, s, nm: nk(s.name), aka: (s.aka || []).map(nk).filter(Boolean), slug: nk(String(s.id).replace(/^sn-/, '')),
    ch: norm(cho([s.name, ...(s.aka || [])].join(' '))),
    loose: nk([s.origin, s.from, s.rock, (s.color || []).join(' '), s.look, s.seen, (s.use || []).join(' ')].join(' ')),
  }));
  function snScore(x, n, isCho) {
    if (isCho) return x.ch.includes(n) ? (x.ch.startsWith(n) ? 3 : 2) : 0;
    if (x.nm === n) return 6;
    if (x.nm.startsWith(n) || x.aka.includes(n)) return 5;
    if (x.nm.includes(n)) return 4;
    if (x.aka.some((a) => a.startsWith(n))) return 3.5;
    if (x.aka.some((a) => a.includes(n))) return 3;
    if (x.slug.includes(n)) return 2;
    return x.loose.includes(n) ? 1 : 0;
  }
  /* loose = 산지·돌 종류·색·생김새 낱말까지(사전 화면) · 아니면 이름·다른 이름만(머리 찾기·도감 줄) */
  function stoneHits(q, o = {}) {
    const raw = String(q || '').trim();
    const isCho = /[ㄱ-ㅎ]/.test(raw) && /^[ㄱ-ㅎ\s]+$/.test(raw);
    const n = isCho ? norm(raw) : nk(raw);
    if (!n) return [];
    const min = o.loose ? 1 : 2;
    return SNX.map((x) => ({ x, sc: snScore(x, n, isCho) })).filter((r) => r.sc >= min)
      .sort((a, b) => b.sc - a.sc || a.x.i - b.x.i).map((r) => ({ id: r.x.id, s: r.x.s, sc: r.sc }));
  }
  const stoneSub = (s) => [s.from, s.rock, (s.aka || []).slice(0, 2).join(' · ')].filter(Boolean).join(' · ');
  let sel = -1, res = [];
  function search(q) {
    const box = $('#sres');
    const n = norm(q);
    if (!n) { closeSearch(); return; }
    const isCho = /^[ㄱ-ㅎ]+$/.test(n);
    const score = (x) => { if (isCho) return x.ch.includes(n) ? (x.ch.startsWith(n) ? 3 : 2) : 0; const nm = norm(x.name); return nm.startsWith(n) ? 4 : nm.includes(n) ? 3 : x.hay.includes(n) ? 1 : 0; };
    /* 돌 이름은 도감 점수 눈금(초성 3/2 · 이름 시작 4 · 포함 3 · 그 밖 1)에 맞춰 섞음 · 같은 점수면 도감 항목이 먼저 */
    const sn = stoneHits(q).map((r) => ({ x: { k: 'n', id: r.id, name: r.s.name, sub: `돌 이름 · ${stoneSub(r.s)}` }, s: isCho ? r.sc : r.sc >= 5 ? 4 : r.sc >= 4 ? 3 : 1 }));
    const scored = IDX.map((x) => ({ x, s: score(x) })).filter((r) => r.s).concat(sn).sort((a, b) => b.s - a.s);
    res = scored.map((r) => r.x);
    const best = {}; for (const r of scored) if (!(r.x.k in best)) best[r.x.k] = r.s;
    /* 이름이 딱 맞는 갈래를 위로(같은 점수면 원래 순서) — Enter 는 맨 위 줄을 열기 때문 */
    const grp = [['e', '마감재', 8], ['n', '돌 이름', 5], ['f', '가공·쌓기', 4], ['t', '건물 유형', 3], ['s', '현장 말', 5], ['g', '낱말', 4]]
      .sort((a, b) => (best[b[0]] || 0) - (best[a[0]] || 0));
    const shown = [];
    let html = '';
    for (const [k, l, max] of grp) {
      const r = res.filter((x) => x.k === k).slice(0, max);
      if (!r.length) continue;
      html += `<div class="sg lbl">${l}</div>`;
      for (const x of r) {
        const ix = shown.length; shown.push(x);
        const th = x.id ? thumb(x.id) : '';
        const pic = th ? `<img class="st" src="${esc(th)}" alt="" width="44" height="33">` : `<span class="sw" style="background:${x.id ? esc(swatch(x.id)) : 'var(--bg-2)'}"></span>`;
        html += `<button type="button" data-si="${ix}" role="option">${pic}<span style="min-width:0"><b>${esc(x.name)}</b><small>${esc(x.sub)}</small></span></button>`;
      }
    }
    res = shown; sel = -1;
    box.innerHTML = html || `<div class="none">「${esc(q)}」 — 찾은 것이 없습니다. 초성(예: ㅍㅊㅅ)이나 다른 이름으로도 찾아보세요.</div>`;
    box.hidden = false;
  }
  function pick(x, kb) {
    closeSearch(); $('#q').value = '';
    /* 키보드(Enter)로 서랍을 열면 찾기 칸에 포커스를 둔 채 열어 → Esc 뒤 찾기 칸으로 돌아옴 · 손가락으로 누르면 폰 자판이 닫히게 먼저 놓음 */
    if (!(kb && x && (x.k === 'e' || x.k === 'n'))) $('#q').blur();
    if (!x) return;
    if (x.k === 'e' || x.k === 'n') open(x.id);
    else if (x.k === 'f') goFace(x.id);
    else if (x.k === 't') goType(x.id);
    else if (x.k === 's') goAnchor('words', 'w-' + x.i);
    else if (x.k === 'g') goAnchor('words', 'g-' + x.i);
  }
  function closeSearch() { const b = $('#sres'); if (b) { b.hidden = true; b.innerHTML = ''; } sel = -1; }
  function moveSel(d) {
    const bs = $$('#sres [data-si]'); if (!bs.length) return;
    sel = (sel + d + bs.length) % bs.length;
    bs.forEach((b, i) => b.classList.toggle('on', i === sel));
    bs[sel].scrollIntoView({ block: 'nearest' });
  }

  // ── 익힘 표시 ──
  function prog() {
    const n = D.entries.filter((e) => S.m[e.id] === 3).length;
    const t = D.entries.length || 1;
    const a = $('#progN'), b = $('#progBar');
    if (a) a.textContent = `${n}/${D.entries.length}`;
    if (b) b.style.width = Math.round((n / t) * 100) + '%';
  }

  // ── 바닥글 ──
  function foot() {
    const st = D.meta.stats || {};
    $('#foot').innerHTML = `<div class="fl"><b style="color:var(--ink)">건물 마감재 도감</b><span>마감재 ${st.entries || 0} · 사진 ${st.photos || 0} · 출처 ${st.srcPlaces != null ? st.srcPlaces + '곳' : st.srcs || 0}</span><span>기준일 ${esc(D.meta.date || '')}</span><a href="#credits">출처·사진 저작자</a></div><p>값·법 기준은 바뀔 수 있습니다. 계약·안전 판단(석면·구조·누수 등)은 현장 전문가와 공식 서류로 확인하세요. 사진 중 「비슷한 예」 표시는 같은 재료의 다른 현장 예시입니다.</p>`;
  }

  // ── 누름 처리 ──
  document.addEventListener('click', (ev) => {
    const t = ev.target;
    if (t.closest('#sres')) { const b = t.closest('[data-si]'); if (b) pick(res[Number(b.dataset.si)]); return; }
    const sc = t.closest('[data-sheetclose]'); if (sc) { const op = sc.dataset.open; sheetClose(); if (op) open(op); return; }
    if (t.id === 'sheet') { sheetClose(); return; }
    const dw = t.closest('[data-dw]'); if (dw) { const a = dw.dataset.dw; if (a === 'close') close(); else step(a === 'next' ? 1 : -1); return; }
    const mk = t.closest('[data-mk]');
    if (mk && curId) {
      const v = Number(mk.dataset.mk);
      if (S.m[curId] === v) delete S.m[curId]; else S.m[curId] = v;
      save();
      $$('#drawer [data-mk]').forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.mk) === S.m[curId]));
      refreshMarks();
      return;
    }
    const phb = t.closest('[data-ph]');
    if (phb && curId) {
      const p = pics(curId)[Number(phb.dataset.ph)]; if (!p) return;
      const im = $('#dwImg'); if (im) im.src = p.f;
      const cr = $('#dwCredit'); if (cr) cr.innerHTML = creditLine(p);
      $$('#drawer [data-ph]').forEach((b) => b.setAttribute('aria-pressed', b === phb));
      return;
    }
    const cm = t.closest('[data-cmp]'); if (cm) { cmpToggle(cm.dataset.cmp); return; }
    const un = t.closest('[data-uncmp]'); if (un) { cmpToggle(un.dataset.uncmp); return; }
    if (t.closest('[data-cmpopen]')) { sheet(); return; }
    const o = t.closest('[data-open]'); if (o) { ev.preventDefault(); open(o.dataset.open); return; }
    const f = t.closest('[data-face]'); if (f) { ev.preventDefault(); goFace(f.dataset.face); return; }
    const ty = t.closest('[data-type]'); if (ty) { ev.preventDefault(); goType(ty.dataset.type); return; }
    const md = t.closest('[data-mod]'); if (md) { ev.preventDefault(); goModule(md.dataset.mod); return; }
    const pr = t.closest('[data-pair]'); if (pr) { ev.preventDefault(); goPair(pr.dataset.pair); return; }
    const gt = t.closest('[data-goto]'); if (gt) { ev.preventDefault(); go(gt.dataset.goto); return; }
    if (t.id === 'scrim') { close(); return; }
    if (!t.closest('.search')) closeSearch();
  });
  document.addEventListener('keydown', (ev) => {
    const inField = /^(INPUT|TEXTAREA|SELECT)$/.test((ev.target && ev.target.tagName) || '');
    if (ev.key === 'Escape') {
      if (!$('#sheet').hidden) { sheetClose(); return; }
      if (!$('#drawer').hidden) { close(); return; }
      if (!$('#sres').hidden) { closeSearch(); $('#q').blur(); return; }
    }
    const modal = !$('#sheet').hidden ? '#sheet' : !$('#drawer').hidden ? '#drawer' : '';
    if (ev.key === '/' && !inField && !modal) { ev.preventDefault(); $('#q').focus(); return; }
    if (modal === '#drawer' && !inField && (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft')) { step(ev.key === 'ArrowRight' ? 1 : -1); ev.preventDefault(); return; }
    if (modal && ev.key === 'Tab') {
      const fs = $$(`${modal} button, ${modal} a[href]`).filter((x) => !x.disabled && x.offsetParent !== null);
      if (fs.length) { const a = fs[0], z = fs[fs.length - 1]; if (ev.shiftKey && document.activeElement === a) { z.focus(); ev.preventDefault(); } else if (!ev.shiftKey && document.activeElement === z) { a.focus(); ev.preventDefault(); } }
    }
  });
  const q = $('#q');
  q.addEventListener('input', () => search(q.value));
  q.addEventListener('focus', () => { if (q.value) search(q.value); });
  q.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowDown') { moveSel(1); ev.preventDefault(); }
    else if (ev.key === 'ArrowUp') { moveSel(-1); ev.preventDefault(); }
    else if (ev.key === 'Enter') { ev.preventDefault(); pick(res[sel >= 0 ? sel : 0], true); }
  });
  window.addEventListener('hashchange', route);
  /* 같은 앱을 창 두 개로 열면: 다른 창이 저장한 것을 이 창 S 에 받아 둠(안 받으면 이 창이 다음에 저장할 때 다른 창 것을 덮어 지움) + 화면도 따라감 */
  window.addEventListener('storage', (ev) => {
    if (ev.key !== KEY && ev.key !== null) return;
    adopt(ev.key === null ? null : ev.newValue);
    prog(); tray(); refreshMarks();
    if (curId && !$('#drawer').hidden) {
      $$('#drawer [data-mk]').forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.mk) === S.m[curId]));
      const cb = $('#drawer [data-cmp]'); if (cb) { const on = S.cmp.includes(cb.dataset.cmp); cb.setAttribute('aria-pressed', on); cb.innerHTML = IC.plus + (on ? '비교에 담김' : '비교에 담기'); }
      behind = true; return;
    }
    /* 비교 시트가 열려 있으면 시트도 새 담김대로(2개 밑이면 닫음) */
    if (!$('#sheet').hidden) { if (S.cmp.length >= 2) { sheet(); behind = true; return; } sheetClose(); }
    if (!LIVE.includes(cur)) return;
    const ae = document.activeElement, q = $('#q');
    if (q && ae === q) return; /* 찾기 칸에 쓰는 중이면 안 건드림 */
    const y = window.scrollY;
    after = () => window.scrollTo(0, y);
    render(cur);
  });
  /* 머리줄 실제 높이(폭 따라 한 줄·두 줄) → --top-h · 낱말 색인처럼 머리줄 밑에 붙는 것들이 씀 */
  const topH = () => { const t = document.querySelector('.top'); if (t) document.documentElement.style.setProperty('--top-h', Math.round(t.getBoundingClientRect().height) + 'px'); };
  window.addEventListener('resize', topH);

  const APP = {
    D, $, $$, esc, safeUrl, S, save, mod, MODNAME, GROUPMOD, views, ui: {},
    byId: (id) => E.get(id), face: (id) => F.get(id), type: (id) => T.get(id), group: (c) => G.get(c),
    pics, thumb, swatch, nameOf, codeOf, ph, fire, price, conf, lv, txt, srcs, head, card, chip, chips, shuffle, cho,
    go, goAnchor, goModule, goFace, goType, goPair, open, close, setList, refreshMarks, tray, prog,
    IC, creditLine, norm, nk, stone: (id) => SN.get(id), stonesOf: (entryId) => (SNE.get(entryId) || []).slice(), stoneColor, stoneHits, addDrawer,
    rerender: () => render(cur),
    get cur() { return cur; },
  };
  window.APP = APP;
  // 화면 파일이 다 붙은 뒤 시작
  window.addEventListener('DOMContentLoaded', () => { prog(); tray(); foot(); topH(); route(); });
})();
