/* 가리기 화면(gari) — 돌 표면 가공 · 벽돌 쌓기 · 헷갈리는 짝 · 깊이 보기 모듈 */
(function () {
  'use strict';
  const A = window.APP;
  const esc = A.esc;

  const CSS = `
.gari{word-break:keep-all;overflow-wrap:anywhere}
.gari .gsc{padding-block:clamp(30px,4.5vw,56px) 0;scroll-margin-top:110px}
.gari .gsh{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 24px;margin-bottom:20px}
.gari .gsh>div{display:grid;gap:8px;min-width:0;max-width:720px}
.gari .gsh .lede{font-size:15px}
.gari .gnav{display:grid;gap:10px;padding:14px 16px;margin-top:4px}
.gari .gnav .chip b{font:500 11px var(--f-mono);color:var(--ink-3);margin-right:2px}
.gari .gnav .chip:hover b{color:inherit}
.gari .gsub{display:flex;align-items:baseline;gap:12px;margin:34px 0 14px;padding-bottom:10px;border-bottom:1px solid var(--line-2)}
.gari .gsub:first-of-type{margin-top:0}
.gari .gsub .h3{font-size:22px}
.gari .face{scroll-margin-top:110px}
.gari .face .fh{display:flex;align-items:baseline;justify-content:space-between;gap:10px;min-width:0}
.gari .face .fh .en{min-width:0}
.gari .face .fh .cd{font:500 11px var(--f-mono);color:var(--ink-3);letter-spacing:.06em;flex:none}
.gari .face .nm{font:600 20px/1.28 var(--f-serif);letter-spacing:-.01em;margin:0}
.gari .gaka{font-size:12.5px;color:var(--ink-3);line-height:1.5}
.gari .tellb{display:grid;gap:4px;padding:10px 12px;background:var(--accent-soft);border-left:3px solid var(--accent);border-radius:0 var(--r) var(--r) 0;font-size:14px;line-height:1.6}
.gari .tellb b{font:600 12px/1.4 var(--f-sans);color:var(--accent)}
.gari .face .kv{grid-template-columns:minmax(64px,max-content) minmax(0,1fr);line-height:1.6}
.gari .fnote{font-size:13px;color:var(--ink-2);line-height:1.6;padding-top:10px;border-top:1px dashed var(--line-2)}
.gari .pair{scroll-margin-top:110px}
.gari .pair-ph .ph{border-radius:0}
.gari .pair-ph .ph .code{left:auto;right:8px}
.gari .pair-ph .nophoto{padding-bottom:50px}
.gari .pair-ph button:focus-visible{outline-offset:-3px}
.gari .pair-ph .nmb{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0}
.gari .pair-ph .nmb>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gari .pair-ph .nmb.ok{box-shadow:inset 0 3px 0 var(--accent)}
.gari .pair-ph .nmb.no{box-shadow:inset 0 3px 0 var(--sev)}
.gari .pair-ph .nmb i{font:600 11px/1 var(--f-sans);font-style:normal;padding:4px 6px;border-radius:2px;flex:none}
.gari .pair-ph .nmb.ok i{color:var(--accent);background:var(--accent-soft)}
.gari .pair-ph .nmb.no i{color:var(--sev);background:var(--sev-soft)}
.gari .pair-ph.quiz .ph::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(0,0,0,.18));pointer-events:none}
.gari .pair-ph.quiz .ph .nophoto b,.gari .pair-ph.quiz .ph .nophoto small{visibility:hidden}
.gari .pair-ph.quiz .ph .code{visibility:hidden}
.gari .pair-ph .fitb{bottom:auto;top:34px}
.gari .pair-ph.quiz .fitb{top:8px}
.gari .pair-ph .mdot{right:auto;left:38px;top:12px}
.gari .pair .pt{font:600 19px/1.32 var(--f-serif);letter-spacing:-.01em;margin:0}
.gari .pair .key{font-size:14.5px;line-height:1.65;color:var(--ink);padding-left:12px;border-left:3px solid var(--ink)}
.gari .pair .steps{font-size:14px}
.gari .pair .steps li::before{width:26px;height:26px;font-size:13px}
.gari .pair .steps li{grid-template-columns:26px minmax(0,1fr);gap:10px}
.gari .pair .pf{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding-top:12px;border-top:1px solid var(--line)}
.gari .pair .pf .chips{flex:1 1 auto;min-width:0}
.gari .qbox{display:grid;gap:12px;padding:16px 18px 20px}
.gari .qbox .q{font:600 18px/1.4 var(--f-serif);margin:0}
.gari .qbox .q em{font-style:normal;color:var(--accent-2);background:var(--accent-soft);padding:0 4px}
.gari .qrow{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.gari .qscore{font:500 13px var(--f-mono);color:var(--ink-2)}
.gari .gtools{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
.gari .modlist{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}
.gari .mod{scroll-margin-top:110px}
.gari .mod-h .h3{font-size:22px}
.gari .mod-h .gmk{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.gari .mod-h .lbl{white-space:nowrap}
.gari .mod .lede2{font-size:14px;color:var(--ink-2);max-width:72ch}
.gari .box h4{font:600 16px/1.3 var(--f-serif);margin:0}
.gari .box h5{font:600 12px/1.4 var(--f-sans);color:var(--ink-3);margin:4px 0 0}
.gari .box h5.r{color:var(--sev)}
.gari .box p,.gari .box .ul{font-size:14px}
.gari .box.warnb{background:var(--warn-soft);border-color:transparent}
.gari .box.sevb{background:var(--sev-soft);border-color:transparent}
.gari .box.sevb h5{color:var(--sev)}
.gari .cgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}
.gari .cgrid>*{min-width:0}
.gari .msteps{list-style:none;margin:0;padding:0;display:grid;gap:0;counter-reset:ms;border:1px solid var(--line);border-radius:var(--r)}
.gari .msteps li{display:grid;grid-template-columns:34px minmax(0,1fr);gap:12px;padding:12px 14px;border-bottom:1px solid var(--line);counter-increment:ms}
.gari .msteps li:last-child{border-bottom:0}
.gari .msteps li::before{content:counter(ms,decimal-leading-zero);font:500 12px/1.9 var(--f-mono);color:var(--ink-3)}
.gari .msteps li>div{min-width:0;display:grid;gap:3px;font-size:14px;line-height:1.6}
.gari .msteps .gst{font-weight:600;color:var(--ink);display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}
.gari .msteps .ac{color:var(--ink-2)}
.gari .msteps .rs{color:var(--ink)}
.gari .msteps .rs::before{content:"→ ";color:var(--accent);font-weight:600}
.gari .msteps .rd{color:var(--sev)}
.gari .msteps .rd::before{content:"이상 신호 · ";font-weight:600}
.gari .msteps.two-col{grid-template-columns:repeat(2,minmax(0,1fr))}
.gari .msteps.two-col li:nth-last-child(2):nth-child(odd){border-bottom:0}
.gari .msteps.two-col li:nth-child(odd){border-right:1px solid var(--line)}
@media (max-width:760px){.gari .msteps.two-col{grid-template-columns:minmax(0,1fr)}.gari .msteps.two-col li:nth-child(odd){border-right:0}.gari .msteps.two-col li:nth-last-child(2):nth-child(odd){border-bottom:1px solid var(--line)}}
.gari .callout{padding:12px 14px;border-radius:var(--r);background:var(--check-soft);font-size:14px;line-height:1.65}
.gari .callout b{display:block;font:600 12px/1.4 var(--f-sans);color:var(--check);margin-bottom:4px}
.gari .tbl td.gmono{font-family:var(--f-mono);font-size:12.5px;white-space:nowrap;min-width:0}
.gari .tbl td.gw{min-width:150px}
.gari .tbl td.gn{min-width:80px}
.gari .tbl .idc{max-width:190px}
.gari .gsrc{font-size:13px;color:var(--ink-2)}
.gari .gsrc summary{cursor:pointer;font:500 12px/1.4 var(--f-sans);color:var(--ink-3);list-style:none;display:inline-flex;align-items:center;gap:6px}
.gari .gsrc summary::-webkit-details-marker{display:none}
.gari .gsrc summary::before{content:"+";display:inline-grid;place-items:center;width:16px;height:16px;border:1px solid var(--line-2);border-radius:2px;font-size:11px}
.gari .gsrc[open] summary::before{content:"−"}
.gari .gsrc .srcs{margin-top:8px}
.gari .gkv{display:grid;grid-template-columns:minmax(90px,max-content) minmax(0,1fr);gap:0;border:1px solid var(--line);border-radius:var(--r);margin:0}
.gari .gkv dt,.gari .gkv dd{padding:11px 14px;border-bottom:1px solid var(--line);margin:0;font-size:14px;line-height:1.65;min-width:0}
.gari .gkv dt{font:500 12.5px/1.65 var(--f-sans);color:var(--ink-2);background:var(--paper-2);border-right:1px solid var(--line)}
.gari .gkv dt:nth-last-of-type(1),.gari .gkv dd:last-of-type{border-bottom:0}
@media (max-width:520px){.gari .gkv{grid-template-columns:minmax(0,1fr)}.gari .gkv dt{border-right:0;border-bottom:0;padding-bottom:2px}.gari .mod{padding:16px}.gari .pair .pb,.gari .qbox{padding:14px 14px 16px}}
`;

  const SKIP = new Set(['finishes', 'bonds', 'pairs', 'trends', 'checklist', 'myths', 'eras', 'laws', 'slang', 'glossary', 'quiz', 'path', 'types', 'src']);
  const EXT = ['quarries', 'install', 'sizes', 'joints', 'structure', 'efflorescence', 'fixing', 'metalTell', 'sandwichCore', 'windowRead', 'roofCheck', 'asbestosRoof'];
  const INT = ['floorCompare', 'floorTell', 'wallpaperTell', 'asbestosCeiling', 'moldingRead', 'bathRead', 'topCompare', 'doorRead'];

  const nm = (id) => A.nameOf(id) || String(id || '');
  const arr = (v) => (Array.isArray(v) ? v : []);
  const ul = (v, cls) => A.txt(arr(v), cls || '');
  const isId = (v) => typeof v === 'string' && !!(A.byId(v) || A.face(v) || A.type(v));
  const srcBox = (src) => (arr(src).length ? `<details class="gsrc"><summary>출처 ${arr(src).length}</summary>${A.srcs(src)}</details>` : '');
  const tbl = (heads, rows) => `<div class="tscroll"><table class="tbl"><thead><tr>${heads.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  const td = (v, cls) => `<td${cls ? ` class="${cls}"` : ''}>${esc(v)}</td>`;
  const fireTag = (f) => (/^(불연|준불연|난연|가연|해당 없음)$/.test(String(f || '')) ? A.fire(f) : esc(f));

  // ── 표면 가공 · 쌓기 카드 ──
  function faceCard(f) {
    const rows = f.kind === 'BD'
      ? [['무늬', f.pattern], ['쓰는 곳', f.where]]
      : [['만드는 법', f.how], ['보이는 모양', f.look], ['만지면', f.feel], ['쓰는 곳', f.where]];
    const aka = arr(f.aka).length ? `<p class="gaka">다른 이름 · ${esc(arr(f.aka).join(' · '))}</p>` : '';
    return `<article class="panel face" id="f-${esc(f.id)}">${A.ph(f.id)}<div class="fb">
      <div class="fh"><span class="en">${esc(f.en)}</span><span class="cd">${esc(f.code)}</span></div>
      <h3 class="nm">${esc(f.name)}</h3>${aka}
      ${f.tell ? `<div class="tellb"><b>이렇게 가린다</b><span>${esc(f.tell)}</span></div>` : ''}
      <dl class="kv">${rows.filter((r) => r[1]).map((r) => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>
      ${f.note ? `<p class="fnote">${esc(f.note)}</p>` : ''}
    </div></article>`;
  }

  // ── 헷갈리는 짝 ──
  const Q = () => (A.ui.gari = A.ui.gari || { quiz: false, ask: {}, ans: {} });
  // 양쪽 다 사진이 없으면 빈 칸 둘 중 찍기가 되므로 맞히기에서 뺀다
  const canQ = (p) => !!(A.pics(p.a).length || A.pics(p.b).length);
  function pairPhoto(p, i, side, quiz, st) {
    const id = side === 'A' ? p.a : p.b;
    const done = st.ans[i] != null;
    let bar;
    if (!quiz || done) {
      let mark = '';
      if (quiz && done) {
        const isTarget = st.ask[i] === side;
        const picked = st.ans[i] === side;
        if (isTarget) mark = `<i>${picked ? '맞힘' : '정답'}</i>`;
        else if (picked) mark = '<i>틀림</i>';
        bar = `<span class="nmb ${isTarget ? 'ok' : picked ? 'no' : ''}"><span>${esc(nm(id))}</span>${mark}</span>`;
      } else bar = `<span class="nmb"><span>${esc(nm(id))}</span></span>`;
    } else bar = `<span class="nmb hid"><span>${side} 쪽이라면 누르기</span></span>`;
    const attr = quiz && !done ? `data-pick="${i}:${side}" aria-label="${side} 사진 고르기"` : A.byId(id) ? `data-open="${esc(id)}" aria-label="${esc(nm(id))} 자세히"` : `data-pick="" tabindex="-1"`;
    return `<button type="button" ${attr}>${A.ph(id, { code: !quiz || done, alt: quiz && !done ? side + ' 사진' : '' })}<span class="ab">${side}</span>${bar}</button>`;
  }
  function pairCard(p, i) {
    const st = Q(); const quiz = st.quiz && canQ(p);
    if (quiz && !st.ask[i]) st.ask[i] = Math.random() < 0.5 ? 'A' : 'B';
    const done = st.ans[i] != null;
    const ph = `<div class="pair-ph${quiz && !done ? ' quiz' : ''}">${pairPhoto(p, i, 'A', quiz, st)}${pairPhoto(p, i, 'B', quiz, st)}</div>`;
    if (quiz && !done) {
      const target = st.ask[i] === 'A' ? p.a : p.b;
      return `<article class="panel pair" id="pair-${i}">${ph}<div class="qbox">
        <span class="lbl">짝 ${String(i + 1).padStart(2, '0')} · 맞히기</span>
        <p class="q">어느 쪽이 <em>${esc(nm(target))}</em>일까요?</p>
        <div class="qrow"><button type="button" class="chip" data-reveal="${i}">정답 보기</button></div>
      </div></article>`;
    }
    return `<article class="panel pair" id="pair-${i}">${ph}<div class="pb">
      <span class="lbl">짝 ${String(i + 1).padStart(2, '0')}${st.quiz && !canQ(p) ? ' · 사진이 없어 맞히기에서 뺌' : ''}</span>
      <h3 class="pt">${esc(p.title)}</h3>
      ${p.key ? `<p class="key">${esc(p.key)}</p>` : ''}
      ${arr(p.steps).length ? `<ol class="steps">${p.steps.map((s) => `<li><div>${esc(s)}</div></li>`).join('')}</ol>` : ''}
      ${p.trap ? `<div class="trap"><b>흔한 실수</b><span>${esc(p.trap)}</span></div>` : ''}
      <div class="pf">${A.conf(p.conf)}<div class="chips">${A.chip(p.a)}${A.chip(p.b)}</div></div>
    </div></article>`;
  }
  function pairsInner() {
    const ps = arr(A.mod('pairs'));
    const st = Q();
    const ids = Object.keys(st.ans).filter((k) => st.ans[k] != null);
    const got = ids.filter((k) => st.ans[k] === st.ask[k]).length;
    const score = st.quiz ? `<span class="qscore">${got} 맞힘 / ${ids.length} 풂 · 전체 ${ps.filter(canQ).length}</span>` : '';
    return `<div class="gtools"><div class="seg" role="group" aria-label="짝 보기 방식"><button type="button" data-mode="see" aria-pressed="${!st.quiz}">이름 보기</button><button type="button" data-mode="quiz" aria-pressed="${st.quiz}">가리고 맞히기</button></div>${score}${st.quiz ? '<button type="button" class="chip" data-reshuffle>다시 섞기</button>' : ''}</div>
      <div class="pairs" style="margin-top:16px">${ps.map(pairCard).join('')}</div>`;
  }

  // ── 깊이 보기 모듈 ──
  const stepsList = (rows, f, two) => `<ol class="msteps${two ? ' two-col' : ''}">${rows.map((r) => `<li><div>${f(r)}</div></li>`).join('')}</ol>`;
  const R = {
    quarries: (d) => tbl(['석종', '산지', '색', '알갱이', '지금', '메모', '확인'], arr(d).map((q) => `<tr><td class="nm">${esc(q.name)}</td>${td(q.region, 'gn')}${td(q.color)}${td(q.grain)}${td(q.status, 'gw')}${td(q.note, 'gw')}<td class="gn">${A.conf(q.conf)}</td></tr>`)),
    install: (d) => `<div class="two">${['wet', 'dry'].filter((k) => d[k]).map((k) => { const x = d[k]; return `<div class="box"><h4>${esc(x.name)}</h4>${x.how ? `<p>${esc(x.how)}</p>` : ''}<h5>이렇게 가린다</h5>${ul(x.tell, 'acc')}<h5 class="r">조심할 점</h5>${ul(x.risk)}</div>`; }).join('')}</div>${srcBox(d.src)}`,
    sizes: (d) => tbl(['이름', '크기(mm)', '메모'], arr(d).map((s) => `<tr><td class="nm">${esc(s.name)}</td>${td(s.size, 'gmono')}${td(s.note)}</tr>`)),
    joints: (d) => `<div class="cgrid">${arr(d).map((j) => `<div class="box"><h4>${esc(j.name)}</h4><p>${esc(j.look)}</p>${j.note ? `<p class="muted" style="font-size:13px">${esc(j.note)}</p>` : ''}</div>`).join('')}</div>`,
    structure: (d) => `<div class="two">
      <div class="box"><h4>벽돌로 세운 건물(조적조)</h4><h5>이렇게 가린다</h5>${ul(d.masonry && d.masonry.tell, 'acc')}<h5 class="r">조심할 점</h5>${ul(d.masonry && d.masonry.risk)}</div>
      <div class="box"><h4>콘크리트 몸에 입힌 벽돌 옷(치장 벽돌)</h4><h5>이렇게 가린다</h5>${ul(d.veneer && d.veneer.tell, 'acc')}<h5 class="r">조심할 점</h5>${ul(d.veneer && d.veneer.risk)}</div>
    </div>${d.register ? `<div class="callout"><b>건축물대장으로 확정</b>${esc(d.register)}</div>` : ''}${srcBox(d.src)}`,
    efflorescence: (d) => `<dl class="gkv">${[['무엇', d.what], ['왜 생기나', d.why], ['가리는 법', d.tell], ['고치는 법', d.fix], [String(d.level || '').length > 6 ? '얼마나 심각한가' : '', d.level]].filter((r) => r[0] && r[1]).map((r) => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>`,
    fixing: (d) => `<div class="cgrid">${arr(d).map((x) => `<div class="box"><h4>${esc(x.name)}</h4><p>${esc(x.look)}</p><h5>이렇게 가린다</h5><p>${esc(x.tell)}</p>${A.chips(x.ids)}</div>`).join('')}</div>`,
    metalTell: (d) => stepsList(arr(d), (r) => `<span class="gst">${esc(r.step)}</span><span class="ac">${esc(r.action)}</span><span class="rs">${esc(r.result)}</span>`, true),
    sandwichCore: (d) => tbl(['속재료', '보이는 모양', '불', '메모'], arr(d).map((x) => `<tr><td class="nm">${esc(x.core)}</td>${td(x.look, 'gw')}<td class="gn">${fireTag(x.fire)}</td>${td(x.note, 'gw')}</tr>`)),
    windowRead: (d) => stepsList(arr(d), (r) => `<span class="gst">${esc(r.step)}</span><span class="ac">${esc(r.action)}</span><span class="rs">${esc(r.result)}</span>`, true),
    roofCheck: (d) => stepsList(arr(d), (r) => `<span class="gst">${esc(r.step)}${A.lv(r.level)}</span><span class="ac">${esc(r.look)}</span>${r.red ? `<span class="rd">${esc(r.red)}</span>` : ''}`, true),
    asbestosRoof: (d) => `<div class="two"><div class="box"><h4>이렇게 가린다</h4>${ul(d.tell, 'acc')}</div><div style="display:grid;gap:12px;align-content:start">${d.rule ? `<div class="box sevb"><h5>법 규정</h5><p>${esc(d.rule)}</p></div>` : ''}${d.support ? `<div class="box"><h5>지원 제도</h5><p>${esc(d.support)}</p></div>` : ''}</div></div>${srcBox(d.src)}`,
    floorCompare: (d) => tbl(['바닥재', '겉면', '속', '두께', '물', '찍힘', '난방', '값'], arr(d).map((x) => `<tr><td class="gw">${A.chip(x.id)}</td>${td(x.surface, 'gw')}${td(x.core)}${td(x.thick, 'gn')}${td(x.water, 'gw')}${td(x.dent, 'gn')}${td(x.heat, 'gw')}<td class="gn">${A.price(x.price)}</td></tr>`)),
    floorTell: (d) => stepsList(arr(d), (r) => `<span class="gst">${esc(r.step)}</span><span class="ac">${esc(r.action)}</span><span class="rs">${esc(r.result)}</span>`, true),
    wallpaperTell: (d) => tbl(['보는 곳', '실크 벽지', '합지 벽지'], arr(d).map((x) => `<tr><td class="nm">${esc(x.point)}</td>${td(x.silk, 'gw')}${td(x.hapji, 'gw')}</tr>`)),
    asbestosCeiling: (d) => `<dl class="gkv">${[['무엇', d.what], ['언제 많나', d.years]].filter((r) => r[1]).map((r) => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>
      <div class="two"><div class="box"><h4>이렇게 가린다</h4>${ul(d.tell, 'acc')}</div><div style="display:grid;gap:12px;align-content:start">${d.law ? `<div class="box sevb"><h5>법 규정</h5><p>${esc(d.law)}</p></div>` : ''}${d.action ? `<div class="box warnb"><h5>중개할 때</h5><p>${esc(d.action)}</p></div>` : ''}</div></div>${srcBox(d.src)}`,
    moldingRead: (d) => `<dl class="gkv">${arr(d).map((x) => `<dt>${esc(x.look)}</dt><dd>${esc(x.means)}</dd>`).join('')}</dl>`,
    bathRead: (d) => tbl(['보는 곳', '이렇게 본다', '뜻'], arr(d).map((x) => `<tr><td class="nm">${esc(x.point)}</td>${td(x.tell, 'gw')}${td(x.means, 'gw')}</tr>`)),
    topCompare: (d) => tbl(['상판', '뜨거운 냄비', '긁힘', '얼룩', '이음매', '값'], arr(d).map((x) => `<tr><td class="gw">${A.chip(x.id)}</td>${td(x.heat, 'gw')}${td(x.scratch, 'gw')}${td(x.stain, 'gw')}${td(x.seam, 'gw')}<td class="gn">${A.price(x.price)}</td></tr>`)),
    doorRead: (d) => `<dl class="gkv">${arr(d).map((x) => `<dt>${esc(x.point)}</dt><dd>${esc(x.tell)}</dd>`).join('')}</dl>`,
  };
  const LEDE = {
    quarries: '같은 「화강석」이라도 산지마다 색과 알갱이가 다르다. 청주 다가구 외벽엔 국산 포천석·거창석과 중국산이 섞여 있다.',
    install: '돌판을 모르타르로 붙였는지(습식), 철물에 걸었는지(건식)에 따라 하자가 달라진다.',
    structure: '벽돌이 집을 받치는지, 콘크리트 위에 입힌 옷인지. 겉만으로는 짐작이고, 확정은 대장으로 한다.',
    fixing: '판재 외벽은 붙인 방법이 겉에 드러난다. 나사·줄눈·틈을 보면 재료가 좁혀진다.',
    roofCheck: '다가구 누수의 출발점은 대개 옥상이다. 순서대로 걸으며 본다.',
    floorCompare: '바닥재 여섯 가지를 같은 잣대로 놓았다. 이름을 누르면 도감 카드가 열린다.',
    topCompare: '주방 상판 네 가지를 같은 잣대로 놓았다.',
  };
  function generic(d) {
    if (Array.isArray(d)) {
      if (!d.length) return '';
      if (typeof d[0] !== 'object') return ul(d);
      const keys = Array.from(new Set(d.flatMap((x) => Object.keys(x || {}))));
      return tbl(keys, d.map((x) => `<tr>${keys.map((k) => { const v = x[k]; if (k === 'ids' || (Array.isArray(v) && v.every(isId))) return `<td>${A.chips(arr(v))}</td>`; if (isId(v)) return `<td>${A.chip(v)}</td>`; if (k === 'conf') return `<td>${A.conf(v)}</td>`; if (k === 'level') return `<td>${A.lv(v)}</td>`; return `<td>${Array.isArray(v) ? esc(v.join(' · ')) : typeof v === 'object' && v ? esc(JSON.stringify(v)) : esc(v)}</td>`; }).join('')}</tr>`));
    }
    if (d && typeof d === 'object') {
      const rows = Object.keys(d).filter((k) => k !== 'src');
      return `<dl class="gkv">${rows.map((k) => { const v = d[k]; const inner = v && typeof v === 'object' && !Array.isArray(v) ? generic(v) : A.txt(v); return `<dt>${esc(k)}</dt><dd>${inner}</dd>`; }).join('')}</dl>${srcBox(d.src)}`;
    }
    return A.txt(d);
  }
  function count(d) { return Array.isArray(d) ? `${d.length}가지` : ''; }
  function modSection(k) {
    const d = A.mod(k);
    if (d == null) return '';
    const body = (R[k] || generic)(d);
    const lvl = k === 'efflorescence' && d.level && String(d.level).length <= 6 ? A.lv(d.level) : '';
    return `<section class="panel mod" id="mod-${esc(k)}"><div class="mod-h"><h3 class="h3">${esc(A.MODNAME[k] || k)}</h3><span class="gmk">${lvl}<span class="lbl">${esc(count(d))}</span></span></div>${LEDE[k] ? `<p class="lede2">${esc(LEDE[k])}</p>` : ''}${body}</section>`;
  }
  function modGroup(id, en, title, keys) {
    keys = keys.filter((k) => A.mod(k) != null);
    if (!keys.length) return '';
    return `<div id="${id}" class="gsc"><div class="gsub"><span class="lbl">${esc(en)}</span><h3 class="h3">${esc(title)}</h3></div>
      <div class="modlist">${keys.map((k) => `<button type="button" class="chip" data-mod="${esc(k)}">${esc(A.MODNAME[k] || k)}</button>`).join('')}</div>
      ${keys.map(modSection).join('')}</div>`;
  }

  function render(el) {
    if (!document.getElementById('css-gari')) { const s = document.createElement('style'); s.id = 'css-gari'; s.textContent = CSS; document.body.appendChild(s); }
    const faces = arr(A.D.faces);
    const sf = faces.filter((f) => f.kind === 'SF');
    const bd = faces.filter((f) => f.kind === 'BD');
    const ps = arr(A.mod('pairs'));
    const known = new Set([...EXT, ...INT]);
    const rest = Object.keys(A.D.modules || {}).filter((k) => !known.has(k) && !SKIP.has(k) && A.mod(k) != null);
    const extN = EXT.filter((k) => A.mod(k) != null).length, intN = INT.filter((k) => A.mod(k) != null).length;
    const nav = [['g-sf', '돌 표면 가공', sf.length], ['g-bd', '벽돌 쌓기', bd.length], ['g-pairs', '헷갈리는 짝', ps.length], ['g-ext', '외장 깊이 보기', extN], ['g-int', '내장 깊이 보기', intN]];
    if (rest.length) nav.push(['g-etc', '그 밖의 자료', rest.length]);

    const root = document.createElement('div');
    root.className = 'gari';
    root.innerHTML = `${A.head({ lbl: 'TELL APART', title: '비슷한 것 갈라 보기', lede: '같은 돌도 갈고 굽고 쪼는 방법에 따라 다른 얼굴이 되고, 같은 벽돌도 쌓는 무늬가 건물 구조를 말해 준다. 표면 가공, 쌓기 무늬, 헷갈리는 짝, 현장에서 가리는 순서를 한 화면에 모았다.' })}
      <div class="wrap">
        <nav class="panel gnav" aria-label="가리기 차례"><span class="lbl">차례</span><div class="modnav">${nav.map((n) => `<button type="button" class="chip" data-jump="${n[0]}"><b>${n[2]}</b>${esc(n[1])}</button>`).join('')}</div></nav>

        <section class="gsc" id="g-sf"><div class="gsh"><div><span class="lbl">Stone Finish · SF</span><h2 class="h2">돌 표면 가공</h2><p class="lede">같은 화강석이라도 표면을 어떻게 다듬었는지에 따라 색·광·미끄러움이 달라진다. 비치는지, 까끌한지, 쪼은 자국이 있는지부터 본다.</p></div></div>
          <div class="faces">${sf.map(faceCard).join('')}</div></section>

        <section class="gsc" id="g-bd"><div class="gsh"><div><span class="lbl">Brick Bond · BD</span><h2 class="h2">벽돌 쌓기 무늬</h2><p class="lede">짧은 면(마구리)이 보이는지가 첫 단서다. 길이면만 보이면 콘크리트 몸에 입힌 벽돌 옷일 가능성이 크다.</p></div></div>
          <div class="faces">${bd.map(faceCard).join('')}</div></section>

        <section class="gsc" id="g-pairs"><div class="gsh"><div><span class="lbl">Confusing Pairs</span><h2 class="h2">헷갈리는 짝 ${ps.length}</h2><p class="lede">사진 두 장을 나란히 놓고, 현장에서 순서대로 무엇을 보면 갈리는지 적었다. 「가리고 맞히기」로 바꾸면 이름을 가리고 시험한다.</p></div></div>
          <div id="g-pairs-in">${pairsInner()}</div></section>

        ${modGroup('g-ext', 'Exterior · Deep', '외장 깊이 보기', EXT)}
        ${modGroup('g-int', 'Interior · Deep', '내장 깊이 보기', INT)}
        ${rest.length ? modGroup('g-etc', 'More', '그 밖의 자료', rest) : ''}
        <div style="height:clamp(40px,6vw,80px)"></div>
      </div>`;
    el.innerHTML = '';
    el.appendChild(root);

    const redrawPairs = (keepId, focusSel) => {
      const box = root.querySelector('#g-pairs-in');
      const old = keepId != null ? document.getElementById('pair-' + keepId) : null;
      const before = old ? old.getBoundingClientRect().top : 0;
      box.innerHTML = pairsInner();
      if (old) { const n = document.getElementById('pair-' + keepId); if (n) window.scrollBy(0, n.getBoundingClientRect().top - before); }
      // 다시 그린 뒤 포커스가 BODY 로 떨어지지 않게 같은 자리로 되돌림
      const f = focusSel && box.querySelector(focusSel); if (f) f.focus({ preventScroll: true });
    };

    root.addEventListener('click', (ev) => {
      const t = ev.target;
      const j = t.closest('[data-jump]');
      if (j) { const n = document.getElementById(j.dataset.jump); if (n) n.scrollIntoView({ block: 'start' }); return; }
      const m = t.closest('[data-mode]');
      if (m) { const st = Q(); const q = m.dataset.mode === 'quiz'; if (st.quiz !== q) { st.quiz = q; st.ask = {}; st.ans = {}; redrawPairs(null, `[data-mode="${m.dataset.mode}"]`); } return; }
      if (t.closest('[data-reshuffle]')) { const st = Q(); st.ask = {}; st.ans = {}; redrawPairs(null, '[data-reshuffle]'); return; }
      const pk = t.closest('[data-pick]');
      if (pk) { ev.preventDefault(); const v = pk.dataset.pick; if (!v) return; const [i, side] = v.split(':'); Q().ans[i] = side; redrawPairs(i, `#pair-${i} .pair-ph button:nth-child(${side === 'A' ? 1 : 2})`); return; }
      const rv = t.closest('[data-reveal]');
      if (rv) { const i = rv.dataset.reveal; Q().ans[i] = 'X'; redrawPairs(i, `#pair-${i} .pair-ph button`); }
    });
  }

  A.views.gari = { render };
})();
