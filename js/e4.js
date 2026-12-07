/* ============================================================
   ETAPA 3 · a dupla do aluguel (planos C e D)
   mesma lógica da dupla da venda: o C mora no apartamento antes de alugar, o D aluga logo.
   Nos dois a casa vem do financiamento da Júlia mais o que a gente juntar; o D é o destaque
   (e no calendário dele uma barrinha empurra a compra da casa pra frente, até jul/28).
   (nomes com prefixo AL_ pra não colidir com os das outras etapas)
   ============================================================ */

/* ---------------- ponte: e se a gente não vender? ---------------- */
scene({
  id: 'e4-abre', etapa: '3', title: 'E se a gente alugar?',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">E se a gente não vender?</h1>
    ${[['A', 200], ['B', 520], ['C', 1080], ['D', 1400]].map(([l, x]) => `<div class="abs t-hero bl4 bl${l}" style="${S(x, 300, 300)};font-size:300px;line-height:.78;text-align:center">${l}</div>`).join('')}
    <div class="abs dsp" style="${S(1420, 280, 260, 270)}">${G.sparkles(30, [[4, 6, 1], [96, 0, 0.8], [100, 92, 0.7], [0, 96, 0.55]])}</div>
    <svg class="ov">
      <path class="stroke bv" stroke-width="3" d="M210,610 L810,610 M210,596 L210,624 M810,596 L810,624"/>
      <path class="stroke vl br" stroke-width="3" d="M1090,610 L1690,610 M1090,596 L1090,624 M1690,596 L1690,624"/>
    </svg>
    ${GRP('vd', 510, 610, 60, 'g0')}${GRP('al', 1390, 610, 60, 'g1')}
    <p class="abs t-m fr" style="${S(120, 744, 1600)}">O apartamento fica com a gente.</p>
    <p class="abs t-m dim2 fr" style="${S(120, 800, 1600)}">E a casa vem do financiamento da Júlia, mais o dinheiro que a gente juntar.</p>
  `,
  build(B) {
    gsap.set('.bv,.br', { autoAlpha: 0 });
    gsap.set('.blC,.blD', { color: 'rgba(91,75,200,0)', webkitTextStroke: '2px rgba(91,75,200,.4)' });
    B.enter((t) => {
      A.title(t, '.ttl', 0);
      A.rise(t, B.qa('.bl4'), 0.2, { st: 0.1 });
      A.draw(t, '.bv, .br', 0.5, { d: 0.8 }); A.pop(t, '.g0, .g1', 0.9, { st: 0.15 });
      gsap.set('.dsp', { autoAlpha: 0 });
    }, ['Até aqui, a dupla da venda. Agora a outra dupla: e se a gente não vender o apartamento?']);
    B.beat('a dupla do aluguel', (t) => {
      A.dim(t, '.blA, .blB, .bv, .g0', 0, { to: 0.18 });
      t.to('.blC, .blD', { color: 'rgba(91,75,200,1)', webkitTextStroke: '2px rgba(91,75,200,1)', duration: 0.7, ease: 'power2.out', stagger: 0.25 }, 0.2);
      A.fade(t, '.dsp', 0.9);
      A.lines(t, B.qa('.fr'), 0.6, { st: 0.25 });
    }, ['Nos planos C e D, a gente fica com o apartamento e coloca ele pra alugar.',
        'E a casa a gente compra do jeito que já planejava antes de pensar nesse apartamento: com o financiamento da Júlia, mais o dinheiro que a gente juntar.',
        'A lógica é a mesma da venda: o C mora lá um tempo antes, o D age logo.']);
    shine(B);
  },
});

/* ---------------- calendário do aluguel: duas faixas por ano ----------------
   em cima, o apartamento; embaixo, a nossa casa. Entre as faixas, os selos:
   chave preta (posse do apartamento), chave dourada (chave da casa) e caminhão (mudança) */
const AL_CX = 270, AL_CW = 101;
const AL_RY = [300, 382, 550], AL_RH = [64, 150, 150];
const AL_X = (m) => AL_CX + m * AL_CW;
const AL_LY = (r, l) => (r === 0 ? AL_RY[0] + 12 : AL_RY[r] + (l ? 98 : 12)); // l=0 apartamento, l=1 casa
const AL_BAR = (b) => `<div class="ph bar ${b.c} b-${b.k}" style="${S(AL_X(b.m) + 3, AL_LY(b.r, b.l), b.n * AL_CW - 6, 40)}">${b.lb ? `<span>${b.lb}</span>` : ''}</div>`;
const AL_PIN = ([cls, m, r, kind, dx = 0]) => `<div class="rbadge alpin ${kind === 'casa' ? 'casa' : ''} ${cls}" style="${S(AL_X(m) - 21 + dx, AL_RY[r] + 54, 42, 42)}">${kind === 'truck' ? G.ic('truck') : G.key(kind, 28)}</div>`;
const AL_GRID = () => `<div class="cal">
  ${MES.map((m, i) => `<div class="mh" style="${S(AL_X(i), 262, AL_CW - 6)}">${m}</div>`).join('')}
  ${['2026', '2027', '2028'].map((y, r) => `<div class="yr" style="${S(120, AL_RY[r] + AL_RH[r] / 2 - 16)}">${y}</div>`).join('')}
  ${AL_RY.map((y, r) => MES.map((_, i) => `<div class="cell ${r === 0 && i < 11 ? 'past' : ''}" style="${S(AL_X(i), y, AL_CW - 6, AL_RH[r])}${r === 0 && i < 11 ? ';border-style:dashed;opacity:.45' : ''}"></div>`).join('')).join('')}
  ${[1, 2].map((r) => G.ic('building-2', 'lane', `left:228px;top:${AL_RY[r] + 19}px`) + G.ic('house', 'lane', `left:228px;top:${AL_RY[r] + 105}px`)).join('')}
</div>`;
const AL_INF = (cls, dt, t, d, sw) => `<div class="abs inf ${cls}" style="${S(AL_CX, 736, 1560)};display:flex;gap:40px;align-items:flex-start">
  <div style="flex:0 0 380px"><div class="t-h" style="font-size:54px;white-space:nowrap">${dt}</div>${sw ? `<div class="ph ${sw}" style="position:relative;width:120px;height:18px;margin-top:14px;padding:0"></div>` : ''}</div>
  <div style="flex:1;padding-top:4px"><div class="t-m" style="font-size:36px"><b>${t}</b></div><div class="t-b dim2" style="margin-top:8px">${d}</div></div></div>`;
const AL_TRUCKS = (n) => Array.from({ length: n }, () => G.ic('truck', '', 'width:30px;height:30px;stroke-width:2')).join('');

const AL_SCENE = (P) => scene({
  id: P.id, etapa: '3', title: P.hud,
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1600)}">${P.h1}</h1>
    ${AL_GRID()}
    ${P.bars.map(AL_BAR).join('')}
    ${P.bars.filter((b) => b.cont).map((b) => `<div class="abs cont c-${b.k}" style="${S(AL_X(12) + 2, AL_LY(b.r, b.l) + 8, 24, 24)}">${G.ic('chevron-right', '', 'width:24px;height:24px;color:var(--rent);stroke-width:2.5')}</div>`).join('')}
    ${P.pins.map(AL_PIN).join('')}
    ${AL_INF('i-vazio', P.plan, P.name, P.intro)}
    ${P.beats.map((b, i) => AL_INF('i' + i, b.dt, b.t, b.d, b.sw)).join('')}
    ${AL_INF('i-fim', P.end.dt, P.end.t, P.end.d)}
    <div class="abs side" style="${S(1530, 300, 340)}">${P.side.map((s, i) => `<div class="sd sd${i}" style="margin-bottom:24px"><div class="t-xs">${s[0]}</div><div class="t-m" style="font-size:28px;display:flex;gap:10px;align-items:center"><b>${s[1]}</b>${s[2] || ''}</div></div>`).join('')}</div>
    ${P.extra || ''}
  `,
  build(B) {
    gsap.set('.bar,.alpin,.cont,.sd', { autoAlpha: 0 });
    gsap.set(B.qa('.inf'), { autoAlpha: 0 });
    let cur = '.i-vazio';
    const info = (t, sel, p = 0.25) => { A.out(t, cur, p - 0.25, { y: -20 }); A.rise(t, sel, p, { y: 26 }); cur = sel; };
    const paint = (t, sel, p = 0) => { gsap.set(sel, { clipPath: 'inset(0% 100% 0% 0%)' }); t.to(sel, { autoAlpha: 1, duration: 0.01 }, p).to(sel, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'swift' }, p); };
    const pin = (t, sel, p = 0) => A.pop(t, sel, p, { from: 0.2, ease: 'back.out(2.2)' });
    B.enter((t) => {
      A.title(t, '.ttl', 0);
      A.rise(t, B.qa('.mh'), 0.2, { y: 10, st: 0.02 });
      A.rise(t, B.qa('.yr, .lane'), 0.25, { x: -20, y: 0, st: 0.06 });
      gsap.set(B.qa('.cell'), { autoAlpha: 0, scale: 0.6 });
      t.to(B.qa('.cell'), { autoAlpha: (i, el) => (el.classList.contains('past') ? 0.45 : 1), scale: 1, duration: 0.5, ease: 'back.out(1.6)', stagger: { amount: 0.7, grid: [3, 12], from: 'start' } }, 0.3);
      A.rise(t, '.i-vazio', 0.9);
      if (P.enter) P.enter(t);
    }, P.notes);
    P.beats.forEach((b, i) => B.beat(b.lb, (t) => {
      b.paint.forEach((k, j) => {
        paint(t, '.b-' + k, j * 0.45);
        if (P.bars.find((x) => x.k === k && x.cont)) A.fade(t, '.c-' + k, j * 0.45 + 0.8);
      });
      (b.pins || []).forEach((s, j) => pin(t, '.' + s, 0.8 + j * 0.3));
      info(t, '.i' + i, 0.3);
      if (b.fx) b.fx(t);
    }, b.no));
    B.beat(P.end.lb, (t) => { A.rise(t, B.qa('.sd'), 0, { x: 20, y: 0, st: 0.2 }); info(t, '.i-fim', 0.25); if (P.end.fx) P.end.fx(t); }, P.end.no);
    if (P.post) P.post(B, info);
    shine(B);
  },
});

/* ---------------- plano C: morar 1 ano e depois alugar ---------------- */
AL_SCENE({
  id: 'e4-calC', hud: 'Plano C, mês a mês', h1: 'Plano C: morar 1 ano e depois alugar',
  plan: 'Plano C', name: 'Morar 1 ano e depois alugar', intro: 'Em cima, o apartamento. Embaixo, a nossa casa. Os selos no meio marcam as chaves e as mudanças.',
  notes: ['Agora o plano C, mês a mês, no mesmo calendário de antes.', 'A diferença é que aqui são duas faixas por ano: em cima, o que acontece com o apartamento; embaixo, a compra da nossa casa.'],
  bars: [
    { k: 'compra', c: 'y', r: 0, l: 0, m: 11, n: 1, lb: 'Compra' },
    { k: 'contrato', c: 'k', r: 1, l: 0, m: 0, n: 1, lb: 'Contrato' },
    { k: 'cart1', c: 'ct', r: 1, l: 0, m: 1, n: 1, lb: 'Cartório' },
    { k: 'mor1', c: 'o', r: 1, l: 0, m: 2, n: 10, lb: 'Morando no apartamento' },
    { k: 'mor2', c: 'o', r: 2, l: 0, m: 0, n: 4, lb: 'Morando no apartamento' },
    { k: 'casa', c: 'gh', r: 2, l: 1, m: 0, n: 3, lb: 'Financiamento da casa' },
    { k: 'cart3', c: 'ct', r: 2, l: 1, m: 3, n: 1, lb: 'Cartório' },
    { k: 'an', c: 'an', r: 2, l: 0, m: 4, n: 1, lb: 'Anúncio' },
    { k: 'alug', c: 'al2', r: 2, l: 0, m: 5, n: 7, lb: 'Alugado', cont: true },
  ],
  pins: [['pk', 2, 1, 'ap'], ['pt1', 2, 1, 'truck', 48], ['pg', 4, 2, 'casa'], ['pt2', 4, 2, 'truck', 48]],
  beats: [
    { lb: 'o começo é igual (dez/26–fev/27)', paint: ['compra', 'contrato', 'cart1'], pins: ['pk'], dt: 'dez a fev', sw: 'ct', t: 'O começo é igual',
      d: 'Compra, contrato e cartório, como na venda. No fim de fevereiro, a chave preta: a posse do apartamento.',
      no: ['O começo é igual aos outros planos: compra em dezembro, contrato em janeiro e cartório em fevereiro.', 'No fim de fevereiro, a chave preta: a posse.'] },
    { lb: '14 meses morando no apartamento', paint: ['mor1', 'mor2'], pins: ['pt1'], dt: '14 meses', sw: 'o', t: 'Morando no apartamento',
      d: 'De mar/27 a abr/28. Primeira mudança: do aluguel pro apartamento. No lugar do aluguel, a parcela.',
      no: ['Aí a gente se muda pro apartamento. Primeira mudança, o caminhãozinho.', 'Catorze meses morando lá, de março de 2027 a abril de 2028, pagando a parcela no lugar do aluguel e com tempo pra se planejar.'] },
    { lb: 'Financiamento da casa (jan–mar/28)', paint: ['casa'], dt: 'jan a mar/28', sw: 'gh', t: 'Comprar a casa',
      d: 'Ainda morando no apartamento: financiamento da Júlia, mais o dinheiro que a gente juntar. Uns 3 meses.',
      no: ['Já em 2028, ainda morando lá, a gente compra a casa: com o financiamento da Júlia, mais o dinheiro que a gente juntar.', 'De novo, uns três meses de espera: janeiro, fevereiro e março.'] },
    { lb: 'Cartório da casa (abr/28)', paint: ['cart3'], pins: ['pg', 'pt2'], dt: 'abr/28', sw: 'ct', t: 'Cartório: registro da casa',
      d: 'A chave da casa vem no fim do mês, já em maio. Segunda mudança: do apartamento pra casa.',
      no: ['Abril é o cartório da casa. A chave dourada vem no fim do mês, já em maio de 2028.', 'E aí vem a segunda mudança: do apartamento pra casa.'] },
    { lb: 'Anúncio e aluguel (mai/28 em diante)', paint: ['an', 'alug'], dt: 'mai/28', sw: 'al2', t: 'Arrumar e alugar',
      d: 'Com o apartamento vazio, pintura e anúncio em maio. Alugado a partir de junho, rendendo todo mês.',
      no: ['Com a gente na casa, o apartamento fica vazio: em maio, pintura e anúncio.', 'A partir de junho de 2028 ele está alugado, rendendo todo mês.'] },
  ],
  end: { lb: 'a conclusão do plano C', dt: 'Plano C', t: 'Casa em mai/28, com duas mudanças', d: 'E o apartamento continua nosso, alugado a partir de jun/28.',
    no: ['Resumindo o plano C: chave da casa em maio de 2028, duas mudanças no caminho, e o apartamento alugado a partir de junho de 2028.'] },
  side: [['mai/28', 'chave da casa', G.key('casa', 30)], ['a partir de jun/28', 'apartamento alugado'], ['mar/27 e mai/28', '2 mudanças', AL_TRUCKS(2)]],
});

/* ---------------- plano D: a apresentação especial ---------------- */
scene({
  id: 'e4-d', etapa: '3', title: 'Plano D', theme: 'blue',
  html: `
    <div class="abs t-m dim2 kk" style="${S(124, 300)}">Plano D</div>
    <h1 class="abs t-hero ttl" style="${S(116, 350, 1000)};font-size:124px;white-space:nowrap">Alugar logo</h1>
    <p class="abs t-m dim2 sb" style="${S(124, 496, 940)};font-size:38px;line-height:1.24">e seguir com o plano que a gente já tinha:<br><span style="color:var(--fg)">comprar a casa com o financiamento da Júlia,<br>mais o dinheiro que a gente juntar</span></p>
    <div class="abs flow" style="${S(124, 700, 900)};display:flex;align-items:center;gap:22px">
      <span class="fl rbadge" style="position:relative;width:66px;height:66px">${G.key('ap', 40)}</span>
      ${G.ic('chevron-right', 'fl', 'width:34px;height:34px;color:var(--fg3)')}
      <span class="fl rbadge" style="position:relative;width:66px;height:66px;color:var(--rent)">${G.ic('calendar-clock', '', 'width:34px;height:34px')}</span>
      ${G.ic('chevron-right', 'fl', 'width:34px;height:34px;color:var(--fg3)')}
      <span class="fl rbadge casa" style="position:relative;width:66px;height:66px">${G.key('casa', 42)}</span>
    </div>
    <svg class="ov">
      <circle class="ring" cx="1400" cy="540" r="300" fill="none" stroke="#F2B416" stroke-width="3" stroke-dasharray="2 16" stroke-linecap="round"/>
      <circle class="stroke gd ring2" stroke-width="2" cx="1400" cy="540" r="340"/>
    </svg>
    <div class="abs t-hero bigD" style="${S(1100, 240, 600, 600)};font-size:520px;line-height:1;display:grid;place-items:center;padding-top:20px">D</div>
    <div class="abs dsp" style="${S(1100, 240, 600, 600)}">${G.sparkles(56, [[12, 14, 1], [90, 10, 0.8], [94, 84, 0.9], [8, 86, 0.65], [52, -6, 0.5]])}</div>
  `,
  build(B) {
    gsap.set('.bigD', { color: 'rgba(242,180,22,0)', webkitTextStroke: '3px rgba(242,180,22,1)' });
    B.enter((t) => {
      A.rise(t, '.kk', 0); A.title(t, '.ttl', 0.1); A.lines(t, '.sb', 0.6);
      A.draw(t, '.ring2', 0.3, { d: 1.4 });
      A.pop(t, '.ring', 0.5, { from: 0.85, d: 1.2, ease: 'expo.out' });
      A.pop(t, '.bigD', 0.4, { from: 0.6, d: 1.0, ease: 'back.out(1.4)' });
      t.to('.bigD', { color: 'rgba(242,180,22,1)', duration: 0.8, ease: 'power2.out' }, 1.3);
      A.fade(t, '.dsp', 1.5);
      A.pop(t, B.qa('.fl'), 1.4, { st: 0.12, from: 0.4 });
    }, ['E por último, o plano D. Esse é o meu favorito.',
        'A ideia: pegou a posse, já coloca pra alugar. Com o aluguel dele a gente paga o nosso por um tempo curto, e usa esse tempo pra se organizar.',
        'E segue o plano que a gente já tinha antes do apartamento: comprar a casa com o financiamento da Júlia, mais o dinheiro que a gente juntar.']);
    B.ambient(() => gsap.timeline().to(B.qa('.ring'), { rotation: 360, svgOrigin: '1400 540', duration: 70, repeat: -1, ease: 'none' }));
    shine(B);
  },
});

/* ---------------- plano D, mês a mês ----------------
   no último passo aparece uma barrinha: ela empurra o financiamento, o cartório, a chave da casa
   e a mudança pra frente, até a chave em jul/28. O "alugado que paga o nosso" estica junto e o
   "alugado" depois da mudança encolhe. Meses contados de jan/27 (0) até dez/28 (23). */
const AL_MY = (i) => `${MES[i % 12]}/${27 + Math.floor(i / 12)}`;
const AL_DMAX = 11; // 11 meses depois do plano original: chave da casa em jul/28
function AL_DSET(B, s, anim = true) {
  const to = (el, v) => (anim ? gsap.to(el, { ...v, duration: 0.32, ease: 'power2.out', overwrite: 'auto' }) : gsap.set(el, v));
  const show = (el, n, v, html) => {
    if (!el) return;
    if (n <= 0) { gsap.killTweensOf(el); el.style.display = 'none'; return; }
    const was = el.style.display === 'none';
    el.style.display = '';
    if (html != null) el.innerHTML = html;
    if (was && anim) { gsap.set(el, { left: v.left, top: v.top, width: Math.min(v.width, 24) }); to(el, { width: v.width }); }
    else to(el, v);
  };
  // um período que pode atravessar a virada do ano: parte em 2027 (base) e parte em 2028 (extra)
  const span = (base, extra, start, n, put) => {
    const a = Math.max(0, Math.min(start + n, 12) - start), b0 = Math.max(start, 12), b = Math.max(0, start + n - b0);
    put(B.q(base), 1, Math.min(start, 11), a);
    put(B.q(extra), 2, b0 - 12, b);
  };
  const bar = (l, lab) => (el, r, m, n) => show(el, n, { left: AL_X(m) + 3, top: AL_LY(r, l), width: n * AL_CW - 6 }, lab(n) ? `<span>${lab(n)}</span>` : '');
  const frame = (el, r, m, n) => show(el, n, { left: AL_X(m) - 4, top: AL_LY(r, 0) - 8, width: n * AL_CW + 2 });
  const key = 7 + s, kr = key < 12 ? 1 : 2, km = key % 12;
  span('.b-alug1', '.x-alug1', 3, 4 + s, bar(0, (n) => (n >= 4 ? 'Alugado: paga o nosso aluguel' : n >= 2 ? 'Alugado' : '')));
  span('.df1', '.x-df1', 3, 4 + s, frame);
  span('.b-casa', '.x-casa', 3 + s, 3, bar(1, (n) => (n >= 3 ? 'Financiamento da casa' : n === 2 ? 'Financiamento' : '')));
  span('.b-cart3', '.x-cart3', 6 + s, 1, bar(1, () => 'Cartório'));
  span('.b-alug2', '.b-alug3', key, 24 - key, bar(0, (n) => (n >= 2 ? 'Alugado' : '')));
  to(B.q('.pg'), { left: AL_X(km) - 21, top: AL_RY[kr] + 54 });
  to(B.q('.pt'), { left: AL_X(km) - 21 + 48, top: AL_RY[kr] + 54 });
  B.q('.sd0 .mk').textContent = AL_MY(key);
  B.q('.sd2 .t-xs').textContent = AL_MY(key);
  B.q('.sl-n').textContent = `${4 + s} meses`;
}
AL_SCENE({
  id: 'e4-calD', hud: 'Plano D, mês a mês', h1: 'Plano D: alugar logo',
  plan: 'Plano D', name: 'Alugar logo', intro: 'O mesmo calendário: em cima, o apartamento; embaixo, a nossa casa.',
  notes: ['Agora o plano D no calendário.'],
  extra: `<div class="abs tsp" style="${S(790, 80, 90, 90)}">${G.sparkles(24, [[10, 18, 1], [86, 6, 0.75], [76, 88, 0.6]])}</div>
    <div class="abs dframe df1" style="${S(AL_X(3) - 4, AL_LY(1, 0) - 8, 4 * AL_CW + 2, 56)}"></div>
    <div class="abs dframe x-df1" style="${S(AL_X(0) - 4, AL_LY(2, 0) - 8, AL_CW + 2, 56)};display:none"></div>
    ${[['alug1', 'al', 0], ['casa', 'gh', 1], ['cart3', 'ct', 1]].map(([k, c, l]) => `<div class="ph ${c} dyn x-${k}" style="${S(AL_X(0) + 3, AL_LY(2, l), AL_CW - 6, 40)};display:none"></div>`).join('')}
    ${AL_INF('i-sl', 'Flexível', 'A casa vem quando o dinheiro estiver pronto', 'Até jul/28, o aluguel do apartamento segue pagando o nosso. Depois da mudança, ele continua alugado.')}
    <div class="abs interactive slw" style="${S(1530, 568, 330)}">
      <div class="t-xs">E se a casa vier depois?</div>
      <input class="al-rng" type="range" min="0" max="${AL_DMAX}" step="1" value="0" aria-label="Mês da chave da casa">
      <div class="sl-ends t-xs"><span>ago/27</span><span>jul/28</span></div>
      <div class="sl-out"><div class="t-xs">o aluguel dele paga o nosso por</div><div class="t-m" style="font-size:28px"><b class="sl-n">4 meses</b></div></div>
    </div>`,
  enter: (t) => { A.fade(t, '.tsp', 0.9); },
  // a barrinha: arrastar empurra a compra da casa pra frente (só nesta folha)
  post: (B, info) => {
    const rng = B.q('.al-rng');
    gsap.set('.slw', { autoAlpha: 0 });
    rng.addEventListener('input', () => AL_DSET(B, +rng.value));
    rng.addEventListener('change', () => rng.blur());
    const reset = () => { if (+rng.value !== 0) { rng.value = 0; AL_DSET(B, 0); } };
    B.beat('e se a casa vier depois? (barrinha)', (t) => {
      t.call(reset, null, 0.02); // um tiquinho depois do rótulo: dispara tanto avançando quanto voltando
      A.rise(t, '.slw', 0.1, { x: 20, y: 0 });
      info(t, '.i-sl', 0.35);
    }, ['E o D ainda tem uma vantagem: ele é flexível. A casa não precisa vir em agosto de 2027.',
        'Se o dinheiro demorar mais, é só arrastar a barrinha: a gente continua onde mora hoje, com o aluguel pago pelo apartamento, e a casa vem depois. Dá pra ir até julho de 2028.',
        'E depois da mudança, o apartamento continua alugado do mesmo jeito.']);
  },
  bars: [
    { k: 'compra', c: 'y', r: 0, l: 0, m: 11, n: 1, lb: 'Compra' },
    { k: 'contrato', c: 'k', r: 1, l: 0, m: 0, n: 1, lb: 'Contrato' },
    { k: 'cart1', c: 'ct', r: 1, l: 0, m: 1, n: 1, lb: 'Cartório' },
    { k: 'an', c: 'an', r: 1, l: 0, m: 2, n: 1, lb: 'Anúncio' },
    { k: 'alug1', c: 'al', r: 1, l: 0, m: 3, n: 4, lb: 'Alugado: paga o nosso aluguel' },
    { k: 'casa', c: 'gh', r: 1, l: 1, m: 3, n: 3, lb: 'Financiamento da casa' },
    { k: 'cart3', c: 'ct', r: 1, l: 1, m: 6, n: 1, lb: 'Cartório' },
    { k: 'alug2', c: 'al2', r: 1, l: 0, m: 7, n: 5, lb: 'Alugado' },
    { k: 'alug3', c: 'al2', r: 2, l: 0, m: 0, n: 12, lb: 'Alugado', cont: true },
  ],
  pins: [['pk', 2, 1, 'ap'], ['pg', 7, 1, 'casa'], ['pt', 7, 1, 'truck', 48]],
  beats: [
    { lb: 'o começo é igual (dez/26–fev/27)', paint: ['compra', 'contrato', 'cart1'], pins: ['pk'], dt: 'dez a fev', sw: 'ct', t: 'O começo é igual',
      d: 'Compra, contrato e cartório. No fim de fevereiro, a chave preta: a posse do apartamento.',
      no: ['O começo é o mesmo de todos: compra, contrato, cartório e a chave preta no fim de fevereiro.'] },
    { lb: 'Anúncio (mar/27)', paint: ['an'], dt: 'mar/27', sw: 'an', t: 'Arrumar e anunciar',
      d: 'Logo depois da posse: pintura e anúncio. Eu cuido disso como corretor.',
      no: ['Já em março, logo depois da posse, a gente arruma o apartamento e anuncia pra alugar. Essa parte eu faço como corretor.'] },
    { lb: 'Alugado: paga o nosso aluguel (abr–jul/27)', paint: ['alug1'], dt: 'abr a jul/27', sw: 'al', t: 'O aluguel dele paga o nosso',
      d: 'A gente segue onde mora hoje, e o aluguel do apartamento cobre o nosso. Tempo pra se organizar sem pressa.',
      fx: (t) => A.pop(t, '.df1', 0.9, { from: 1.08, d: 0.7, ease: 'power3.out' }),
      no: ['Em abril ele já está alugado. E aqui está o pulo do gato: o aluguel dele paga o nosso.', 'A gente continua onde mora hoje, sem pagar do bolso, e usa esse tempo pra se organizar com calma.'] },
    { lb: 'Financiamento da casa (abr–jun/27)', paint: ['casa'], dt: 'abr a jun/27', sw: 'gh', t: 'Comprar a casa',
      d: 'O plano que a gente já tinha: financiamento da Júlia, mais o dinheiro que a gente juntar. Uns 3 meses.',
      no: ['Ao mesmo tempo, a gente segue o plano que já tinha antes do apartamento: comprar a casa com o financiamento da Júlia, mais o dinheiro que a gente juntar.', 'Os mesmos três meses de espera do financiamento: abril, maio e junho.'] },
    { lb: 'Cartório da casa (jul/27)', paint: ['cart3'], pins: ['pg', 'pt'], dt: 'jul/27', sw: 'ct', t: 'Cartório: registro da casa',
      d: 'A chave da casa vem no fim do mês, já em agosto. Uma mudança só: do aluguel direto pra casa.',
      no: ['Julho é o cartório da casa. A chave dourada vem no fim do mês, já em agosto de 2027.', 'E uma mudança só: de onde a gente mora hoje direto pra casa.'] },
    { lb: 'Alugado (ago/27 em diante)', paint: ['alug2', 'alug3'], dt: 'ago/27', sw: 'al2', t: 'O apartamento segue alugado',
      d: 'A gente sai do aluguel, e o apartamento continua rendendo todo mês.',
      no: ['Daí pra frente a gente sai do aluguel, e o apartamento continua alugado, rendendo todo mês.'] },
  ],
  end: { lb: 'a conclusão do plano D', dt: 'Plano D', t: 'Casa em ago/27, com uma mudança só', d: 'E o apartamento continua nosso, alugado desde abr/27.',
    fx: (t) => A.mark(t, '.sd0 .mk', 0.7),
    no: ['Resumindo o plano D: a chave da casa vem em agosto de 2027, com uma mudança só.', 'E o apartamento continua nosso, alugado desde abril de 2027.'] },
  side: [['<span class="mk">ago/27</span>', 'chave da casa', G.key('casa', 30)], ['a partir de abr/27', 'apartamento alugado'], ['ago/27', '1 mudança', AL_TRUCKS(1)]],
});

/* ---------------- onde a gente mora: C × D, e o peso de cada mudança ---------------- */
const AL_G0 = 300, AL_GPM = 56;
const alx = (m) => AL_G0 + m * AL_GPM;
const AL_STRIP = (segs, y, h, cls) => segs.map(([c, m, n, lb]) => `<div class="ph ${c} ${cls}" style="${S(alx(m) + 2, y, n * AL_GPM - 4, h)};${lb ? 'font-size:18px' : 'padding:0'}">${lb ? `<span>${lb}</span>` : ''}</div>`).join('');
const AL_LC = { mora: [['rq', 0, 3, 'aluguel'], ['o', 3, 14, 'no apartamento'], ['cs', 17, 8, 'na nossa casa']], ap: [['k', 0, 3], ['o', 3, 14], ['an', 17, 1], ['al2', 18, 7]] };
const AL_LD = { mora: [['rq', 0, 4, 'aluguel'], ['rqp', 4, 4, 'pago pelo apartamento'], ['cs', 8, 17, 'na nossa casa']], ap: [['k', 0, 3], ['an', 3, 1], ['al', 4, 4], ['al2', 8, 17]] };
const AL_COST = [['receipt', 'Custo de cada mudança', 'frete, embalagem, montagem e ajustes'], ['sofa', 'Móveis antigos', 'cada mudança é um risco a mais pra eles'], ['zap-off', 'Desgaste físico e mental', 'encaixotar, carregar e arrumar tudo de novo']];
scene({
  id: 'e4-lado', etapa: '3', title: 'Onde a gente mora',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">Onde a gente mora</h1>
    <div class="abs lc" style="${S(120, 318, 170)}"><div class="t-m violet" style="font-size:34px"><b>Plano C</b></div><div class="t-xs mvc">2 mudanças</div></div>
    <div class="abs ld" style="${S(120, 568, 170)}"><div class="t-m violet" style="font-size:34px;position:relative;display:inline-block"><b>Plano D</b>${G.sparkles(16, [[104, -8, 1], [-6, 96, 0.6]])}</div><div class="t-xs mvd">1 mudança</div></div>
    ${AL_STRIP(AL_LC.mora, 330, 52, 'sc')}${AL_STRIP(AL_LC.ap, 390, 16, 'sc')}
    ${AL_STRIP(AL_LD.mora, 580, 52, 'sd')}${AL_STRIP(AL_LD.ap, 640, 16, 'sd')}
    ${[[3, 282, 'c'], [17, 282, 'c'], [8, 532, 'd']].map(([m, y, k]) => `<div class="rbadge trk tk${k}" style="${S(alx(m) - 21, y - 6, 42, 42)}">${G.ic('truck')}</div>`).join('')}
    <svg class="ov">
      <path class="stroke thin ax" d="M${AL_G0},716 L${alx(25)},716"/>
      ${[0, 1, 13].map((m) => `<path class="stroke thin axt" d="M${alx(m)},706 L${alx(m)},726"/>`).join('')}
      <path class="stroke dm" stroke-width="2" stroke-dasharray="5 6" d="M${alx(17)},412 L${alx(17)},486 M${alx(8)},486 L${alx(8)},528"/>
      <path class="stroke dm" stroke-width="2" d="M${alx(8)},486 L${alx(17)},486 M${alx(8) - 8},494 L${alx(8) + 8},478 M${alx(17) - 8},494 L${alx(17) + 8},478"/>
    </svg>
    <div class="abs t-xs ay" style="${S(alx(0) - 20, 734)}">dez/26</div>
    <div class="abs t-s ay" style="${S(alx(1) + 10, 734)}"><b style="color:var(--fg)">2027</b></div>
    <div class="abs t-s ay" style="${S(alx(13) + 10, 734)}"><b style="color:var(--fg)">2028</b></div>
    <div class="abs tag mkr d7" style="${S((alx(8) + alx(17)) / 2 - 80, 442)}">9 meses antes</div>
    ${AL_COST.map(([ic, h, d], i) => `<div class="abs cost cs${i}" style="${S(120 + i * 570, 816, 540)};display:flex;gap:18px;align-items:flex-start">${G.ic(ic, '', 'width:46px;height:46px;flex:0 0 46px;stroke-width:1.6')}<div><div class="t-m" style="font-size:30px"><b>${h}</b></div><div class="t-s" style="margin-top:4px">${d}</div></div></div>`).join('')}
  `,
  build(B) {
    gsap.set('.dm', { autoAlpha: 0 });
    B.enter((t) => {
      A.title(t, '.ttl', 0);
      A.draw(t, '.ax, .axt', 0.2, { d: 0.8 }); A.fade(t, '.ay', 0.4);
      A.rise(t, '.lc', 0.3, { x: -20, y: 0 });
      gsap.set('.sc', { scaleX: 0, transformOrigin: '0 50%' });
      t.to('.sc', { autoAlpha: 1, scaleX: 1, duration: 0.5, ease: 'power2.out', stagger: 0.08 }, 0.4);
      gsap.set('.ld,.sd,.trk,.mvc,.mvd,.d7,.cost', { autoAlpha: 0 });
    }, ['Agora os dois juntos, olhando pra uma coisa só: onde a gente mora em cada mês.', 'Em cima, o plano C. A faixa grossa é onde a gente mora; a fininha embaixo é o apartamento.']);
    B.beat('aparece o plano D', (t) => {
      A.rise(t, '.ld', 0, { x: -20, y: 0 });
      gsap.set('.sd', { scaleX: 0, transformOrigin: '0 50%' });
      t.to('.sd', { autoAlpha: 1, scaleX: 1, duration: 0.5, ease: 'power2.out', stagger: 0.08 }, 0.1);
    }, ['Embaixo, o plano D: a gente fica onde mora hoje, com o aluguel pago pelo apartamento, e vai direto pra casa.']);
    B.beat('as mudanças', (t) => { A.pop(t, '.trk', 0, { st: 0.2, ease: 'back.out(2.2)' }); A.fade(t, '.mvc, .mvd', 0.6); },
      ['Cada caminhãozinho é uma mudança. No C são duas: pro apartamento e depois pra casa. No D é uma só.']);
    B.beat('9 meses antes', (t) => { A.draw(t, '.dm', 0, { d: 0.8 }); A.pop(t, '.d7', 0.6); },
      ['E no D a gente chega na casa 9 meses antes.']);
    B.beat('toda mudança pesa', (t) => { A.rise(t, B.qa('.cost'), 0, { st: 0.15 }); },
      ['E toda mudança pesa. Tem o custo: frete, embalagem, montagem e os ajustes de sempre.', 'Nossos móveis já são antigos e talvez não aguentem muitas mudanças.', 'E tem o desgaste físico e mental de encaixotar, carregar e arrumar tudo de novo.']);
    shine(B);
  },
});

/* ---------------- o que pesa em cada um (C × D) ---------------- */
scene({
  id: 'e4-pesa', etapa: '3', title: 'O que pesa no C e no D',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">O que pesa em cada um</h1>
    <div class="abs cA" style="${S(120, 280, 780)}"><div class="t-h" style="font-size:46px;margin-bottom:30px"><span class="violet">Plano C</span> <span class="t-s">morar 1 ano e alugar</span></div>
      <div class="list" style="gap:24px">${pc('circle-check', '14 meses sem aluguel (paga a parcela)', '--green')}${pc('circle-check', 'Tempo pra conhecer o apartamento e se planejar', '--green')}${pc('circle-x', 'Duas mudanças, com móveis antigos', '--red')}${pc('circle-x', 'Chave da casa só em mai/28', '--red')}</div></div>
    <div class="abs cB" style="${S(1000, 280, 820)}"><div class="t-h" style="font-size:46px;margin-bottom:30px;position:relative;display:inline-block"><span class="violet">Plano D</span> <span class="t-s">alugar logo</span>${G.sparkles(18, [[-3, 6, 1], [101, -6, 0.75], [96, 104, 0.55]])}</div>
      <div class="list" style="gap:24px">${pc('circle-check', 'Uma mudança só, direto pra casa', '--green')}${pc('circle-check', 'O aluguel dele paga o nosso enquanto a gente se organiza', '--green')}${pc('circle-check', 'Chave da casa em ago/27', '--green')}${pc('circle-check', 'Flexível: a casa começa quando o dinheiro vier, cedo ou mais tarde', '--green')}</div></div>
    <svg class="ov"><path class="stroke thin dv" d="M940,280 L940,740"/></svg>
    <p class="abs t-m fr" style="${S(120, 840, 1500)}">Nos dois o apartamento fica com a gente. Muda o caminho até a casa.</p>
  `,
  build(B) {
    gsap.set('.dv', { autoAlpha: 0 });
    B.enter((t) => { A.title(t, '.ttl', 0); gsap.set('.cA,.cB', { autoAlpha: 0 }); }, ['E o que pesa de cada lado no aluguel:']);
    B.beat('o que pesa no plano C', (t) => { A.rise(t, '.cA', 0); },
      ['No C: 14 meses sem aluguel, pagando a parcela no lugar, e tempo pra conhecer o apartamento e se planejar. Em troca, duas mudanças com os nossos móveis antigos, e a casa só em maio de 2028.']);
    B.beat('o que pesa no plano D', (t) => { A.draw(t, '.dv', 0, { d: 0.6 }); A.rise(t, '.cB', 0.1); A.lines(t, '.fr', 0.8); },
      ['No D: uma mudança só, direto pra casa, e o aluguel do apartamento pagando o nosso enquanto a gente se organiza. A casa chega em agosto de 2027.',
       'E ele é flexível: a gente sai do nosso aluguel e começa a casa quando o dinheiro estiver pronto, mais cedo ou mais tarde.',
       'Sem o risco de se mudar pro apartamento e, logo em seguida, o dinheiro sair e ter que fazer outra mudança pra casa.']);
    shine(B);
  },
});

/* ---------------- os quatro, lado a lado (com o D em destaque) ---------------- */
const AL_COLS = [['A', 'vender rápido', 520, ''], ['B', 'morar 1 ano', 850, ''], ['C', 'morar 1 ano e alugar', 1180, 'violet'], ['D', 'alugar logo', 1510, 'violet']];
const AL_ROWS = [
  [G.key('casa', 38), 'Chave da casa', [['jan/28'], ['jan/29'], ['mai/28'], ['<span class="mk">ago/27</span>']]],
  [G.ic('building-2', '', 'width:36px;height:36px'), 'O apartamento', [['vendido', 'ago/27'], ['vendido', 'ago/28'], ['alugado', 'desde jun/28'], ['alugado', 'desde abr/27']]],
  [G.ic('banknote', '', 'width:36px;height:36px'), 'O dinheiro', [['R$ 80 mil', 'de uma vez'], ['R$ 80 mil', 'de uma vez'], ['aluguel', 'todo mês'], ['aluguel', 'todo mês']]],
];
scene({
  id: 'e4-quatro', etapa: '3', title: 'Os quatro lado a lado',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">Os quatro, lado a lado</h1>
    <svg class="ov">
      <path class="stroke bv" stroke-width="3" d="M530,250 L1150,250 M530,250 L530,266 M1150,250 L1150,266"/>
      <path class="stroke vl br" stroke-width="3" d="M1190,250 L1810,250 M1190,250 L1190,266 M1810,250 L1810,266"/>
      <path class="stroke thin hl" d="M120,400 L1830,400"/>
      ${[0, 1, 2].map((i) => `<path class="stroke thin rl rl${i}" d="M120,${520 + i * 120} L1830,${520 + i * 120}"/>`).join('')}
    </svg>
    ${GRP('vd', 840, 250, 50, 'g0')}${GRP('al', 1500, 250, 50, 'g1')}
    ${AL_COLS.map(([l, nm, x, v]) => `<div class="abs hd hd${l}" style="${S(x + 20, 296, 300)}"><div class="t-l ${v}" style="font-size:66px;line-height:1">${l}</div><div class="t-s" style="margin-top:4px">${nm}</div></div>`).join('')}
    ${AL_ROWS.map(([ic, lb, vals], i) => `<div class="abs rk r${i}" style="${S(120, 424 + i * 120, 380)};display:flex;gap:16px;align-items:center;font-size:28px;font-weight:560;color:var(--fg)">${ic}${lb}</div>
      ${vals.map((v, j) => `<div class="abs cv r${i}" style="${S(AL_COLS[j][2] + 20, 420 + i * 120, 300)}"><b style="font-size:34px;font-weight:700;white-space:nowrap">${v[0]}</b>${v[1] ? `<div class="t-xs">${v[1]}</div>` : ''}</div>`).join('')}`).join('')}
    <div class="abs dframe df" style="${S(1508, 280, 314, 470)}">${G.sparkles(30, [[0, 0, 1], [100, 4, 0.75], [98, 100, 0.85], [2, 98, 0.6]])}</div>
  `,
  build(B) {
    gsap.set('.bv,.br,.hl,.rl', { autoAlpha: 0 });
    B.enter((t) => {
      A.title(t, '.ttl', 0);
      A.draw(t, '.bv, .br', 0.3, { d: 0.7 }); A.pop(t, '.g0, .g1', 0.6, { st: 0.15 });
      A.rise(t, B.qa('.hd'), 0.5, { st: 0.1, y: 20 }); A.draw(t, '.hl', 0.8, { d: 0.9 });
      gsap.set('.rk,.cv,.df', { autoAlpha: 0 });
    }, ['Pra fechar, os quatro lado a lado: a dupla da venda e a dupla do aluguel.']);
    const n = [['Chave da casa: janeiro de 2028 no A, janeiro de 2029 no B, maio de 2028 no C e agosto de 2027 no D.'],
      ['O apartamento: no A e no B ele é vendido; no C e no D ele fica com a gente, alugado.'],
      ['E o dinheiro: na venda, R$ 80 mil de uma vez; no aluguel, uma renda todo mês.']];
    ['chave da casa', 'o apartamento', 'o dinheiro'].forEach((l, i) => B.beat(l, (t) => { A.rise(t, B.qa('.r' + i), 0, { st: 0.08, y: 24 }); A.draw(t, '.rl' + i, 0.2, { d: 0.8 }); }, n[i]));
    B.beat('o plano D', (t) => { A.pop(t, '.df', 0, { from: 1.06, d: 0.8, ease: 'power3.out' }); A.mark(t, '.r0 .mk', 0.5); },
      ['E é por isso que o D é o meu favorito: é o que chega na casa mais cedo, com uma mudança só, e ainda deixa o apartamento rendendo.']);
    shine(B);
  },
});
