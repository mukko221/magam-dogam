/* 화면 A — 처음(home) · 도감(dogam) · 사진 판독(read) */
(function () {
  'use strict';
  const A = window.APP, D = A.D, esc = A.esc;
  const hasPh = (id) => A.pics(id).length > 0;
  const withPhoto = D.entries.filter((e) => hasPh(e.id));
  const st = D.meta.stats || {};
  const count = (k) => (A.mod(k) || []).length;

  // ───────────────── 처음 ─────────────────
  function boardPicks() {
    const out = [], used = new Set();
    for (const g of D.groups) {
      const c = withPhoto.filter((e) => e.group === g.code);
      const ex = c.find((e) => (A.pics(e.id)[0] || {}).fit === 'exact') || c[0];
      if (ex) { out.push(ex); used.add(ex.id); }
    }
    for (const e of withPhoto) { if (out.length >= 12) break; if (!used.has(e.id)) { out.push(e); used.add(e.id); } }
    return out.slice(0, 12);
  }
  function tile(e, i) {
    const p = A.pics(e.id)[0];
    return `<button type="button" class="tile" data-open="${esc(e.id)}" style="--i:${i}" aria-label="${esc(e.name)} 자세히">${p ? `<img src="${esc(p.t)}" alt="" width="640" height="480" ${i < 4 ? '' : 'loading="lazy"'} decoding="async">` : ''}<span class="tl"><em>${esc(e.code)}</em><b>${esc(e.name)}</b></span></button>`;
  }
  function readTeaser() {
    const r = (D.reads || [])[0]; if (!r) return '';
    const p = A.pics(r.id)[0]; if (!p) return '';
    return `<section class="wrap sec"><div class="sec-h"><div><span class="lbl">Photo reading · 사진 판독</span><h2 class="h2">한 장의 사진에 마감재가 몇 가지일까</h2><p class="muted">실제 건물 사진에 번호를 찍어 두었습니다. 번호를 누르기 전에 무엇인지 먼저 말해 보세요.</p></div><a class="btn" href="#read">판독 연습 ${(D.reads || []).length}장 →</a></div>
      <div class="reader"><div class="rimg"><img src="${esc(p.f)}" alt="${esc(r.title)}" width="1400" height="1050" loading="lazy" decoding="async">${(r.spots || []).map((s, i) => `<span class="dot" style="left:${s.x * 100}%;top:${s.y * 100}%" aria-hidden="true">${i + 1}</span>`).join('')}</div>
      <div class="rlist">${(r.spots || []).map((s, i) => `<div class="ritem" style="cursor:default"><span class="rn">${i + 1}</span><span style="min-width:0"><b><span class="hide">${esc(s.label)}</span></b><p>판독 화면에서 정답을 확인하세요</p></span></div>`).join('')}<a class="btn pri" href="#read" style="justify-self:start">정답 맞혀 보기</a></div></div></section>`;
  }
  /* 처음 칸 → 돌 이름 사전 띠(사전이 비면 안 보임) */
  function stoneBand() {
    const ss = D.stones || [];
    if (!ss.length) return '';
    const star = ['해랑화', '고흥석', '탄블랙', '빙화록', '블랑코 머핀'].filter((n) => ss.some((x) => x.name === n));
    const names = star.concat(ss.map((x) => x.name).filter((n) => !star.includes(n))).slice(0, 3);
    /* 큰 글에 나온 돌을 먼저 · 나머지는 산지마다 하나씩 돌아가며 6개 · 돌 아닌 것(인조·기타)은 뺌 — 색 칸은 평평하게 */
    const by = new Map(); ss.forEach((x) => { if (!by.has(x.from)) by.set(x.from, []); by.get(x.from).push(x); });
    const real = (x) => x && !['인조', '기타'].includes(x.rock);
    const pick = star.map((n) => ss.find((x) => x.name === n)).filter(real).slice(0, 6);
    for (let k = 0; pick.length < 6 && k < ss.length; k++) for (const xs of by.values()) { if (real(xs[k]) && !pick.includes(xs[k]) && pick.length < 6) pick.push(xs[k]); }
    return `<section class="wrap sec"><a class="panel snb" href="#stones"><span class="snb-t"><span class="lbl">Stone names · 돌 이름 사전</span><b class="h3">${esc(names.join(' · '))} — 이 이름들, 무슨 돌일까</b><span class="muted" style="font-size:14.5px">현장에서 듣는 돌 상품 이름을 산지·돌 종류·헷갈리는 이름까지 풀어 둔 사전. 한자·G번호·초성으로도 찾습니다.</span></span><span class="snb-sw" aria-hidden="true">${pick.map((x) => `<span><i style="background:${esc(A.stoneColor(x))}"></i><small>${esc(x.name)}</small></span>`).join('')}</span><span class="snb-go">돌 이름 사전 ${ss.length}개 →</span></a></section>`;
  }
  A.views.home = {
    render(el) {
      const picks = boardPicks();
      /* 지금 자료에 있는 항목만 셈 — 머리줄 익힘 수와 같게(지워진 id·이상한 값 빼고) */
      const mv = D.entries.map((e) => A.S.m[e.id]), known = mv.filter((v) => v === 3).length, mid = mv.filter((v) => v === 2).length, no = mv.filter((v) => v === 1).length;
      const day = Math.floor(Date.now() / 864e5);
      const today = withPhoto.length ? withPhoto[day % withPhoto.length] : D.entries[0];
      const myths = (A.mod('myths') || []).slice(0, 3);
      const trends = (A.mod('trends') || []).filter((t) => t.area === '외장').slice(0, 2).concat((A.mod('trends') || []).filter((t) => t.area === '내장').slice(0, 1));
      const grp = (area) => D.groups.filter((g) => g.area === area).map((g) => {
        const es = D.entries.filter((e) => e.group === g.code);
        const pe = es.find((e) => hasPh(e.id));
        return `<button type="button" class="gt" data-grp="${esc(g.code)}" style="--sw:${esc(g.color)}"><span class="gimg">${pe ? `<img src="${esc(A.pics(pe.id)[0].t)}" alt="" width="64" height="64" loading="lazy" decoding="async">` : ''}<i></i></span><span style="min-width:0"><span class="lbl">${esc(g.code)} · ${es.length}가지</span><b>${esc(g.name)}</b><small>${esc(g.desc)}</small></span></button>`;
      }).join('');
      el.innerHTML = `
      <section class="wrap hero">
        <div class="hero-t">
          <span class="lbl">청주 다가구 중개 · 마감재 공부 도감 · ${esc(D.meta.date || '')}</span>
          <h1 class="d1">외벽을 보면,<br>건물이 읽힌다.</h1>
          <p class="lede">포천석과 사비석, 진짜 벽돌과 벽돌 타일, 강마루와 장판. 외장·내장 마감재 ${D.entries.length}가지를 사진으로 보고, 헷갈리는 짝을 나란히 가르고, 퀴즈로 굳힙니다. 임장에서 바로 쓰는 체크리스트와 현장 말까지 한 곳에.</p>
          <div class="row"><a class="btn pri" href="#dogam">도감 펼치기</a><a class="btn" href="#read">사진 판독 연습</a><a class="btn" href="#imjang">임장 체크리스트</a></div>
          <p class="faint" style="font-size:13px">어디서든 <kbd class="k">/</kbd> 키로 찾기 · 초성도 됩니다 (ㅍㅊㅅ → 포천석)</p>
        </div>
        <div class="board" aria-label="견본판"><div class="board-h"><span class="lbl">Sample board · 견본판</span><span class="lbl">눌러서 자세히</span></div>${picks.map(tile).join('')}</div>
      </section>
      <section class="wrap"><div class="stats">
        <div class="stat"><b>${D.entries.length}</b><span>마감재 항목</span></div>
        <div class="stat"><b>${(D.credits || []).length}</b><span>사진</span></div>
        <div class="stat"><b>${count('pairs')}</b><span>헷갈리는 짝</span></div>
        <div class="stat"><b>${count('quiz')}</b><span>퀴즈 문제</span></div>
        <div class="stat"><b>${count('checklist')}</b><span>임장 확인 항목</span></div>
        <div class="stat"><b>${st.srcPlaces != null ? st.srcPlaces : st.srcs || 0}</b><span>${st.srcPlaces != null ? '자료 출처(곳)' : '출처 링크'}</span></div>
      </div></section>
      <section class="wrap sec"><div class="sec-h"><div><span class="lbl">How to study · 공부하는 법</span><h2 class="h2">보고 → 가르고 → 굳힌다</h2></div>${known + mid + no ? `<p class="muted" style="font-size:14px">내 표시 · 앎 <b>${known}</b> · 헷갈림 <b>${mid}</b> · 모름 <b>${no}</b></p>` : ''}</div>
        <div class="how">
          <div class="panel"><span class="num">1</span><b class="h3">보기</b><p class="muted">도감에서 사진과 「현장에서 알아보는 법」부터 봅니다. 모르는 건 「모름」을 눌러 두면 나중에 모아서 다시 볼 수 있습니다.</p><a class="btn sm" href="#dogam" style="justify-self:start">도감</a></div>
          <div class="panel"><span class="num">2</span><b class="h3">가르기</b><p class="muted">포천석과 거창석처럼 헷갈리는 짝을 「가리고 맞히기」로 가릅니다. 실제 건물 사진에 찍힌 번호도 맞혀 보세요.</p><a class="btn sm" href="#gari" style="justify-self:start">가리기</a></div>
          <div class="panel"><span class="num">3</span><b class="h3">굳히기</b><p class="muted">사진 카드와 퀴즈로 굳히고, 틀린 것은 오답 노트에서 다시. 마지막은 임장 체크리스트를 들고 현장으로.</p><a class="btn sm" href="#study" style="justify-self:start">공부</a></div>
        </div></section>
      <section class="wrap sec"><div class="sec-h"><div><span class="lbl">14 groups · 갈래</span><h2 class="h2">겉에 붙는 것, 안에 붙는 것</h2><p class="muted">외장 ${D.groups.filter((g) => g.area === '외장').length}갈래 · 내장 ${D.groups.filter((g) => g.area === '내장').length}갈래. 누르면 그 갈래만 모아 보여 줍니다.</p></div></div>
        <span class="lbl" style="display:block;margin-bottom:10px">외장 — 외벽 · 지붕 · 창호</span><div class="gmap">${grp('외장')}</div>
        <span class="lbl" style="display:block;margin:22px 0 10px">내장 — 바닥 · 벽 · 천장 · 욕실 · 문</span><div class="gmap">${grp('내장')}</div></section>
      ${stoneBand()}
      ${readTeaser()}
      ${today ? `<section class="wrap sec"><div class="sec-h"><div><span class="lbl">Today · 오늘의 카드</span><h2 class="h2">오늘 하나만 익힌다면</h2></div></div>
        <div class="panel today">${A.ph(today.id)}<div><span class="lbl">${esc(today.code)} · ${esc((A.group(today.group) || {}).name)}</span><h3 class="h2">${esc(today.name)}</h3><p class="muted">${esc(today.line)}</p>${today.study ? `<div class="study"><span class="lbl">한 줄 암기</span><b class="serif">${esc(today.study)}</b></div>` : ''}<div class="row" style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn pri" data-open="${esc(today.id)}">자세히 보기</button><a class="btn" href="#study">사진 카드로 공부</a></div></div></div></section>` : ''}
      <section class="wrap sec"><div class="two">
        <div class="panel" style="padding:22px;display:grid;gap:14px;align-content:start"><span class="lbl">Myth · 흔한 오해</span><h3 class="h3">이렇게 알고 있었다면</h3>${myths.map((x) => `<div style="display:grid;gap:4px;padding-top:12px;border-top:1px solid var(--line)"><p class="faint" style="text-decoration:line-through;text-decoration-color:var(--sev)">${esc(x.myth)}</p><b style="font-weight:600">${esc(x.truth)}</b></div>`).join('')}<button type="button" class="btn sm" data-anchor="imjang:myths" style="justify-self:start">오해 ${count('myths')}개 모두 보기</button></div>
        <div class="panel" style="padding:22px;display:grid;gap:14px;align-content:start"><span class="lbl">Trend · 요즘 유행</span><h3 class="h3">요즘 새 건물에 많이 보이는 것</h3>${trends.map((x) => `<div style="display:grid;gap:4px;padding-top:12px;border-top:1px solid var(--line)"><b style="font-weight:600">${esc(x.name)}</b><p class="muted" style="font-size:14px">${esc(x.what)}</p></div>`).join('')}<button type="button" class="btn sm" data-anchor="imjang:trends" style="justify-self:start">유행 ${count('trends')}가지 모두 보기</button></div>
      </div></section>`;
      el.querySelectorAll('[data-grp]').forEach((b) => b.addEventListener('click', () => { A.ui.dogam = Object.assign(A.ui.dogam || {}, { area: '', g: b.dataset.grp, q: '' }); A.go('dogam'); }));
      el.querySelectorAll('[data-anchor]').forEach((b) => b.addEventListener('click', () => { const [v, id] = b.dataset.anchor.split(':'); A.goAnchor(v, id); }));
    },
  };

  // ───────────────── 도감 ─────────────────
  const FIRES = ['불연', '준불연', '난연', '가연', '해당 없음'].filter((f) => D.entries.some((e) => e.fire === f));
  const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, '');
  function filtered(s) {
    let r = D.entries.slice();
    if (s.area) r = r.filter((e) => e.area === s.area);
    if (s.g) r = r.filter((e) => e.group === s.g);
    if (s.fire) r = r.filter((e) => e.fire === s.fire);
    if (s.mk) r = r.filter((e) => (s.mk === '0' ? !A.S.m[e.id] : String(A.S.m[e.id] || '') === s.mk));
    if (s.ph) r = r.filter((e) => hasPh(e.id));
    if (s.q) {
      const n = norm(s.q), isCho = /^[ㄱ-ㅎ]+$/.test(n);
      r = r.filter((e) => { const nm = [e.name, (e.aka || []).join(' ')].join(' '); return isCho ? norm(A.cho(nm)).includes(n) : norm([nm, e.en, e.line, (e.look || []).join(' ')].join(' ')).includes(n); });
    }
    if (s.sort === 'name') r.sort((a, b) => a.name.localeCompare(b.name, 'ko'));
    else if (s.sort === 'hi') r.sort((a, b) => (b.price || 0) - (a.price || 0));
    else if (s.sort === 'lo') r.sort((a, b) => (a.price || 9) - (b.price || 9));
    return r;
  }
  /* 도감 찾기 → 돌 이름 사전에 맞는 이름이 있으면 결과 위에 한 줄(해랑화처럼 도감 항목이 아닌 상품 이름) */
  function stoneLine(q) {
    if (!q || !A.stoneHits) return '';
    const h = A.stoneHits(q);
    if (!h.length) return '';
    /* 줄 = 이름·다른 이름이 맞는 것만 · 누르면 가는 사전 화면은 산지·종류·색·생김새 낱말까지 찾음 → 단추엔 그 화면에 뜰 수를 */
    const all = A.stoneHits(q, { loose: true }).length;
    return `<div class="snl"><span class="lbl">돌 이름 사전에서 · 이름 맞음 ${h.length}</span><div class="chips">${h.slice(0, 6).map((r) => A.chip(r.id)).join('')}<button type="button" class="chip" data-snq="${esc(q)}">${all > 6 || all !== h.length ? `사전에서 ${all}개 모두` : '사전에서 보기'} →</button></div></div>`;
  }
  function seg(name, opts, val) {
    return `<div class="seg" role="group" data-seg="${name}">${opts.map(([v, l]) => `<button type="button" data-v="${esc(v)}" aria-pressed="${String(val) === String(v)}">${esc(l)}</button>`).join('')}</div>`;
  }
  function results(s) {
    const r = filtered(s);
    A.setList(r.map((e) => e.id));
    const n = `<span class="count">${r.length}가지</span>`;
    if (!r.length) return { n, html: `<div class="panel empty">조건에 맞는 마감재가 없습니다. 거르기를 하나씩 풀어 보세요.</div>` };
    if (A.S.view === 'table') {
      return { n, html: `<div class="tscroll"><table class="tbl"><thead><tr><th>사진</th><th>코드</th><th>이름</th><th>한 줄</th><th>불</th><th>값</th><th>수명·관리</th><th>자료</th></tr></thead><tbody>${r.map((e) => { const t = A.thumb(e.id); return `<tr class="rowlink" data-open="${esc(e.id)}"><td style="min-width:72px">${t ? `<img class="th56" src="${esc(t)}" alt="" width="56" height="42" loading="lazy">` : `<span class="th56" style="display:block;background:${esc(A.swatch(e.id))}"></span>`}</td><td class="mono" style="min-width:70px;font-size:12px">${esc(e.code)}</td><td class="nm"><button type="button" class="idc plain" style="border:0;padding:0;font:600 14.5px var(--f-sans);color:var(--ink);cursor:pointer;background:none" data-open="${esc(e.id)}">${esc(e.name)}</button><div class="en">${esc(e.en)}</div></td><td style="min-width:240px">${esc(e.line)}</td><td>${A.fire(e.fire)}</td><td style="min-width:90px">${A.price(e.price)}</td><td style="min-width:200px;font-size:13px;color:var(--ink-2)">${esc(e.life)}</td><td>${A.conf(e.conf)}</td></tr>`; }).join('')}</tbody></table></div>` };
    }
    if (!s.sort && !s.q) {
      const gs = D.groups.filter((g) => r.some((e) => e.group === g.code));
      return { n, html: gs.map((g) => { const es = r.filter((e) => e.group === g.code); return `<section class="gsec"><div class="ghead"><i style="background:${esc(g.color)}"></i><span class="lbl">${esc(g.code)} · ${esc(g.area)}</span><h2 class="h3">${esc(g.name)}</h2><span class="faint" style="font-size:13px">${esc(g.desc)}</span><span class="count" style="margin-left:auto">${es.length}</span></div><div class="grid">${es.map(A.card).join('')}</div></section>`; }).join('') };
    }
    return { n, html: `<div class="grid">${r.map(A.card).join('')}</div>` };
  }
  A.views.dogam = {
    render(el) {
      const s = (A.ui.dogam = Object.assign({ area: '', g: '', fire: '', mk: '', sort: '', q: '', ph: false }, A.ui.dogam || {}));
      const gchips = () => `<div class="chips" data-gchips><button type="button" class="chip" data-g="" aria-pressed="${!s.g}">전체</button>${D.groups.filter((g) => !s.area || g.area === s.area).map((g) => `<button type="button" class="chip" data-g="${esc(g.code)}" aria-pressed="${s.g === g.code}"><span class="sw" style="background:${esc(g.color)}"></span>${esc(g.name)}<span class="n">${D.entries.filter((e) => e.group === g.code).length}</span></button>`).join('')}</div>`;
      el.innerHTML = `${A.head({ lbl: `Field guide · ${D.entries.length}`, title: '마감재 도감', lede: '사진 → 겉모습 → 현장에서 알아보는 법 → 헷갈리는 것과 가르기 순서로 보세요. 카드를 누르면 자세히, 서랍 안에서 ← → 키로 넘깁니다.' })}
      <div class="wrap">
        <div class="panel filters">
          <div class="frow"><span class="lbl">찾기</span><label class="sr" for="dq">도감 안에서 찾기</label><input id="dq" class="sel" style="flex:1;min-width:0;max-width:320px;padding:0 12px" type="search" placeholder="이름·초성·겉모습 낱말 (예: 줄눈, 물결)" value="${esc(s.q)}" autocomplete="off"><span style="flex:1"></span><span data-n></span></div>
          <div class="frow"><span class="lbl">구역</span>${seg('area', [['', '전체'], ['외장', '외장'], ['내장', '내장']], s.area)}<span class="lbl" style="margin-left:6px">불</span>${seg('fire', [['', '전체'], ...FIRES.map((f) => [f, f === '해당 없음' ? '제품마다' : f])], s.fire)}</div>
          <div class="frow"><span class="lbl">갈래</span><div data-gwrap style="min-width:0;flex:1">${gchips()}</div></div>
          <div class="frow"><span class="lbl">익힘</span>${seg('mk', [['', '전체'], ['1', '모름'], ['2', '헷갈림'], ['3', '앎'], ['0', '표시 안 함']], s.mk)}<label class="chip" style="gap:8px"><input type="checkbox" id="dph" ${s.ph ? 'checked' : ''} style="accent-color:var(--accent)">사진 있는 것만</label>
            <span style="flex:1"></span><label class="sr" for="dsort">정렬</label><select id="dsort" class="sel"><option value="">갈래 순</option><option value="name">이름 순</option><option value="hi">값 높은 순</option><option value="lo">값 낮은 순</option></select>${seg('view', [['card', '카드'], ['table', '표']], A.S.view || 'card')}</div>
        </div>
        <div data-res></div>
      </div>`;
      const res = el.querySelector('[data-res]'), nEl = el.querySelector('[data-n]');
      el.querySelector('#dsort').value = s.sort;
      const draw = () => { const o = results(s); res.innerHTML = stoneLine(s.q) + o.html; nEl.innerHTML = o.n; };
      draw();
      el.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-seg] [data-v]');
        if (b) {
          const k = b.closest('[data-seg]').dataset.seg, v = b.dataset.v;
          if (k === 'view') { A.S.view = v; A.save(); } else { s[k] = v; if (k === 'area' && s.g && (A.group(s.g) || {}).area !== v && v) s.g = ''; }
          b.closest('[data-seg]').querySelectorAll('[data-v]').forEach((x) => x.setAttribute('aria-pressed', x === b));
          if (k === 'area') el.querySelector('[data-gwrap]').innerHTML = gchips();
          draw(); return;
        }
        const g = ev.target.closest('[data-gchips] [data-g]');
        if (g) { s.g = g.dataset.g; el.querySelectorAll('[data-gchips] [data-g]').forEach((x) => x.setAttribute('aria-pressed', x === g)); draw(); }
      });
      let tm;
      el.querySelector('#dq').addEventListener('input', (ev) => { clearTimeout(tm); tm = setTimeout(() => { s.q = ev.target.value.trim(); draw(); }, 120); });
      el.querySelector('#dph').addEventListener('change', (ev) => { s.ph = ev.target.checked; draw(); });
      el.querySelector('#dsort').addEventListener('change', (ev) => { s.sort = ev.target.value; draw(); });
    },
  };

  // ───────────────── 사진 판독 ─────────────────
  A.views.read = {
    render(el) {
      const R = D.reads || [];
      if (!R.length) { el.innerHTML = A.head({ lbl: 'Photo reading', title: '사진 판독 연습', lede: '판독 사진을 준비 중입니다.' }); return; }
      const u = (A.ui.read = Object.assign({ i: 0, hide: true, open: {} }, A.ui.read || {}));
      el.innerHTML = `${A.head({ lbl: `Photo reading · ${R.length}`, title: '사진 판독 연습', lede: '실제 건물 사진에 번호를 찍어 두었습니다. 번호를 누르기 전에 무엇인지 소리 내어 말해 보세요. 「가리고 맞히기」를 끄면 정답이 모두 보입니다.' })}
      <div class="wrap"><div class="tabs" role="tablist" aria-label="판독 사진">${R.map((r, i) => `<button type="button" role="tab" data-ri="${i}" aria-selected="${i === u.i}">${String(i + 1).padStart(2, '0')} · ${esc(r.title)}</button>`).join('')}</div><div data-rd></div></div>`;
      const box = el.querySelector('[data-rd]');
      const draw = () => {
        const r = R[u.i], p = A.pics(r.id)[0], c = p ? D.credits[p.c] : null;
        const op = u.open[r.id] || (u.open[r.id] = {});
        const shown = (k) => !u.hide || op[k];
        const n = (r.spots || []).length, done = Object.keys(op).length;
        /* 다시 그리면 단추가 새로 생겨 포커스가 body 로 빠짐 → 같은 자리 단추로 돌려놓음 */
        const a = document.activeElement, ds = a && box.contains(a) ? a.dataset : null;
        const keep = !ds ? '' : ds.k != null ? `${a.classList.contains('dot') ? '.dot' : '.ritem'}[data-k="${ds.k}"]` : ds.hide != null ? `[data-hide="${ds.hide}"]` : ds.rmove != null ? `[data-rmove="${ds.rmove}"]` : ds.reset != null ? '[data-reset]' : '';
        box.innerHTML =`<div class="qbar" style="margin-bottom:16px"><div style="display:grid;gap:4px;min-width:0"><span class="lbl">${esc(r.place || '')}${r.type ? ' · ' + esc(A.nameOf(r.type)) : ''}</span><h2 class="h2">${esc(r.title)}</h2></div><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">${u.hide ? `<span class="count">${done}/${n} 확인</span>` : ''}<div class="seg" role="group" aria-label="보기 방식"><button type="button" data-hide="1" aria-pressed="${u.hide}">가리고 맞히기</button><button type="button" data-hide="0" aria-pressed="${!u.hide}">정답 보기</button></div></div></div>
        <div class="reader"><div><div class="rimg">${p ? `<img src="${esc(p.f)}" alt="${esc(r.title)}" width="1400" height="1050" decoding="async">` : `<div class="ph">${A.ph(r.id)}</div>`}${(r.spots || []).map((s, k) => `<button type="button" class="dot${op[k] ? ' on' : ''}" data-k="${k}" style="left:${(s.x * 100).toFixed(2)}%;top:${(s.y * 100).toFixed(2)}%" aria-label="${k + 1}번 ${shown(k) ? esc(s.label) : '맞혀 보기'}">${k + 1}</button>`).join('')}</div>
          ${r.note ? `<p class="muted" style="margin-top:14px;font-size:14.5px">${esc(r.note)}</p>` : ''}
          ${c ? `<p class="cap">사진: ${A.safeUrl(c.source) ? `<a href="${A.safeUrl(c.source)}" target="_blank" rel="noopener noreferrer">${esc(c.title)}</a>` : esc(c.title)} · ${esc(c.author)} · ${esc(c.license)}${c.note ? ' · ' + esc(c.note) : ''}</p>` : ''}</div>
          <div class="rlist">${(r.spots || []).map((s, k) => `<div class="ritem${op[k] ? ' on' : ''}" data-k="${k}" role="button" tabindex="0"><span class="rn">${k + 1}</span><span style="min-width:0;display:grid;gap:6px"><b>${shown(k) ? esc(s.label) : '<span class="hide">정답 가림</span>'}</b>${shown(k) ? `<p>${esc(s.why)}</p><span style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">${A.chip(s.id)}${A.conf(s.conf)}</span>` : `<p class="faint">눌러서 정답 보기</p>`}</span></div>`).join('')}
          ${r.type ? `<div class="box" style="margin-top:6px"><span class="lbl">이 건물 유형</span>${A.chip(r.type)}</div>` : ''}
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><button type="button" class="btn sm" data-rmove="-1">← 앞 사진</button><button type="button" class="btn sm pri" data-rmove="1">다음 사진 →</button>${u.hide ? `<button type="button" class="btn sm ghost" data-reset>다시 가리기</button>` : ''}</div></div></div>`;
        if (keep) { const t = box.querySelector(keep) || box.querySelector('[data-hide]'); if (t) t.focus({ preventScroll: true }); }
      };
      draw();
      const pick = (k) => { const r = R[u.i], op = u.open[r.id] || (u.open[r.id] = {}); op[k] = true; draw(); const it = box.querySelector(`.ritem[data-k="${k}"]`); if (it && it.scrollIntoView && window.innerWidth < 900) it.scrollIntoView({ block: 'nearest' }); };
      el.addEventListener('click', (ev) => {
        const t = ev.target;
        if (t.closest('[data-open],[data-type],[data-face]')) return;
        const tab = t.closest('[data-ri]'); if (tab) { u.i = Number(tab.dataset.ri); el.querySelectorAll('[data-ri]').forEach((x) => x.setAttribute('aria-selected', x === tab)); draw(); return; }
        const hd = t.closest('[data-hide]'); if (hd) { u.hide = hd.dataset.hide === '1'; draw(); return; }
        const mv = t.closest('[data-rmove]'); if (mv) { u.i = (u.i + Number(mv.dataset.rmove) + R.length) % R.length; el.querySelectorAll('[data-ri]').forEach((x, i) => x.setAttribute('aria-selected', i === u.i)); draw(); const tb = el.querySelector(`[data-ri="${u.i}"]`); if (tb) tb.scrollIntoView({ inline: 'nearest', block: 'nearest' }); return; }
        if (t.closest('[data-reset]')) { u.open[R[u.i].id] = {}; draw(); return; }
        const k = t.closest('[data-k]'); if (k) pick(Number(k.dataset.k));
      });
      el.addEventListener('keydown', (ev) => { const k = ev.target.closest && ev.target.closest('.ritem[data-k]'); if (k && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); pick(Number(k.dataset.k)); } });
    },
  };
})();
