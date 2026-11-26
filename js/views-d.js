/* 건물 마감재 도감 — 「공부」(study) · 「현장 말」(words) · 「출처」(credits) 화면 */
(function () {
  'use strict';
  const A = window.APP;
  if (!A) return;
  const esc = A.esc;
  const pad = (n) => String(n).padStart(2, '0');
  const ARROW_R = '<svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>';
  const ARROW_L = '<svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>';
  const MK = ['', '모름', '헷갈림', '앎'];

  // ── 덧붙임 모양(한 번만) ──
  function css() {
    if (document.getElementById('css-swc')) return;
    const s = document.createElement('style');
    s.id = 'css-swc';
    s.textContent = `
.vw[data-view="study"],.vw[data-view="words"],.vw[data-view="credits"]{word-break:keep-all;overflow-wrap:anywhere}
.st-tally{flex:0 1 auto;max-width:100%;justify-content:flex-end;display:flex;flex-wrap:wrap;gap:8px 16px;font:500 12.5px var(--f-mono);color:var(--ink-2)}
.st-tally span{white-space:nowrap;display:inline-flex;align-items:center;gap:7px}
.st-tally i{width:9px;height:9px;border-radius:50%;display:inline-block}
.st-tally b{color:var(--ink);font-weight:600}
.st-modes{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 20px;padding-bottom:18px;border-bottom:1px solid var(--line);margin-bottom:26px}
.st-modes .seg button{padding:8px 14px}
.st-modes .seg .n{font:500 10.5px var(--f-mono);opacity:.6;margin-left:5px}
.st-keys{font-size:12.5px;color:var(--ink-3);display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center}
.sc-lay{display:grid;grid-template-columns:270px minmax(0,1fr);gap:32px;align-items:start}
.sc-side{display:grid;gap:18px;padding:18px;position:sticky;top:96px}
.sc-side .grp{display:grid;gap:8px}
.sc-side .chips{gap:5px}
.sc-prog{display:grid;gap:8px}
.sc-prog .num{font:600 34px/1 var(--f-serif);letter-spacing:-.02em}
.sc-prog .num small{font:500 13px var(--f-mono);color:var(--ink-3);margin-left:6px;letter-spacing:0}
.sc-bar{height:4px;background:var(--bg-3);position:relative;overflow:hidden}
.sc-bar i{position:absolute;inset:0 auto 0 0;background:var(--accent);transition:width .3s}
.sc-main{min-width:0}
.sc-main .stage{padding-block:0 8px}
.fc:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
.fc-q .lbl{display:block;margin-bottom:2px}
.fc-q .h3{font-size:22px}
.fc-q .hint{font-size:12.5px;color:var(--ink-3);white-space:nowrap}
.fc-b{justify-content:flex-start}
.fc-b .bk-h{display:grid;gap:4px;padding-bottom:14px;border-bottom:1px solid var(--line)}
.fc-b .bk-h .en{white-space:normal}
.fc-b .bk-study{font:500 16.5px/1.7 var(--f-sans);color:var(--ink)}
.fc-b .bk-tell{display:grid;gap:8px}
.fc-b .bk-foot{margin-top:auto;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding-top:14px;border-top:1px solid var(--line)}
.mkrow{display:flex;flex-wrap:wrap;gap:6px}
.mkb{display:inline-flex;align-items:center;gap:7px;min-height:36px;padding:0 12px;border:1px solid var(--line-2);border-radius:2px;background:var(--paper);font:500 13.5px var(--f-sans);cursor:pointer}
.mkb i{width:9px;height:9px;border-radius:50%}
.mkb kbd{font:500 10.5px var(--f-mono);color:var(--ink-3)}
.mkb:hover{border-color:var(--ink-2)}
.mkb[aria-pressed="true"]{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.mkb.mk1[aria-pressed="true"]{background:var(--sev-soft)}.mkb.mk2[aria-pressed="true"]{background:var(--warn-soft)}.mkb.mk3[aria-pressed="true"]{background:var(--accent-soft)}
.sc-main .ctl{justify-content:flex-start}
.qwrap{display:grid;grid-template-columns:minmax(0,1fr) 250px;gap:32px;align-items:start}
.qwrap .quiz{width:100%}
.qwrap .qph .ph{max-height:min(54vh,500px);width:100%}
.qside{padding:18px;display:grid;gap:14px;position:sticky;top:96px}
.qside .score{font-size:64px}
.qside .score small{font:500 18px var(--f-mono);color:var(--ink-3);letter-spacing:0;margin-left:4px}
.qside .row{display:flex;justify-content:space-between;gap:10px;font-size:13.5px;color:var(--ink-2);border-top:1px solid var(--line);padding-top:10px}
.qside .row b{font:600 14px var(--f-mono);color:var(--ink)}
.qcard{padding:22px 24px;display:grid;gap:12px}
.qcard .qq{font:600 clamp(19px,2vw,23px)/1.45 var(--f-serif);letter-spacing:-.01em}
.qmeta{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.tp{font:600 11px/1 var(--f-sans);padding:5px 8px;border-radius:2px;background:var(--bg-2);color:var(--ink-2)}
.tp.lv-기초{background:var(--accent-soft);color:var(--accent)}.tp.lv-중급{background:var(--check-soft);color:var(--check)}.tp.lv-실전{background:var(--warn-soft);color:var(--warn)}
.why .res{font:600 15px var(--f-sans)}
.why .res.ok{color:var(--accent)}.why .res.no{color:var(--sev)}
.why p{font-size:14.5px;color:var(--ink-2)}
.qnext{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}
.qdone{padding:30px 26px;display:grid;gap:14px;justify-items:start}
.pa-top{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px 28px;align-items:end;padding:20px 22px;margin-bottom:10px}
.pa-top .big{font:600 40px/1 var(--f-serif);letter-spacing:-.02em}
.pa-top .big small{font:500 13px var(--f-mono);color:var(--ink-3);margin-left:6px;letter-spacing:0}
.pa-top .sc-bar{grid-column:1/-1}
.pstep .pn{padding-top:2px}
.pstep .goal{font-size:15px}
.pstep .tip{font-size:13.5px;color:var(--ink-2);padding-left:12px;border-left:2px solid var(--accent)}
.pstep .mins{font:500 12px var(--f-mono);color:var(--ink-3)}
.pstep>label{display:inline-flex;align-items:center;gap:8px;font:500 13.5px var(--f-sans);cursor:pointer;padding:8px 12px;border:1px solid var(--line-2);border-radius:2px;background:var(--paper);white-space:nowrap}
.pstep>label input{width:17px;height:17px;accent-color:var(--accent);margin:0}
.pstep.done{opacity:.72}
.pstep.done>label{border-color:var(--accent);color:var(--accent)}
.nt-sec{margin-bottom:40px}
.nt-h{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:10px 18px;margin-bottom:14px}
.nt-h>div{display:grid;gap:4px;min-width:0}
.nt-clr{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13.5px;color:var(--ink-2)}
.nt-card{position:relative;min-width:0;display:flex}
.nt-card .card{flex:1;min-width:0}
.nt-card .cnt{position:absolute;right:28px;top:8px;z-index:2;font:600 11px/1 var(--f-mono);padding:5px 7px;border-radius:2px;background:var(--sev);color:#fff}
.nt-q{display:grid;grid-template-columns:54px minmax(0,1fr);gap:16px;padding:18px 0;border-top:1px solid var(--line)}
.nt-q .c{font:600 24px/1 var(--f-serif);color:var(--sev)}
.nt-q .c small{display:block;font:500 10px var(--f-mono);color:var(--ink-3);margin-top:4px;letter-spacing:.06em}
.nt-q .b{display:grid;gap:8px;min-width:0}
.nt-q .ans{font-size:14px}.nt-q .ans b{color:var(--accent)}
.wd-jump{display:flex;flex-wrap:wrap;gap:8px}
.vhead>.st-tally,.vhead>.wd-jump{display:flex;align-self:flex-end;padding-bottom:6px}
.og-섞임{background:var(--bg-3);color:var(--ink)}
.sl .mn{font-size:14.5px}
.sl .pl{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap}
.sl .pl .lbl{letter-spacing:.06em}
.sl .pl b{font:600 16px var(--f-sans)}
.gl-wrap{max-width:980px}
.gl{min-width:0}
.gl>*{min-width:0}
.gl p{font-size:14.5px;color:var(--ink-2)}
.idx{padding:8px 0}
.glh{scroll-margin-top:140px}
@media (min-width:901px){.idx{position:sticky;top:calc(env(safe-area-inset-top,0px) + var(--top-h,64px));z-index:5;background:var(--bg)}
/* 찾기로 낱말(g-번호)에 가면 html scroll-padding 120px 만 비켜서 두 줄 머리줄+색인 밑에 낱말이 깔림 → 모자란 만큼 더 비킴 */
.gl{scroll-margin-top:max(0px,calc(env(safe-area-inset-top,0px) + var(--top-h,64px) + var(--idx-h,52px) + 10px - 120px))}}
.cr-note{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-bottom:8px}
.cr-note .box{background:var(--paper)}
.cr-note .box.warn{border-color:color-mix(in srgb,var(--warn) 35%,var(--line));background:var(--warn-soft)}
.cr-note p{font-size:14.5px}
.vw[data-view="credits"] .stats{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));border-top:1px solid var(--line);border-left:1px solid var(--line)}
.vw[data-view="credits"] .stat{background:var(--paper)}
@media (max-width:1100px){.vw[data-view="credits"] .stats{grid-template-columns:repeat(4,minmax(0,1fr))}}
.vw[data-view="credits"] .stat{padding:16px 18px;border-right:1px solid var(--line);border-bottom:1px solid var(--line);display:grid;gap:6px;min-width:0}
.vw[data-view="credits"] .stat b{font:600 34px/1 var(--f-serif);letter-spacing:-.02em}
.vw[data-view="credits"] .stat span{font-size:13px;color:var(--ink-2)}
.cr-tbl td{font-size:13px}
.cr-tbl td.th{min-width:72px;width:72px}
.cr-tbl td.th img{width:64px;height:48px;object-fit:cover;background:var(--bg-2)}
.cr-tbl td.nt{min-width:240px;color:var(--ink-2)}
.cr-tbl td.ti{min-width:220px}
.cr-tbl .noid{display:block;font:500 11px var(--f-mono);color:var(--ink-3);font-weight:400}
.cr-tbl a{color:var(--ink);text-underline-offset:2px}
.cr-tbl .fit{font:600 11px/1 var(--f-sans);padding:5px 7px;border-radius:2px;white-space:nowrap;display:inline-block}
.cr-tbl .fit.ex{background:var(--accent-soft);color:var(--accent)}.cr-tbl .fit.si{background:var(--warn-soft);color:var(--warn)}
.cr-tbl .au{display:block;color:var(--ink-3);font-size:12px;margin-top:3px}
.miss{display:grid;gap:0}
.miss li{display:grid;grid-template-columns:minmax(120px,220px) minmax(0,1fr);gap:16px;padding:12px 0;border-top:1px solid var(--line);font-size:13.5px}
.miss li>*{min-width:0}
.miss li p{color:var(--ink-2)}
.sgs{columns:340px auto;column-gap:28px}
.sgs .sg{break-inside:avoid;padding:14px 0 16px;border-top:1px solid var(--line);display:grid;gap:8px}
.sgs .sg h3{margin:0;font:600 14px/1.3 var(--f-mono);display:flex;justify-content:space-between;gap:10px;word-break:break-all}
.sgs .sg h3 span{color:var(--ink-3);font-weight:500;flex:none}
@media (max-width:900px){
  .sc-lay,.qwrap{grid-template-columns:minmax(0,1fr);gap:18px}
  .sc-side,.qside{position:static}
  .qside{grid-template-columns:auto minmax(0,1fr);align-items:center}
  .qside .score{font-size:48px;grid-row:span 3}
  .qside .row{border-top:0;padding-top:0}
  .qside .lbl{display:none}
}
@media (max-width:560px){
  .fc-f{min-height:0}
  .fc-b{padding:18px}
  .fc-q{padding:14px 16px}
  .fc-q .hint{display:none}
  .qcard{padding:18px}
  .cr-note{grid-template-columns:minmax(0,1fr)}
  .miss li{grid-template-columns:minmax(0,1fr);gap:4px}
  .nt-q{grid-template-columns:40px minmax(0,1fr);gap:12px}
  .pa-top{grid-template-columns:minmax(0,1fr)}
  .st-keys{display:none}
  .sc-side{gap:12px;padding:14px}.sc-side>p{display:none}.sc-prog .num{font-size:26px}
  .st-modes{padding-bottom:14px;margin-bottom:18px}
  .st-modes .seg{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));width:100%}
  .st-modes .seg button{grid-column:span 2;padding:9px 6px;text-align:center}
  .st-modes .seg button:nth-child(n+4){grid-column:span 3}
  .vw[data-view="credits"] .stat b{font-size:28px}
  .vw[data-view="credits"] .stats{grid-template-columns:repeat(2,minmax(0,1fr))}
  .cr-tbl thead{display:none}
  .cr-tbl,.cr-tbl tbody{display:block}
  .cr-tbl tr{display:grid;grid-template-columns:64px minmax(0,1fr);gap:6px 12px;padding:14px;border-bottom:1px solid var(--line)}
  .cr-tbl tr:last-child{border-bottom:0}
  .cr-tbl td,.cr-tbl td.nm,.cr-tbl td.nt,.cr-tbl td.ti{display:block;padding:0;border:0;min-width:0;width:auto}
  .cr-tbl td.th{grid-row:span 5}
  .vw[data-view="credits"] .tscroll{overflow-x:visible}
  .sgs .sg{padding:10px 0 12px}
}`;
    document.body.appendChild(s);
  }

  // ── 공통 ──
  const withPhoto = () => A.D.entries.filter((e) => A.pics(e.id).length);
  const tally = () => {
    const c = [0, 0, 0, 0];
    A.D.entries.forEach((e) => { const v = A.S.m[e.id]; if (v) c[v]++; });
    return c;
  };
  const groupName = (e) => { const g = A.group(e.group); return g ? g.name : ''; };

  /* ═════════════════ 공부 ═════════════════ */
  const MODES = [
    ['cards', '사진 카드'], ['pq', '사진 퀴즈'], ['cq', '개념 퀴즈'], ['path', '공부 순서'], ['notes', '오답 노트'],
  ];
  let root = null;

  function tallyHTML() {
    const c = tally();
    return `<div class="st-tally" id="stTally" aria-label="익힘 표시">
      <span><i class="m3"></i>앎 <b>${c[3]}</b></span><span><i class="m2"></i>헷갈림 <b>${c[2]}</b></span><span><i class="m1"></i>모름 <b>${c[1]}</b></span><span>표시 안 함 <b>${A.D.entries.length - c[1] - c[2] - c[3]}</b></span></div>`;
  }
  function refreshTally() { const t = document.getElementById('stTally'); if (t) t.outerHTML = tallyHTML(); }
  /* 수 = 지금 자료에 있는 것만(사진 오답은 있는 항목, 개념 오답은 있는 문제 열쇠) — 옛 열쇠까지 세면 노트·「틀린 문제만」 판은 0 인데 숫자만 남음 */
  const liveWrong = () => Object.keys(A.S.wrong).filter((k) => A.byId(k));
  const liveQuiz = () => { const ks = new Set((A.mod('quiz') || []).map((q) => qKey(q))); return Object.keys(A.S.quiz).filter((k) => ks.has(k)); };
  const wrongCount = () => liveWrong().length + liveQuiz().length;
  // 개념 퀴즈 오답 열쇠 = 문제 글 해시(「몇 번째」로 두면 자료에 문제가 하나 끼는 순간 엉뚱한 문제에 붙음)
  const qKey = (q) => { let h = 5381; const s = String((q && q.q) || ''); for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return 'h' + h.toString(36); };
  function quizMigrate() { // 예전 「q번호」 저장분을 지금 자료 기준으로 한 번 옮김
    const Q = A.mod('quiz') || []; let moved = false;
    Object.keys(A.S.quiz || {}).forEach((k) => { const m = /^q(\d+)$/.exec(k); if (!m) return; const q = Q[Number(m[1])]; if (q) A.S.quiz[qKey(q)] = (A.S.quiz[qKey(q)] || 0) + A.S.quiz[k]; delete A.S.quiz[k]; moved = true; });
    if (moved) A.save();
  }

  function modeBar() {
    const m = A.ui.studyMode;
    const keys = {
      cards: '<kbd class="k">Space</kbd> 뒤집기 <kbd class="k">←</kbd><kbd class="k">→</kbd> 넘기기 <kbd class="k">1</kbd><kbd class="k">2</kbd><kbd class="k">3</kbd> 모름·헷갈림·앎',
      pq: '<kbd class="k">1</kbd>–<kbd class="k">4</kbd> 고르기 <kbd class="k">Enter</kbd> 다음 문제',
      cq: '<kbd class="k">1</kbd>–<kbd class="k">4</kbd> 고르기 <kbd class="k">Enter</kbd> 다음 문제',
    }[m] || '';
    return `<div class="st-modes"><div class="seg" role="group" aria-label="공부 방식">${MODES.map(([k, l]) => `<button type="button" data-smode="${k}" aria-pressed="${k === m}">${l}${k === 'notes' ? `<span class="n">${wrongCount()}</span>` : ''}</button>`).join('')}</div><div class="st-keys">${keys}</div></div>`;
  }

  function studyRender(view) {
    css(); quizMigrate();
    const el = document.createElement('div'); view.appendChild(el);
    if (!A.ui.studyMode || !MODES.some((x) => x[0] === A.ui.studyMode)) A.ui.studyMode = 'cards';
    el.innerHTML = A.head({ lbl: 'STUDY', title: '보고, 맞히고, 표시하며 익히기', lede: '사진을 먼저 보고 이름을 떠올린 뒤 뒤집어 확인합니다. 모름·헷갈림으로 표시한 것만 모아 다시 돌리면 임장 전 30분 복습이 됩니다.', right: tallyHTML() })
      + `<div class="wrap"><div id="stBar"></div><div id="stBody"></div></div>`;
    root = el;
    el.addEventListener('click', onStudyClick);
    el.addEventListener('change', onStudyChange);
    drawMode();
  }
  function drawMode() {
    if (!root) return;
    const bar = root.querySelector('#stBar'), body = root.querySelector('#stBody');
    if (!bar || !body) return;
    bar.innerHTML = modeBar();
    const m = A.ui.studyMode;
    if (m === 'cards') drawCards(body);
    else if (m === 'pq') drawPQ(body);
    else if (m === 'cq') drawCQ(body);
    else if (m === 'path') drawPath(body);
    else drawNotes(body);
  }
  const body = () => root && root.querySelector('#stBody');

  // ── 사진 카드 ──
  function scState() {
    if (!A.ui.sc) A.ui.sc = { area: '전체', weak: false, shuf: false, order: null, i: 0, flip: false };
    const s = A.ui.sc;
    if (!s.order) buildCards();
    return s;
  }
  function buildCards() {
    const s = A.ui.sc;
    let ids = withPhoto().filter((e) => s.area === '전체' || e.area === s.area).filter((e) => !s.weak || A.S.m[e.id] === 1 || A.S.m[e.id] === 2).map((e) => e.id);
    if (s.shuf) ids = A.shuffle(ids);
    s.order = ids; s.i = 0; s.flip = false;
  }
  function drawCards(b) {
    const s = scState();
    const all = withPhoto();
    const cnt = (a) => all.filter((e) => a === '전체' || e.area === a).length;
    const weakN = all.filter((e) => A.S.m[e.id] === 1 || A.S.m[e.id] === 2).length;
    b.innerHTML = `<div class="sc-lay">
      <aside class="panel sc-side">
        <div class="sc-prog" id="scProg"></div>
        <div class="grp"><span class="lbl">자리</span><div class="chips">${['전체', '외장', '내장'].map((a) => `<button type="button" class="chip" data-sarea="${a}" aria-pressed="${s.area === a}">${a}<span class="n">${cnt(a)}</span></button>`).join('')}</div></div>
        <div class="grp"><span class="lbl">고르기</span><div class="chips"><button type="button" class="chip" data-sweak aria-pressed="${s.weak}">모름·헷갈림만<span class="n">${weakN}</span></button><button type="button" class="chip" data-sshuf aria-pressed="${s.shuf}">섞어서</button></div></div>
        <p class="faint" style="font-size:12.5px">사진이 있는 마감재 ${all.length}개만 나옵니다. 표시는 이 기기에 저장됩니다.</p>
      </aside>
      <div class="sc-main" id="scMain"></div></div>`;
    drawCard();
  }
  function drawCard() {
    const b = body(); if (!b) return;
    const s = A.ui.sc, main = b.querySelector('#scMain'), prog = b.querySelector('#scProg');
    if (!main) return;
    const n = s.order.length;
    if (prog) prog.innerHTML = `<span class="lbl">지금 카드</span><span class="num">${n ? pad(s.i + 1) : '00'}<small>/ ${pad(n)}</small></span><span class="sc-bar"><i style="width:${n ? ((s.i + 1) / n) * 100 : 0}%"></i></span>`;
    if (!n) {
      main.innerHTML = `<div class="panel empty">${s.weak ? '모름·헷갈림으로 표시한 마감재가 아직 없습니다. 카드를 넘기며 표시해 보세요.' : '이 조건에 맞는 사진 카드가 없습니다.'}</div>`;
      return;
    }
    A.setList(s.order);
    const id = s.order[s.i], e = A.byId(id);
    const m = A.S.m[id] || 0;
    const tell = Array.isArray(e.tell) ? e.tell.slice(0, 2) : e.tell ? [e.tell] : [];
    main.innerHTML = `<div class="stage"><div class="fc${s.flip ? ' flip' : ''}" id="scCard" role="button" tabindex="0" aria-label="카드 뒤집기 — ${s.flip ? '뒷면' : '앞면'}">
      <div class="fc-in">
        <div class="fc-f" aria-hidden="${s.flip}">${A.ph(id, { big: true, code: false, mark: false, eager: true, alt: '이름을 맞혀 볼 마감재 사진' })}
          <div class="fc-q"><div><span class="lbl">CARD ${pad(s.i + 1)} · ${esc(e.area)}</span><b class="h3">이건 무엇일까?</b></div><span class="hint">눌러서 뒤집기</span></div></div>
        <div class="fc-f fc-b" aria-hidden="${!s.flip}">
          <div class="bk-h"><span class="lbl">${esc(e.code)} · ${esc(groupName(e))}</span><h2 class="h2">${esc(e.name)}</h2><span class="en">${esc(e.en)}</span></div>
          ${e.study ? `<p class="bk-study">${esc(e.study)}</p>` : ''}
          ${tell.length ? `<div class="bk-tell"><span class="lbl">이렇게 가린다</span>${A.txt(tell, 'acc')}</div>` : ''}
          <div class="bk-foot"><div class="mkrow" role="group" aria-label="익힘 표시">${[1, 2, 3].map((v) => `<button type="button" class="mkb mk${v}" data-smk="${v}" aria-pressed="${m === v}"><i class="m${v}"></i>${MK[v]}<kbd>${v}</kbd></button>`).join('')}</div>
          <button type="button" class="btn sm ghost" data-open="${esc(id)}">자세히 ${ARROW_R}</button></div>
        </div>
      </div></div></div>
      <div class="ctl"><button type="button" class="btn" data-snav="-1"${s.i === 0 ? ' disabled' : ''}>${ARROW_L}이전</button><button type="button" class="btn pri" data-sflip>${s.flip ? '앞면 보기' : '뒤집어 확인'}</button><button type="button" class="btn" data-snav="1"${s.i >= n - 1 ? ' disabled' : ''}>다음${ARROW_R}</button></div>`;
  }
  function flipCard() {
    const s = A.ui.sc; s.flip = !s.flip;
    const c = document.getElementById('scCard'); if (!c) return;
    c.classList.toggle('flip', s.flip);
    c.setAttribute('aria-label', '카드 뒤집기 — ' + (s.flip ? '뒷면' : '앞면'));
    const fs = c.querySelectorAll('.fc-f'); if (fs[0]) fs[0].setAttribute('aria-hidden', s.flip); if (fs[1]) fs[1].setAttribute('aria-hidden', !s.flip);
    const fb = body() && body().querySelector('[data-sflip]'); if (fb) fb.textContent = s.flip ? '앞면 보기' : '뒤집어 확인';
  }
  function navCard(d) {
    const s = A.ui.sc; const j = s.i + d;
    if (j < 0 || j >= s.order.length) return;
    s.i = j; s.flip = false; drawCard();
    const c = document.getElementById('scCard'); if (c && document.activeElement && document.activeElement.closest && document.activeElement.closest('#stBody')) c.focus({ preventScroll: true });
  }
  function markCard(v) {
    const s = A.ui.sc; const id = s.order[s.i]; if (!id) return;
    if (A.S.m[id] === v) delete A.S.m[id]; else A.S.m[id] = v;
    A.save(); A.refreshMarks(); refreshTally();
    const b = body(); if (!b) return;
    b.querySelectorAll('[data-smk]').forEach((x) => x.setAttribute('aria-pressed', Number(x.dataset.smk) === A.S.m[id]));
    const wn = b.querySelector('[data-sweak] .n'); if (wn) wn.textContent = withPhoto().filter((e) => A.S.m[e.id] === 1 || A.S.m[e.id] === 2).length;
  }

  // ── 사진 퀴즈 ──
  function pqNew() {
    const p = A.ui.pq || (A.ui.pq = { ok: 0, tot: 0, streak: 0, best: 0, last: null });
    const pool = withPhoto();
    let e = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1) while (e.id === p.last) e = pool[Math.floor(Math.random() * pool.length)];
    const names = new Set([e.name]);
    const pickFrom = (arr, k) => { const out = []; for (const x of A.shuffle(arr)) { if (out.length >= k) break; if (!names.has(x.name)) { names.add(x.name); out.push(x); } } return out; };
    let ds = pickFrom(A.D.entries.filter((x) => x.group === e.group && x.id !== e.id), 3);
    if (ds.length < 3) ds = ds.concat(pickFrom(A.D.entries.filter((x) => x.area === e.area && x.id !== e.id), 3 - ds.length));
    if (ds.length < 3) ds = ds.concat(pickFrom(A.D.entries.filter((x) => x.id !== e.id), 3 - ds.length));
    p.id = e.id; p.n = Math.floor(Math.random() * A.pics(e.id).length); p.choices = A.shuffle([e.id].concat(ds.map((x) => x.id))); p.picked = null; p.last = e.id;
  }
  function sideHTML(p, label) {
    const rate = p.tot ? Math.round((p.ok / p.tot) * 100) : 0;
    return `<aside class="panel qside"><span class="lbl">${label}</span><span class="score">${p.ok}<small>/ ${p.tot}</small></span>
      <div class="row"><span>맞힌 비율</span><b>${p.tot ? rate + '%' : '—'}</b></div>
      <div class="row"><span>연속 맞힘</span><b>${p.streak || 0}${p.best ? ` · 최고 ${p.best}` : ''}</b></div>
      ${p.tot ? `<div class="row"><button type="button" class="btn sm ghost" data-qreset>점수 새로</button></div>` : ''}</aside>`;
  }
  function drawPQ(b) {
    if (!A.ui.pq || !A.ui.pq.id) pqNew();
    const p = A.ui.pq, e = A.byId(p.id);
    const done = p.picked != null;
    const ok = done && p.picked === p.id;
    const ch = p.choices.map((cid, i) => {
      const c = A.byId(cid);
      const cls = done ? (cid === p.id ? ' ok' : cid === p.picked ? ' no' : '') : '';
      return `<button type="button" class="choice${cls}" data-pq="${esc(cid)}"${done ? ' disabled' : ''}><span class="kn">${i + 1}</span><span>${esc(c.name)}</span></button>`;
    }).join('');
    const why = done ? `<div class="why" role="status"><span class="res ${ok ? 'ok' : 'no'}">${ok ? '맞았습니다' : `아쉽습니다 — 정답은 「${esc(e.name)}」`}</span>
      ${e.study ? `<p>${esc(e.study)}</p>` : ''}${Array.isArray(e.tell) && e.tell[0] ? `<p><span class="lbl">가리는 법</span> ${esc(e.tell[0])}</p>` : ''}
      <div class="chips">${A.chip(e.id)}${!ok && p.picked ? A.chip(p.picked) : ''}</div></div>
      <div class="qnext"><span class="faint" style="font-size:13px">${ok ? '' : '오답 노트에 담았습니다.'}</span><button type="button" class="btn pri" data-pqnext>다음 문제${ARROW_R}</button></div>` : '';
    b.innerHTML = `<div class="qwrap"><div class="quiz">
      <div class="qph">${A.ph(p.id, { big: true, code: false, mark: false, eager: true, n: p.n, alt: '이름을 맞혀 볼 마감재 사진' })}</div>
      <div class="qbar"><div><span class="lbl">PHOTO QUIZ · ${esc(e.area)}</span><b class="h3" style="display:block">이 사진의 마감재는?</b></div></div>
      <div class="choices">${ch}</div>${why}</div>
      ${sideHTML(p, '맞힌 수')}</div>`;
  }
  function pqPick(cid) {
    const p = A.ui.pq; if (!p || p.picked != null) return;
    p.picked = cid; p.tot++;
    if (cid === p.id) { p.ok++; p.streak = (p.streak || 0) + 1; p.best = Math.max(p.best || 0, p.streak); }
    else { p.streak = 0; A.S.wrong[p.id] = (A.S.wrong[p.id] || 0) + 1; A.save(); }
    drawPQ(body()); updateNoteCount();
    const nx = body().querySelector('[data-pqnext]'); if (nx) nx.focus({ preventScroll: true });
  }
  function updateNoteCount() { const n = root && root.querySelector('[data-smode="notes"] .n'); if (n) n.textContent = wrongCount(); }

  // ── 개념 퀴즈 ──
  const LEVELS = ['기초', '중급', '실전'];
  const TOPICS = ['외장', '내장', '연식', '법', '하자', '중개'];
  function cqState() {
    if (!A.ui.cq) A.ui.cq = { lv: '전체', tp: '전체', wrongOnly: false, order: null, pos: 0, picked: null, ok: 0, tot: 0, streak: 0, best: 0 };
    if (!A.ui.cq.order) cqBuild();
    return A.ui.cq;
  }
  function cqBuild() {
    const c = A.ui.cq, Q = A.mod('quiz') || [];
    const idx = Q.map((q, i) => i).filter((i) => (c.lv === '전체' || Q[i].level === c.lv) && (c.tp === '전체' || Q[i].topic === c.tp) && (!c.wrongOnly || A.S.quiz[qKey(Q[i])]));
    c.order = A.shuffle(idx); c.pos = 0; c.picked = null; c.ok = 0; c.tot = 0; c.streak = 0;
  }
  function drawCQ(b) {
    const c = cqState(), Q = A.mod('quiz') || [];
    const cnt = (f) => Q.filter(f).length;
    const wn = liveQuiz().length;
    const filt = `<div class="panel filters">
      <div class="frow"><span class="lbl">수준</span><div class="chips">${['전체'].concat(LEVELS).map((l) => `<button type="button" class="chip" data-cqlv="${l}" aria-pressed="${c.lv === l}">${l}<span class="n">${cnt((q) => l === '전체' || q.level === l)}</span></button>`).join('')}</div></div>
      <div class="frow"><span class="lbl">주제</span><div class="chips">${['전체'].concat(TOPICS).map((t) => `<button type="button" class="chip" data-cqtp="${t}" aria-pressed="${c.tp === t}">${t}<span class="n">${cnt((q) => t === '전체' || q.topic === t)}</span></button>`).join('')}</div></div>
      <div class="frow"><span class="lbl">고르기</span><div class="chips"><button type="button" class="chip" data-cqwrong aria-pressed="${c.wrongOnly}"${!wn && !c.wrongOnly ? ' disabled' : ''}>틀린 문제만<span class="n">${wn}</span></button></div><span class="count">${c.order.length}문제</span></div></div>`;
    let main;
    if (!c.order.length) {
      main = `<div class="panel empty">이 조건에 맞는 문제가 없습니다. 수준이나 주제를 넓혀 보세요.</div>`;
    } else if (c.pos >= c.order.length) {
      const rate = c.tot ? Math.round((c.ok / c.tot) * 100) : 0;
      main = `<div class="panel qdone"><span class="lbl">ROUND DONE</span><b class="h2">${c.tot}문제 중 ${c.ok}문제 맞힘 · ${rate}%</b>${c.tot < c.order.length ? `<span class="muted">「점수 새로」 뒤에 푼 ${c.tot}문제 기준 · 이번 판 전체 ${c.order.length}문제</span>` : ''}<p class="muted">틀린 문제는 오답 노트에 모였습니다. 「틀린 문제만」으로 다시 돌리면 약한 곳만 복습할 수 있습니다.</p><div class="chips"><button type="button" class="btn pri" data-cqagain>다시 섞어 풀기</button><button type="button" class="btn" data-smode="notes">오답 노트 보기</button></div></div>`;
    } else {
      const qi = c.order[c.pos], q = Q[qi];
      const done = c.picked != null, ok = done && c.picked === q.answer;
      main = `<div class="panel qcard"><div class="qmeta"><span class="lbl" style="margin-right:6px">Q ${pad(c.pos + 1)} / ${pad(c.order.length)}</span><span class="tp lv-${esc(q.level)}">${esc(q.level)}</span><span class="tp">${esc(q.topic)}</span>${!done && A.S.quiz[qKey(q)] ? `<span class="tp" style="color:var(--sev);background:var(--sev-soft)">전에 ${A.S.quiz[qKey(q)]}번 틀림</span>` : ''}</div><p class="qq">${esc(q.q)}</p></div>
        <div class="choices">${q.choices.map((t, i) => `<button type="button" class="choice${done ? (i === q.answer ? ' ok' : i === c.picked ? ' no' : '') : ''}" data-cq="${i}"${done ? ' disabled' : ''}><span class="kn">${i + 1}</span><span>${esc(t)}</span></button>`).join('')}</div>
        ${done ? `<div class="why" role="status"><span class="res ${ok ? 'ok' : 'no'}">${ok ? '맞았습니다' : `정답은 ${q.answer + 1}번 「${esc(q.choices[q.answer])}」`}</span><p>${esc(q.why)}</p>${A.chips(q.ids)}</div>
        <div class="qnext"><span class="faint" style="font-size:13px">${ok ? '' : '오답 노트에 담았습니다.'}</span><button type="button" class="btn pri" data-cqnext>${c.pos + 1 >= c.order.length ? '결과 보기' : '다음 문제'}${ARROW_R}</button></div>` : ''}`;
    }
    b.innerHTML = filt + `<div class="qwrap"><div class="quiz">${main}</div>${sideHTML(c, '이번 판 맞힌 수')}</div>`;
  }
  function cqPick(i) {
    const c = A.ui.cq, Q = A.mod('quiz') || []; if (!c || c.picked != null || c.pos >= c.order.length) return;
    const qi = c.order[c.pos], q = Q[qi];
    c.picked = i; c.tot++;
    if (i === q.answer) { c.ok++; c.streak = (c.streak || 0) + 1; c.best = Math.max(c.best || 0, c.streak); }
    else { c.streak = 0; const kq = qKey(q); A.S.quiz[kq] = (A.S.quiz[kq] || 0) + 1; A.save(); }
    drawCQ(body()); updateNoteCount();
    const nx = body().querySelector('[data-cqnext]'); if (nx) nx.focus({ preventScroll: true });
  }
  function cqNext() { const c = A.ui.cq; c.pos++; c.picked = null; drawCQ(body()); }

  // ── 공부 순서 ──
  function drawPath(b) {
    const P = (A.mod('path') || []).slice().sort((x, y) => x.step - y.step);
    const total = P.reduce((s, p) => s + (Number(p.minutes) || 0), 0);
    const doneM = P.filter((p) => A.S.path[p.step]).reduce((s, p) => s + (Number(p.minutes) || 0), 0);
    const doneN = P.filter((p) => A.S.path[p.step]).length;
    const hm = (m) => (m >= 60 ? `${Math.floor(m / 60)}시간${m % 60 ? ' ' + (m % 60) + '분' : ''}` : `${m}분`);
    b.innerHTML = `<div class="panel pa-top" id="paTop"><div><span class="lbl">STUDY PATH · ${P.length}단계</span><p class="muted" style="margin-top:6px">위에서 아래로 한 단계씩. 다 합쳐 ${hm(total)} — 하루에 두세 단계면 일주일 안에 끝납니다.</p></div><span class="big">${doneN}<small>/ ${P.length} 단계 · ${hm(doneM)} 마침</small></span><span class="sc-bar"><i style="width:${total ? (doneM / total) * 100 : 0}%"></i></span></div>
      <div class="path">${P.map((p) => `<div class="pstep${A.S.path[p.step] ? ' done' : ''}" data-ps="${esc(p.step)}"><span class="pn">${pad(p.step)}</span><div class="pb2"><b class="h3">${esc(p.title)}</b><span class="mins">약 ${esc(p.minutes)}분</span><p class="goal">${esc(p.goal)}</p>${p.tip ? `<p class="tip">${esc(p.tip)}</p>` : ''}${A.chips(p.ids)}</div><label><input type="checkbox" data-pcheck="${esc(p.step)}"${A.S.path[p.step] ? ' checked' : ''}>마침</label></div>`).join('')}</div>`;
  }

  // ── 오답 노트 ──
  function drawNotes(b) {
    const W = Object.entries(A.S.wrong).filter(([id]) => A.byId(id)).sort((x, y) => y[1] - x[1]);
    const Q = A.mod('quiz') || [];
    const C = Q.map((q, i) => [i, A.S.quiz[qKey(q)] || 0]).filter(([, n]) => n).sort((x, y) => y[1] - x[1]);
    const clr = (k, n) => n ? `<div class="nt-clr" data-clrbox="${k}"><button type="button" class="btn sm ghost" data-clr="${k}">비우기</button></div>` : '';
    b.innerHTML = `<section class="nt-sec" data-ntsec="wrong"><div class="nt-h"><div><span class="lbl">PHOTO MISSES · ${W.length}</span><b class="h2" tabindex="-1">사진 퀴즈에서 틀린 마감재</b></div>${clr('wrong', W.length)}</div>
      ${W.length ? `<div class="grid">${W.map(([id, n]) => `<div class="nt-card"><span class="cnt">${n}번 틀림</span>${A.card(A.byId(id))}</div>`).join('')}</div>` : `<div class="panel empty">아직 없습니다. 사진 퀴즈에서 틀린 마감재가 여기에 모입니다.</div>`}</section>
      <section class="nt-sec" data-ntsec="quiz"><div class="nt-h"><div><span class="lbl">CONCEPT MISSES · ${C.length}</span><b class="h2" tabindex="-1">개념 퀴즈에서 틀린 문제</b></div><div class="nt-clr">${C.length ? `<button type="button" class="btn sm" data-cqretry>틀린 문제만 다시 풀기</button>` : ''}${clr('quiz', C.length)}</div></div>
      ${C.length ? `<div>${C.map(([i, n]) => { const q = Q[i]; return `<div class="nt-q"><span class="c">${n}<small>번 틀림</small></span><div class="b"><div class="qmeta"><span class="tp lv-${esc(q.level)}">${esc(q.level)}</span><span class="tp">${esc(q.topic)}</span></div><b style="font:600 17px/1.5 var(--f-serif)">${esc(q.q)}</b><p class="ans">정답 <b>${esc(q.choices[q.answer])}</b></p><p class="muted" style="font-size:14px">${esc(q.why)}</p>${A.chips(q.ids)}</div></div>`; }).join('')}</div>` : `<div class="panel empty">아직 없습니다. 개념 퀴즈에서 틀린 문제가 여기에 모입니다.</div>`}</section>`;
  }

  // ── 누름 ──
  function onStudyClick(ev) {
    const t = ev.target;
    const md = t.closest('[data-smode]'); if (md) { A.ui.studyMode = md.dataset.smode; drawMode(); return; }
    if (A.ui.studyMode === 'cards') {
      const ar = t.closest('[data-sarea]'); if (ar) { A.ui.sc.area = ar.dataset.sarea; buildCards(); drawCards(body()); return; }
      if (t.closest('[data-sweak]')) { A.ui.sc.weak = !A.ui.sc.weak; buildCards(); drawCards(body()); return; }
      if (t.closest('[data-sshuf]')) { A.ui.sc.shuf = !A.ui.sc.shuf; buildCards(); drawCards(body()); return; }
      const mk = t.closest('[data-smk]'); if (mk) { markCard(Number(mk.dataset.smk)); return; }
      if (t.closest('[data-open]')) return;
      const nv = t.closest('[data-snav]'); if (nv) { navCard(Number(nv.dataset.snav)); return; }
      if (t.closest('[data-sflip]') || t.closest('#scCard')) { flipCard(); return; }
    }
    if (t.closest('[data-qreset]')) { const p = A.ui.studyMode === 'pq' ? A.ui.pq : A.ui.cq; if (p) { p.ok = 0; p.tot = 0; p.streak = 0; p.best = 0; } drawMode(); return; }
    const pq = t.closest('[data-pq]'); if (pq) { pqPick(pq.dataset.pq); return; }
    if (t.closest('[data-pqnext]')) { pqNew(); drawPQ(body()); return; }
    const lv = t.closest('[data-cqlv]'); if (lv) { A.ui.cq.lv = lv.dataset.cqlv; cqBuild(); drawCQ(body()); return; }
    const tp = t.closest('[data-cqtp]'); if (tp) { A.ui.cq.tp = tp.dataset.cqtp; cqBuild(); drawCQ(body()); return; }
    if (t.closest('[data-cqwrong]')) { A.ui.cq.wrongOnly = !A.ui.cq.wrongOnly; cqBuild(); drawCQ(body()); return; }
    const cq = t.closest('[data-cq]'); if (cq) { cqPick(Number(cq.dataset.cq)); return; }
    if (t.closest('[data-cqnext]')) { cqNext(); return; }
    if (t.closest('[data-cqagain]')) { cqBuild(); drawCQ(body()); return; }
    if (t.closest('[data-cqretry]')) { if (!A.ui.cq) cqState(); Object.assign(A.ui.cq, { lv: '전체', tp: '전체', wrongOnly: true }); cqBuild(); A.ui.studyMode = 'cq'; drawMode(); return; }
    const cl = t.closest('[data-clr]');
    if (cl) {
      const k = cl.dataset.clr, box = cl.closest('[data-clrbox]');
      const n = k === 'wrong' ? liveWrong().length : liveQuiz().length;
      if (box) box.innerHTML = `<span>${k === 'wrong' ? '사진 오답' : '개념 오답'} ${n}개를 지웁니다.</span><button type="button" class="btn sm" data-clrok="${k}" style="border-color:var(--sev);color:var(--sev)">지우기</button><button type="button" class="btn sm ghost" data-clrno="${k}">그만두기</button>`;
      const ok = box && box.querySelector('[data-clrok]'); if (ok) ok.focus({ preventScroll: true });
      return;
    }
    const co = t.closest('[data-clrok]');
    if (co) {
      if (co.dataset.clrok === 'wrong') A.S.wrong = {};
      else {
        A.S.quiz = {};
        /* 「틀린 문제만」 판을 짜 둔 채 비우면 칩은 0 인데 판은 지운 문제를 그대로 내놓음 → 칩 풀고 다음에 판 새로 */
        if (A.ui.cq && A.ui.cq.wrongOnly) { A.ui.cq.wrongOnly = false; A.ui.cq.order = null; }
      }
      A.save(); drawMode();
      /* 누른 단추가 사라지며 포커스가 body 로 빠지지 않게 — 방금 비운 칸 제목(제자리라 화면 안)으로 · 다른 칸 「비우기」로 튀면 화면 밖에 남음 */
      const nf = body().querySelector(`[data-ntsec="${CSS.escape(co.dataset.clrok || '')}"] .h2`) || root.querySelector('[data-smode="notes"]'); if (nf) nf.focus({ preventScroll: true });
      return;
    }
    const cn = t.closest('[data-clrno]');
    if (cn) { drawNotes(body()); const bk = body().querySelector(`[data-clr="${CSS.escape(cn.dataset.clrno || '')}"]`) || root.querySelector('[data-smode="notes"]'); if (bk) bk.focus({ preventScroll: true }); return; }
  }
  function onStudyChange(ev) {
    const c = ev.target.closest('[data-pcheck]'); if (!c) return;
    const k = c.dataset.pcheck;
    if (c.checked) A.S.path[k] = true; else delete A.S.path[k];
    A.save();
    const y = window.scrollY; drawPath(body()); window.scrollTo(0, y);
    const nc = body().querySelector(`[data-pcheck="${CSS.escape(k)}"]`); if (nc) nc.focus({ preventScroll: true });
  }

  // ── 글쇠(공부 화면이 떠 있을 때만) ──
  document.addEventListener('keydown', (ev) => {
    if (A.cur !== 'study' || !root || !document.body.contains(root)) return;
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const tg = (ev.target && ev.target.tagName) || '';
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(tg)) return;
    const dw = document.getElementById('drawer'), sh = document.getElementById('sheet');
    if ((dw && !dw.hidden) || (sh && !sh.hidden)) return;
    const m = A.ui.studyMode, k = ev.key;
    if (m === 'cards') {
      if (!A.ui.sc || !A.ui.sc.order || !A.ui.sc.order.length) return;
      if (k === ' ' || k === 'Spacebar') {
        // 카드 말고 다른 단추·링크에 포커스가 있으면 Space 는 그 단추를 누르는 키다
        const ib = ev.target && ev.target.closest && ev.target.closest('button,a[href],summary,[role="button"],[role="tab"]');
        if (ib && ib.id !== 'scCard') return;
        ev.preventDefault(); flipCard();
      }
      else if (k === 'ArrowRight') { ev.preventDefault(); navCard(1); }
      else if (k === 'ArrowLeft') { ev.preventDefault(); navCard(-1); }
      else if (k === '1' || k === '2' || k === '3') { ev.preventDefault(); markCard(Number(k)); }
      else if (k === 'Enter' && ev.target && ev.target.id === 'scCard') { ev.preventDefault(); flipCard(); }
    } else if (m === 'pq' || m === 'cq') {
      const st = m === 'pq' ? A.ui.pq : A.ui.cq; if (!st) return;
      if (/^[1-4]$/.test(k) && st.picked == null) {
        const n = Number(k) - 1;
        if (m === 'pq' && st.choices && st.choices[n]) { ev.preventDefault(); pqPick(st.choices[n]); }
        else if (m === 'cq' && st.order && st.pos < st.order.length) { ev.preventDefault(); cqPick(n); }
      } else if ((k === 'Enter' || k === 'ArrowRight') && st.picked != null) {
        if (tg === 'BUTTON' && k === 'Enter' && !ev.target.matches('[data-pqnext],[data-cqnext]')) return;
        ev.preventDefault();
        if (m === 'pq') { pqNew(); drawPQ(body()); } else cqNext();
      }
    }
  });

  A.views.study = { render: studyRender };

  /* ═════════════════ 현장 말 ═════════════════ */
  const ORIGINS = ['일본어', '섞임', '영어', '한자어', '우리말'];
  const BASE = { 'ㄲ': 'ㄱ', 'ㄸ': 'ㄷ', 'ㅃ': 'ㅂ', 'ㅆ': 'ㅅ', 'ㅉ': 'ㅈ' };
  const IDX = 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ'.split('');
  function initialOf(term) {
    const c = (A.cho(String(term || '').trim())[0]) || '';
    if (BASE[c]) return BASE[c];
    if (IDX.includes(c)) return c;
    return /[a-z0-9]/i.test(c) ? 'A–Z' : '기타';
  }
  function wordsRender(view) {
    css();
    const el = document.createElement('div'); view.appendChild(el);
    const SL = A.mod('slang') || [], GL = A.mod('glossary') || [];
    if (!A.ui.slo) A.ui.slo = '전체';
    const oc = (o) => SL.filter((s) => o === '전체' || s.origin === o).length;
    const origins = ['전체'].concat(ORIGINS.filter((o) => oc(o)), Array.from(new Set(SL.map((s) => s.origin))).filter((o) => o && !ORIGINS.includes(o)));
    const gi = GL.map((g, i) => i).sort((a, b) => String(GL[a].term).localeCompare(String(GL[b].term), 'ko'));
    const groups = new Map();
    gi.forEach((i) => { const k = initialOf(GL[i].term); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(i); });
    const order = IDX.concat(['A–Z', '기타']).filter((k) => groups.has(k));
    const idxKeys = IDX.concat(groups.has('A–Z') ? ['A–Z'] : [], groups.has('기타') ? ['기타'] : []);

    el.innerHTML = A.head({ lbl: 'FIELD WORDS', title: '현장 말과 낱말 풀이', lede: '현장 소장·인테리어 기사가 쓰는 말은 아직 일본어가 많습니다. 알아듣는 것이 먼저, 손님 앞에서는 「바른 말」로 바꿔 말합니다.', right: `<div class="wd-jump"><button type="button" class="btn sm" data-wjump="slang">현장 말 ${SL.length}</button><button type="button" class="btn sm" data-wjump="glossary">낱말 풀이 ${GL.length}</button></div>` })
      + `<div class="wrap">
      <section id="slang-sec"><div class="panel filters"><div class="frow"><span class="lbl">말 뿌리</span><div class="chips" id="sloChips">${origins.map((o) => `<button type="button" class="chip" data-slo="${esc(o)}" aria-pressed="${A.ui.slo === o}">${esc(o)}<span class="n">${oc(o)}</span></button>`).join('')}</div><span class="count" id="sloCount"></span></div></div>
      <div class="slang" id="slangList">${SL.map((s, i) => `<article class="panel sl" id="w-${i}" data-og="${esc(s.origin)}">
        <div class="w"><b>${esc(s.word)}</b>${s.from ? `<em>${esc(s.from)}</em>` : ''}<span class="og og-${esc(s.origin)}">${esc(s.origin)}</span></div>
        <p class="mn">${esc(s.meaning)}</p>
        ${s.plain ? `<p class="pl"><span class="lbl">바른 말</span><b>${esc(s.plain)}</b></p>` : ''}
        ${s.example ? `<p class="ex">${esc(s.example)}</p>` : ''}</article>`).join('')}</div></section>
      <section class="sec gl-wrap" id="glossary-sec"><div class="sec-h"><div><span class="lbl">GLOSSARY · ${GL.length}</span><h2 class="h2">낱말 풀이</h2><p class="muted">도감·퀴즈에 나오는 말을 가나다순으로.</p></div></div>
      <nav class="idx" aria-label="첫소리로 찾기">${idxKeys.map((k) => `<button type="button" data-gidx="${esc(k)}"${groups.has(k) ? '' : ' disabled'} aria-label="${esc(k)}로 시작하는 낱말">${esc(k === 'A–Z' ? 'A' : k)}</button>`).join('')}</nav>
      ${order.map((k) => `<div class="glh" id="gh-${esc(k)}">${esc(k)}</div>${groups.get(k).map((i) => `<div class="gl" id="g-${i}"><b>${esc(GL[i].term)}</b><p>${esc(GL[i].meaning)}</p></div>`).join('')}`).join('')}
      </section></div>`;

    const list = el.querySelector('#slangList');
    function applyFilter() {
      let n = 0;
      list.querySelectorAll('.sl').forEach((c) => { const show = A.ui.slo === '전체' || c.dataset.og === A.ui.slo; c.hidden = !show; if (show) n++; });
      el.querySelectorAll('[data-slo]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.slo === A.ui.slo));
      const ct = el.querySelector('#sloCount'); if (ct) ct.textContent = `${n}개`;
    }
    applyFilter();
    // 찾기에서 숨은 카드로 건너왔을 때: 거르기 풀고 그 카드로
    const mo = new MutationObserver((ms) => {
      for (const m of ms) {
        const c = m.target;
        if (c.hidden && c.classList && c.classList.contains('flash')) { A.ui.slo = '전체'; applyFilter(); c.scrollIntoView({ block: 'start' }); c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash'); break; }
      }
    });
    mo.observe(list, { attributes: true, subtree: true, attributeFilter: ['class'] });
    idxH();
    el.addEventListener('click', (ev) => {
      const t = ev.target;
      const o = t.closest('[data-slo]'); if (o) { A.ui.slo = o.dataset.slo; applyFilter(); return; }
      const g = t.closest('[data-gidx]'); if (g) { const h = el.querySelector('#gh-' + CSS.escape(g.dataset.gidx)); if (h) h.scrollIntoView({ block: 'start' }); return; }
      const j = t.closest('[data-wjump]'); if (j) { const s = el.querySelector('#' + j.dataset.wjump + '-sec'); if (s) s.scrollIntoView({ block: 'start' }); }
    });
  }
  /* 붙는 색인 높이(폭 따라 한 줄·두 줄) → --idx-h · .gl scroll-margin 이 씀 */
  function idxH() { const n = document.querySelector('.vw[data-view="words"] .idx'); if (n) document.documentElement.style.setProperty('--idx-h', Math.round(n.getBoundingClientRect().height) + 'px'); }
  window.addEventListener('resize', idxH, { passive: true });
  A.views.words = { render: wordsRender };

  /* ═════════════════ 출처 ═════════════════ */
  const baseId = (id) => String(id || '').replace(/-[2-9]$/, '');
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
  function creditsRender(el) {
    css();
    const D = A.D, st = (D.meta && D.meta.stats) || {};
    const STATS = [['entries', '마감재 항목'], ['withPhoto', '사진 있는 항목'], ['photos', '사진 장수'], ['types', '건물 유형'], ['quiz', '퀴즈'], ['slang', '현장 말'], ['glossary', '낱말 풀이'], ['checklist', '임장 점검 항목'], ['pairs', '헷갈리는 짝'], ['myths', '오해 바로잡기'], ['laws', '법·제도'], ['srcs', '출처 줄']];
    const credits = Array.isArray(D.credits) ? D.credits : [];
    const missing = Array.isArray(D.missing) ? D.missing : [];

    // 출처 모으기
    const seen = new Map();
    const add = (s) => {
      if (!s) return;
      if (typeof s === 'string') s = /^https?:\/\//i.test(s) ? { u: s } : { t: s };
      const u = String(s.u || '').trim(), t = String(s.t || '').trim();
      const key = u || 't:' + t; if (!u && !t) return;
      if (seen.has(key)) return;
      seen.set(key, { t: t || u, u, h: (u && host(u)) || '' });
    };
    (D.entries || []).forEach((e) => (Array.isArray(e.src) ? e.src : []).forEach(add));
    Object.values(D.modSrc || {}).forEach((arr) => (Array.isArray(arr) ? arr : []).forEach(add));
    /* 모듈 낱개 출처(법·유행·오해·붙이는 법·석면 …) — 그 화면에 「출처」로 뜨는 것도 여기 다 밝힘 · 처음 화면·바닥글 수(build.cjs srcPlaces)와 같은 셈 */
    Object.values(D.modules || {}).forEach((m) => { const d = m && m.data; (Array.isArray(d) ? d : [d]).forEach((it) => it && typeof it === 'object' && (Array.isArray(it.src) ? it.src : it.src ? [it.src] : []).forEach(add)); });
    /* 건물 유형 판 「법 원문」(types[].lawSrc) — 건물 화면에 링크로 뜨므로 여기도 · build.cjs srcPlaces 와 같은 셈 */
    (D.types || []).forEach((t) => t && [].concat(t.lawSrc || [], t.src || []).forEach(add));
    const bySite = new Map();
    seen.forEach((s) => { const k = s.h || '주소 없는 자료'; if (!bySite.has(k)) bySite.set(k, []); bySite.get(k).push(s); });
    const sites = Array.from(bySite.entries()).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));

    const exact = credits.filter((c) => c.fit === 'exact').length;
    el.innerHTML = A.head({ lbl: 'CREDITS', title: '출처와 사진 저작자', lede: `사진 ${credits.length}장과 자료 출처 ${seen.size}곳을 모두 밝힙니다. 사진은 공개 이용 허락(CC 등)이 붙은 것만 썼고, 같은 재료가 아닌 사진은 「비슷한 예」로 따로 표시했습니다.` })
      + `<div class="wrap">
      <div class="cr-note"><div class="box"><span class="lbl">METHOD</span><p>조사: Opus 일꾼 10명 · 사진: Opus 일꾼 8명 · 반박(사실 확인) 검수 · 기준일 ${esc(D.meta && D.meta.date ? D.meta.date : '2026-11-26')}</p></div>
      <div class="box warn"><span class="lbl" style="color:var(--warn)">NOTE</span><p>값·법 기준은 바뀔 수 있음. 계약·안전 판단은 현장 전문가 확인</p></div></div>
      <section class="sec"><div class="sec-h"><div><span class="lbl">NUMBERS</span><h2 class="h2">도감에 든 것</h2></div></div>
      <div class="stats">${STATS.filter(([k]) => st[k] != null).map(([k, l]) => `<div class="stat"><b>${esc(st[k])}</b><span>${l}</span></div>`).join('')}</div></section>
      <section class="sec"><div class="sec-h"><div><span class="lbl">PHOTOS · ${credits.length}</span><h2 class="h2">사진과 저작자</h2><p class="muted">같은 재료 ${exact}장 · 비슷한 예 ${credits.length - exact}장. 사진을 누르면 그 항목으로 갑니다.</p></div></div>
      <div class="tscroll"><table class="tbl cr-tbl"><thead><tr><th>사진</th><th>항목</th><th>맞는 정도</th><th>원본 · 저작자</th><th>이용 허락</th><th>설명</th></tr></thead><tbody>
      ${credits.map((c) => {
        const b = baseId(c.id);
        const rd = (D.reads || []).find((r) => r.id === b);
        const kind = A.byId(b) ? ['open', '마감재'] : A.face(b) ? ['face', '가공·쌓기'] : A.type(b) ? ['type', '건물 유형'] : rd ? ['goto', '사진 판독'] : ['', ''];
        const nm = A.nameOf(b) || (rd && rd.title) || b, su = A.safeUrl(c.source), lu = A.safeUrl(c.licenseUrl);
        const att = kind[0] === 'goto' ? `data-goto="read" data-rdi="${(D.reads || []).indexOf(rd)}"` : kind[0] ? `data-${kind[0]}="${esc(b)}"` : '';
        return `<tr><td class="th">${att ? `<button type="button" ${att} style="border:0;padding:0;background:none;cursor:pointer" aria-label="${esc(nm)} 보기">` : ''}<img src="${esc('photos/t/' + c.id + '.webp')}" alt="" width="64" height="48" loading="lazy" decoding="async">${att ? '</button>' : ''}</td>
          <td class="nm">${esc(nm)}${kind[1] && kind[1] !== '마감재' ? `<span class="noid">${kind[1]}</span>` : ''}</td>
          <td><span class="fit ${c.fit === 'exact' ? 'ex' : 'si'}">${c.fit === 'exact' ? '같은 재료' : c.fit === 'similar' ? '비슷한 예' : esc(c.fit || '')}</span></td>
          <td class="ti">${su ? `<a href="${su}" target="_blank" rel="noopener noreferrer">${esc(c.title || '원본')}</a>` : esc(c.title || '')}<span class="au">${esc(c.author || '저작자 표시 없음')}</span></td>
          <td>${lu ? `<a href="${lu}" target="_blank" rel="noopener noreferrer">${esc(c.license)}</a>` : esc(c.license || '')}</td>
          <td class="nt">${esc(c.note || '')}</td></tr>`;
      }).join('')}</tbody></table></div></section>
      ${missing.length ? `<section class="sec"><div class="sec-h"><div><span class="lbl">NO PHOTO YET · ${missing.length}</span><h2 class="h2">사진을 못 구한 것</h2><p class="muted">쓸 수 있는 사진을 찾지 못한 이유입니다.</p></div></div>
      <ul class="miss" style="list-style:none;padding:0;margin:0">${missing.map((m) => `<li><span>${A.byId(m.id) ? A.chip(m.id) : esc(A.nameOf(m.id) || m.id)}</span><p>${esc(m.note || '')}</p></li>`).join('')}</ul></section>` : ''}
      <section class="sec"><div class="sec-h"><div><span class="lbl">SOURCES · ${seen.size}</span><h2 class="h2">자료 출처</h2><p class="muted">같은 주소는 한 번만. 사이트별로 묶었습니다.</p></div><span class="count">${sites.length}개 사이트</span></div>
      <div class="sgs">${sites.map(([h, arr]) => `<div class="sg"><h3>${esc(h)}<span>${arr.length}</span></h3><ol class="srcs">${arr.map((s) => { const u = A.safeUrl(s.u); return `<li>${u ? `<a href="${u}" target="_blank" rel="noopener noreferrer">${esc(s.t)}</a>` : esc(s.t)}</li>`; }).join('')}</ol></div>`).join('')}</div></section>
      </div>`;
  }
  // 판독 사진 줄: 마지막에 보던 판독 사진 말고 그 줄의 사진이 열리게, 전역 data-goto 처리(문서 단계)보다 먼저 고를 칸을 정해 둔다
  document.addEventListener('click', (ev) => {
    const r = ev.target && ev.target.closest && ev.target.closest('.cr-tbl [data-rdi]');
    if (r && Number(r.dataset.rdi) >= 0) A.ui.read = Object.assign(A.ui.read || {}, { i: Number(r.dataset.rdi) });
  }, true);
  A.views.credits = { render: creditsRender };
})();
