/* 건물 마감재 도감 — 화면 C: 「건물·연식」(building) · 「임장」(imjang) */
(function () {
  'use strict';
  const A = window.APP;
  if (!A) return;
  const esc = A.esc;
  const arr = (v) => (Array.isArray(v) ? v : v == null || v === '' ? [] : [v]);
  const srcList = (s) => {
    if (Array.isArray(s)) return A.srcs(s.map((x) => (typeof x === 'string' ? { t: x } : x)));
    if (typeof s === 'string' && s) return A.srcs([/^https?:\/\//i.test(s) ? { t: s, u: s } : { t: s }]);
    return '';
  };
  const srcFold = (s, n) => {
    const h = srcList(s);
    if (!h) return '';
    const c = Array.isArray(s) ? s.length : 1;
    return `<details class="bi-src"><summary>출처 ${c}${n ? ' · ' + esc(n) : ''}</summary>${h}</details>`;
  };
  const decHTML = (d) => { const m = String(d || '').match(/^(\d{4})(.*)$/); return m ? `${esc(m[1])}<u>${esc(m[2])}</u>` : esc(d); };
  const pad = (n) => String(n).padStart(2, '0');

  // ── 덧붙인 모양 (page.html 토큰만 씀) ──
  function css() {
    if (document.getElementById('css-bi')) return;
    const st = document.createElement('style');
    st.id = 'css-bi';
    st.textContent = `
.vw[data-view="building"],.vw[data-view="imjang"]{word-break:keep-all;overflow-wrap:anywhere}
.bi-jump{display:flex;flex-wrap:wrap;gap:6px}
.bi-jump .btn{font-family:var(--f-sans)}
.bi-jump .btn i{font:500 11px var(--f-mono);font-style:normal;color:var(--ink-3)}
.bi-sec .sec-h .h2{margin-top:2px}
.bi-tabs button{display:flex;align-items:baseline;gap:8px}
.bi-tabs button small{font:500 10.5px var(--f-mono);color:var(--ink-3);letter-spacing:.06em}
.bi-tv{padding:clamp(16px,2.4vw,28px)}
.bi-tv>*{min-width:0}
.bi-tl{display:grid;gap:14px;min-width:0}
.bi-tl .law b{display:block;font:500 11px/1.4 var(--f-mono);letter-spacing:.12em;color:var(--ink-3);margin-bottom:6px}
.bi-tr{display:grid;gap:22px;min-width:0}
.bi-tr .ttl{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px 16px}
.bi-blk{display:grid;gap:10px;min-width:0}
.bi-blk>h4{margin:0;display:flex;align-items:baseline;gap:10px;font:600 15px/1.4 var(--f-sans)}
.bi-blk>h4 em{font:500 10.5px/1 var(--f-mono);font-style:normal;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-3)}
.bi-combos{display:grid;gap:0}
.bi-combos .combo{grid-template-columns:96px minmax(0,1fr);gap:6px 18px}
.bi-combos .combo>b{font:600 15px/1.5 var(--f-serif)}
.bi-combos .combo>div{display:grid;gap:8px;min-width:0}
.bi-combos .combo p{font-size:14.5px;color:var(--ink)}
@media (max-width:560px){.bi-combos .combo{grid-template-columns:minmax(0,1fr)}}
.bi-note{padding:14px 16px;border-left:3px solid var(--accent);background:var(--accent-soft);font-size:14.5px;line-height:1.7}
.bi-note b{display:block;font:500 11px/1.4 var(--f-mono);letter-spacing:.12em;color:var(--accent-2);margin-bottom:4px}
.era .dec b{white-space:nowrap}
.era .dec b u{text-decoration:none;font-size:.5em;letter-spacing:0;margin-left:2px}
.era .dec>span{font-size:14px;color:var(--ink-2);line-height:1.5}
.era .dec small{font:500 11px var(--f-mono);color:var(--ink-3);letter-spacing:.1em}
.era-b .story{font-size:15.5px;line-height:1.8;max-width:72ch}
.era-g>div>span.lbl{display:block}
.era-g .idc span,.bi-sec .idc span,.ck .idc span{min-width:0}
@media (max-width:560px){.era-g .idc span{white-space:normal;line-height:1.35}.era-g{gap:14px 10px}}
.era-g .none{font-size:13px;color:var(--ink-3)}
.bi-tells{padding:14px 16px;background:var(--paper);border:1px solid var(--line);border-radius:var(--r);display:grid;gap:8px}
.bi-lawchips{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.lawchip{color:var(--ink);display:inline-flex;gap:6px;align-items:baseline;max-width:100%;text-align:left}
.lawchip span{font-family:var(--f-sans);white-space:normal}
.lawchip:hover{border-color:var(--ink-2)}
.lawrow .lb h3{margin:0}
.lawrow .dt b{display:block;font:600 22px/1.1 var(--f-serif);color:var(--ink);letter-spacing:-.01em;margin-bottom:4px}
.lawrow .meta{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.lawrow .kv dd{line-height:1.7}
.lawrow .kv dt{padding-top:2px}
@media (max-width:640px){.lawrow .kv{grid-template-columns:minmax(0,1fr);gap:2px}.lawrow .kv dd{margin-bottom:8px}.lawrow .dt b{display:inline;margin-right:8px}}
.bi-src summary{cursor:pointer;font:500 12px var(--f-mono);color:var(--ink-3);list-style:none;display:inline-flex;gap:6px;align-items:center}
.bi-src summary::-webkit-details-marker{display:none}
.bi-src summary::before{content:"+";font-weight:600}
.bi-src[open] summary::before{content:"\\2212"}
.bi-src .srcs{margin-top:8px}
.bi-how{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0 0 8px}
.bi-how>div{padding:14px 16px;border-top:2px solid var(--ink);background:var(--paper);display:grid;gap:4px;min-width:0}
.bi-how b{font:600 15px var(--f-sans)}
.bi-how p{font-size:13.5px;color:var(--ink-2);line-height:1.6}
.bi-how i{font:500 11px var(--f-mono);font-style:normal;color:var(--ink-3);letter-spacing:.1em}
@media (max-width:760px){.bi-how{grid-template-columns:minmax(0,1fr)}}
.ckhead{position:sticky;top:calc(var(--bi-top,64px) + 8px);z-index:5;box-shadow:0 1px 0 var(--line)}
.ckhead .cnt{font:600 15px var(--f-sans);white-space:nowrap}
.ckhead .cnt em{font:500 12px var(--f-mono);font-style:normal;color:var(--ink-3);margin-left:6px}
.ckhead .mw{display:flex;align-items:center;gap:14px;flex:1 1 260px;min-width:0}
.ckhead .meter{min-width:120px}
.ckhead .ctl{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.bi-reset.arm{border-color:var(--sev);color:var(--sev);background:var(--sev-soft)}
.bi-areas{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0}
.bi-areas button{border:1px solid var(--line);background:var(--paper);padding:5px 10px;font:500 13px var(--f-sans);border-radius:2px;cursor:pointer;color:var(--ink-2)}
.bi-areas button:hover{border-color:var(--ink-2);color:var(--ink)}
.bi-areas button i{font:500 11px var(--f-mono);font-style:normal;color:var(--ink-3);margin-left:4px}
.bi-areas button.full{border-color:var(--accent);color:var(--accent-2)}
.ckg>h3 .no{font:500 12px var(--f-mono);color:var(--ink-3)}
.ckg>h3 .gc{margin-left:auto;font:500 12px var(--f-mono);color:var(--ink-3)}
.ck .how{display:block}
.myth .why{padding:0;background:none;border:0;border-radius:0;display:block}
.ck .how b,.ck .red b{font-weight:600;margin-right:6px}
.ck .how b{color:var(--ink)}
.ck .lvw{padding-top:2px}
.ck.done{background:linear-gradient(90deg,var(--accent-soft),transparent 60%)}
.ck .chips{margin-top:4px}
.bi-ckempty{padding:28px 4px;color:var(--ink-3);border-top:1px solid var(--line)}
.myth{position:relative}
.myth .mh{display:flex;justify-content:space-between;align-items:center;gap:8px}
.myth .yes{padding-left:12px;border-left:3px solid var(--accent)}
.myth .ft{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:flex-start;padding-top:8px;border-top:1px solid var(--line)}
.trend h3{margin:0}
.trend .what{font-size:14.5px}
.trend .tw{font-size:13.5px;color:var(--ink-2)}
.trend .spot{font-size:13.5px;padding:10px 12px;background:var(--paper-2);border:1px solid var(--line);border-radius:var(--r)}
.trend .spot b{display:block;font:500 10.5px/1.4 var(--f-mono);letter-spacing:.12em;color:var(--ink-3);margin-bottom:2px}
.trend .ft{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:flex-start}
.bi-sec .sec-h>.seg{display:inline-flex;flex:none;flex-wrap:nowrap}
.bi-cnt{font:500 12px var(--f-mono);color:var(--ink-3)}
.bi-end{height:clamp(48px,7vw,96px)}
`;
    document.body.appendChild(st);
    const setTop = () => { const t = document.querySelector('.top'); if (t) document.documentElement.style.setProperty('--bi-top', Math.round(t.getBoundingClientRect().height) + 'px'); };
    window.addEventListener('resize', setTop, { passive: true });
  }
  function topSync() { const t = document.querySelector('.top'); if (t) document.documentElement.style.setProperty('--bi-top', Math.round(t.getBoundingClientRect().height) + 'px'); }

  const secHead = (no, en, title, lede, right) =>
    `<div class="sec-h"><div><span class="lbl">${esc(no)} · ${esc(en)}</span><h2 class="h2">${esc(title)}</h2>${lede ? `<p class="muted">${esc(lede)}</p>` : ''}</div>${right || ''}</div>`;
  const scrollTo = (id) => {
    const t = document.getElementById(id);
    if (!t) return;
    t.scrollIntoView({ block: 'start', behavior: 'auto' });
    t.classList.remove('flash'); void t.offsetWidth; t.classList.add('flash');
  };

  // ══════════ 건물·연식 ══════════
  function lawLabel(id, laws) {
    const l = laws.find((x) => x.id === id);
    if (!l) return null;
    return { y: String(l.date || '').slice(0, 4), t: l.title };
  }

  function typePanel(t) {
    const combos = arr(t.combos);
    return `<div class="typeview panel bi-tv" role="tabpanel" id="tp-${esc(t.id)}" aria-labelledby="tb-${esc(t.id)}">
      <div class="bi-tl">
        ${A.ph(t.id, { big: true, eager: true })}
        <div class="law"><b>법 기준</b>${esc(t.law)}</div>
        ${srcFold(t.lawSrc, '법 원문')}
      </div>
      <div class="bi-tr">
        <div class="ttl"><h3 class="h2">${esc(t.name)}</h3><span>${t.code ? `<span class="bi-cnt">${esc(t.code)}</span> ` : ''}${A.conf(t.conf)}</span></div>
        ${arr(t.spot).length ? `<div class="bi-blk"><h4><em>Spot</em>겉으로 알아보기</h4>${A.txt(arr(t.spot), 'acc')}</div>` : ''}
        ${combos.length ? `<div class="bi-blk"><h4><em>Combos</em>연대별 조합</h4><div class="bi-combos">${combos.map((c) => `<div class="combo"><b>${esc(c.era)}</b><div><p>${esc(c.facade)}</p>${A.chips(c.ids)}</div></div>`).join('')}</div></div>` : ''}
        ${t.brokerNote ? `<div class="bi-note"><b>중개 메모</b>${esc(t.brokerNote)}</div>` : ''}
      </div>
    </div>`;
  }

  function renderBuilding(el) {
    css();
    const types = (A.D && A.D.types) || [];
    const eras = A.mod('eras') || [];
    const laws = A.mod('laws') || [];
    let cur = types.find((t) => t.id === A.ui.type) || types[0];
    if (cur) A.ui.type = cur.id;

    const jump = `<nav class="bi-jump" aria-label="이 화면 안 바로 가기">
      <button type="button" class="btn sm" data-bj="types"><i>01</i>건물 유형</button>
      <button type="button" class="btn sm" data-bj="eras"><i>02</i>연대별 외관</button>
      <button type="button" class="btn sm" data-bj="laws"><i>03</i>법·제도 연표</button></nav>`;

    const tabs = types.map((t) => `<button type="button" role="tab" id="tb-${esc(t.id)}" aria-controls="tp-${esc(t.id)}" data-tt="${esc(t.id)}" aria-selected="${t === cur}" tabindex="${t === cur ? 0 : -1}">${esc(t.name)}${t.code ? `<small>${esc(t.code)}</small>` : ''}</button>`).join('');

    const eraHTML = eras.map((e, i) => {
      const cols = [['외벽', 'Facade', e.facade], ['실내', 'Interior', e.interior], ['창호', 'Window', e.window], ['지붕·옥상', 'Roof', e.roof]];
      const lc = arr(e.laws).map((id) => { const l = lawLabel(id, laws); return l ? `<button type="button" class="lawchip" data-law="${esc(id)}">${esc(l.y)}<span>${esc(l.t)}</span></button>` : ''; }).join('');
      return `<article class="era" id="era-${i}">
        <div class="dec"><small>ERA ${pad(i + 1)}</small><b>${decHTML(e.decade)}</b><span>${esc(e.label)}</span></div>
        <div class="era-b">
          <p class="story">${esc(e.story)}</p>
          <div class="era-g">${cols.map(([k, en, ids]) => `<div><span class="lbl">${esc(en)} · ${esc(k)}</span>${arr(ids).length ? A.chips(arr(ids)) : '<span class="none">따로 없음</span>'}</div>`).join('')}</div>
          ${arr(e.tells).length ? `<div class="bi-tells"><span class="lbl">이 연대를 알아보는 표시</span>${A.txt(arr(e.tells))}</div>` : ''}
          ${lc ? `<div class="bi-lawchips"><span class="lbl">관련 법·제도</span>${lc}</div>` : ''}
        </div>
      </article>`;
    }).join('');

    // 「날짜 순으로」라 적었으니 자료 순서와 관계없이 날짜로 줄 세움
    const lawHTML = laws.slice().sort((a, b) => String(a.date || '').localeCompare(String(b.date || ''))).map((l) => {
      const d = String(l.date || '');
      const kv = [['무엇이 바뀌었나', l.what], ['왜', l.why], ['건물에 남은 흔적', l.impact], ['현장에서 읽기', l.read]].filter((x) => x[1]);
      return `<article class="lawrow" id="${esc(l.id)}">
        <div class="dt"><b>${esc(d.slice(0, 4))}</b>${esc(d.slice(5))}</div>
        <div class="lb">
          <h3 class="h3">${esc(l.title)}</h3>
          <dl class="kv">${kv.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
          <div class="meta">${A.conf(l.conf)}${srcFold(l.src)}</div>
        </div>
      </article>`;
    }).join('');

    el.innerHTML = `${A.head({ lbl: 'BUILDING · ERA', title: '건물 유형과 연식 읽기', lede: '겉모습만 보고 이 건물이 어떤 유형인지, 언제쯤 지었는지 짐작하는 연습. 유형별 법 기준과 생김새, 연대마다 많이 쓴 마감, 그 꼴을 만든 법·제도 변화를 차례로 본다.', right: jump })}
      <section id="types" class="wrap sec bi-sec" aria-labelledby="h-types">
        ${secHead('01', 'TYPES', '건물 유형', '다가구·다세대·근생 등 이름마다 법이 정한 선이 다르다. 같은 동네 빌라라도 등기 한 장인지, 호수마다 나뉘는지가 중개를 가른다.').replace('<h2 class="h2">', '<h2 class="h2" id="h-types">')}
        <div class="tabs bi-tabs" role="tablist" aria-label="건물 유형">${tabs}</div>
        <div id="bi-tp">${cur ? typePanel(cur) : '<div class="empty">유형 자료가 없습니다.</div>'}</div>
      </section>
      <section id="eras" class="wrap sec bi-sec" aria-labelledby="h-eras">
        ${secHead('02', 'ERAS', '연대별 외관', '마감 조합은 지은 해를 꽤 정확히 말해 준다. 외벽·창·지붕 세 곳을 맞춰 보면 대장 보기 전에 연식을 짐작할 수 있다.').replace('<h2 class="h2">', '<h2 class="h2" id="h-eras">')}
        <div class="bi-eras">${eraHTML || '<div class="empty">연대 자료가 없습니다.</div>'}</div>
      </section>
      <section id="laws" class="wrap sec bi-sec" aria-labelledby="h-laws">
        ${secHead('03', 'LAWS', '법·제도 연표', '건물 꼴이 바뀐 데에는 늘 법이 있었다. 날짜 순으로 무엇이 바뀌었고 현장에서 어떻게 보이는지.', `<span class="bi-cnt">${laws.length}건</span>`).replace('<h2 class="h2">', '<h2 class="h2" id="h-laws">')}
        <div class="bi-laws">${lawHTML || '<div class="empty">법 자료가 없습니다.</div>'}</div>
      </section>
      <div class="bi-end"></div>`;

    const tl = el.querySelector('.bi-tabs');
    const box = el.querySelector('#bi-tp');
    function pick(id, focus) {
      const t = types.find((x) => x.id === id);
      if (!t || t === cur) return;
      cur = t; A.ui.type = id;
      tl.querySelectorAll('[role=tab]').forEach((b) => { const on = b.dataset.tt === id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); if (on) { try { b.scrollIntoView({ inline: 'nearest', block: 'nearest' }); } catch (e) { /* */ } } });
      box.innerHTML = typePanel(t);
    }
    tl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-tt]'); if (b) pick(b.dataset.tt); });
    tl.addEventListener('keydown', (ev) => {
      const k = ev.key; if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(k)) return;
      ev.preventDefault();
      let i = types.indexOf(cur);
      i = k === 'Home' ? 0 : k === 'End' ? types.length - 1 : (i + (k === 'ArrowRight' ? 1 : -1) + types.length) % types.length;
      pick(types[i].id, true);
    });
    el.addEventListener('click', (ev) => {
      const lc = ev.target.closest('[data-law]'); if (lc) { scrollTo(lc.dataset.law); return; }
      const bj = ev.target.closest('[data-bj]'); if (bj) { const t = document.getElementById(bj.dataset.bj); if (t) t.scrollIntoView({ block: 'start' }); }
    });
  }

  // ══════════ 임장 ══════════
  const AREAS = ['외벽', '옥상', '창호', '계단·공용부', '필로티·주차', '세대 내부', '욕실·주방', '지하·설비'];
  const LV = ['전체', '심각', '주의', '확인'];

  function renderImjang(el) {
    css(); topSync();
    const list = A.mod('checklist') || [];
    const myths = A.mod('myths') || [];
    const trends = A.mod('trends') || [];
    if (!A.S.check || typeof A.S.check !== 'object') A.S.check = {};
    // 체크 열쇠 = 자리+항목 이름(「몇 번째」로 두면 자료에 항목이 하나 끼는 순간 엉뚱한 줄에 체크가 붙음)
    const ck = (i) => 'k:' + ((list[i] || {}).area || '') + '|' + ((list[i] || {}).item || '');
    { let moved = false; Object.keys(A.S.check).forEach((k) => { if (!/^\d+$/.test(k)) return; if (list[k]) A.S.check[ck(k)] = 1; delete A.S.check[k]; moved = true; }); if (moved) A.save(); }
    const st = A.ui.imjang || (A.ui.imjang = { lv: '전체', tr: '전체' });

    const areas = AREAS.slice();
    list.forEach((c) => { if (c.area && !areas.includes(c.area)) areas.push(c.area); });
    const groups = areas.map((a) => ({ a, items: list.map((c, i) => ({ c, i })).filter((x) => (x.c.area || '') === a) })).filter((g) => g.items.length);
    const noArea = list.map((c, i) => ({ c, i })).filter((x) => !x.c.area);
    if (noArea.length) groups.push({ a: '기타', items: noArea });

    const ckItem = ({ c, i }) => {
      const on = !!A.S.check[ck(i)];
      return `<div class="ck${on ? ' done' : ''}" data-lv="${esc(c.level)}" data-i="${i}">
        <input type="checkbox" id="ck-${i}" data-ck="${i}"${on ? ' checked' : ''}>
        <div class="cbd"><label for="ck-${i}">${esc(c.item)}</label>
          ${c.how ? `<p class="how"><b>보는 법</b>${esc(c.how)}</p>` : ''}
          ${c.red ? `<p class="red"><b>이러면 위험</b>${esc(c.red)}</p>` : ''}
          ${A.chips(arr(c.ids))}</div>
        <div class="lvw">${A.lv(c.level)}</div>
      </div>`;
    };
    const ckHTML = groups.map((g, gi) => `<section class="ckg" id="ckg-${gi}" data-g="${gi}">
      <h3 class="h3"><span class="no">${pad(gi + 1)}</span>${esc(g.a)}<span class="gc" data-gc="${gi}"></span></h3>
      ${g.items.map(ckItem).join('')}
      <p class="bi-ckempty" hidden>이 칸엔 고른 단계 항목이 없습니다.</p>
    </section>`).join('');

    const myHTML = myths.map((m, i) => `<article class="myth panel">
      <div class="mh"><span class="lbl">오해 ${pad(i + 1)}</span>${A.conf(m.conf)}</div>
      <p class="no">${esc(m.myth)}</p>
      <p class="yes">${esc(m.truth)}</p>
      ${m.why ? `<p class="why">${esc(m.why)}</p>` : ''}
      ${A.chips(arr(m.ids))}
      ${srcList(m.src) ? `<div class="ft">${srcFold(m.src)}</div>` : ''}
    </article>`).join('');

    const trHTML = trends.map((t) => `<article class="trend panel" data-area="${esc(t.area)}">
      <div class="th"><span class="lbl">${esc(t.area)} · ${esc(String(t.id || '').replace(/^tr-/, 'TR '))}</span>${A.conf(t.conf)}</div>
      <h3 class="h3">${esc(t.name)}</h3>
      ${t.what ? `<p class="what">${esc(t.what)}</p>` : ''}
      ${t.why ? `<p class="tw">${esc(t.why)}</p>` : ''}
      ${t.spot ? `<div class="spot"><b>겉으로 알아보기</b>${arr(t.spot).map(esc).join(' ')}</div>` : ''}
      ${A.chips(arr(t.ids))}
      ${srcList(t.src) ? `<div class="ft">${srcFold(t.src)}</div>` : ''}
    </article>`).join('');
    const trAreas = ['전체'].concat(Array.from(new Set(trends.map((t) => t.area).filter(Boolean))));

    el.innerHTML = `${A.head({ lbl: 'SITE VISIT', title: '임장 체크리스트', lede: '현장에서 위에서 아래로, 밖에서 안으로 훑는 순서. 칸마다 보는 법과 위험 신호가 있고, 체크한 것은 이 기기에 남는다.' })}
      <div class="wrap">
        <div class="bi-how">
          <div><i>STEP 1</i><b>밖에서 한 바퀴</b><p>외벽·옥상·창호를 먼저. 길 건너에서 전체 꼴과 금·물 자국을 본다.</p></div>
          <div><i>STEP 2</i><b>공용부를 지나</b><p>계단·필로티·주차장. 천장 얼룩, 녹물, 덧댄 흔적을 찾는다.</p></div>
          <div><i>STEP 3</i><b>세대 안과 설비</b><p>방·욕실·주방, 지하와 계량기. 「심각」은 사진으로 남기고 집주인에게 묻는다.</p></div>
        </div>
      </div>
      <section class="wrap sec" id="check" style="padding-top:20px">
        <div class="ckhead panel">
          <div class="mw"><span class="cnt" id="bi-cnt"></span><div class="meter" role="progressbar" aria-label="체크한 항목" aria-valuemin="0" aria-valuemax="${list.length}" id="bi-meter"><i></i></div></div>
          <div class="ctl">
            <div class="seg" role="group" aria-label="위험 단계로 거르기" id="bi-lv">${LV.map((l) => `<button type="button" data-lv="${l}" aria-pressed="${st.lv === l}">${l}</button>`).join('')}</div>
            <button type="button" class="btn sm ghost bi-reset" id="bi-reset">체크 모두 지우기</button>
          </div>
        </div>
        <div class="bi-areas" aria-label="칸으로 바로 가기">${groups.map((g, gi) => `<button type="button" data-ga="${gi}">${esc(g.a)}<i data-gn="${gi}"></i></button>`).join('')}</div>
        <div id="bi-ck">${ckHTML || '<div class="empty">체크리스트 자료가 없습니다.</div>'}</div>
      </section>
      <section id="myths" class="wrap sec bi-sec">
        ${secHead('02', 'MYTHS', '흔한 오해 바로잡기', '현장에서 자주 듣지만 틀리거나 반만 맞는 말. 줄 그은 말이 오해, 그 아래가 바른 설명이다.', `<span class="bi-cnt">${myths.length}개</span>`)}
        <div class="myths">${myHTML}</div>
      </section>
      <section id="trends" class="wrap sec bi-sec">
        ${secHead('03', 'TRENDS', '요즘 유행', '최근 신축·리모델링에서 자주 보이는 마감. 이게 보이면 근래 손댄 건물이다.', `<div class="seg" role="group" aria-label="외장·내장 거르기" id="bi-tr">${trAreas.map((a) => `<button type="button" data-ta="${esc(a)}" aria-pressed="${st.tr === a}">${esc(a)}</button>`).join('')}</div>`)}
        <div class="trends" id="bi-trs">${trHTML}</div>
      </section>
      <div class="bi-end"></div>`;

    const $ = (s) => el.querySelector(s);
    function count() {
      const done = list.reduce((n, _, i) => n + (A.S.check[ck(i)] ? 1 : 0), 0);
      $('#bi-cnt').innerHTML = `${done} / ${list.length}<em>${list.length ? Math.round((done / list.length) * 100) : 0}%</em>`;
      $('#bi-meter i').style.width = (list.length ? (done / list.length) * 100 : 0) + '%';
      $('#bi-meter').setAttribute('aria-valuenow', done);
      groups.forEach((g, gi) => {
        const d = g.items.filter((x) => A.S.check[ck(x.i)]).length;
        const t = `${d}/${g.items.length}`;
        const a = el.querySelector(`[data-gc="${gi}"]`); if (a) a.textContent = t;
        const b = el.querySelector(`[data-gn="${gi}"]`); if (b) b.textContent = t;
        const ga = el.querySelector(`[data-ga="${gi}"]`); if (ga) ga.classList.toggle('full', d === g.items.length);
      });
    }
    function filterLv() {
      el.querySelectorAll('#bi-ck .ck').forEach((r) => { r.hidden = st.lv !== '전체' && r.dataset.lv !== st.lv; });
      el.querySelectorAll('#bi-ck .ckg').forEach((g) => { const any = g.querySelector('.ck:not([hidden])'); g.querySelector('.bi-ckempty').hidden = !!any; });
      el.querySelectorAll('#bi-lv button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lv === st.lv));
    }
    function filterTr() {
      el.querySelectorAll('#bi-trs .trend').forEach((c) => { c.hidden = st.tr !== '전체' && c.dataset.area !== st.tr; });
      el.querySelectorAll('#bi-tr button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ta === st.tr));
    }
    count(); filterLv(); filterTr();

    el.addEventListener('change', (ev) => {
      const c = ev.target.closest('[data-ck]'); if (!c) return;
      const i = c.dataset.ck;
      if (c.checked) A.S.check[ck(i)] = 1; else delete A.S.check[ck(i)];
      const row = c.closest('.ck'); if (row) row.classList.toggle('done', c.checked);
      A.save(); count();
    });
    const rb = $('#bi-reset');
    let armT = null;
    const disarm = () => { clearTimeout(armT); armT = null; rb.classList.remove('arm'); rb.textContent = '체크 모두 지우기'; };
    el.addEventListener('click', (ev) => {
      const l = ev.target.closest('#bi-lv [data-lv]'); if (l) { st.lv = l.dataset.lv; filterLv(); return; }
      const t = ev.target.closest('#bi-tr [data-ta]'); if (t) { st.tr = t.dataset.ta; filterTr(); return; }
      // 위에 붙는 진행판(.ckhead) 밑으로 칸 제목이 숨지 않게, 진행판 아래끝 + 12px 에 제목을 맞춘다
      const ga = ev.target.closest('[data-ga]'); if (ga) { const g = document.getElementById('ckg-' + ga.dataset.ga); if (g) { const hd = el.querySelector('.ckhead'); const off = hd ? (parseFloat(getComputedStyle(hd).top) || 0) + hd.getBoundingClientRect().height + 12 : 120; window.scrollTo({ top: Math.max(0, window.scrollY + (g.querySelector('h3') || g).getBoundingClientRect().top - off), behavior: 'auto' }); } return; }
      if (ev.target.closest('#bi-reset')) {
        if (!armT) { rb.classList.add('arm'); rb.textContent = '한 번 더 누르면 지워집니다'; armT = setTimeout(disarm, 4000); return; }
        disarm();
        A.S.check = {}; A.save();
        el.querySelectorAll('[data-ck]').forEach((x) => { x.checked = false; const r = x.closest('.ck'); if (r) r.classList.remove('done'); });
        count();
      }
    });
  }

  A.views.building = { render: renderBuilding };
  A.views.imjang = { render: renderImjang };
})();
