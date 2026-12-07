/* ============================================================
   ETAPA 3 · Os quatro planos, em duas duplas
   venda: A (vender rápido) e B (morar 1 ano)  ·  aluguel: C e D (em e4.js)
   (vem depois da ocupação: aqui a gente já está com a chave)
   ============================================================ */

// selo de cada dupla: venda (etiqueta, em tinta) e aluguel (calendário, em violeta)
const GRP = (kind, x, y, d = 56, cls = '') => `<div class="grpb ${kind === 'al' ? 'al' : ''} ${cls}" style="${S(x - d / 2, y - d / 2, d, d)}">${G.ic(kind === 'al' ? 'calendar-clock' : 'tag')}</div>`;

/* ---------------- abertura ---------------- */
scene({
  id: 'e2-abre', etapa: '3', title: 'Vender ou alugar?', theme: 'blue',
  html: `
    <div class="abs t-m dim2 kk" style="${S(124, 300)}">Etapa 3</div>
    <h1 class="abs t-hero ttl" style="${S(116, 350, 900)};font-size:124px;white-space:nowrap">Vender<br>ou alugar?</h1>
    <p class="abs t-m dim2 sb" style="${S(124, 640, 800)}">Quatro planos pro apartamento</p>
    <svg class="ov">
      <path class="stroke p0" stroke-width="3" d="M1010,600 L1110,600"/>
      <path class="stroke pv" stroke-width="3" d="M1110,600 C1170,600 1180,420 1240,420"/>
      <path class="stroke pl" stroke-width="3" d="M1110,600 C1170,600 1180,780 1240,780"/>
      <path class="stroke pa" stroke-width="3" d="M1296,420 C1340,420 1350,350 1400,350 L1800,350"/>
      <path class="stroke pb" stroke-width="3" d="M1296,420 C1340,420 1350,490 1400,490 C1460,490 1500,540 1468,566 C1436,590 1404,548 1440,522 C1470,500 1520,490 1580,490 L1800,490"/>
      <path class="stroke pc" stroke-width="3" d="M1296,780 C1340,780 1350,710 1400,710 C1460,710 1500,760 1468,786 C1436,810 1404,768 1440,742 C1470,720 1520,710 1580,710 L1800,710"/>
      <path class="stroke gd pd" stroke-width="4" d="M1296,780 C1340,780 1350,850 1400,850 L1800,850"/>
      <circle class="c0" cx="1010" cy="600" r="9" fill="var(--marker)"/>
    </svg>
    ${GRP('vd', 1268, 420, 56, 'g0')}${GRP('al', 1268, 780, 56, 'g1')}
    <div class="abs t-m la" style="${S(1600, 300)};font-size:28px;white-space:nowrap"><b>A</b> vender rápido</div>
    <div class="abs t-m lb" style="${S(1600, 440)};font-size:28px;white-space:nowrap"><b>B</b> morar 1 ano</div>
    <div class="abs t-m lc" style="${S(1600, 660)};font-size:28px;white-space:nowrap"><b>C</b> morar 1 ano</div>
    <div class="abs t-m ld" style="${S(1600, 800)};font-size:28px;white-space:nowrap"><b style="color:var(--gold)">D</b> alugar logo${G.sparkles(16, [[-4, 2, 1], [104, -14, 0.8], [98, 112, 0.6]])}</div>
  `,
  build(B) {
    gsap.set('.pa,.pb,.pc,.pd', { autoAlpha: 0 });
    B.enter((t) => {
      A.rise(t, '.kk', 0); A.title(t, '.ttl', 0.1); A.lines(t, '.sb', 0.7);
      A.pop(t, '.c0', 0.5); A.draw(t, '.p0', 0.6, { d: 0.4 });
      A.draw(t, '.pv, .pl', 0.95, { d: 0.6 }); A.pop(t, '.g0, .g1', 1.45, { st: 0.15 });
      gsap.set('.la,.lb,.lc,.ld', { autoAlpha: 0 });
    }, ['Agora vamos imaginar que deu tudo certo: a gente comprou o apartamento e já está com a chave na mão.',
        'A pergunta é o que fazer com ele. São dois caminhos: vender ou alugar.']);
    B.beat('a dupla da venda: A e B', (t) => {
      A.draw(t, '.pa', 0, { d: 0.7 }); A.draw(t, '.pb', 0, { d: 1.3 });
      A.rise(t, '.la', 0.5, { y: 16 }); A.rise(t, '.lb', 1.0, { y: 16 });
    }, ['Se for vender, são dois planos: A, vender rápido, e B, morar 1 ano antes de vender.']);
    B.beat('a dupla do aluguel: C e D', (t) => {
      A.draw(t, '.pc', 0, { d: 1.3 }); A.draw(t, '.pd', 0.3, { d: 0.8 });
      A.rise(t, '.lc', 1.0, { y: 16 }); A.rise(t, '.ld', 0.8, { y: 16 });
    }, ['Se for alugar, também são dois: C, morar 1 ano antes de alugar, e D, alugar logo.',
        'Vou comparar os quatro pelo tempo: quando cada coisa acontece e quando a gente chega na nossa casa.']);
    shine(B);
  },
});

/* ---------------- os quatro planos, em duas duplas ---------------- */
const PLAN4 = [
  ['A', 'Vender rápido', 'coloca à venda assim que tiver a posse', 210, 240, ''],
  ['B', 'Morar 1 ano', 'mora 12 meses e só depois coloca à venda', 800, 240, ''],
  ['C', 'Morar 1 ano', 'mora pouco mais de 1 ano e depois coloca pra alugar', 210, 590, 'v'],
  ['D', 'Alugar logo', 'coloca pra alugar assim que tiver a posse', 800, 590, 'v'],
];
const chainBox = (ic, tx, cls) => `<div class="box ${cls}" style="padding:14px 22px;display:flex;gap:14px;align-items:center">${G.ic(ic, '', 'width:34px;height:34px')}<span class="t-m" style="font-size:28px;white-space:nowrap">${tx}</span></div>`;
scene({
  id: 'e2-planos', etapa: '3', title: 'Os quatro planos',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">Os quatro planos</h1>
    <svg class="ov">
      <path class="stroke bv" stroke-width="3" d="M150,232 L150,488 M136,232 L164,232 M136,488 L164,488"/>
      <path class="stroke vl bl" stroke-width="3" d="M150,582 L150,838 M136,582 L164,582 M136,838 L164,838"/>
      <path class="stroke aw1" stroke-width="2.5" d="M1100,446 C1260,446 1290,604 1424,612"/>${AH(1430, 612, 4, 'ah aw1h')}
      <path class="stroke vl aw2" stroke-width="2.5" d="M1100,796 C1260,796 1290,646 1424,640"/>${AH(1430, 640, -4, 'ah vl aw2h')}
    </svg>
    ${GRP('vd', 150, 360, 56, 'g0')}${GRP('al', 150, 710, 56, 'g1')}
    ${PLAN4.map(([l, , , x, y, v]) => `<div class="abs t-hero ltr l${l} ${v}" style="${S(x, y)};font-size:150px;line-height:.78">${l}</div>`).join('')}
    ${PLAN4.map(([l, nm, ds, x, y]) => `<div class="abs pn p${l}" style="${S(x, y, 560)}">
      <div style="display:flex;gap:26px;align-items:flex-end"><div class="t-hero" style="font-size:150px;line-height:.78;visibility:hidden">${l}</div>
      <div><div class="t-h" style="font-size:50px">${nm}</div><div class="t-s" style="margin-top:6px;width:330px">${ds}</div></div></div></div>`).join('')}
    <div class="abs dsp" style="${S(796, 580, 130, 140)}">${G.sparkles(22, [[2, 4, 1], [96, 0, 0.8], [100, 96, 0.6]])}</div>
    <div class="abs cv" style="${S(210, 410)};display:flex;align-items:center;gap:20px">${chainBox('tag', 'vender o apartamento', 'k0')}${G.ic('chevron-right', 'k1', 'width:34px;height:34px;color:var(--fg3)')}${chainBox('banknote', 'receber o dinheiro', 'k2')}</div>
    <div class="abs ca" style="${S(210, 760)};display:flex;align-items:center;gap:20px">${chainBox('building-2', 'alugar o apartamento', 'k0')}${G.ic('chevron-right', 'k1', 'width:34px;height:34px;color:var(--fg3)')}${chainBox('wallet', 'aluguel todo mês', 'k2')}</div>
    <div class="abs box casa" style="${S(1440, 584)};position:absolute;padding:20px 26px;display:flex;gap:14px;align-items:center;background:var(--marker);border-color:var(--ink);color:var(--ink)">${G.key('casa', 40)}<span class="t-m" style="font-size:30px;white-space:nowrap">a nossa casa</span>${G.sparkles(22)}</div>
  `,
  build(B) {
    gsap.set('.bv,.bl,.aw1,.aw2,.ah', { autoAlpha: 0 });
    gsap.set('.ltr', { color: 'rgba(14,42,71,0)', webkitTextStroke: '2px rgba(14,42,71,.3)' });
    gsap.set('.ltr.v', { webkitTextStroke: '2px rgba(91,75,200,.35)' });
    B.enter((t) => {
      A.title(t, '.ttl', 0); A.rise(t, B.qa('.ltr'), 0.3, { st: 0.12 });
      gsap.set('.g0,.g1,.pn,.dsp,.cv > *,.ca > *,.casa', { autoAlpha: 0 });
    }, ['São quatro planos, em duas duplas.']);
    const fill = (t, el, p, rgb = '14,42,71') => t.to(el, { color: `rgba(${rgb},1)`, webkitTextStroke: `2px rgba(${rgb},1)`, duration: 0.6, ease: 'power2.out' }, p);
    B.beat('Plano A: vender rápido', (t) => { A.draw(t, '.bv', 0, { d: 0.7 }); A.pop(t, '.g0', 0.3); fill(t, '.lA', 0.2); A.rise(t, '.pA', 0.3, { x: -30, y: 0 }); },
      ['Em cima, os dois planos de venda.', 'Plano A: vender rápido. Assim que a gente tiver a posse, já coloca à venda.']);
    B.beat('Plano B: morar 1 ano', (t) => { fill(t, '.lB', 0); A.rise(t, '.pB', 0.1, { x: -30, y: 0 }); }, ['Plano B: morar lá 12 meses e só depois colocar à venda.']);
    B.beat('na venda: vender e receber', (t) => { A.rise(t, B.qa('.cv > *'), 0, { x: -30, y: 0, st: 0.12 }); },
      ['Nos dois, depois vem a mesma sequência: vender o apartamento e receber o dinheiro.']);
    B.beat('Plano C: morar 1 ano e alugar', (t) => { A.draw(t, '.bl', 0, { d: 0.7 }); A.pop(t, '.g1', 0.3); fill(t, '.lC', 0.2, '91,75,200'); A.rise(t, '.pC', 0.3, { x: -30, y: 0 }); },
      ['Embaixo, os dois planos de aluguel, com a mesma lógica.', 'Plano C: morar lá pouco mais de um ano e depois colocar pra alugar.']);
    B.beat('Plano D: alugar logo', (t) => { fill(t, '.lD', 0, '91,75,200'); A.rise(t, '.pD', 0.1, { x: -30, y: 0 }); A.fade(t, '.dsp', 0.5); },
      ['Plano D: colocar pra alugar assim que tiver a posse.']);
    B.beat('no aluguel: alugar e receber todo mês', (t) => { A.rise(t, B.qa('.ca > *'), 0, { x: -30, y: 0, st: 0.12 }); },
      ['Nesses dois, o apartamento fica com a gente: alugado, ele rende todo mês.']);
    B.beat('nos quatro: a nossa casa', (t) => {
      A.draw(t, '.aw1, .aw2', 0, { d: 0.8 }); A.fade(t, '.ah', 0.7, { d: 0.2 }); A.pop(t, '.casa', 0.7, { from: 0.6 });
    }, ['E nos quatro o objetivo é o mesmo: a nossa casa.', 'Primeiro eu mostro a dupla da venda, depois a do aluguel.']);
    shine(B);
  },
});

/* ---------------- os números (compra → venda) ---------------- */
const KP = 2.9, BASE = 900; // px por mil reais
const seg = (cls, x, v0, v, st = '') => `<div class="abs sg ${cls}" style="${S(x, BASE - (v0 + v) * KP, 230, v * KP)};transform-origin:50% 100%;${st}"></div>`;
scene({
  id: 'e2-numeros', etapa: '3', title: 'Os números',
  html: `
    <h1 class="abs t-l tA" style="${S(120, 96, 1100)}">Os números da compra</h1>
    <h1 class="abs t-l tB" style="${S(120, 96, 1100)}">E os números da venda</h1>
    <svg class="ov">
      <path class="stroke thin base" d="M200,${BASE} L1100,${BASE}"/>
      <path class="rib r96" d="M560,${BASE} L560,${BASE - 96 * KP} L800,${BASE - 96 * KP} L800,${BASE} Z" fill="rgba(14,42,71,.08)"/>
      <path class="rib r24" d="M560,${BASE - 96 * KP} L560,${BASE - 120 * KP} L800,${BASE - 120 * KP} L800,${BASE - 96 * KP} Z" fill="rgba(255,224,74,.35)"/>
    </svg>
    ${seg('c96', 330, 0, 96, 'background:var(--ink)')}
    ${seg('c24', 330, 96, 24, 'background:var(--marker)')}
    ${seg('v96', 800, 0, 96, 'background:repeating-linear-gradient(-45deg,var(--ink) 0 3px,transparent 3px 11px);border:2px solid var(--ink)')}
    ${seg('v24', 800, 96, 24, 'background:var(--marker)')}
    ${seg('v80', 800, 120, 80, 'background:var(--green)')}
    <div class="abs vbox" style="${S(800, BASE - 200 * KP, 230, 200 * KP)};border:2px dashed var(--line)"></div>
    <div class="abs l96" style="${S(120, BASE - 60 * KP - 40, 196)};text-align:right"><div class="t-m"><b>R$ 96 mil</b></div><div class="t-xs">Financiamento da Caixa, 80%: o máximo que ela financia</div></div>
    <div class="abs l24" style="${S(120, BASE - 120 * KP - 10, 196)};text-align:right"><div class="t-m"><b>R$ 24 mil</b></div><div class="t-xs">Entrada, 20%: empréstimo do Alex e da Deise</div></div>
    <div class="abs tc" style="${S(270, BASE - 120 * KP - 100, 350)};text-align:center;white-space:nowrap"><div class="t-l" style="font-size:52px">R$ 120 mil</div><div class="t-xs">compra, dez/26</div></div>
    <div class="abs tv" style="${S(740, BASE - 200 * KP - 100, 350)};text-align:center;white-space:nowrap"><div class="t-l" style="font-size:52px">R$ <span class="pv">200</span> mil</div><div class="t-xs">venda</div></div>
    <div class="abs m96" style="${S(1050, BASE - 48 * KP - 34, 340)}"><div class="t-m"><b>R$ 96 mil</b></div><div class="t-xs">quitam o financiamento</div></div>
    <div class="abs m24" style="${S(1050, BASE - 108 * KP - 34, 340)}"><div class="t-m"><b>R$ 24 mil</b></div><div class="t-xs">voltam pro Alex e pra Deise</div></div>
    <div class="abs m80" style="${S(1050, BASE - 160 * KP - 34, 340)}"><div class="t-m green"><b>R$ <span class="lv">80</span> mil</b></div><div class="t-xs">ficam com a gente</div></div>
    <div class="abs lucro" style="${S(1330, 320, 470)}">
      <div class="t-xl green" style="font-size:92px;white-space:nowrap">R$ <span class="lv2">80</span> mil</div>
      <div class="t-m" style="margin-top:6px">de lucro, nos dois planos</div>
      <div class="t-s" style="margin-top:8px">antes dos custos de compra e venda</div>
      <label class="interactive sim" style="display:block;margin-top:44px;font-size:19px;color:var(--fg2)">E se a venda for por <b class="sv" style="color:var(--fg)">R$ 200 mil</b>?
        <input class="rng" type="range" min="160" max="240" step="5" value="200" style="width:100%;margin-top:12px;accent-color:#0E2A47"></label>
    </div>
  `,
  build(B) {
    gsap.set('.tB,.rib', { autoAlpha: 0 });
    B.enter((t) => { A.title(t, '.tA', 0); A.draw(t, '.base', 0.2, { d: 0.8 }); gsap.set('.sg,.vbox,.l96,.l24,.tc,.tv,.m96,.m24,.m80,.lucro', { autoAlpha: 0 }); },
      ['Começando pela dupla da venda. Antes do calendário, os números, que são iguais no A e no B.']);
    const grow = (t, el, p) => { gsap.set(el, { scaleY: 0 }); t.to(el, { autoAlpha: 1, scaleY: 1, duration: 0.9, ease: 'expo.out' }, p); };
    B.beat('financiamento de R$ 96 mil (80%)', (t) => { grow(t, '.c96', 0); A.rise(t, '.l96', 0.3, { x: -20, y: 0 }); },
      ['A Caixa financia até 80% do valor: uns R$ 96 mil, pagos em parcelas e quitados de uma vez quando a gente vender.']);
    B.beat('entrada de R$ 24 mil (20%) + total', (t) => { grow(t, '.c24', 0); A.rise(t, '.l24', 0.3, { x: -20, y: 0 }); A.rise(t, '.tc', 0.6); },
      ['Os outros 20%, uns R$ 24 mil, são a entrada, que o Alex e a Deise emprestariam. Total: uns R$ 120 mil.']);
    B.beat('venda: R$ 96 mil quitam o financiamento', (t) => {
      gsap.set('.tB', { autoAlpha: 1 }); A.swap(t, '.tA', '.tB', 0);
      A.fade(t, '.vbox', 0.2); A.rise(t, '.tv', 0.3);
      A.wipe(t, '.r96', 0.5, { dir: 'l', d: 0.8 }); grow(t, '.v96', 0.9); A.rise(t, '.m96', 1.1, { x: 20, y: 0 });
    }, ['Na venda, um preço competitivo pra esse apartamento seria R$ 200 mil.', 'Desses, uns R$ 96 mil quitam o financiamento que ainda estiver ativo...']);
    B.beat('R$ 24 mil voltam pro Alex e pra Deise', (t) => { A.wipe(t, '.r24', 0, { dir: 'l', d: 0.8 }); grow(t, '.v24', 0.4); A.rise(t, '.m24', 0.6, { x: 20, y: 0 }); },
      ['...R$ 24 mil eu devolvo pro Alex e pra Deise, que emprestaram a entrada...']);
    B.beat('R$ 80 mil ficam com a gente', (t) => { grow(t, '.v80', 0); A.rise(t, '.m80', 0.3, { x: 20, y: 0 }); },
      ['...e R$ 80 mil ficam com a gente.']);
    B.beat('o lucro', (t) => { A.rise(t, '.lucro', 0); A.count(t, '.lv2', 80, 0.1, { d: 1.2 }); },
      ['Esse lucro de R$ 80 mil é o mesmo nos dois planos (antes de custos de cartório, impostos e condomínio). O que muda é QUANDO ele chega. É isso que os calendários mostram.',
       'Se alguém perguntar “e se vender por menos?”, dá pra arrastar a barrinha e mostrar.']);
    // simulador: preço de venda
    const rng = B.q('.rng');
    rng.addEventListener('change', () => rng.blur());
    rng.addEventListener('input', () => {
      const v = +rng.value, l = v - 120;
      B.q('.sv').textContent = `R$ ${v} mil`; B.q('.pv').textContent = v; B.q('.lv').textContent = l; B.q('.lv2').textContent = l;
      gsap.to(B.q('.v80'), { height: l * KP, top: BASE - v * KP, duration: 0.35, ease: 'power2.out' });
      gsap.to(B.q('.vbox'), { height: v * KP, top: BASE - v * KP, duration: 0.35, ease: 'power2.out' });
      gsap.to(B.q('.tv'), { top: BASE - v * KP - 100, duration: 0.35, ease: 'power2.out' });
      gsap.to(B.q('.m80'), { top: BASE - (120 + l / 2) * KP - 34, duration: 0.35, ease: 'power2.out' });
    });
  },
});

/* ---------------- o calendário (plano A e plano B na mesma folha) ----------------
   os meses de cartório são espera: a chave (ou o dinheiro) só vem no FIM deles */
const CX0 = 270, CW = 101, RY = [300, 418, 536], MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const PH = [
  { k: 'compra', c: 'y', r: 0, m: 11, n: 1, lb: 'Compra', dt: 'dez/26', t: 'Proposta aceita no site da Caixa', d: 'R$ 24 mil de entrada (empréstimo do Alex e da Deise) e R$ 96 mil financiados pela Caixa, que é o máximo de 80%.',
    no: ['Começa em dezembro: a gente faz a proposta no site da Caixa e ela é aceita.', 'Entrada de uns R$ 24 mil, emprestada pelo Alex e pela Deise, e R$ 96 mil de financiamento, que é o máximo de 80%.'] },
  { k: 'contrato', c: 'k', r: 1, m: 0, n: 1, lb: 'Contrato', dt: 'jan/27', t: 'Contrato e ITBI', d: 'Assinatura do contrato com a Caixa e o imposto de transmissão. Conto esse mês como folga.',
    no: ['Janeiro fica com a papelada: contrato com a Caixa e o imposto de transmissão, o ITBI.', 'Conto esse mês como folga, chutando alto. Por lei o cartório é até mais rápido.'] },
  { k: 'cart1', c: 'ct', r: 1, m: 1, n: 1, lb: 'Cartório', dt: 'fev/27', t: 'Cartório: registro da compra', d: 'Fevereiro é a espera do registro. No fim do mês, a posse do apartamento, contando com o acordo que a gente viu na etapa 2.',
    no: ['Fevereiro é cartório: o mês de espera do registro da compra.', 'No fim dele vem a chave preta, a posse do apartamento. Isso contando que o ocupante saia por acordo, como a gente viu na etapa 2.'] },
  { k: 'venda', c: 'b', r: 1, m: 2, n: 2, lb: 'Venda', dt: 'mar–abr/27', t: 'Anunciar e vender', d: 'Apartamento de alta procura em Porto Alegre. Eu faço a venda como corretor.',
    no: ['Com a posse, já coloca à venda: março e abril.', 'É um apartamento de alta procura aqui em Porto Alegre e, como corretor, eu garanto vender em dois meses.'] },
  { k: 'espera', c: 'd', r: 1, m: 4, n: 3, lb: 'Espera do comprador', dt: 'mai–jul/27', t: 'O comprador espera a Caixa', d: 'Pela faixa de preço, ele deve financiar pelo Minha Casa Minha Vida: cerca de 3 meses até sair.',
    no: ['Pela faixa de preço, quase certo que o comprador vai financiar pela Caixa, no Minha Casa Minha Vida.', 'Isso dá uns três meses de espera: maio, junho e julho.'] },
  { k: 'cart2', c: 'ct', r: 1, m: 7, n: 1, lb: 'Cartório', dt: 'ago/27', t: 'Cartório: registro da venda', d: 'No fim do mês a Caixa paga: R$ 96 mil quitam o nosso financiamento, R$ 24 mil voltam pro Alex e pra Deise e R$ 80 mil ficam com a gente.',
    no: ['Depois, mais um mês de cartório, em agosto, agora pro registro da venda.', 'Só no fim dele a Caixa paga: quita o nosso financiamento, devolve a entrada do Alex e da Deise e sobram os R$ 80 mil.'] },
  { k: 'casa', c: 'gh', r: 1, m: 8, n: 3, lb: 'Financiamento da casa', dt: 'set–nov/27', t: 'A nossa casa', d: 'Agora nós somos os compradores esperando a Caixa: mais uns 3 meses.',
    no: ['Com o dinheiro na mão, a gente compra a nossa casa. Só que agora nós somos os compradores esperando a Caixa.', 'De novo, uns três meses: setembro, outubro e novembro.'] },
  { k: 'cart3', c: 'ct', r: 1, m: 11, n: 1, lb: 'Cartório', dt: 'dez/27', t: 'Cartório: registro da casa', d: 'Dezembro é só a espera do registro. A chave da casa vem no fim do mês: praticamente 1º de janeiro de 2028.',
    d2: 'Dezembro é só a espera do registro. A chave da casa vem no fim do mês: praticamente 1º de janeiro de 2029.',
    no: ['E dezembro é o cartório da casa: o mês de espera do registro.', 'Ou seja, a chave da casa não vem em dezembro: vem no fim dele, praticamente 1º de janeiro de 2028. Aí sim a gente se muda e começa a pagar as parcelas dela.'] },
];
const bx = (m) => CX0 + m * CW + 3, bw = (n) => n * CW - 6, by = (r) => RY[r] + 18, bend = (m) => CX0 + m * CW; // bend: divisa entre meses
const INF = (cls, dt, t, d, sw) => `<div class="abs inf ${cls}" style="${S(CX0, 700, 1500)};display:flex;gap:40px;align-items:flex-start">
  <div style="flex:0 0 330px"><div class="t-h" style="font-size:54px;white-space:nowrap">${dt}</div>${sw ? `<div class="ph ${sw}" style="position:relative;width:120px;height:18px;margin-top:14px;padding:0"></div>` : ''}</div>
  <div style="flex:1;padding-top:4px"><div class="t-m" style="font-size:36px"><b>${t}</b></div><div class="t-b dim2" style="margin-top:8px">${d}</div></div></div>`;
// marcador no fim de um período: haste + selo (chave preta, chave dourada ou dinheiro)
const KEYPIN = (cls, x, r, kind) => `<div class="abs pinm ${cls}" style="${S(x - 27, by(r) - 8, 54, 120)}"><i class="pm-stem"></i><span class="pm-b ${kind}">${
  kind === 'money' ? G.ic('banknote', '', 'width:30px;height:30px;color:var(--green);stroke-width:2') : G.key(kind, 36)}</span>${kind === 'money' ? '' : `<span class="pm-l ${kind}">posse</span>`}</div>`;
scene({
  id: 'e2-cal', etapa: '3', title: 'Plano A, mês a mês',
  html: `
    <h1 class="abs t-l tA" style="${S(120, 96, 1600)}">Plano A: vender assim que tiver a posse</h1>
    <h1 class="abs t-l tB" style="${S(120, 96, 1600)}">Plano B: morar 1 ano antes de vender</h1>
    <div class="cal">
      ${MES.map((m, i) => `<div class="mh" style="${S(CX0 + i * CW, 262, CW - 6)}">${m}</div>`).join('')}
      ${['2026', '2027', '2028'].map((y, r) => `<div class="yr" style="${S(120, RY[r] + 32)}">${y}</div>`).join('')}
      ${RY.map((y, r) => MES.map((_, i) => `<div class="cell ${r === 0 && i < 11 ? 'past' : ''}" style="${S(CX0 + i * CW, y, CW - 6, 96)}${r === 0 && i < 11 ? ';border-style:dashed;opacity:.45' : ''}"></div>`).join('')).join('')}
    </div>
    ${PH.map((p) => `<div class="ph bar ${p.c} b-${p.k}" style="${S(bx(p.m), by(p.r), bw(p.n), 60)}"><span>${p.lb}</span></div>`).join('')}
    <div class="ph bar o b-mor1" style="${S(bx(2), by(1), bw(10), 60)}"><span>Morando no apartamento</span></div>
    <div class="ph bar o b-mor2" style="${S(bx(0), by(2), bw(2), 60)}"><span>Morando</span></div>
    ${INF('i-vazio', 'Plano A', 'Vender rápido', 'Vamos pintar o calendário, um bloco por vez. Cada cor é uma fase.')}
    ${PH.map((p) => INF('i-' + p.k, p.dt, p.t, p.d, p.c)).join('')}
    ${INF('i-fimA', '2027 tomado', 'Mesmo vendendo no 1º dia de posse', 'O dinheiro entra no fim de agosto de 2027 e a chave da casa só vem em 1º de janeiro de 2028.')}
    ${INF('i-B', 'Plano B', 'O mesmo caminho, com 1 ano no meio', 'Da venda em diante, tudo pula pra 2028. Abre um espaço de 12 meses em 2027.')}
    ${INF('i-mor', 'mar/27–fev/28', '12 meses morando no apartamento', 'No lugar do aluguel, pagamos a parcela. Depois disso, colocamos à venda.', 'o')}
    ${PH.slice(3).map((p) => INF('i2-' + p.k, p.dt.replace('/27', '/28'), p.t, p.d2 || p.d, p.c)).join('')}
    ${INF('i-fimB', 'Tudo 1 ano depois', 'Dinheiro no fim de ago/28, chave da casa em 1º de jan/29', 'Exatamente o mesmo caminho do plano A, um ano mais tarde.')}
    ${KEYPIN('mk-ap', bend(2), 1, 'ap')}
    ${KEYPIN('mk-a1', bend(8), 1, 'money')}
    ${KEYPIN('mk-a2', bend(12), 1, 'casa')}
    ${KEYPIN('mk-b1', bend(8), 2, 'money')}
    ${KEYPIN('mk-b2', bend(12), 2, 'casa')}
    <div class="abs sideA" style="${S(1520, 300, 290)}">
      <div class="sa1" style="margin-bottom:26px"><div class="t-xs">fim de ago/27</div><div class="t-m" style="font-size:30px"><b>dinheiro na mão</b></div></div>
      <div class="sa2"><div class="t-xs">1º de jan/28</div><div class="t-m" style="font-size:30px;display:flex;gap:10px;align-items:center"><b>chave da casa</b>${G.key('casa', 34)}</div></div>
    </div>
    <div class="abs sideB" style="${S(1520, 418, 290)}">
      <div class="sb1" style="margin-bottom:26px"><div class="t-xs">fim de ago/28</div><div class="t-m" style="font-size:30px"><b>dinheiro na mão</b></div></div>
      <div class="sb2"><div class="t-xs">1º de jan/29</div><div class="t-m" style="font-size:30px;display:flex;gap:10px;align-items:center"><b>chave da casa</b>${G.key('casa', 34)}</div></div>
    </div>
  `,
  build(B) {
    const infs = B.qa('.inf');
    gsap.set('.tB,.bar,.pinm,.sideA > div,.sideB > div', { autoAlpha: 0 });
    gsap.set(infs, { autoAlpha: 0 });
    let curInf = '.i-vazio';
    const info = (t, sel, p = 0.25) => { A.out(t, curInf, p - 0.25, { y: -20 }); A.rise(t, sel, p, { y: 26 }); curInf = sel; };
    const paint = (t, sel, p = 0) => { gsap.set(sel, { clipPath: 'inset(0% 100% 0% 0%)' }); t.to(sel, { autoAlpha: 1, duration: 0.01 }, p).to(sel, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'swift' }, p); };
    const pin = (t, sel, p = 0) => A.pop(t, sel, p, { origin: '50% 0%', from: 0.2, ease: 'back.out(2.2)' });
    B.enter((t) => {
      A.title(t, '.tA', 0);
      A.rise(t, B.qa('.mh'), 0.2, { y: 10, st: 0.02 });
      A.rise(t, B.qa('.yr'), 0.25, { x: -20, y: 0, st: 0.08 });
      gsap.set(B.qa('.cell'), { autoAlpha: 0, scale: 0.6 });
      t.to(B.qa('.cell'), { autoAlpha: (i, el) => (el.classList.contains('past') ? 0.45 : 1), scale: 1, duration: 0.5, ease: 'back.out(1.6)', stagger: { amount: 0.7, grid: [3, 12], from: 'start' } }, 0.3);
      A.rise(t, '.i-vazio', 0.9);
    }, ['Vamos começar pelo plano A, vender rápido.', 'Aqui está o calendário de dezembro de 2026 até 2028. A cada passo eu pinto uma fase com uma cor diferente.', 'Os meses de cartório têm um desenho próprio: são espera. O que eles liberam só vem no fim do mês.']);
    PH.forEach((p) => B.beat(`${p.lb} (${p.dt})`, (t) => {
      paint(t, '.b-' + p.k, 0); info(t, '.i-' + p.k, 0.3);
      if (p.k === 'cart1') pin(t, '.mk-ap', 0.9);
    }, p.no));
    B.beat('fim de ago/27: dinheiro na mão', (t) => { pin(t, '.mk-a1', 0); A.rise(t, '.sa1', 0.2, { x: 20, y: 0 }); },
      ['Juntando tudo, o plano A fica assim.', 'O dinheiro da venda entra no fim de agosto de 2027...']);
    B.beat('1º jan/28: chave da casa', (t) => { pin(t, '.mk-a2', 0); A.rise(t, '.sa2', 0.2, { x: 20, y: 0 }); },
      ['...e a chave da casa, a dourada, só vem no fim de dezembro: praticamente 1º de janeiro de 2028. Dezembro inteiro é espera de cartório.']);
    B.beat('a conclusão do plano A', (t) => { info(t, '.i-fimA', 0.25); B.retitle(t, 'Plano A: 2027 inteiro', 0); },
      ['Ou seja: mesmo vendendo no primeiro dia de posse, 2027 fica inteiro tomado, e a gente só se muda em 2028.']);
    // ---- plano B: tudo da venda em diante desce uma linha
    const moving = ['venda', 'espera', 'cart2', 'casa', 'cart3'].map((k) => '.b-' + k).join(',');
    B.beat('Plano B: a cadeia desce um ano', (t) => {
      gsap.set('.tB', { autoAlpha: 1 }); A.swap(t, '.tA', '.tB', 0); B.retitle(t, 'Plano B, mês a mês', 0);
      A.out(t, '.mk-a1, .mk-a2, .sideA > div', 0, { y: -16 });
      t.to(moving, { y: RY[2] - RY[1], duration: 1.1, ease: 'swift', stagger: { each: 0.08, from: 'end' } }, 0.35);
      info(t, '.i-B', 0.5);
    }, ['Agora o plano B: morar lá um ano antes de vender.', 'Olha o que acontece: compra, papelada e a chave preta ficam iguais, mas tudo da venda em diante pula um ano inteiro pra 2028.']);
    B.beat('12 meses morando no apartamento', (t) => { paint(t, '.b-mor1', 0); paint(t, '.b-mor2', 0.75); info(t, '.i-mor', 0.3); },
      ['Nesse espaço entram os 12 meses morando no apartamento: de março de 2027 a fevereiro de 2028.', 'Nesse ano a gente para de pagar aluguel e paga a parcela do financiamento no lugar.', 'Só depois disso o apartamento vai à venda.']);
    const bn = [['Daí pra frente é exatamente o mesmo caminho do plano A, só que um ano depois:', 'venda em março e abril de 2028;'], ['o comprador esperando a Caixa de maio a julho;'], ['o cartório da venda em agosto, com o dinheiro no fim do mês;'],
      ['o financiamento da nossa casa de setembro a novembro;'], ['e o cartório da casa em dezembro, com a chave em 1º de janeiro de 2029.']];
    PH.slice(3).forEach((p, i) => B.beat(`${p.lb} em 2028`, (t) => {
      t.fromTo('.b-' + p.k, { scale: 1 }, { scale: 1.08, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out', immediateRender: false }, 0);
      info(t, '.i2-' + p.k, 0.2);
    }, bn[i]));
    B.beat('fim de ago/28: dinheiro na mão', (t) => { pin(t, '.mk-b1', 0); A.rise(t, '.sb1', 0.2, { x: 20, y: 0 }); },
      ['No plano B, então: o dinheiro da venda entra no fim de agosto de 2028...']);
    B.beat('1º jan/29: chave da casa', (t) => { pin(t, '.mk-b2', 0); A.rise(t, '.sb2', 0.2, { x: 20, y: 0 }); },
      ['...e a chave da casa fica pra 1º de janeiro de 2029.']);
    B.beat('a conclusão do plano B', (t) => { info(t, '.i-fimB', 0.25); B.retitle(t, 'Plano B: 2027 e 2028', 0); },
      ['Tudo exatamente um ano depois do plano A.']);
    shine(B);
  },
});

/* ---------------- lado a lado ---------------- */
const GX0 = 300, GPM = 56; // dez/26 = mês 0
const gx = (mo) => GX0 + mo * GPM;
const GA = [['y', 0, 1], ['k', 1, 1], ['ct', 2, 1], ['b', 3, 2], ['d', 5, 3], ['ct', 8, 1], ['gh', 9, 3], ['ct', 12, 1]];
const GB = [['y', 0, 1], ['k', 1, 1], ['ct', 2, 1], ['o', 3, 12], ['b', 15, 2], ['d', 17, 3], ['ct', 20, 1], ['gh', 21, 3], ['ct', 24, 1]];
const gbar = (arr, y, cls) => arr.map(([c, m, n]) => `<div class="ph ${c} ${cls}" style="${S(gx(m) + 2, y, n * GPM - 4, 52)};padding:0"></div>`).join('');
// marcadores no fim de cada período: posse do apartamento (fev), dinheiro (ago), chave da casa (dez)
const GM = [[3, 352, 'ap', 'a'], [9, 352, 'money', 'a'], [13, 352, 'casa', 'a'], [3, 664, 'ap', 'b'], [21, 664, 'money', 'b'], [25, 664, 'casa', 'b']];
scene({
  id: 'e2-lado', etapa: '3', title: 'Lado a lado',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">Lado a lado</h1>
    <div class="abs t-m la" style="${S(120, 404)}"><b>Plano A</b></div>
    <div class="abs t-m lb" style="${S(120, 600)}"><b>Plano B</b></div>
    ${gbar(GA, 404, 'ga')}
    ${gbar(GB, 600, 'gb')}
    <svg class="ov">
      <path class="stroke thin ax" d="M${GX0},760 L${gx(25)},760"/>
      ${[0, 1, 13].map((m) => `<path class="stroke thin axt" d="M${gx(m)},750 L${gx(m)},770"/>`).join('')}
      <path class="stroke dm1" stroke-width="2" d="M${gx(9)},400 L${gx(9)},560 M${gx(21)},476 L${gx(21)},596 M${gx(9)},530 L${gx(21)},530 M${gx(9) - 8},538 L${gx(9) + 8},522 M${gx(21) - 8},538 L${gx(21) + 8},522"/>
      <path class="stroke dm2" stroke-width="2" d="M${gx(13)},300 L${gx(13)},350 M${gx(25)},300 L${gx(25)},596 M${gx(13)},322 L${gx(25)},322 M${gx(13) - 8},330 L${gx(13) + 8},314 M${gx(25) - 8},330 L${gx(25) + 8},314"/>
    </svg>
    <div class="abs t-xs ay" style="${S(gx(0) - 20, 778)}">dez/26</div>
    <div class="abs t-s ay" style="${S(gx(1) + 10, 778)}"><b style="color:var(--fg)">2027</b></div>
    <div class="abs t-s ay" style="${S(gx(13) + 10, 778)}"><b style="color:var(--fg)">2028</b></div>
    <div class="abs tag mkr d1" style="${S(gx(15) - 62, 510)}">+12 meses</div>
    <div class="abs tag mkr d2" style="${S(gx(19) - 62, 302)}">+12 meses</div>
    ${GM.map(([m, y, kind, k]) => `<div class="abs mrk mk${k}" style="${S(gx(m) - 24, y, 48, 48)};display:grid;place-items:center;border-radius:50%;background:var(--paper);border:2px solid ${kind === 'casa' ? '#D9A21B' : 'var(--ink)'}">${
      kind === 'money' ? G.ic('banknote', '', 'width:28px;height:28px;stroke-width:2;color:var(--green)') : G.key(kind, 32)}</div>`).join('')}
    <p class="abs t-h fr" style="${S(120, 840, 1500)};font-size:46px">Mesmo lucro. O plano B só chega a cada etapa um ano depois.</p>
  `,
  build(B) {
    gsap.set('.dm1,.dm2', { autoAlpha: 0 });
    B.enter((t) => {
      A.title(t, '.ttl', 0);
      A.rise(t, '.lb', 0.2, { x: -20, y: 0 });
      gsap.set('.gb', { scaleX: 0, transformOrigin: '0 50%' });
      t.to('.gb', { autoAlpha: 1, scaleX: 1, duration: 0.5, ease: 'power2.out', stagger: 0.1 }, 0.3);
      A.draw(t, '.ax, .axt', 0.3, { d: 0.8 }); A.fade(t, '.ay', 0.5);
      gsap.set('.la,.ga,.mrk,.d1,.d2,.fr', { autoAlpha: 0 });
    }, ['Colocando os dois numa linha só: embaixo, o plano B, que acabamos de ver.']);
    B.beat('aparece o plano A', (t) => {
      A.rise(t, '.la', 0, { x: -20, y: 0 });
      gsap.set('.ga', { scaleX: 0, transformOrigin: '0 50%' });
      t.to('.ga', { autoAlpha: 1, scaleX: 1, duration: 0.5, ease: 'power2.out', stagger: 0.1 }, 0.1);
    }, ['Em cima, o plano A, que termina no fim de 2027.']);
    B.beat('marcadores: chaves e dinheiro', (t) => { A.pop(t, '.mrk', 0, { st: 0.12 }); },
      ['A chave preta é a posse do apartamento, igual nos dois. A nota é quando o dinheiro entra, e a chave dourada é a chave da nossa casa.']);
    B.beat('+12 meses', (t) => { A.draw(t, '.dm1', 0, { d: 0.9 }); A.pop(t, '.d1', 0.6); A.draw(t, '.dm2', 0.4, { d: 0.9 }); A.pop(t, '.d2', 1.0); },
      ['A diferença entre os dois é de 12 meses em tudo.']);
    B.beat('a frase final', (t) => { gsap.set('.fr', { autoAlpha: 1 }); A.lines(t, '.fr', 0); },
      ['O lucro é o mesmo; o que muda é o tempo até cada coisa acontecer.']);
    shine(B);
  },
});

/* ---------------- comparando os dois ---------------- */
scene({
  id: 'e2-compara', etapa: '3', title: 'Comparando os dois',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">Comparando os dois</h1>
    <div class="cmp tb" style="${S(120, 260, 1680)};grid-template-columns:440px 1fr 1fr">
      <div class="h"></div><div class="h t-m"><b>Plano A</b> <span class="t-s">vender rápido</span></div><div class="h t-m"><b>Plano B</b> <span class="t-s">morar 1 ano</span></div>
      ${[[G.ic('banknote', '', 'width:38px;height:38px'), 'Dinheiro na mão', 'fim de ago/2027', 'fim de ago/2028'], [G.key('casa', 40), 'Chave da casa', '1º de jan/2028', '1º de jan/2029'],
         [G.ic('sofa', '', 'width:38px;height:38px'), 'Morando no apartamento', '0 meses', '12 meses'], [G.ic('piggy-bank', '', 'width:38px;height:38px'), 'Lucro da venda', 'R$ 80 mil', 'R$ 80 mil']].map((r, i) =>
        `<div class="rk r${i}" style="display:flex;gap:16px;align-items:center;font-size:28px;color:var(--fg)">${r[0]}${r[1]}</div><div class="c r${i}"><b style="font-size:40px">${r[2]}</b></div><div class="c r${i}"><b style="font-size:40px">${r[3]}</b></div>`).join('')}
    </div>
    <div class="abs t-s fn" style="${S(120, 880, 1300)}">Lucro igual considerando o mesmo preço de venda nos dois casos.</div>
  `,
  build(B) {
    B.enter((t) => { A.title(t, '.ttl', 0); A.rise(t, '.cmp .h', 0.2, { st: 0.1 }); gsap.set('.rk,.c,.fn', { autoAlpha: 0 }); }, ['Resumindo em números:']);
    const n = [['Dinheiro na mão: fim de agosto de 2027 no plano A, fim de agosto de 2028 no plano B.'], ['Chave da casa: 1º de janeiro de 2028 contra 1º de janeiro de 2029.'], ['Tempo morando no apartamento: zero contra 12 meses.'], ['E o lucro da venda é o mesmo, uns R$ 80 mil, se o preço de venda for o mesmo.']];
    ['quando o dinheiro entra', 'quando vem a chave da casa', 'tempo morando no apartamento', 'o lucro'].forEach((l, i) => B.beat(l, (t) => { A.rise(t, B.qa('.r' + i), 0, { st: 0.12, y: 24 }); if (i === 3) A.fade(t, '.fn', 0.4); }, n[i]));
    shine(B);
  },
});

/* ---------------- o que pesa em cada um ---------------- */
const pc = (ic, tx, cls) => `<div class="bul">${G.ic(ic, '', `color:var(${cls})`)}<span>${tx}</span></div>`;
scene({
  id: 'e2-pesa', etapa: '3', title: 'O que pesa em cada um',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">O que pesa em cada um</h1>
    <div class="abs cA" style="${S(120, 280, 760)}"><div class="t-h" style="font-size:46px;margin-bottom:30px">Plano A <span class="t-s">vender rápido</span></div>
      <div class="list" style="gap:24px">${pc('circle-check', 'Dinheiro e chave da casa 1 ano antes', '--green')}${pc('circle-check', 'Menos tempo com a dívida do apartamento', '--green')}${pc('circle-x', 'Seguimos no aluguel até jan/28', '--red')}</div></div>
    <div class="abs cB" style="${S(1000, 280, 800)}"><div class="t-h" style="font-size:46px;margin-bottom:30px">Plano B <span class="t-s">morar 1 ano</span></div>
      <div class="list" style="gap:24px">${pc('circle-check', '12 meses sem aluguel (paga a parcela)', '--green')}${pc('circle-check', 'Tempo pra desocupar e reformar sem pressa', '--green')}${pc('circle-x', 'Tudo 1 ano depois; o preço pode mudar', '--red')}</div></div>
    <svg class="ov"><path class="stroke thin dv" d="M940,280 L940,640"/></svg>
    <p class="abs t-m fr" style="${S(120, 790, 1400)}">A decisão depende de quanto vale ter o dinheiro e a casa um ano antes.</p>
  `,
  build(B) {
    gsap.set('.dv', { autoAlpha: 0 });
    B.enter((t) => { A.title(t, '.ttl', 0); gsap.set('.cA,.cB,.fr', { autoAlpha: 0 }); }, ['E o que pesa de cada lado:']);
    B.beat('o que pesa no plano A', (t) => { A.rise(t, '.cA', 0); }, ['No plano A: o dinheiro e a chave da casa chegam um ano antes, e a gente fica menos tempo com a dívida do apartamento. Em troca, seguimos pagando aluguel até a chave da casa, no começo de 2028.']);
    B.beat('o que pesa no plano B', (t) => { A.draw(t, '.dv', 0, { d: 0.6 }); A.rise(t, '.cB', 0.1); gsap.set('.fr', { autoAlpha: 1 }); A.lines(t, '.fr', 0.8); },
      ['No plano B: 12 meses sem aluguel, pagando a parcela no lugar, e tempo pra resolver a desocupação e alguma reforma sem pressa. Em troca, tudo fica um ano depois, e o preço de venda pode mudar nesse ano, pra cima ou pra baixo.']);
  },
});

/* ---------------- pontos de atenção ---------------- */
scene({
  id: 'e2-atencao', etapa: '3', title: 'Pontos de atenção',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">Pontos de atenção, nos dois planos</h1>
    ${[['door-closed', 'O apartamento está ocupado', 'A posse em fev/27 conta com o ocupante saindo por acordo. Se virar processo, os dois calendários atrasam igual, como a gente viu na etapa 2.', 'r'],
       ['receipt', 'Custos fora da conta dos R$ 80 mil', 'ITBI, cartório, condomínio atrasado (por conta do comprador até 10% da avaliação, uns R$ 18,6 mil) e, até vender, as parcelas, o IPTU e o condomínio.', ''],
       ['piggy-bank', 'Imposto sobre o lucro: provavelmente isento', 'Venda do único imóvel por até R$ 440 mil, sem outra venda de imóvel nos últimos 5 anos.', 'g']].map((x, i) =>
      `<div class="abs note ${x[3]} at at${i}" style="${S(120, 270 + i * 210, 1500)};display:flex;gap:30px;align-items:flex-start">${G.ic(x[0], '', 'width:56px;height:56px;flex:0 0 56px;stroke-width:1.5')}<div><div class="t-m" style="font-size:38px"><b>${x[1]}</b></div><div class="t-b dim2" style="margin-top:8px">${x[2]}</div></div></div>`).join('')}
  `,
  build(B) {
    B.enter((t) => { A.title(t, '.ttl', 0); gsap.set('.at', { autoAlpha: 0 }); }, ['Três cuidados que valem pros dois planos:']);
    const n = [['Um: o apartamento está ocupado, e a gente viu na etapa 2 que a desocupação é por conta do comprador. Se o ocupante sair por acordo, ok. Se precisar ir pra Justiça, os dois calendários atrasam igual.'],
      ['Dois: os R$ 80 mil são antes dos custos. Tem ITBI, cartório, condomínio atrasado (por conta do comprador até 10% da avaliação, uns R$ 18,6 mil) e, até vender, as parcelas, o IPTU e o condomínio.'],
      ['Três, uma boa notícia: a venda do único imóvel por até R$ 440 mil é isenta de imposto de renda sobre o lucro, desde que a gente não tenha vendido outro imóvel nos últimos 5 anos.']];
    ['apartamento ocupado', 'custos fora da conta', 'imposto sobre o lucro'].forEach((l, i) => B.beat(l, (t) => { A.rise(t, '.at' + i, 0, { x: 30, y: 0 }); if (i > 0) A.dim(t, B.qa('.at').slice(0, i), 0.1, { to: 0.4 }); }, n[i]));
  },
});
