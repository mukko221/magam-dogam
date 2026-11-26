/* 돌 이름 사전 — #stones 한 화면 + 돌 서랍 꾸러미(도감 서랍과 같은 #drawer · 닫기·초점 되돌리기는 core 그대로) */
(function () {
  'use strict';
  const A = window.APP;
  if (!A) return;
  const { D, esc } = A;
  const ST = D.stones || [];
  const GUIDE = (D.stoneGuide || []).filter((g) => g && g.h);
  const FROM = ['국산', '중국', '인도', '브라질', '유럽', '아프리카', '중동', '북미', '기타'];
  const ROCK = ['화강석', '대리석', '석회석', '트래버틴', '사암', '현무암', '점판암', '규암', '인조', '기타'];
  const COLOR = ['흰', '회백', '회색', '검정', '분홍·빨강', '노랑·베이지', '갈색', '초록', '파랑'];
  const TIER = ['낮음', '중간', '높음', '아주 높음'];
  const KEY = 'dogam.stones.v1';
  /* 자료에 실제 있는 값만 칩으로(정해 둔 순서 · 낯선 값은 뒤에) */
  const vals = (k, order) => {
    const have = new Set();
    ST.forEach((x) => (k === 'color' ? x.color || [] : [x[k]]).forEach((v) => v && have.add(v)));
    return order.filter((v) => have.has(v)).concat([...have].filter((v) => !order.includes(v)));
  };
  const VF = vals('from', FROM), VR = vals('rock', ROCK), VC = vals('color', COLOR);
  const fromN = (f) => ST.filter((x) => x.from === f).length;

  // ── 상태: 메모리 · 정렬과 「읽는 법 모두 보기」만 남김 ──
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function keep(s) { try { localStorage.setItem(KEY, JSON.stringify({ sort: s.sort, more: s.more })); } catch (e) { /* 저장 못 씀 — 이번 창에서만 */ } }
  function st() {
    if (!A.ui.stones) { const m = load(); A.ui.stones = { q: '', from: '', rock: '', color: '', entry: '', sort: m.sort === 'from' ? 'from' : 'name', more: !!m.more }; }
    return A.ui.stones;
  }

  // ── 조각 ──
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const CHO1 = { 'ㄲ': 'ㄱ', 'ㄸ': 'ㄷ', 'ㅃ': 'ㅂ', 'ㅆ': 'ㅅ', 'ㅉ': 'ㅈ' };
  const LETTERS = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ', 'A–Z · 0–9', '그 밖'];
  function initial(name) {
    const c = String(name || '').trim().charAt(0);
    const k = c.charCodeAt(0) - 0xAC00;
    if (k >= 0 && k < 11172) { const h = CHO[Math.floor(k / 588)]; return CHO1[h] || h; }
    return /[a-z0-9]/i.test(c) ? 'A–Z · 0–9' : '그 밖';
  }
  const dark = (hex) => {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return false;
    const n = parseInt(m[1], 16);
    return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255 < 0.5;
  };
  const HAN = /[㐀-鿿]/, GNO = /^G\s?-?\d{3,4}[a-z]?$/i, LAT = /^[a-z][a-z0-9 .'’\-]*$/i;
  /* 카드 작은 줄 = 한자·G번호 먼저, 모자라면 다른 이름으로 두 개까지 */
  function idLine(x) {
    const a = x.aka || [];
    const pri = a.filter((v) => HAN.test(v) || GNO.test(v));
    return pri.concat(a.filter((v) => !pri.includes(v))).slice(0, 2).join(' · ');
  }
  const enOf = (x) => (x.aka || []).find((v) => LAT.test(v) && !GNO.test(v)) || '';
  const rockWord = (r) => (r === '기타' || !r ? '석재' : r === '인조' ? '인조석' : r);
  const imgSearch = (q) => 'https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(q);
  function face(x) {
    const t = A.thumb(x.id);
    if (t) return `<img src="${esc(t)}" alt="" width="480" height="320" loading="lazy" decoding="async">`;
    const c0 = A.stoneColor(x, 0), c1 = A.stoneColor(x, 1);
    return `<span class="sn-sw${dark(c0) ? ' dk' : ''}" style="--c0:${esc(c0)}">${c1 ? `<i style="background:${esc(c1)}"></i>` : ''}<small>${esc((x.color || []).join(' · ') || '색 자료 없음')}</small></span>`;
  }
  function cardHTML(x) {
    const ids = idLine(x);
    return `<button type="button" class="sn" data-open="${esc(x.id)}"><span class="sn-face">${face(x)}</span><span class="sn-tag"><span class="sn-meta">${esc(x.from)} · ${esc(x.rock)}</span><b class="sn-nm">${esc(x.name)}</b>${ids ? `<span class="sn-aka">${esc(ids)}</span>` : ''}</span></button>`;
  }

  // ── 거르기 ──
  function pass(s, x, skip) {
    if (skip !== 'from' && s.from && x.from !== s.from) return false;
    if (skip !== 'rock' && s.rock && x.rock !== s.rock) return false;
    if (skip !== 'color' && s.color && !(x.color || []).includes(s.color)) return false;
    if (s.entry && x.entry !== s.entry) return false;
    return true;
  }
  const base = (s) => (s.q ? A.stoneHits(s.q, { loose: true }).map((r) => r.s) : ST);
  const filtered = (s) => base(s).filter((x) => pass(s, x));
  function counts(s, k) {
    const m = {};
    base(s).forEach((x) => { if (pass(s, x, k)) (k === 'color' ? x.color || [] : [x[k]]).forEach((v) => { m[v] = (m[v] || 0) + 1; }); });
    return m;
  }
  const busy = (s) => !!(s.q || s.from || s.rock || s.color || s.entry);

  // ── 보이는 순서(서랍 앞·뒤 넘기기) ──
  let shown = [];
  const listFor = (id) => (A.cur === 'stones' && shown.includes(id) ? shown : ST.map((x) => x.id));

  // ── 서랍 ──
  function drawerHTML(id) {
    const x = A.stone(id);
    const L = listFor(id), i = L.indexOf(id);
    const ps = A.pics(id), p0 = ps[0];
    const c0 = A.stoneColor(x, 0), c1 = A.stoneColor(x, 1);
    const photo = p0
      ? `<div class="dw-photo"><img id="dwImg" src="${esc(p0.f)}" alt="${esc(x.name)}" width="1400" height="1050" decoding="async">${ps.length > 1 ? `<div class="dw-thumbs">${ps.map((p, k) => `<button type="button" data-ph="${k}" aria-pressed="${k === 0}" aria-label="사진 ${k + 1}"><img src="${esc(p.t)}" alt="" width="54" height="40"></button>`).join('')}</div>` : ''}</div><p class="dw-credit" id="dwCredit">${A.creditLine(p0)}</p>`
      : `<div class="dw-photo sn-plate${dark(c0) ? ' dk' : ''}" style="--c0:${esc(c0)}">${c1 ? `<i style="background:${esc(c1)}"></i>` : ''}<span><small>색 · ${esc((x.color || []).join(' / ') || '자료 없음')}</small><small>사진 준비 중 — 아래 「생김새」로 먼저 익히고, 「사진 찾아보기 ↗」로 실물을 보세요</small></span></div>`;
    const en = enOf(x);
    const aka = x.aka || [];
    const ti = TIER.indexOf(x.tier);
    const tier = ti >= 0 ? `<span class="sn-tier" aria-hidden="true">${TIER.map((_, k) => `<i class="${k <= ti ? 'on' : ''}"></i>`).join('')}</span><p>${esc(x.tier)}</p>` : '<p>모름</p>';
    const ent = x.entry && A.byId(x.entry);
    const like = (x.like || []).map((l) => {
      const o = l.id ? A.stone(l.id) : null;
      const nm = (o && o.name) || l.name || l.id;
      const t = o ? A.thumb(o.id) : '';
      const pic = t ? `<img src="${esc(t)}" alt="" width="72" height="54" loading="lazy">` : `<span class="sq" style="background:${o ? esc(A.stoneColor(o)) : 'var(--bg-2)'}"></span>`;
      const how = l.how ? `<p>${esc(l.how)}</p>` : '';
      return o
        ? `<button type="button" class="cf" data-open="${esc(o.id)}">${pic}<span><b>${esc(nm)}</b>${how}</span></button>`
        : `<div class="cf">${pic}<span><b>${esc(nm)}</b> <span class="nf">${l.self ? '이 돌의 다른 이름' : '사전에 아직 없음'}</span>${how}</span></div>`;
    }).join('');
    return `
    <div class="dw-bar"><span class="grp"><i style="background:${esc(c0)}"></i>STONE · ${esc(x.from)} · ${esc(x.rock)}${i >= 0 ? ` · ${i + 1}/${L.length}` : ''}</span>
      <span class="dw-nav"><button type="button" class="icon" data-dw="prev" aria-label="앞 돌">${A.IC.l}</button><button type="button" class="icon" data-dw="next" aria-label="다음 돌">${A.IC.r}</button><button type="button" class="icon" id="dwClose" data-dw="close" aria-label="닫기">${A.IC.x}</button></span></div>
    ${photo}
    <div class="dw-in">
      <div class="dw-title"><span class="lbl">${esc(en || 'Stone name · 돌 이름')}</span><h2 class="h2" id="dwTitle">${esc(x.name)}</h2>${aka.length ? `<p class="aka">다른 이름 · ${esc(aka.join(' · '))}</p>` : ''}</div>
      <div class="sn-row">${(x.color || []).length ? `<span class="lbl">색</span>${x.color.map((c, k) => `<span class="sn-cl"><i style="background:${esc(A.stoneColor(x, k) || 'var(--bg-2)')}"></i>${esc(c)}</span>`).join('')}` : ''}${(x.use || []).length ? `<span class="lbl" style="margin-left:6px">쓰는 곳</span>${x.use.map((u) => `<span class="sn-u">${esc(u)}</span>`).join('')}` : ''}</div>
      <div class="facts">
        <div><span class="lbl">산지</span><b>${esc(x.from)}</b>${x.origin ? `<p>${esc(x.origin)}</p>` : ''}</div>
        <div><span class="lbl">돌 종류</span><b>${esc(x.rock)}</b></div>
        <div><span class="lbl">값 감</span>${tier}</div>
        <div><span class="lbl">자료 확인</span>${A.conf(x.conf) || '<span class="faint">—</span>'}</div>
      </div>
      <div class="sn-act">${ent ? `<button type="button" class="btn sm" data-open="${esc(ent.id)}">도감에서 보기 · ${esc(ent.name)}</button>` : ''}<a class="btn sm ghost" href="${esc(imgSearch(x.name + ' ' + rockWord(x.rock)))}" target="_blank" rel="noopener noreferrer">사진 찾아보기 ↗</a></div>
      ${x.look ? `<div class="ds"><h4><em>Look</em>생김새</h4><p>${esc(x.look)}</p></div>` : ''}
      ${x.seen ? `<div class="ds"><h4><em>Seen</em>다가구에서 보이는 곳</h4><p>${esc(x.seen)}</p></div>` : ''}
      ${x.tell ? `<div class="ds"><h4><em>Tell</em>가르는 법</h4><p>${esc(x.tell)}</p></div>` : ''}
      ${like ? `<div class="ds"><h4><em>Confuse</em>헷갈리는 이름</h4><div class="conf-list">${like}</div></div>` : ''}
      ${x.trap ? `<div class="ds"><h4><em>Trap</em>흔한 오해</h4><p class="sn-trap">${esc(x.trap)}</p></div>` : ''}
      ${x.note ? `<div class="ds"><h4><em>Note</em>메모</h4><p class="muted">${esc(x.note)}</p></div>` : ''}
      ${(x.src || []).length ? `<div class="ds"><h4><em>Source</em>출처 ${x.src.length}</h4>${A.srcs(x.src)}</div>` : ''}
      <div class="dw-foot"><button type="button" class="btn sm" data-dw="prev">${A.IC.l}앞 돌</button><button type="button" class="btn sm" data-dw="next">다음 돌${A.IC.r}</button></div>
    </div>`;
  }
  A.addDrawer({ has: (id) => !!A.stone(id), html: drawerHTML, list: listFor });

  // ── 다른 화면에서 사전으로(도감 서랍 「모아 보기」 · 도감 찾기 줄) ──
  function show(patch) {
    Object.assign(st(), { q: '', from: '', rock: '', color: '', entry: '' }, patch);
    if (A.cur === 'stones' && location.hash === '#stones') A.rerender(); else A.go('stones');
  }
  A.stonesShow = show;
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('[data-snall]'); if (a) { ev.preventDefault(); show({ entry: a.dataset.snall }); return; }
    const b = ev.target.closest('[data-snq]'); if (b) { ev.preventDefault(); show({ q: b.dataset.snq }); }
  });

  // ── 화면 ──
  function guideHTML(s) {
    if (!GUIDE.length) return '';
    /* 접힌 동안 = 갈래마다 하나씩 돌아가며 4개 */
    let pick = GUIDE;
    if (!s.more && GUIDE.length > 4) {
      const seen = new Set(), first = [], rest = [];
      GUIDE.forEach((g) => { (seen.has(g.agent) ? rest : first).push(g); seen.add(g.agent); });
      pick = first.concat(rest).slice(0, 4);
    }
    const src = (g) => (g.src || []).map((x) => { const u = A.safeUrl(x.u); return u ? `<a href="${u}" target="_blank" rel="noopener noreferrer">${esc(x.t || '출처')}</a>` : esc(x.t || ''); }).filter(Boolean).join(' · ');
    return pick.map((g, k) => `<article class="sng-c"><span class="lbl">${String(k + 1).padStart(2, '0')}${g.group ? ' · ' + esc(g.group) : ''}</span><b>${esc(g.h)}</b>${g.p ? `<p>${esc(g.p)}</p>` : ''}${src(g) ? `<span class="src">출처 · ${src(g)}</span>` : ''}</article>`).join('');
  }
  function chipRow(s, k, list, label) {
    const m = counts(s, k), all = Object.values(m).reduce((a, b) => a + b, 0);
    const tot = k === 'color' ? base(s).filter((x) => pass(s, x, k)).length : all;
    const one = (v, l, n) => `<button type="button" class="chip${n ? '' : ' zero'}" data-f="${k}" data-v="${esc(v)}" aria-pressed="${s[k] === v}">${k === 'color' && v ? `<span class="sw" style="background:${esc(A.stoneColor({ color: [v] }))};outline:1px solid rgba(0,0,0,.12)"></span>` : ''}${esc(l)}<span class="n">${n}</span></button>`;
    return `<div class="frow"><span class="lbl">${label}</span><div class="chips" data-fk="${k}">${one('', '전체', tot)}${list.map((v) => one(v, v, m[v] || 0)).join('')}</div></div>`;
  }
  function sync(el, s) {
    ['from', 'rock', 'color'].forEach((k) => {
      const m = counts(s, k);
      const tot = base(s).filter((x) => pass(s, x, k)).length;
      el.querySelectorAll(`[data-fk="${k}"] [data-f]`).forEach((b) => {
        const v = b.dataset.v, n = v ? m[v] || 0 : tot;
        b.setAttribute('aria-pressed', String(s[k] === v));
        b.classList.toggle('zero', !n);
        const ne = b.querySelector('.n'); if (ne) ne.textContent = n;
      });
    });
    const rs = el.querySelector('[data-snreset]'); if (rs) rs.disabled = !busy(s);
  }
  function groupsHTML(s, r) {
    if (s.q) return `<div class="sn-grid">${r.map(cardHTML).join('')}</div>`;
    const by = s.sort === 'from' ? (x) => x.from : (x) => initial(x.name);
    const order = s.sort === 'from' ? VF : LETTERS;
    const m = new Map();
    r.forEach((x) => { const k = by(x); if (!m.has(k)) m.set(k, []); m.get(k).push(x); });
    const keys = order.filter((k) => m.has(k)).concat([...m.keys()].filter((k) => !order.includes(k)));
    return keys.map((k) => { const xs = m.get(k); if (s.sort !== 'from') xs.sort((a, b) => a.name.localeCompare(b.name, 'ko')); return `<section class="sn-gs"><div class="sn-gh"><b>${esc(k)}</b>${s.sort === 'from' ? `<span class="faint" style="font-size:13px">${esc([...new Set(xs.map((x) => x.rock))].join(' · '))}</span>` : ''}<span class="count">${xs.length}</span></div><div class="sn-grid">${xs.map(cardHTML).join('')}</div></section>`; }).join('');
  }
  function draw(el, s) {
    const r = filtered(s);
    const box = el.querySelector('[data-snres]'), nEl = el.querySelector('[data-n]');
    nEl.textContent = busy(s) ? `${r.length}개 / ${ST.length}` : `${ST.length}개`;
    /* 찾거나 거르는 동안은 「이름 읽는 법」을 숨겨 결과가 찾기 칸 바로 밑에 오게 */
    const gd = el.querySelector('.sng'); if (gd) gd.hidden = busy(s);
    if (!r.length) {
      shown = [];
      const q = s.q, had = q ? base(s).length : 0;
      /* 찾은 이름이 사전엔 있는데 거르기에 걸린 것 ≠ 사전에 없는 이름 */
      const head = !q ? '조건에 맞는 돌 이름이 없습니다' : had ? `「${esc(q)}」 — 사전에 ${had}개 있지만 지금 거르기에 걸려 안 보입니다` : `「${esc(q)}」 — 사전에 아직 없는 이름입니다`;
      const sub = !q ? '거르기를 하나씩 풀어 보세요.' : had ? '「거르기 풀기」를 누르면 찾은 이름은 두고 산지·종류·색 거르기만 풉니다.' : '한자·영어·G번호·초성(ㅎㄹㅎ)으로도 찾아보세요.';
      box.innerHTML = `<div class="panel empty sn-empty"><b>${head}</b><p>${sub}</p><div class="row"><button type="button" class="btn sm" data-snreset2>${q && !had ? '찾기 지우기' : '거르기 풀기'}</button>${q && !had ? `<a class="btn sm ghost" href="${esc(imgSearch(q + ' 석재'))}" target="_blank" rel="noopener noreferrer">「${esc(q)}」 사진 찾아보기 ↗</a>` : ''}</div></div>`;
      return;
    }
    box.innerHTML = (s.q ? `<p class="faint sn-qn">찾은 순 — 이름이 딱 맞는 것부터</p>` : '') + `<div class="sn-res">${groupsHTML(s, r)}</div>`;
    /* 서랍 앞·뒤·번호 = 화면에 보이는 순서(가나다·산지별 묶음 그대로) */
    shown = [...box.querySelectorAll('.sn[data-open]')].map((b) => b.dataset.open);
  }
  A.views.stones = {
    render(el) {
      const s = st();
      const lede = '해랑화·고흥석·탄블랙처럼 현장에서 듣는 돌 상품 이름을 풉니다. 같은 돌을 한자 음·G번호·영어로 따로 부르니, 들은 이름 아무것으로나 찾아보세요.';
      if (!ST.length) {
        el.innerHTML = `${A.head({ lbl: 'Stone names · 준비 중', title: '돌 이름 사전', lede })}
        <div class="wrap"><div class="panel sn-ready" data-snready><span class="lbl">Coming soon · 준비 중</span><b class="h3">돌 이름을 모으는 중입니다</b><p class="muted">국산·중국·인도·수입 돌 상품 이름을 확인해 넣고 있습니다. 그동안 도감의 돌 갈래에서 포천석·사비석 같은 대표 재료부터 보세요.</p><button type="button" class="btn sm" data-sngo>도감 돌 갈래 보기 →</button></div></div>`;
        el.querySelector('[data-sngo]').addEventListener('click', () => { A.ui.dogam = Object.assign(A.ui.dogam || {}, { area: '', g: 'ST', q: '' }); A.go('dogam'); });
        return;
      }
      const snc = `<dl class="snc" aria-label="산지별 돌 이름 수">${VF.map((f) => `<div><dt>${esc(f)}</dt><dd>${fromN(f)}</dd></div>`).join('')}</dl>`;
      const ent = s.entry ? A.byId(s.entry) : null;
      if (s.entry && !ent) s.entry = '';
      el.innerHTML = `${A.head({ lbl: `Stone names · ${ST.length}`, title: '돌 이름 사전', lede, right: snc })}
      <div class="wrap">
        <div class="panel filters sn-f">
          <div class="frow"><span class="lbl">찾기</span><label class="sr" for="snq">돌 이름 찾기</label><input id="snq" class="sel" style="flex:1;min-width:0;max-width:380px;padding:0 12px" type="search" placeholder="해랑화 · 海浪花 · G603 · ㅎㄹㅎ · Absolute" value="${esc(s.q)}" autocomplete="off" spellcheck="false"><span style="flex:1"></span><span class="count" data-n aria-live="polite"></span></div>
          ${ent ? `<div class="frow" data-entrow><span class="lbl">도감</span><div class="chips"><button type="button" class="chip" aria-pressed="true" data-snentry title="이 거르기 풀기">${esc(ent.name)} ✕</button></div><span class="faint" style="font-size:13px">이 재료로 이어진 상품 이름만</span></div>` : ''}
          ${chipRow(s, 'from', VF, '산지')}
          ${chipRow(s, 'rock', VR, '종류')}
          ${chipRow(s, 'color', VC, '색')}
          <div class="frow"><span class="lbl">정렬</span><div class="seg" role="group" aria-label="정렬" data-snsort><button type="button" data-v="name" aria-pressed="${s.sort !== 'from'}">가나다</button><button type="button" data-v="from" aria-pressed="${s.sort === 'from'}">산지별</button></div><span style="flex:1"></span><button type="button" class="btn sm ghost" data-snreset>거르기 풀기</button></div>
        </div>
        ${GUIDE.length ? `<section class="sng" aria-labelledby="sngT"><div class="sng-h"><div style="display:grid;gap:6px"><span class="lbl">How names work · 이름 읽는 법</span><h2 class="h3" id="sngT">이름만 들어도 어디 돌인지</h2></div>${GUIDE.length > 4 ? `<button type="button" class="btn sm ghost" data-sngmore aria-expanded="${s.more}" aria-controls="sngL">${s.more ? '접기' : `모두 보기 (${GUIDE.length})`}</button>` : ''}</div><div class="sng-l" id="sngL">${guideHTML(s)}</div></section>` : ''}
        <div data-snres></div>
      </div>`;
      const q = el.querySelector('#snq');
      const redraw = () => { sync(el, s); draw(el, s); };
      redraw();
      const reset = () => {
        Object.assign(s, { q: '', from: '', rock: '', color: '', entry: '' });
        q.value = '';
        const er = el.querySelector('[data-entrow]'); if (er) er.remove();
        redraw();
      };
      el.addEventListener('click', (ev) => {
        const f = ev.target.closest('[data-f]');
        if (f) { const k = f.dataset.f, v = f.dataset.v; s[k] = s[k] === v && v ? '' : v; redraw(); return; }
        const so = ev.target.closest('[data-snsort] [data-v]');
        if (so) { s.sort = so.dataset.v; keep(s); el.querySelectorAll('[data-snsort] [data-v]').forEach((b) => b.setAttribute('aria-pressed', String(b === so))); draw(el, s); return; }
        if (ev.target.closest('[data-snreset]')) { reset(); q.focus(); return; }
        if (ev.target.closest('[data-snreset2]')) {
          /* 사전에 있는 이름이 거르기에 걸린 때 = 찾은 말은 두고 거르기만 풂 · 사전에 없는 이름 = 찾기까지 지움 */
          if (s.q && base(s).length) { Object.assign(s, { from: '', rock: '', color: '', entry: '' }); const er = el.querySelector('[data-entrow]'); if (er) er.remove(); redraw(); } else reset();
          q.focus(); return;
        }
        if (ev.target.closest('[data-snentry]')) { s.entry = ''; const er = el.querySelector('[data-entrow]'); if (er) er.remove(); redraw(); q.focus(); return; }
        const mo = ev.target.closest('[data-sngmore]');
        if (mo) { s.more = !s.more; keep(s); el.querySelector('#sngL').innerHTML = guideHTML(s); mo.setAttribute('aria-expanded', String(s.more)); mo.textContent = s.more ? '접기' : `모두 보기 (${GUIDE.length})`; }
      });
      let tm;
      q.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => { s.q = q.value.trim(); redraw(); }, 120); });
      q.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); clearTimeout(tm); s.q = q.value.trim(); redraw(); } });
    },
  };
})();
