/* ============================================================
   CAPA + ETAPA 1 · O caminho do imóvel
   ============================================================ */
window.S = (x, y, w, h) => `left:${x}px;top:${y}px;${w != null ? `width:${w}px;` : ''}${h != null ? `height:${h}px;` : ''}`;
// cabeça de seta (desenho técnico: duas linhas)
window.AH = (x, y, deg, cls = '') => `<path class="stroke ah ${cls}" d="M-17,-9 L0,0 L-17,9" transform="translate(${x},${y}) rotate(${deg})"/>`;
// troca um texto por outro (o velho sobe e sai, o novo sobe e entra)
A.swap = function (t, a, b, p, o = {}) {
  a = $$(a)[0];
  const lns = [...a.querySelectorAll('.ln')];
  t.addLabel('sw' + (A._sw = (A._sw || 0) + 1), p);
  const L = 'sw' + A._sw;
  t.to(lns.length ? lns : a, { yPercent: -120, autoAlpha: lns.length ? 1 : 0, duration: 0.45, ease: 'power2.in', stagger: 0.04 }, L);
  return A.title(t, b, L + '+=0.32', o);
};
// brilhinhos (estrelas de 4 pontas) em volta do elemento pai
G.sparkles = (size = 16, pos = [[-8, 8, 1], [106, -4, 0.8], [100, 104, 0.66], [-2, 100, 0.55]]) => pos.map(([x, y, k]) => {
  const w = Math.round(size * k);
  return `<svg class="spk" viewBox="-10 -10 20 20" style="left:calc(${x}% - ${w / 2}px);top:calc(${y}% - ${w / 2}px);width:${w}px;height:${w}px"><path d="M0,-10 L2.2,-2.2 L10,0 L2.2,2.2 L0,10 L-2.2,2.2 L-10,0 L-2.2,-2.2 Z"/></svg>`;
}).join('');
// chave de posse: preta = apartamento; dourada (com brilho) = a casa
G.key = (kind = 'ap', size = 44, st = '') => {
  const casa = kind === 'casa';
  return `<span class="key key-${casa ? 'casa' : 'ap'}" style="width:${size}px;height:${size}px;${st}"><svg class="kico" viewBox="0 0 64 64"><g transform="rotate(-40 32 32)"><circle cx="17" cy="32" r="9" fill="none" stroke-width="7"/><path d="M25,28.5 H58 V35.5 H55 V43 H49 V35.5 H46 V41 H40 V35.5 H25 Z"/></g></svg>${casa ? G.sparkles(Math.round(size * 0.42)) : ''}</span>`;
};
// faz os brilhinhos da folha piscarem em loop enquanto ela está na tela
window.shine = (B, sel = '.spk') => B.ambient(() => {
  const s = B.qa(sel), tl = gsap.timeline({ repeat: -1, repeatDelay: 0.2 });
  if (!s.length) return tl;
  gsap.set(s, { scale: 0, rotation: 0, transformOrigin: '50% 50%' });
  return tl.to(s, { keyframes: [{ scale: 1, rotation: 45, duration: 0.42, ease: 'back.out(2.6)' }, { scale: 0, rotation: 90, duration: 0.45, ease: 'power2.in', delay: 0.2 }], stagger: { each: 0.2, from: 'random' } });
});
// trilho (rail) das 4 etapas
window.XS = [300, 740, 1180, 1620];
const ST = [
  ['Leilão do antigo dono', '1º e 2º leilão, leiloeiro'],
  ['Licitação no Pestana', 'Licitação Aberta da Caixa'],
  ['Venda Online', 'site da Caixa, cronômetro'],
  ['Compra Direta', 'site da Caixa, 1ª proposta'],
];
// quem conduz cada etapa (aparece junto com o número)
const STLG = [
  `<span class="rl-ic">${G.ic('gavel', '', 'width:36px;height:36px;stroke-width:1.8')}um leiloeiro</span>`,
  G.logo('pestana', 62),
  G.logo('caixa', 42),
  G.logo('caixa', 42),
];
function rail(y, cls = '', subs = true, logos = false) {
  let s = `<svg class="ov">
    <path class="stroke thin rail-base ${cls}" d="M150,${y} L1770,${y}" stroke-dasharray="2 9"/>
    ${XS.slice(1).map((x, i) => `<path class="stroke rail-seg ${cls}" stroke-width="5" d="M${XS[i]},${y} L${x},${y}"/>`).join('')}
  </svg>`;
  s += XS.map((x, i) => `<div class="st-dot ${cls}" style="${S(x, y)}">${i + 1}</div>`).join('');
  s += XS.map((x, i) => `<div class="st-lb ${cls}" style="${S(x, y + 54)}"><div class="nm">${ST[i][0]}</div>${subs ? `<div class="sb">${ST[i][1]}</div>` : ''}${logos ? `<div class="st-lg">${STLG[i]}</div>` : ''}</div>`).join('');
  return s;
}

/* ---------------- CAPA ---------------- */
scene({
  id: 'capa', etapa: 'Início', title: 'Apto 501, Bloco 4', theme: 'paper',
  html: `
    <div class="abs t-s k-loc" style="${S(124, 250, 900)}">Residencial Porto Aurora, Cavalhada, Porto Alegre</div>
    <h1 class="abs t-hero ttl" style="${S(116, 300, 1000)}">Apto 501, Bloco 4</h1>
    <p class="abs t-m dim2 lead" style="${S(124, 676, 860)}">Como a compra funciona, como lidar com o apartamento ocupado e o que a gente faz depois.</p>
    <div class="abs when" style="${S(124, 850)}"><span class="tag ink">${G.ic('gavel')}Pregão do lote 323: 9 de dezembro, às 10h</span></div>
    <svg class="ov">
      ${G.building({ x: 1190, y: 300, w: 520 })}
      <rect id="halo" x="1212" y="336" width="86" height="58" rx="2"/>
      <path class="stroke thin ldr" d="M1255,340 L1255,214 L1430,214"/>
      <circle class="ldr-dot" cx="1255" cy="340" r="5" fill="var(--fg)"/>
    </svg>
    <div class="abs t-m lb501" style="${S(1442, 190)}"><b>o 501</b></div>
    <div class="abs t-xs lbb4" style="${S(1390, 822, 120)};text-align:center">Bloco 4</div>
  `,
  build(B) {
    B.enter((t) => {
      A.draw(t, '.b-outline', 0, { d: 1.4 });
      A.draw(t, '.b-roof, .b-ground', 0.3, { d: 1.2 });
      A.draw(t, '.b-slab', 0.6, { d: 0.9, st: 0.08 });
      A.draw(t, '.bld .win', 0.9, { d: 0.7, st: 0.025 });
      A.draw(t, '.win-m, .b-door', 1.1, { d: 0.6, st: 0.015 });
      t.to('.win-hi', { fill: '#FFE04A', duration: 0.6, ease: 'power2.out' }, 2.0);
      A.fade(t, '.ldr-dot', 2.2);
      A.draw(t, '.ldr', 2.2, { d: 0.8 });
      A.rise(t, '.lb501, .lbb4', 2.6);
      A.title(t, '.ttl', 0.5);
      A.rise(t, '.k-loc', 0.4);
      A.lines(t, '.lead', 1.2);
      A.rise(t, '.when', 1.7);
      gsap.set('#halo', { autoAlpha: 0 });
    }, ['Antes de tudo: essa apresentação é sobre o 501 do bloco 4, aqui no Porto Aurora.',
        'Separei em três etapas: como a venda funciona, como lidar com o apartamento ocupado e o que a gente faz depois de comprar.']);
    B.ambient(() => gsap.fromTo('#halo', { autoAlpha: 0.9, scale: 1, transformOrigin: '50% 50%' }, { autoAlpha: 0, scale: 1.7, duration: 2.2, ease: 'power1.out', repeat: -1, repeatDelay: 0.6 }));
  },
});

/* ---------------- ETAPA 1 · abertura ---------------- */
scene({
  id: 'e1-abre', etapa: '1', title: 'O caminho do imóvel', theme: 'blue',
  html: `
    <div class="abs t-m dim2 kk" style="${S(124, 300)}">Etapa 1</div>
    <h1 class="abs t-hero ttl" style="${S(116, 362, 1100)}">O caminho do imóvel</h1>
    <p class="abs t-m dim2 sb" style="${S(124, 740, 900)}">Pestana, Caixa e as chances de financiar</p>
    <svg class="ov">
      <path class="stroke r1" stroke-width="3" d="M1280,560 L1800,560"/>
      ${[1320, 1480, 1640, 1800].map((x) => `<path class="stroke tk" stroke-width="3" d="M${x},540 L${x},580"/>`).join('')}
    </svg>
    ${[1320, 1480, 1640, 1800].map((x, i) => `<div class="abs t-xs nn" style="${S(x - 20, 596, 40)};text-align:center;font-size:22px;color:var(--fg)">${i + 1}</div>`).join('')}
    <div class="pin pn" style="${S(1480 - 105, 486, 210)};justify-content:center">nosso apartamento</div>
  `,
  build(B) {
    B.enter((t) => {
      A.rise(t, '.kk', 0);
      A.title(t, '.ttl', 0.1);
      A.lines(t, '.sb', 0.7);
      A.draw(t, '.r1', 0.5, { d: 1.2 });
      A.draw(t, '.tk', 0.9, { d: 0.4, st: 0.12 });
      A.rise(t, '.nn', 1.0, { st: 0.1, y: 16 });
      A.pop(t, '.pn', 1.6, { origin: '50% 100%' });
    }, ['Quero começar explicando como funciona a venda desse apartamento, porque foi aqui que a gente mais se confundiu.',
        'Vou mostrar quem vende, em que ordem o imóvel passa pelas etapas e quais são as chances de dar pra financiar.']);
  },
});

/* ---------------- A dúvida do começo / um depois do outro ----------------
   Pestana à esquerda, Caixa à direita, o apartamento no meio; ele só anda na horizontal */
const DQ = { y: 440, w: 420, h: 260, xs: [140, 750, 1360] }, DQM = 440 + 130;
scene({
  id: 'e1-duvida', etapa: '1', title: 'A dúvida do começo',
  html: `
    <h1 class="abs t-l t1" style="${S(120, 96, 1500)}">A dúvida do começo</h1>
    <h1 class="abs t-l t2" style="${S(120, 96, 1500)}">Não: é um depois do outro</h1>
    <div class="abs lg-p" style="${S(DQ.xs[0], 290, DQ.w, 120)};display:flex;justify-content:center;align-items:center">${G.logo('pestana', 100)}</div>
    <div class="abs lg-c" style="${S(DQ.xs[2], 290, DQ.w, 120)};display:flex;justify-content:center;align-items:center">${G.logo('caixa', 68)}</div>
    <div class="slot3 slotA" style="${S(DQ.xs[0], DQ.y, DQ.w, DQ.h)}"></div>
    <div class="slot3 slotB" style="${S(DQ.xs[2], DQ.y, DQ.w, DQ.h)}"></div>
    ${G.img('portao', 'abs ghost ghA', S(DQ.xs[0], DQ.y, DQ.w, DQ.h))}
    ${G.img('portao', 'abs ghost ghB', S(DQ.xs[2], DQ.y, DQ.w, DQ.h))}
    <svg class="ov">
      <path class="stroke k1" stroke-width="2.4" stroke-dasharray="2 10" d="M${DQ.xs[1] - 18},${DQM} L${DQ.xs[0] + DQ.w + 18},${DQM}"/>
      <path class="stroke k2" stroke-width="2.4" stroke-dasharray="2 10" d="M${DQ.xs[1] + DQ.w + 18},${DQM} L${DQ.xs[2] - 18},${DQM}"/>
      <path class="stroke a3" stroke-width="3.5" d="M${DQ.xs[0] + DQ.w + 26},${DQM} L${DQ.xs[2] - 30},${DQM}"/>${AH(DQ.xs[2] - 26, DQM, 0, 'h3')}
    </svg>
    <div class="abs t-m lb3" style="${S(DQ.xs[1] - 40, DQM - 74, DQ.w + 80)};text-align:center;font-size:34px"><b>se ninguém comprar</b></div>
    <div class="abs t-s lb3b" style="${S(DQ.xs[1], DQM + 24, DQ.w)};text-align:center">a partir de 14/12</div>
    ${G.img('portao', 'abs apt', S(DQ.xs[1], DQ.y, DQ.w, DQ.h))}
    <div class="abs cap" style="${S(DQ.xs[1], DQ.y + DQ.h + 20, DQ.w)};text-align:center"><div class="t-m" style="font-size:30px"><b>Apto 501, Bloco 4</b></div><div class="t-s">Residencial Porto Aurora</div></div>
    <p class="abs t-h qq" style="${S(120, 830, 1680)};text-align:center;font-size:52px">Os mesmos imóveis, nos dois lugares, ao mesmo tempo?</p>
    <div class="abs tg1" style="${S(DQ.xs[0], DQ.y + DQ.h + 24, DQ.w)};text-align:center"><div class="t-l">1º</div><div class="t-s">agora, na licitação do Pestana</div></div>
    <div class="abs tg2" style="${S(DQ.xs[2], DQ.y + DQ.h + 24, DQ.w)};text-align:center"><div class="t-l">2º</div><div class="t-s">depois, no site da Caixa</div></div>
    <p class="abs t-m st" style="${S(120, 890, 1680)};text-align:center">São etapas da mesma venda, em datas diferentes.</p>
  `,
  build(B) {
    gsap.set('.k1,.k2,.a3,.ah', { autoAlpha: 0 });
    gsap.set('.t2, .qq, .lb3, .lb3b, .tg1, .tg2, .st, .ghost, .slot3', { autoAlpha: 0 });
    B.enter((t) => {
      A.title(t, '.t1', 0);
      A.rise(t, '.lg-p', 0.2); A.rise(t, '.lg-c', 0.3);
      A.wipe(t, '.apt', 0.35, { dir: 'b', d: 1.1 });
      A.rise(t, '.cap', 0.7);
    }, ['Quando a gente começou a olhar, o apartamento apareceu em dois lugares.']);
    const seen = (t, k, side) => {
      A.draw(t, '.k' + k, 0, { d: 0.6 });
      A.fade(t, '.slot' + side, 0.3);
      t.fromTo('.gh' + side, { autoAlpha: 0, scale: 0.9, transformOrigin: '50% 50%' }, { autoAlpha: 0.42, scale: 1, duration: 0.7, ease: 'draft', immediateRender: false }, 0.45);
    };
    B.beat('aparece no Pestana', (t) => seen(t, 1, 'A'), ['Ele apareceu no Pestana...']);
    B.beat('aparece no site da Caixa', (t) => seen(t, 2, 'B'), ['...e também no site da Caixa.']);
    B.beat('aparece a pergunta', (t) => { gsap.set('.qq', { autoAlpha: 1 }); A.lines(t, '.qq', 0); },
      ['E a dúvida era essa: os dois estão vendendo o mesmo imóvel, ao mesmo tempo? Dá pra escolher onde comprar?']);
    B.beat('a resposta: um depois do outro', (t) => {
      gsap.set('.t2', { autoAlpha: 1 });
      A.swap(t, '.t1', '.t2', 0);
      A.out(t, '.qq, .cap', 0);
      t.to('.k1,.k2', { drawSVG: '0%', duration: 0.45, ease: 'power2.in' }, 0);
      t.to('.ghost', { autoAlpha: 0, duration: 0.4 }, 0.1);
      A.move(t, '.apt', '.slotA', 0.35, { d: 1.1 });
      A.rise(t, '.tg1', 1.05);
    }, ['A resposta é não. Não é ao mesmo tempo: é um depois do outro.', 'Primeiro, o apartamento está na licitação do Pestana, até o pregão do dia 9.']);
    B.beat('seta “se ninguém comprar”', (t) => {
      A.draw(t, '.a3', 0, { d: 0.9, ease: 'power2.inOut' }); A.fade(t, '.h3', 0.85, { d: 0.2 });
      A.rise(t, '.lb3', 0.3, { y: 20 }); A.rise(t, '.lb3b', 0.45, { y: 20 });
      A.move(t, '.apt', '.slotB', 1.05, { d: 1.4 });
      A.rise(t, '.tg2', 2.1);
      gsap.set('.st', { autoAlpha: 1 }); A.lines(t, '.st', 2.2);
    }, ['Se ninguém comprar lá, aí sim ele pode ir pro site da Caixa, a partir do dia 14.', 'São etapas diferentes da mesma venda, em datas diferentes.']);
  },
});

/* ---------------- O dono é um só ---------------- */
scene({
  id: 'e1-dono', etapa: '1', title: 'O dono é um só',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">O dono é um só: a Caixa</h1>
    <div class="abs nd-c" style="${S(170, 290)}">${G.logo('caixa', 78)}<div class="t-s" style="margin-top:14px">dona do imóvel</div></div>
    <div class="abs nd-p" style="${S(170, 690)}">${G.logo('pestana', 92)}<div class="t-s" style="margin-top:10px">leiloeira contratada</div></div>
    ${G.img('portao', 'abs nd-a', S(1180, 300, 560, 330))}
    <div class="abs nd-ac" style="${S(1180, 648, 560)}"><div class="t-m" style="font-size:30px"><b>Apto 501, Bloco 4</b></div><div class="t-s">imóvel retomado</div></div>
    <svg class="ov">
      <path class="stroke aA" stroke-width="3" d="M330,450 L330,668"/>${AH(330, 672, 90, 'hA')}
      <path class="stroke aB" stroke-width="3" d="M530,330 C800,320 960,380 1168,420"/>${AH(1170, 420, 11, 'hB')}
      <path id="pathC" class="stroke aC" stroke-width="3" stroke-dasharray="6 9" d="M726,736 L504,736"/>${AH(496, 736, 180, 'hC')}
    </svg>
    <div class="abs t-s lA" style="${S(356, 540, 320)}">contrata pra leiloar</div>
    <div class="abs t-m lB" style="${S(770, 278)}"><span class="mk">é dela</span></div>
    <div class="abs who" style="${S(676, 708, 190)};text-align:center">${G.ic('user-round', '', 'width:48px;height:48px')}<div class="t-s" style="margin-top:4px">quem arremata</div></div>
    <div class="abs coin" style="${S(0, 0)}"><span class="tag mkr">${G.ic('coins')}5%</span></div>
    <div class="abs t-m lC" style="${S(170, 850, 760)};font-size:30px"><b>Quem arremata paga 5% de comissão pro Pestana</b></div>
    <div class="abs note t-m nt" style="${S(1180, 850, 620)};font-size:28px">No fim, quem aprova o resultado é a Caixa, a partir de 14/12.</div>
  `,
  build(B) {
    gsap.set('.aA,.aB,.aC,.ah', { autoAlpha: 0 });
    B.enter((t) => {
      A.title(t, '.ttl', 0);
      A.rise(t, '.nd-c', 0.2); A.rise(t, '.nd-p', 0.35);
      A.wipe(t, '.nd-a', 0.3, { dir: 'b' }); A.rise(t, '.nd-ac', 0.6);
      gsap.set('.lA,.lB,.who,.coin,.lC,.nt', { autoAlpha: 0 });
    }, ['Primeiro ponto: o apartamento é da Caixa. Ela é a dona.']);
    B.beat('seta “contrata pra leiloar”', (t) => { A.draw(t, '.aA', 0, { d: 0.7 }); A.fade(t, '.hA', 0.6, { d: 0.2 }); A.rise(t, '.lA', 0.3); },
      ['A Caixa contrata um leiloeiro, que é o Pestana, pra fazer o leilão.']);
    B.beat('seta “é dela”', (t) => { A.draw(t, '.aB', 0, { d: 0.9 }); A.fade(t, '.hB', 0.8, { d: 0.2 }); A.rise(t, '.lB', 0.4); A.mark(t, '.lB .mk', 0.8); },
      ['Mas o imóvel continua sendo dela. O Pestana só conduz a disputa.']);
    B.beat('comissão de 5%', (t) => {
      A.rise(t, '.who', 0, { x: 30, y: 0 }); A.draw(t, '.aC', 0.3, { d: 0.6 }); A.fade(t, '.hC', 0.8, { d: 0.2 });
      gsap.set('.coin', { autoAlpha: 0 });
      t.set('.coin', { autoAlpha: 1 }, 0.6);
      t.to('.coin', { motionPath: { path: '#pathC', align: '#pathC', alignOrigin: [0.5, 1.35], start: 0, end: 0.55 }, duration: 1.0, ease: 'power2.inOut' }, 0.6);
      A.rise(t, '.lC', 1.3);
    }, ['O Pestana é pago com 5% de comissão de quem arremata.']);
    B.beat('quem aprova o resultado', (t) => { A.rise(t, '.nt', 0); },
      ['E quem aprova o resultado no fim é a Caixa: ele sai no site da Caixa, a partir de 14/12.']);
  },
});

/* ---------------- O site da Caixa manda pro Pestana (prints de verdade dos dois sites) ---------------- */
const CK = 1100 / 1640, CKH = Math.round(1010 * CK);   // print da Caixa: 1640 × 1010
const PK = 1100 / 1455, PKH = Math.round(411 * PK);    // print do Pestana: 1455 × 411
const BW = { x: 120, y: 214 }, PW = { x: 700, y: 566 }, ZS = 2.3, SM = 0.6;
const ck = (x, y, w, h) => S(x * CK, y * CK, w * CK, h * CK), pk = (x, y, w, h) => S(x * PK, y * PK, w * PK, h * PK);
const BTN = { x: BW.x + 45 * CK, y: BW.y + 52 + 927 * CK, w: 162 * CK, h: 48 * CK };   // "Dê seu lance"
const HAB = { x: PW.x + 950 * PK, y: PW.y + 52 + 346 * PK, w: 310 * PK, h: 44 * PK };   // "Habilite-se"
scene({
  id: 'e1-site', etapa: '1', title: 'O botão do site da Caixa',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1600)}">Até o site da Caixa manda pro Pestana</h1>
    <div class="abs browser bw" style="${S(BW.x, BW.y, 1100, 52 + CKH)}">
      <div class="bar"><i></i><i></i><i></i><div class="url">venda-imoveis.caixa.gov.br</div></div>
      <div class="abs shotw" style="${S(0, 52, 1100, CKH)}">
        <div class="abs shot" style="${S(0, 0, 1100, CKH)}">
          <img src="${IMG.printCaixa}" alt="" style="display:block;width:100%;height:100%">
          <i class="hl hl1" style="${ck(1030, 366, 200, 36)}"></i>
          <i class="hl hl2" style="${ck(1030, 484, 610, 54)}"></i>
        </div>
      </div>
    </div>
    <div class="abs browser pw" style="${S(PW.x, PW.y, 1100, 52 + PKH)}">
      <div class="bar"><i></i><i></i><i></i><div class="url">pestanaleiloes.com.br</div></div>
      <div class="abs" style="${S(0, 52, 1100, PKH)}">
        <img src="${IMG.printPestana}" alt="" style="display:block;width:100%;height:100%">
        <i class="hl hp1" style="${pk(918, 162, 262, 70)}"></i>
      </div>
    </div>
    <div class="abs rip" style="${S(BTN.x + BTN.w / 2 - 32, BTN.y + BTN.h / 2 - 32, 64, 64)};border:3px solid var(--red);border-radius:50%"></div>
    <svg class="ov">
      <path class="cloud cl" d="${G.cloud(BTN.x - 14, BTN.y - 12, BTN.w + 28, BTN.h + 24, 14)}"/>
      <path class="cloud cl2" d="${G.cloud(HAB.x - 14, HAB.y - 12, HAB.w + 28, HAB.h + 24, 15)}"/>
      <path class="stroke aP" stroke-width="3" d="M${BW.x + (BTN.x - BW.x + BTN.w) * SM + 12},${BW.y + (BTN.y - BW.y + BTN.h) * SM + 6} C${BW.x + (BTN.x - BW.x + BTN.w) * SM + 90},${PW.y + 190} 520,${PW.y + 200} ${PW.x - 16},${PW.y + 188}"/>${AH(PW.x - 12, PW.y + 188, -2, 'hP')}
    </svg>
    <div class="abs cur" style="${S(BTN.x + BTN.w * 0.62, BTN.y + BTN.h * 0.45)}">${G.ic('mouse-pointer-click', '', 'width:64px;height:64px;stroke-width:1.5')}</div>
    <div class="abs lp" style="${S(900, 300, 860)}"><div class="t-m" style="font-size:36px"><b>O botão leva pro site do Pestana</b></div><div class="t-b dim2" style="margin-top:8px">na página do lote 323. O lance é dado lá.</div></div>
  `,
  build(B) {
    gsap.set('.aP,.ah,.cl,.cl2,.pw,.cur,.lp,.rip', { autoAlpha: 0 });
    gsap.set('.hl', { scaleX: 0 });
    B.enter((t) => {
      A.title(t, '.ttl', 0);
      A.wipe(t, '.bw', 0.25, { dir: 't', d: 1.1 });
    }, ['Uma prova disso: esse é o anúncio do nosso apartamento no site da própria Caixa. É um print de verdade.']);
    B.beat('zoom: Licitação Aberta e Pestana', (t) => {
      t.to('.shot', { x: -(1640 * CK * ZS - 1100), y: -(330 * CK * ZS) + 30, scale: ZS, transformOrigin: '0 0', duration: 1.2, ease: 'swift' }, 0);
      t.to('.hl1', { scaleX: 1, duration: 0.5, ease: 'power2.out' }, 1.1);
      t.to('.hl2', { scaleX: 1, duration: 0.6, ease: 'power2.out' }, 1.45);
    }, ['Olha o que ele diz aqui no canto: “Licitação Aberta”, leiloeira Pestana, licitação no dia 09/12, às 10h.']);
    B.beat('botão “Dê seu lance”', (t) => {
      t.to('.shot', { x: 0, y: 0, scale: 1, duration: 1.0, ease: 'swift' }, 0);
      A.draw(t, '.cl', 0.9, { d: 0.9 });
      gsap.set('.cur', { x: 150, y: 110 });
      t.to('.cur', { autoAlpha: 1, x: 0, y: 0, duration: 0.8, ease: 'swift' }, 1.1);
      t.fromTo('.rip', { autoAlpha: 1, scale: 0.3 }, { autoAlpha: 0, scale: 1.9, duration: 0.6, ease: 'power2.out', immediateRender: false }, 1.9);
    }, ['E o botão “Dê seu lance” do site da Caixa...']);
    B.beat('leva pro site do Pestana', (t) => {
      A.out(t, '.cur, .cl', 0, { y: 0 });
      t.to('.bw', { scale: SM, transformOrigin: '0 0', opacity: 0.5, duration: 1.0, ease: 'swift' }, 0.1);
      A.draw(t, '.aP', 0.8, { d: 0.8 }); A.fade(t, '.hP', 1.5, { d: 0.2 });
      A.wipe(t, '.pw', 1.1, { dir: 'l', d: 1.0 });
      A.rise(t, '.lp', 1.6);
    }, ['...leva direto pro site do Pestana, na página do lote 323. Hoje, o lance desse apartamento só pode ser dado lá.']);
    B.beat('a página do lote 323', (t) => {
      t.to('.hp1', { scaleX: 1, duration: 0.5, ease: 'power2.out' }, 0);
      A.draw(t, '.cl2', 0.4, { d: 0.9 });
    }, ['Lá é a licitação: pregão em 09/12, às 10h, lance mínimo de R$ 112.420,91 e o botão pra se habilitar e dar lance.']);
  },
});

/* ---------------- Origem: retomado ---------------- */
scene({
  id: 'e1-origem', etapa: '1', title: 'A origem do apartamento',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">Como a Caixa ficou com o apartamento</h1>
    <div class="step s1" style="${S(120, 420)}">${G.ic('key-round')}<h3>Alguém comprou com financiamento</h3></div>
    <div class="step s2" style="${S(520, 420)}">${G.ic('receipt')}<h3>Parou de pagar as parcelas</h3></div>
    <div class="step s3" style="${S(920, 420)}">${G.ic('landmark')}<h3>A Caixa retomou o imóvel</h3></div>
    <svg class="ov">
      <path class="stroke c1" stroke-width="2.5" d="M244,468 L500,468"/>${AH(502, 468, 0, 'h1')}
      <path class="stroke c2" stroke-width="2.5" d="M644,468 L900,468"/>${AH(902, 468, 0, 'h2')}
      <path class="stroke r x2" stroke-width="3" d="M612,408 L640,436 M640,408 L612,436"/>
    </svg>
    <div class="abs card" style="${S(1330, 290, 470)}">
      ${G.img('pestana501', '', 'width:470px;height:330px')}
      <div class="t-s" style="margin-top:16px">No anúncio do Pestana:</div>
      <div class="t-m" style="font-size:32px"><b>Origem: Retomado</b></div>
    </div>
    <div class="abs stp" style="${S(1360, 400)}"><span class="stamp" style="font-size:46px">RETOMADO</span></div>
  `,
  build(B) {
    gsap.set('.c1,.c2,.ah,.x2', { autoAlpha: 0 });
    B.enter((t) => { A.title(t, '.ttl', 0); gsap.set('.step,.card,.stp', { autoAlpha: 0 }); },
      ['Antes de chegar no Pestana, esse apartamento já tem uma história.']);
    B.beat('alguém comprou financiado', (t) => { A.rise(t, '.s1', 0); A.draw(t, '.s1 .ic *', 0.1, { d: 0.9, st: 0.05 }); }, ['Alguém comprou ele financiado pela Caixa...']);
    B.beat('parou de pagar', (t) => {
      A.draw(t, '.c1', 0, { d: 0.6 }); A.fade(t, '.h1', 0.5, { d: 0.2 }); A.rise(t, '.s2', 0.3); A.draw(t, '.s2 .ic *', 0.4, { d: 0.8, st: 0.05 }); A.draw(t, '.x2', 1.1, { d: 0.4 });
    }, ['...parou de pagar as parcelas...']);
    B.beat('a Caixa retomou', (t) => { A.draw(t, '.c2', 0, { d: 0.6 }); A.fade(t, '.h2', 0.5, { d: 0.2 }); A.rise(t, '.s3', 0.3); A.draw(t, '.s3 .ic *', 0.4, { d: 0.8, st: 0.05 }); },
      ['...e a Caixa retomou o imóvel.']);
    B.beat('prova: “Origem: Retomado”', (t) => { A.rise(t, '.card', 0); A.stamp(t, '.stp', 0.8, { rot: 0 }); },
      ['Tanto que no anúncio do Pestana aparece “Origem: Retomado”.']);
  },
});

/* ---------------- O trilho: 4 etapas (+ detalhe de cada uma + avenida) ---------------- */
const PAN = [
  { n: 1, nm: 'Leilão do antigo dono', sb: '1º e 2º leilão, feito por um leiloeiro', b: [['scroll', 'Serve pra cobrar a dívida do antigo dono'], ['repeat', 'Ninguém comprou no 1º? Tem o 2º leilão'], ['landmark', 'Sem comprador, a Caixa fica com o apartamento'], ['circle-check', 'Nosso apartamento já passou por esta etapa', 'ok']] },
  { n: 2, nm: 'Licitação no Pestana', sb: 'Licitação Aberta: a Caixa vende o que é dela, pelo Pestana', b: [['gavel', 'Quem conduz é um leiloeiro: o Pestana'], ['calendar-clock', 'Lances já abertos; pregão em 09/12, às 10h'], ['percent', 'Quem ganha paga 5% de comissão, por fora'], ['map-pin', 'Nosso apartamento está nesta etapa agora', 'us']] },
  { n: 3, nm: 'Venda Online', sb: 'no site da Caixa, com cronômetro', b: [['monitor', 'Acontece no site da própria Caixa'], ['timer', 'Um cronômetro marca o fim da disputa'], ['trophy', 'Quem tiver o maior lance no fim leva'], ['alarm-clock', 'Lance nos 5 min finais estica +5 min']] },
  { n: 4, nm: 'Compra Direta', sb: 'no site da Caixa, sem cronômetro', b: [['zap', 'A 1ª proposta no valor mínimo leva'], ['ban', 'Sem disputa de lances, sem cronômetro'], ['badge-percent', 'Sem comissão de leiloeiro'], ['rocket', 'Aqui, ser rápido é o que vale']] },
];
// logo grande de quem conduz, no painel de cada etapa
const PLG = [
  `<span class="rl-ic big">${G.ic('gavel', '', 'width:58px;height:58px;stroke-width:1.5')}um leiloeiro</span>`,
  G.logo('pestana', 96), G.logo('caixa', 64), G.logo('caixa', 64),
];
const PAN_NOTES = [
  [['A primeira etapa é o leilão pra cobrar a dívida do antigo dono. Quem faz é um leiloeiro.'], ['Tem o 1º leilão; se ninguém comprar, tem o 2º.'], ['Se ninguém comprar em nenhum dos dois, a Caixa fica com o imóvel de vez.'], ['O nosso já passou daqui: no site da Caixa aparece “leilões negativos: averbado”, que quer dizer que ninguém comprou nos dois.']],
  [['Na segunda etapa, a Caixa já é a dona e vende ela mesma, numa licitação feita por um leiloeiro. O nome oficial é Licitação Aberta.', 'Quem conduz essa licitação é o Pestana.'], ['Dá pra dar lance antecipado desde já, e o pregão é dia 9, às 10h, tudo online.'], ['Quem ganhar paga 5% de comissão pro leiloeiro, por fora do valor do lance.'], ['É aqui que o nosso apartamento está agora.']],
  [['Se ninguém arrematar no Pestana, a Caixa pode colocar o imóvel no site dela, na Venda Online.', 'A disputa acontece no site da própria Caixa.'], ['Tem um cronômetro correndo.'], ['Quando ele zera, quem tiver o maior lance leva.'], ['Se alguém dá lance nos últimos 5 minutos, o relógio ganha mais 5. Igual aos leilões de carro.']],
  [['E se nem assim vender, ele vai pra Compra Direta, que o site também chama de Venda Direta Online.', 'Aqui, a primeira proposta no valor mínimo já leva.'], ['Não tem disputa de lances nem cronômetro.'], ['E não tem comissão de leiloeiro, nem aqui nem na Venda Online.'], ['Por isso, nessa etapa, quem for mais rápido leva.']],
];
scene({
  id: 'e1-trilho', etapa: '1', title: 'As 4 etapas da venda',
  html: `
    <h1 class="abs t-l tt0" style="${S(120, 96, 1600)}">4 etapas, uma depois da outra</h1>
    ${PAN.map((p, i) => `<h1 class="abs t-l tt${i + 1}" style="${S(120, 96, 1600)}">${p.nm}</h1>`).join('')}
    <h1 class="abs t-l tt5" style="${S(120, 96, 1600)}">Cada passagem depende da Caixa</h1>
    <h1 class="abs t-l tt6" style="${S(120, 96, 1600)}">Na nossa avenida, cada imóvel numa etapa</h1>
    ${rail(320, '', true, true)}
    <div class="pin pn" style="${S(740 - 105, 236, 210)};justify-content:center">nosso apartamento</div>
    ${[520, 960, 1400].map((x) => `<div class="seal sl" style="${S(x - 68, 268)}">Caixa decide</div>`).join('')}
    ${PAN.map((p, i) => `
      <div class="abs pan pan${i}" style="${S(0, 0, 1920, 1080)}">
        <div class="abs big-n" style="${S(190, 540)}">${p.n}</div>
        <div class="abs" style="${S(400, 560, 520)}"><div class="t-h">${p.nm}</div><div class="t-s" style="margin-top:12px">${p.sb}</div><div style="margin-top:30px">${PLG[i]}</div></div>
        <div class="abs list" style="${S(1000, 548, 780)};gap:30px">
          ${p.b.map((b) => `<div class="bul ${b[2] || ''}">${G.ic(b[0])}<span>${b[2] === 'us' ? `<span class="mk">${b[1]}</span>` : b[1]}</span></div>`).join('')}
        </div>
      </div>`).join('')}
    <div class="abs stm" style="${S(120, 560, 1300)}"><div class="t-h">Não é automático, mas é o caminho normal.</div>
      <div class="t-b dim2" style="margin-top:20px;max-width:1100px">A Caixa pode segurar o imóvel, pular etapa ou mudar o preço. O Campos do Sul, aqui do lado, estava na Venda Online de manhã e à tarde já estava na Compra Direta.</div></div>
    <div class="chip us c501" style="${S(740, 540)}"><b>501, Bloco 4 (o nosso)</b><span>09/12, Pestana</span></div>
    <div class="chip c401" style="${S(300, 540)}"><b>401, Bloco 4</b><span>2º leilão em 04/12</span></div>
    <div class="chip c403" style="${S(300, 650)}"><b>403, Bloco 11</b><span>leilões em 09/12 e 15/12</span></div>
    <div class="chip c204" style="${S(740, 650)}"><b>204, Bloco 8</b><span>14/12, Tonial Leilões</span></div>
    <div class="chip none cn" style="${S(1180, 540)}"><b style="font-weight:520">nenhum agora</b></div>
    <div class="chip ccs" style="${S(1620, 540)}"><b>Campos do Sul, nº 441</b><span>R$ 108,8 mil, aceita financiamento</span></div>
    <div class="abs t-xs fn" style="${S(120, 905)}">Situação em 03/12, no portal da Caixa</div>
  `,
  build(B) {
    const dots = B.qa('.st-dot'), lbs = B.qa('.st-lb'), segs = B.qa('.rail-seg'), lgs = B.qa('.st-lg');
    const stn = (i) => [dots[i], lbs[i]];
    gsap.set('.rail-seg', { autoAlpha: 0 });
    gsap.set([...dots, ...lbs, ...lgs, '.pn', '.sl', '.pan', '.stm', '.chip', '.fn'], { autoAlpha: 0 });
    B.enter((t) => { A.title(t, '.tt0', 0); A.draw(t, '.rail-base', 0.2, { d: 1.4 }); },
      ['A partir da retomada, o imóvel passa por 4 etapas, sempre nessa ordem.']);
    const enterNotes = [['1: o leilão do antigo dono, feito por um leiloeiro.'], ['2: a licitação da própria Caixa, feita pelo Pestana. É aqui que o Pestana entra.'], ['3: a Venda Online, no site da Caixa, com cronômetro.'], ['4: a Compra Direta, também no site da Caixa, onde a primeira proposta leva.', 'Vou passar por uma de cada vez.']];
    for (let i = 0; i < 4; i++) {
      B.beat(`etapa ${i + 1}: ${ST[i][0]}`, (t) => {
        if (i > 0) A.draw(t, segs[i - 1], 0, { d: 0.6 });
        A.pop(t, dots[i], i > 0 ? 0.35 : 0, { from: 0.2 });
        A.rise(t, lbs[i], i > 0 ? 0.45 : 0.1, { y: 26 });
        A.pop(t, lgs[i], i > 0 ? 0.9 : 0.55, { from: 0.4, ease: 'back.out(2.4)' });
      }, enterNotes[i]);
    }
    // detalhe de cada estação
    for (let i = 0; i < 4; i++) {
      const pan = B.q('.pan' + i), buls = [...pan.querySelectorAll('.bul')];
      B.beat(`foco na etapa ${i + 1}`, (t) => {
        A.swap(t, '.tt' + i, '.tt' + (i + 1), 0);
        if (i > 0) { A.out(t, '.pan' + (i - 1), 0); t.to(dots[i - 1], { backgroundColor: '#E6ECEF', duration: 0.4 }, 0); }
        const others = [0, 1, 2, 3].filter((k) => k !== i).flatMap(stn);
        A.dim(t, others, 0.1, { to: 0.25 });
        A.undim(t, stn(i), 0.1);
        t.to(dots[i], { backgroundColor: '#FFE04A', scale: 1.12, duration: 0.5, ease: 'back.out(2)' }, 0.2);
        if (i > 0) t.to(dots[i - 1], { scale: 1, duration: 0.4 }, 0.2);
        gsap.set(pan, { autoAlpha: 1 });
        A.rise(t, pan.querySelector('.big-n'), 0.35, { y: 80 });
        A.rise(t, pan.querySelector('.big-n + div'), 0.45);
        gsap.set(buls, { autoAlpha: 0 });
        A.rise(t, buls[0], 0.7, { x: 30, y: 0 });
      }, PAN_NOTES[i][0]);
      for (let k = 1; k < 4; k++) {
        B.beat(PAN[i].b[k][1], (t) => {
          A.rise(t, buls[k], 0, { x: 30, y: 0 });
          if (PAN[i].b[k][2] === 'us') { A.mark(t, buls[k].querySelector('.mk'), 0.4); A.pop(t, '.pn', 0.5, { origin: '50% 100%' }); }
          if (PAN[i].b[k][2] === 'ok') t.fromTo(buls[k].querySelector('.ic'), { scale: 0.4 }, { scale: 1, duration: 0.6, ease: 'back.out(3)', immediateRender: false }, 0.2);
        }, PAN_NOTES[i][k]);
      }
    }
    B.beat('selos “Caixa decide” entre as etapas', (t) => {
      A.swap(t, '.tt4', '.tt5', 0);
      A.out(t, '.pan3', 0);
      t.to(dots[3], { backgroundColor: '#E6ECEF', scale: 1, duration: 0.4 }, 0);
      A.undim(t, [...dots, ...lbs], 0.1);
      A.stamp(t, B.qa('.sl'), 0.6, { rot: -6, st: 0.18, shake: false });
      A.rise(t, '.stm', 1.0);
    }, ['Um detalhe importante: cada passagem dessas é decisão da Caixa. Não é automático.', 'Ela pode segurar o imóvel, pular etapa ou mudar o preço. Mas esse é o caminho normal.', 'Um exemplo que eu vi no mesmo dia: o Campos do Sul, aqui do lado, estava na Venda Online de manhã e à tarde já estava na Compra Direta.']);
    B.beat('na nossa avenida: o 501 na etapa 2', (t) => {
      A.swap(t, '.tt5', '.tt6', 0);
      A.out(t, '.stm', 0); t.to('.sl', { autoAlpha: 0, duration: 0.3 }, 0);
      A.rise(t, '.c501', 0.5); A.fade(t, '.fn', 0.8);
    }, ['Isso não é teoria: dá pra ver na nossa própria avenida. O nosso, 501 do bloco 4, está na etapa 2: a licitação do Pestana, dia 9.']);
    B.beat('401 bl. 4 e 403 bl. 11 na etapa 1', (t) => { A.rise(t, '.c401, .c403', 0, { st: 0.15 }); },
      ['O 401 do bloco 4 e o 403 do bloco 11 estão na etapa 1, o leilão do antigo dono.']);
    B.beat('204 bl. 8 também em licitação', (t) => { A.rise(t, '.c204', 0); },
      ['O 204 do bloco 8 também está numa licitação, mas com outra leiloeira, a Tonial, dia 14. E também sem financiamento: então a restrição não é coisa do Pestana.']);
    B.beat('Campos do Sul já na etapa 4', (t) => { A.rise(t, '.cn', 0); A.rise(t, '.ccs', 0.3); },
      ['Na etapa 3, hoje, não tem nenhum daqui.', 'E o Campos do Sul, nº 441, que é vizinho, já chegou na Compra Direta, por R$ 108,8 mil, e aceita financiamento.']);
  },
});

/* ---------------- Quem decide se dá pra financiar ---------------- */
scene({
  id: 'e1-decide', etapa: '1', title: 'Quem decide o financiamento',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">Quem decide se dá pra financiar?</h1>
    <div class="abs dc" style="${S(150, 330)}">${G.logo('caixa', 76)}<div class="t-s" style="margin-top:16px">decide, imóvel por imóvel</div></div>
    <div class="abs dp" style="${S(830, 322)}">${G.logo('pestana', 92)}<div class="t-s" style="margin-top:12px;width:380px">na licitação, só repassa o que a Caixa informa</div></div>
    <svg class="ov"><path class="stroke ar" stroke-width="3" d="M500,372 L800,372"/>${AH(806, 372, 0, 'ha')}</svg>
    <div class="abs t-xs al" style="${S(500, 318, 300)};text-align:center">forma de pagamento</div>
    <div class="abs doc" style="${S(500, 344)}">${G.ic('file-text', '', 'width:52px;height:52px;background:var(--paper)')}</div>
    <div class="abs box cardN" style="${S(1300, 290, 480)};padding:34px 36px 38px">
      <div class="t-m" style="margin-bottom:28px;font-size:34px">Nosso apartamento na licitação do Pestana:</div>
      <div class="list" style="gap:26px">
        <div class="bul ok r1">${G.ic('circle-check')}<span>Dinheiro: sim</span></div>
        <div class="bul ok r2">${G.ic('circle-check')}<span>FGTS: sim</span></div>
        <div class="bul no r3">${G.ic('circle-x')}<span><b>Financiamento: não</b></span></div>
      </div>
    </div>
    <svg class="ov"><path class="cloud cl" d=""/></svg>
    <div class="abs nt" style="${S(120, 780, 1050)}"><div class="t-b">Vale a forma de pagamento que estiver no anúncio da Caixa no dia do pregão da licitação.</div><div style="margin-top:16px">${lei('ed62')}</div></div>
  `,
  build(B) {
    const r = box(B.q('.r3'));
    B.q('.cl').setAttribute('d', G.cloud(r.x - 22, r.y - 16, 400, r.h + 32, 15));
    gsap.set('.ar,.ah,.cl', { autoAlpha: 0 });
    B.enter((t) => {
      A.title(t, '.ttl', 0); A.rise(t, '.dc', 0.2); A.rise(t, '.dp', 0.3);
      gsap.set('.al,.doc,.cardN,.r1,.r2,.r3,.nt', { autoAlpha: 0 });
    }, ['Agora a parte que mais importa pra gente: o financiamento. Quem decide se aceita ou não é a Caixa, imóvel por imóvel.']);
    B.beat('a Caixa manda a forma de pagamento pro Pestana', (t) => {
      A.draw(t, '.ar', 0, { d: 0.8 }); A.fade(t, '.ha', 0.7, { d: 0.2 }); A.rise(t, '.al', 0.2);
      t.fromTo('.doc', { autoAlpha: 0, x: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, 0.2).to('.doc', { x: 250, duration: 1.0, ease: 'swift' }, 0.3).to('.doc', { autoAlpha: 0, duration: 0.3 }, 1.1);
      A.rise(t, '.nt', 0.9);
    }, ['Na licitação, o Pestana não sabe o motivo, só copia o que a Caixa manda. Foi exatamente o que a atendente do Pestana me disse, e o edital confirma no item 6.2.']);
    B.beat('na licitação: dinheiro e FGTS', (t) => { A.rise(t, '.cardN', 0); A.rise(t, '.r1, .r2', 0.35, { x: 24, y: 0, st: 0.2 }); },
      ['Hoje, na licitação do Pestana, a Caixa aceita dinheiro e FGTS pro nosso apartamento...']);
    B.beat('financiamento: não', (t) => { A.rise(t, '.r3', 0, { x: 24, y: 0 }); A.draw(t, '.cl', 0.3, { d: 0.9 }); },
      ['...mas não aceita financiamento.']);
  },
});

/* ---------------- O que muda é a etapa (trilho fica para os números) ---------------- */
const RAIL2 = rail(300, 'r2', false);
scene({
  id: 'e1-etapa', etapa: '1', title: 'O que muda é a etapa', keepWithNext: true,
  fixed: RAIL2,
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1600)}">O que muda é a etapa, não o site</h1>
    <div class="pin pn" style="${S(740 - 105, 218, 210)};justify-content:center">nosso apartamento</div>
    <svg class="ov">
      <path class="stroke bk1" stroke-width="2.5" d="M150,470 L150,492 L890,492 L890,470"/>
      <path class="stroke g bk2" stroke-width="2.5" d="M1030,470 L1030,492 L1770,492 L1770,470"/>
    </svg>
    <div class="abs bd1" style="${S(150, 520, 740)};text-align:center"><div class="t-h" style="font-size:46px">só dinheiro ou FGTS</div><div class="t-s" style="margin-top:10px">leilão do antigo dono e licitação no Pestana</div></div>
    <div class="abs bd2" style="${S(1030, 520, 740)};text-align:center"><div class="t-h green" style="font-size:46px">financiamento costuma aparecer</div><div class="t-s" style="margin-top:10px">quando chega no site da Caixa</div></div>
  `,
  build(B) {
    gsap.set('.bk1,.bk2', { autoAlpha: 0 });
    B.enter((t) => {
      A.title(t, '.ttl', 0);
      A.fade(t, '.r2.rail-base', 0.1); A.draw(t, '.r2.rail-seg', 0.1, { d: 0.9, st: 0.1 });
      A.pop(t, '.r2.st-dot', 0.2, { st: 0.08 });
      A.rise(t, '.r2.st-lb', 0.3, { st: 0.06, y: 20 });
      A.pop(t, '.pn', 0.8, { origin: '50% 100%' });
      gsap.set('.bd1,.bd2', { autoAlpha: 0 });
    }, ['E o padrão é claro: o que muda é a etapa, não o site.']);
    B.beat('faixa do leilão e da licitação', (t) => { A.draw(t, '.bk1', 0, { d: 0.8 }); A.rise(t, '.bd1', 0.3); },
      ['No leilão do antigo dono e na licitação do Pestana, quase nada aceita financiamento.']);
    B.beat('faixa das etapas no site da Caixa', (t) => { A.draw(t, '.bk2', 0, { d: 0.8 }); A.rise(t, '.bd2', 0.3); },
      ['Quando o imóvel chega no site da Caixa, o financiamento costuma aparecer. Os números mostram isso.']);
  },
});

/* ---------------- Números: bolinhas → barras ---------------- */
const COLS = [[226, 0], [110, 2], [17, 16], [29, 17]];
scene({
  id: 'e1-numeros', etapa: '1', title: 'Os números de Porto Alegre',
  fixed: RAIL2,
  html: `
    <h1 class="abs t-l tA" style="${S(120, 96, 1100)}">Imóveis da Caixa em Porto Alegre</h1>
    <h1 class="abs t-l tB" style="${S(120, 96, 1300)}">No fim da fila, quase tudo financia</h1>
    <div class="abs lgd t-xs" style="${S(1330, 124)};display:flex;gap:26px;align-items:center">
      <span style="display:flex;gap:8px;align-items:center"><i style="width:14px;height:14px;border-radius:50%;background:var(--green);display:block"></i>aceita financiamento</span>
      <span style="display:flex;gap:8px;align-items:center"><i style="width:14px;height:14px;border-radius:50%;border:1.6px solid var(--fg);display:block"></i>não aceita</span>
    </div>
    ${COLS.map(([n, g], i) => `<div class="dots dc${i}" style="${S(XS[i] - 160, 450, 324)}">${Array.from({ length: n }, (_, k) => `<i class="${k < g ? 'g' : ''}"></i>`).join('')}</div>`).join('')}
    ${COLS.map(([n, g], i) => `<div class="abs cnt cn${i}" style="${S(XS[i] - 190, 740, 380)};text-align:center"><div class="t-m"><b><span class="cv">0</span> de ${n}</b></div><div class="t-xs">com financiamento</div></div>`).join('')}
    <svg class="ov">
      ${[0, 1, 2, 3].map((i) => `<path class="stroke thin bl" d="M${XS[i] - 120},820 L${XS[i] + 120},820"/>`).join('')}
    </svg>
    ${[0, 2, 59 * 0 + 94, 59].map((p, i) => `<div class="abs bar br${i}" style="${S(XS[i] - 80, 820 - Math.max(4, p * 3.2), 160, Math.max(4, p * 3.2))};background:${i > 1 ? 'var(--green)' : 'var(--fg)'};transform-origin:50% 100%"></div>
      <div class="abs t-l pc pc${i}" style="${S(XS[i] - 150, 820 - Math.max(4, p * 3.2) - 96, 300)};text-align:center"><span class="pv">0</span>%</div>`).join('')}
    <div class="abs t-s gl1" style="${S(150, 840, 740)};text-align:center">leilão e licitação</div>
    <div class="abs t-s gl2" style="${S(1030, 840, 740)};text-align:center">site da Caixa</div>
    <div class="abs t-xs fn" style="${S(120, 910)}">Levantamento de 03/12 no portal da Caixa, Porto Alegre</div>
  `,
  build(B) {
    gsap.set('.tB,.dots i,.cnt,.bar,.pc,.bl,.gl1,.gl2', { autoAlpha: 0 });
    B.enter((t) => { A.title(t, '.tA', 0); A.rise(t, '.lgd', 0.3); A.fade(t, '.fn', 0.5); },
      ['Olha os números de Porto Alegre, que eu levantei no portal da Caixa no dia 3. Cada bolinha é um imóvel; verde é o que aceita financiamento.']);
    const notes = [['Leilão do antigo dono: 226 imóveis, nenhum financiável.'], ['Licitação, a etapa do Pestana: 110 imóveis, e só 2 aceitam, duas casas acima de R$ 440 mil.'], ['Venda Online: 17 imóveis, 16 financiáveis.'], ['Compra Direta: 29, e 17 financiáveis. Na minha contagem deu 16; isso muda de um dia pro outro.']];
    COLS.forEach(([n, g], i) => {
      B.beat(`etapa ${i + 1}: ${g} de ${n}`, (t) => {
        const ds = B.qa(`.dc${i} i`);
        gsap.set(ds, { scale: 0 });
        t.to(ds, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2)', stagger: { amount: Math.min(1.1, n * 0.006), from: 'start' } }, 0);
        A.rise(t, `.cn${i}`, 0.2, { y: 20 });
        A.count(t, B.q(`.cn${i} .cv`), g, 0.3, { d: 1.0 });
      }, notes[i]);
    });
    const bars = (ids, t) => {
      ids.forEach((i, j) => {
        t.to(B.qa(`.dc${i} i`), { scale: 0, autoAlpha: 0, duration: 0.3, ease: 'power2.in', stagger: { amount: 0.4, from: 'end' } }, j * 0.1);
        A.out(t, `.cn${i}`, 0.1 + j * 0.1);
        A.draw(t, B.qa('.bl')[i], 0.3, { d: 0.5 });
        gsap.set(`.br${i}`, { scaleY: 0 });
        t.to(`.br${i}`, { autoAlpha: 1, scaleY: 1, duration: 1.0, ease: 'expo.out' }, 0.55 + j * 0.15);
        A.rise(t, `.pc${i}`, 0.65 + j * 0.15, { y: 30 });
        A.count(t, B.q(`.pc${i} .pv`), [0, 2, 94, 59][i], 0.65 + j * 0.15, { d: 1.0 });
      });
    };
    B.beat('barras do leilão e da licitação', (t) => { gsap.set('.tB', { autoAlpha: 1 }); A.swap(t, '.tA', '.tB', 0); bars([0, 1], t); A.rise(t, '.gl1', 1.0); },
      ['Em porcentagem fica ainda mais claro.', 'No leilão do antigo dono e na licitação do Pestana: 0% e 2%.']);
    B.beat('barras do site da Caixa', (t) => { bars([2, 3], t); A.rise(t, '.gl2', 1.0); },
      ['No site da Caixa: 94% e 59%.', 'Ou seja, o financiamento quase sempre aparece no fim da fila.']);
  },
});

/* ---------------- No leilão do Pestana: nenhum financia ---------------- */
scene({
  id: 'e1-p18', etapa: '1', title: 'Os 18 da licitação do Pestana',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">Na licitação do Pestana: nenhum financia</h1>
    <div class="abs hs" style="${S(120, 300, 760)};display:grid;grid-template-columns:repeat(6,1fr);row-gap:38px">
      ${Array.from({ length: 18 }, (_, i) => `<div class="h${i}" style="position:relative;width:96px;height:96px">${i === 14 ? '<div class="hl" style="position:absolute;inset:-10px;background:var(--marker);border-radius:3px"></div>' : ''}${G.ic('house', '', 'position:relative;width:96px;height:96px;stroke-width:1.3' + (i === 14 ? ';color:var(--ink)' : ''))}<svg viewBox="0 0 96 96" width="96" height="96" style="position:absolute;left:0;top:0;overflow:visible"><path class="stroke r sl" stroke-width="3" d="M14,82 L82,14"/></svg></div>`).join('')}
    </div>
    <div class="abs t-s nos" style="${S(372, 680)}"><b style="color:var(--fg)">↑ o nosso</b></div>
    <div class="abs big-n z0" style="${S(1000, 300)};font-size:300px">0</div>
    <div class="abs t-m zt" style="${S(1240, 330, 540)}">dos 18 imóveis de Porto Alegre dessa licitação aceitam financiamento</div>
    <div class="abs note r t-m zn" style="${S(1000, 700, 700)}">Todos: só dinheiro ou FGTS</div>
  `,
  build(B) {
    gsap.set('.sl', { autoAlpha: 0 });
    B.enter((t) => { A.title(t, '.ttl', 0); gsap.set('.hs > div, .hl, .nos, .z0, .zt, .zn', { autoAlpha: 0 }); },
      ['Conferi também os imóveis de Porto Alegre que estão nessa mesma licitação do Pestana.']);
    B.beat('os 18 imóveis', (t) => { A.pop(t, B.qa('.hs > div'), 0, { st: { amount: 0.7, grid: [3, 6], from: 'start' }, from: 0.5 }); },
      ['São 18.']);
    B.beat('destaque no nosso', (t) => { A.pop(t, '.hl', 0, { from: 0.6 }); A.rise(t, '.nos', 0.3, { y: 20 }); A.dim(t, B.qa('.hs > div').filter((_, i) => i !== 14), 0.2, { to: 0.45 }); },
      ['O nosso é um deles.']);
    B.beat('zero aceitam financiamento', (t) => {
      A.undim(t, B.qa('.hs > div'), 0);
      A.draw(t, '.sl', 0.1, { d: 0.35, st: 0.04 });
      A.pop(t, '.z0', 0.2, { from: 1.6, ease: 'power3.out' }); A.rise(t, '.zt', 0.4); A.rise(t, '.zn', 1.0);
    }, ['Nenhum dos 18 aceita financiamento. Então não é algo contra o nosso apartamento: é a regra dessa etapa.']);
  },
});

/* ---------------- Os parecidos: anéis ---------------- */
function ring(cx, cy, R, n, g, cls) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a0 = -90 + i * 36 + 3, a1 = a0 + 30, r = (d) => (d * Math.PI) / 180;
    const p0 = [cx + R * Math.cos(r(a0)), cy + R * Math.sin(r(a0))], p1 = [cx + R * Math.cos(r(a1)), cy + R * Math.sin(r(a1))];
    s += `<path class="seg ${cls} ${i < g ? 'on' : 'off'}" d="M${p0[0].toFixed(1)},${p0[1].toFixed(1)} A${R},${R} 0 0 1 ${p1[0].toFixed(1)},${p1[1].toFixed(1)}" fill="none" stroke-width="30" stroke="${i < g ? 'var(--green)' : 'var(--line)'}"/>`;
  }
  return s;
}
scene({
  id: 'e1-parecidos', etapa: '1', title: 'Os imóveis parecidos',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">E os imóveis parecidos com o nosso?</h1>
    <p class="abs t-s sb" style="${S(124, 206, 1300)}">Mesmo grupo do nosso (número começando com 8787), quando já estão no site da Caixa.</p>
    <svg class="ov">${ring(600, 570, 170, 10, 10, 'ra')}${ring(1320, 570, 170, 10, 6, 'rb')}</svg>
    <div class="abs ca" style="${S(430, 524, 340)};text-align:center"><div class="t-l" style="font-size:58px;white-space:nowrap"><span class="va">0</span> de 10</div><div class="t-s">financiáveis</div></div>
    <div class="abs cb" style="${S(1150, 524, 340)};text-align:center"><div class="t-l" style="font-size:58px;white-space:nowrap"><span class="vb">0</span> de 10</div><div class="t-s">financiáveis</div></div>
    <div class="abs la" style="${S(400, 790, 400)};text-align:center"><div class="t-m"><b>Venda Online</b></div><div class="t-s">cronômetro</div></div>
    <div class="abs lb" style="${S(1120, 790, 400)};text-align:center"><div class="t-m"><b>Compra Direta</b></div><div class="t-s">1ª proposta leva</div></div>
  `,
  build(B) {
    gsap.set('.seg', { autoAlpha: 0 });
    B.enter((t) => { A.title(t, '.ttl', 0); A.lines(t, '.sb', 0.4); gsap.set('.ca,.cb,.la,.lb', { autoAlpha: 0 }); },
      ['Pegando só os imóveis parecidos com o nosso, do mesmo grupo de numeração da Caixa (todos começam com 8787, como os do nosso condomínio), que já chegaram no site da Caixa:']);
    ['a', 'b'].forEach((k, i) => {
      B.beat(i === 0 ? 'anel da Venda Online: 10 de 10' : 'anel da Compra Direta: 6 de 10', (t) => {
        A.fade(t, `.r${k}.off`, 0, { d: 0.4 });
        A.draw(t, `.r${k}.on`, 0.1, { d: 0.45, st: 0.09, ease: 'power2.out' });
        A.rise(t, `.c${k}`, 0.2, { y: 20 }); A.count(t, `.v${k}`, i === 0 ? 10 : 6, 0.2, { d: 1.0 });
        A.rise(t, `.l${k}`, 0.5);
      }, [i === 0 ? 'Na Venda Online, 10 de 10 aceitam financiamento.' : 'Na Compra Direta, 6 de 10.']);
    });
  },
});

/* ---------------- Lances no Pestana ---------------- */
const BID = [17, 44, 71, 98, 131, 160, 189, 212, 247, 276, 301, 338, 377, 412, 455];
scene({
  id: 'e1-lances', etapa: '1', title: 'Quantos lotes têm lance',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">Na licitação do Pestana, quantos têm lance?</h1>
    <div class="dots sm dl" style="${S(120, 300, 640)}">${Array.from({ length: 469 }, (_, i) => `<i class="${BID.includes(i) ? 'k bid' : ''}"></i>`).join('')}</div>
    <div class="abs big-n n15" style="${S(900, 300)};font-size:200px"><span class="v15">0</span></div>
    <div class="abs t-m x15" style="${S(1200, 318, 560)}">dos 469 lotes da licitação inteira têm algum lance</div>
    <div class="abs big-n n0" style="${S(900, 540)};font-size:200px">0</div>
    <div class="abs x0" style="${S(1200, 558, 560)}"><div class="t-m">dos 18 de Porto Alegre, incluindo o nosso</div><div class="t-s" style="margin-top:12px;font-style:italic">Lote 323: “Seja o primeiro a dar o lance”</div></div>
    <div class="abs note r t-m al" style="${S(120, 800, 1100)}">Sinal fraco: muita gente só dá lance na hora do pregão.</div>
    <div class="abs t-xs fn" style="${S(120, 905)}">Pregão 6431 do Pestana, consultado em 03/12</div>
  `,
  build(B) {
    B.enter((t) => { A.title(t, '.ttl', 0); gsap.set('.dl i,.n15,.x15,.n0,.x0,.al,.fn', { autoAlpha: 0 }); },
      ['E a concorrência? Quantos lotes dessa licitação do Pestana já têm lance?']);
    B.beat('os 469 lotes, 15 com lance', (t) => {
      const ds = B.qa('.dl i');
      gsap.set(ds, { scale: 0 });
      t.to(ds, { autoAlpha: 1, scale: 1, duration: 0.3, stagger: { amount: 1.0, grid: 'auto', from: 'start' }, ease: 'power2.out' }, 0);
      t.fromTo(B.qa('.bid'), { scale: 1 }, { scale: 1.8, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.04, immediateRender: false }, 1.1);
      A.rise(t, '.n15, .x15', 0.5); A.count(t, '.v15', 15, 0.6, { d: 1.2 }); A.fade(t, '.fn', 0.8);
    }, ['Cada pontinho é um lote dessa licitação: são 469 no total.', 'Só 15 têm algum lance até agora.']);
    B.beat('0 dos 18 de Porto Alegre', (t) => { A.pop(t, '.n0', 0, { from: 1.5, ease: 'power3.out' }); A.rise(t, '.x0', 0.2); },
      ['Dos 18 de Porto Alegre, nenhum. Nem o nosso: na página do lote ainda aparece “Seja o primeiro a dar o lance”.']);
    B.beat('o alerta: sinal fraco', (t) => { A.rise(t, '.al', 0); },
      ['Mas é um sinal fraco, porque muita gente só entra na hora do pregão.']);
  },
});

/* ---------------- As 3 portas (+ detalhe de cada uma + resumo) ---------------- */
const DX = [520, 960, 1400], DY = 560, DS = 130;
const doorSVG = (x, i) => `
  <rect class="dhl dhl${i}" x="${x - 95}" y="340" width="190" height="440" fill="var(--marker)"/>
  <path class="stroke dw" stroke-width="8" d="M${x},360 L${x},${DY - DS / 2} M${x},${DY + DS / 2} L${x},780"/>
  <path class="stroke dw" stroke-width="3" d="M${x - 16},${DY - DS / 2} L${x + 16},${DY - DS / 2} M${x - 16},${DY + DS / 2} L${x + 16},${DY + DS / 2}"/>
  <path class="stroke thin darc darc${i}" stroke-dasharray="5 8" d="M${x},${DY + DS / 2} A${DS},${DS} 0 0 0 ${x + DS},${DY - DS / 2}"/>
  <line class="stroke dleaf dleaf${i}" stroke-width="5" x1="${x}" y1="${DY - DS / 2}" x2="${x}" y2="${DY + DS / 2}"/>`;
const DOOR_TX = ['Ninguém dar lance na licitação do Pestana', 'A Caixa levar pro site a partir de 14/12', 'O anúncio novo aceitar financiamento'];
scene({
  id: 'e1-portas', etapa: '1', title: 'As 3 portas',
  html: `
    ${['3 portas até o financiamento', 'Porta 1: o pregão sem lance', 'Porta 2: o caminho padrão', 'Porta 3: o anúncio novo', 'Resumo das chances'].map((x, i) => `<h1 class="abs t-l pt${i}" style="${S(120, 96, 1220)}">${x}</h1>`).join('')}
    <p class="abs t-m dim2 ps0" style="${S(124, 212, 1100)};font-size:34px">As três precisam acontecer, nessa ordem.</p>
    <p class="abs t-m ps1" style="${S(124, 212, 1300)};font-size:34px">Passando o dia 9 sem lance, as outras duas portas tendem a abrir.</p>
    <div class="abs drs" style="${S(0, 0, 1920, 1080)}">
      <svg class="ov">
        <path class="stroke thin walk" stroke-dasharray="3 10" d="M200,${DY} L1700,${DY}"/>${AH(1706, DY, 0, 'hw')}
        ${DX.map(doorSVG).join('')}
      </svg>
      ${DX.map((x, i) => `<div class="abs t-l dn dn${i}" style="${S(x - 40, 262, 80)};text-align:center">${i + 1}</div>`).join('')}
      ${DX.map((x, i) => `<div class="abs t-m dt dt${i}" style="${S(x - 200, 810, 400)};text-align:center;font-size:30px">${DOOR_TX[i]}</div>`).join('')}
    </div>
    ${[['provável', ''], ['confirmada', 'ok'], ['alta', 'ok']].map(([v, c], i) => `<div class="abs vd vd${i}" style="${S(DX[i] - 170, 912, 340)};text-align:center"><span class="stamp sm ${c}" style="${c ? '' : 'color:var(--fg)'}">${v.toUpperCase()}</span></div>`).join('')}
    <div class="abs pp pp1" style="${S(0, 0, 1920, 1080)}">
      <div class="abs" style="${S(120, 330, 760)}"><div class="col-h red">${G.ic('thumbs-down')}O que afasta comprador</div>
        <div class="list a1" style="gap:20px">${['Imóvel ocupado', 'Sem visitação', 'Só dinheiro ou FGTS', '+5% de comissão'].map((x) => `<div class="bul">${G.ic('x', '', 'color:var(--red)')}<span>${x}</span></div>`).join('')}</div></div>
      <div class="abs" style="${S(980, 330, 760)}"><div class="col-h green">${G.ic('thumbs-up')}O que atrai</div>
        <div class="list a2" style="gap:20px">${['39,6% abaixo da avaliação', 'Bairro melhor que a média da lista'].map((x) => `<div class="bul">${G.ic('check', '', 'color:var(--green)')}<span>${x}</span></div>`).join('')}</div></div>
      <div class="abs a3 note" style="${S(120, 720, 1180)}"><div class="t-h" style="font-size:46px">15 de 469 lotes com lance. Dos 18 daqui, nenhum.</div><div class="t-b dim2" style="margin-top:8px">E o que afasta comprador pesa mais do que o que atrai.</div></div>
      <div class="abs v1" style="${S(1400, 735)}"><span class="stamp" style="color:var(--fg)">PROVÁVEL</span></div>
    </div>
    <div class="abs pp pp2" style="${S(0, 0, 1920, 1080)}">
      <div class="abs list" style="${S(120, 340, 1080)};gap:44px">
        ${[['file-text', 'Sem interessado: venda direta', 'o edital prevê a partir de 14/12, às 12h'], ['map-pin', 'Já aconteceu aqui do lado', 'o Campos do Sul (nº 441) está na Compra Direta'], ['info', 'A palavra final é da Caixa', 'o edital diz “a seu exclusivo critério”']].map((x, i) => `<div class="bul b${i}">${G.ic(x[0], '', 'width:46px;height:46px;flex-basis:46px')}<div><b style="font-size:36px">${x[1]}</b><div class="t-s" style="margin-top:6px">${x[2]}</div></div></div>`).join('')}
      </div>
      <div class="abs v2" style="${S(1290, 560)}"><span class="stamp ok">CONFIRMADA</span></div>
    </div>
    <div class="abs pp pp3" style="${S(0, 0, 1920, 1080)}">
      <div class="abs s1" style="${S(120, 330)}"><div class="t-xl" style="font-size:104px"><span class="green">10</span> de 10</div><div class="t-s">na Venda Online</div></div>
      <div class="abs s2" style="${S(780, 330)}"><div class="t-xl" style="font-size:104px"><span class="green">6</span> de 10</div><div class="t-s">na Compra Direta</div></div>
      <div class="abs t-xs s3" style="${S(124, 520)}">imóveis parecidos com o nosso (grupo 8787)</div>
      <div class="abs bul s4" style="${S(120, 640, 1100)}">${G.ic('tag', '', 'width:46px;height:46px;flex-basis:46px')}<div><b style="font-size:36px">O preço costuma manter o desconto</b><div class="t-s" style="margin-top:6px">vários seguem com os mesmos 39,56%; às vezes até baixa</div></div></div>
      <div class="abs v3" style="${S(1420, 560)}"><span class="stamp ok">ALTA</span></div>
    </div>
  `,
  build(B) {
    gsap.set('.dhl', { autoAlpha: 0 });
    gsap.set('.darc, .walk, .hw', { autoAlpha: 0 });
    gsap.set('.pt1,.pt2,.pt3,.pt4,.ps0,.ps1,.dn,.dt,.vd,.pp,.pp .bul,.pp .col-h,.a3,.v1,.v2,.v3,.s1,.s2,.s3', { autoAlpha: 0 });
    B.enter((t) => { A.title(t, '.pt0', 0); A.draw(t, '.dw', 0.2, { d: 1.0, st: 0.1 }); A.draw(t, '.dleaf', 0.6, { d: 0.5, st: 0.1 }); A.rise(t, '.dn', 0.7, { st: 0.1, y: 20 }); },
      ['Pro nosso apartamento ficar financiável, três coisas precisam acontecer, em ordem. Pensa como três portas.']);
    const open = (t, i, p) => {
      t.to(`.dleaf${i}`, { rotation: -90, svgOrigin: `${DX[i]} ${DY - DS / 2}`, duration: 1.0, ease: 'back.out(1.3)' }, p);
      A.draw(t, `.darc${i}`, p + 0.1, { d: 0.9 });
      A.rise(t, `.dt${i}`, p + 0.25);
    };
    const dn = [['Porta 1: ninguém dar lance na licitação do Pestana até o dia 9.'], ['Porta 2: a Caixa colocar o imóvel no site dela. O edital prevê isso a partir de 14/12, ao meio-dia.'], ['Porta 3: o anúncio novo aceitar financiamento.']];
    for (let i = 0; i < 3; i++) B.beat(`porta ${i + 1}`, (t) => open(t, i, 0), dn[i]);
    B.beat('“as três precisam acontecer”', (t) => { A.draw(t, '.walk', 0, { d: 1.3, ease: 'power1.inOut' }); A.fade(t, '.hw', 1.2, { d: 0.2 }); A.lines(t, '.ps0', 0.3); gsap.set('.ps0', { autoAlpha: 1 }); },
      ['As três precisam abrir, nessa ordem.']);
    // encolhe as portas para o canto e destaca a da vez
    const small = { x: 570, y: -360, scale: 0.36, transformOrigin: '960px 560px' };
    const panel = (t, k) => {
      gsap.set(`.pt${k}`, { autoAlpha: 1 });
      A.swap(t, `.pt${k - 1}`, `.pt${k}`, 0);
      if (k === 1) { A.out(t, '.ps0, .dt', 0); t.to('.walk, .hw', { autoAlpha: 0, duration: 0.3 }, 0); t.to('.drs', { ...small, duration: 1.1, ease: 'swift' }, 0.15); }
      else A.out(t, `.pp${k - 1}`, 0);
      if (k > 1) t.to(`.dhl${k - 2}`, { autoAlpha: 0, duration: 0.3 }, 0.2);
      t.to(`.dhl${k - 1}`, { autoAlpha: 0.85, duration: 0.4 }, 0.5);
      gsap.set(`.pp${k}`, { autoAlpha: 1 });
    };
    B.beat('porta 1: o que afasta', (t) => { panel(t, 1); A.rise(t, B.qa('.pp1 .col-h')[0], 0.8); A.rise(t, B.qa('.a1 .bul'), 0.9, { x: 24, y: 0 }); },
      ['A primeira porta depende dos outros compradores.', 'O que afasta comprador: o apartamento está ocupado, não dá pra visitar, só aceita dinheiro ou FGTS e ainda tem 5% de comissão.']);
    B.beat('porta 1: o que atrai', (t) => { A.rise(t, B.qa('.pp1 .col-h')[1], 0); A.rise(t, B.qa('.a2 .bul'), 0.1, { x: 24, y: 0 }); },
      ['O que atrai: está 39,6% abaixo da avaliação, num bairro melhor que a maioria dos imóveis dessa lista.']);
    B.beat('porta 1: veredito provável', (t) => { A.rise(t, '.a3', 0); A.stamp(t, '.v1', 0.8, { rot: 0 }); },
      ['E os números ajudam: dos 469 lotes da licitação, só 15 têm lance, e nenhum dos 18 de Porto Alegre.', 'Juntando isso com o que afasta comprador, eu chamo essa porta de provável.']);
    B.beat('porta 2: o edital', (t) => { panel(t, 2); A.rise(t, '.pp2 .b0', 0.6, { x: 24, y: 0 }); },
      ['A segunda porta é o caminho padrão.', 'O próprio edital diz: o que não tiver interessado pode ir pra venda direta a partir de 14/12, ao meio-dia.']);
    B.beat('porta 2: o exemplo do vizinho', (t) => { A.rise(t, '.pp2 .b1', 0, { x: 24, y: 0 }); }, ['E isso já aconteceu aqui do lado, com o Campos do Sul.']);
    B.beat('porta 2: a palavra final', (t) => { A.rise(t, '.pp2 .b2', 0, { x: 24, y: 0 }); }, ['Só um detalhe: a palavra final é da Caixa, o edital diz “a seu exclusivo critério”. Mas é o que ela faz normalmente.']);
    B.beat('porta 2: veredito confirmada', (t) => { A.stamp(t, '.v2', 0, { rot: 0 }); }, ['Por isso eu chamo de confirmada: está no edital e já aconteceu aqui do lado.']);
    B.beat('porta 3: 10 de 10 e 6 de 10', (t) => { panel(t, 3); A.rise(t, '.s1', 0.6); A.rise(t, '.s2', 0.75); A.fade(t, '.s3', 1.0); },
      ['A terceira porta é a que tem os melhores números.', 'Entre os parecidos com o nosso que já estão no site da Caixa: 10 de 10 aceitam financiamento na Venda Online, 6 de 10 na Compra Direta.']);
    B.beat('porta 3: o preço', (t) => { A.rise(t, '.s4', 0, { x: 24, y: 0 }); }, ['E o preço costuma manter o mesmo desconto de 39,56%. Às vezes até baixa, como aconteceu no Campos do Sul.']);
    B.beat('porta 3: veredito alta', (t) => { A.stamp(t, '.v3', 0, { rot: 0 }); }, ['Por isso: chance alta.']);
    B.beat('resumo: porta 1 provável', (t) => {
      gsap.set('.pt4', { autoAlpha: 1 }); A.swap(t, '.pt3', '.pt4', 0);
      A.out(t, '.pp3', 0); t.to('.dhl2', { autoAlpha: 0, duration: 0.3 }, 0);
      t.to('.drs', { x: 0, y: 0, scale: 1, duration: 1.1, ease: 'swift' }, 0.2);
      t.to('.dt', { autoAlpha: 1, y: 0, duration: 0.6 }, 0.9);
      A.stamp(t, '.vd0', 1.3, { rot: 0, shake: false });
    }, ['Resumindo as chances:', 'Porta 1, ninguém dar lance: provável.']);
    B.beat('resumo: porta 2 confirmada', (t) => { A.stamp(t, '.vd1', 0, { rot: 0, shake: false }); }, ['Porta 2, a Caixa levar pro site: confirmada.']);
    B.beat('resumo: porta 3 alta', (t) => { A.stamp(t, '.vd2', 0, { rot: 0, shake: false }); }, ['Porta 3, o anúncio aceitar financiamento: alta.']);
    B.beat('conclusão', (t) => { gsap.set('.ps1', { autoAlpha: 1 }); A.lines(t, '.ps1', 0); },
      ['Então o ponto decisivo é o dia 9. Se passar sem ninguém dar lance, as outras duas portas são confirmada e alta.', 'E ainda tem o 204 do bloco 8 como segunda chance, uns cinco dias depois, mais caro.']);
  },
});

/* ---------------- Pestana × Caixa ---------------- */
scene({
  id: 'e1-onde', etapa: '1', title: 'Licitação × site da Caixa',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">Licitação no Pestana × site da Caixa</h1>
    <div class="cmp tb" style="${S(120, 270, 1680)};grid-template-columns:260px 1fr 1fr">
      <div class="h"></div><div class="h hp">${G.logo('pestana', 64)}<span class="t-s" style="margin-left:14px">licitação</span></div><div class="h hc">${G.logo('caixa', 52)}<span class="t-s" style="margin-left:14px">site</span></div>
      ${[
        ['Comissão', ['5% de comissão, por fora', 'uns R$ 5,6 mil no nosso caso'], ['Sem comissão', 'o corretor é pago pela Caixa']],
        ['Pagamento', ['Nosso apartamento: só dinheiro ou FGTS', 'como está no anúncio hoje'], ['Pode liberar financiamento', 'quando o anúncio novo sai']],
        ['Desistência', ['Perde a comissão e o CPF fica bloqueado', 'regras do edital da licitação'], ['7 dias pra se arrepender', 'com devolução total']],
      ].map((r, i) => `<div class="rk r${i}">${r[0]}</div><div class="c r${i}">${G.ic('x', '', 'color:var(--red)')}<div><b>${r[1][0]}</b><span>${r[1][1]}</span></div></div><div class="c r${i}">${G.ic('check', '', 'color:var(--green)')}<div><b>${r[2][0]}</b><span>${r[2][1]}</span></div></div>`).join('')}
    </div>
    <div class="abs t-xs fn" style="${S(120, 905, 1100)}">Edital do Pestana (itens 8, 15 e 16) e regras da Venda Online da Caixa (itens 4 e 14)</div>
  `,
  build(B) {
    B.enter((t) => { A.title(t, '.ttl', 0); A.rise(t, '.cmp .h', 0.2, { st: 0.1 }); gsap.set('.rk,.c,.fn', { autoAlpha: 0 }); },
      ['E por que não dar lance logo na licitação do Pestana?']);
    const n = [['Comissão: na licitação do Pestana, 5% por fora, uns R$ 5,6 mil no nosso caso. No site da Caixa, nada: o corretor é pago pela própria Caixa.'], ['Pagamento: na licitação do Pestana, hoje, só dinheiro ou FGTS. No site da Caixa, pode vir com financiamento.'], ['Desistência: na licitação, perde a comissão e o CPF fica bloqueado. No site da Caixa, tem 7 dias de arrependimento com devolução total.']];
    ['comissão', 'forma de pagamento', 'desistência'].forEach((l, i) => B.beat(l, (t) => { A.rise(t, B.qa('.r' + i), 0, { st: 0.12, y: 24 }); if (i === 2) A.fade(t, '.fn', 0.4); }, n[i]));
  },
});

/* ---------------- Calendário dos próximos dias + o plano ---------------- */
const DX0 = 200, DSP = (1720 - 200) / 12, dx = (d) => DX0 + (d - 3) * DSP;
scene({
  id: 'e1-cal', etapa: '1', title: 'Os próximos dias',
  html: `
    <h1 class="abs t-l tA" style="${S(120, 96, 1500)}">O calendário dos próximos dias</h1>
    <h1 class="abs t-l tB" style="${S(120, 96, 1500)}">O plano: passar o dia 9 e agir no dia 14</h1>
    <svg class="ov">
      <rect class="band" x="${dx(9)}" y="548" width="${dx(14) - dx(9)}" height="24" fill="var(--marker)" opacity=".85"/>
      <path class="stroke rl" stroke-width="3" d="M${DX0 - 30},560 L${1720 + 30},560"/>
      ${Array.from({ length: 13 }, (_, i) => `<path class="stroke tk" stroke-width="${[0, 1, 6, 11].includes(i) ? 3 : 1.5}" d="M${dx(i + 3)},${[0, 1, 6, 11].includes(i) ? 540 : 550} L${dx(i + 3)},${[0, 1, 6, 11].includes(i) ? 580 : 570}"/>`).join('')}
      <path class="stroke thin l3" d="M${dx(3)},530 L${dx(3)},400"/>
      <path class="stroke thin l4" d="M${dx(4)},590 L${dx(4)},700"/>
      <path class="stroke l9" stroke-width="2.5" d="M${dx(9)},530 L${dx(9)},380"/>
      <path class="stroke thin l14a" d="M${dx(14)},590 L${dx(14)},700"/>
      <path class="stroke l14b" stroke-width="2.5" d="M${dx(14)},530 L${dx(14)},380"/>
    </svg>
    ${Array.from({ length: 13 }, (_, i) => `<div class="ruler-d dd" style="${S(dx(i + 3), 592)}">${String(i + 3).padStart(2, '0')}</div>`).join('')}
    <div class="abs t-xs mo" style="${S(DX0 - 30, 628)}">dez</div>
    <div class="ev e3" style="${S(dx(3) + 16, 392)}"><b>03/12</b><span>levantamento dos dados</span></div>
    <div class="ev e4" style="${S(dx(4) + 16, 640)}"><b>04/12</b><span>2º leilão do 401, Bloco 4 (antigo dono)</span></div>
    <div class="ev e9" style="${S(dx(9) + 16, 372, 280)}"><b><span class="mk">09/12, 10h</span></b><span class="e9a">pregão da licitação no Pestana (lote 323)</span><span class="e9b" style="position:absolute;top:44px;color:var(--fg);font-weight:600">torcer pra ninguém dar lance</span></div>
    <div class="ev e14a" style="${S(dx(14) - 316, 640)};text-align:right"><b>14/12, 10h</b><span>204, Bloco 8 com a Tonial (plano B)</span></div>
    <div class="ev e14b" style="${S(dx(14) - 296, 372, 280)};text-align:right"><b><span class="mk">14/12, 12h</span></b><span class="e14x">pode ir pra venda direta da Caixa</span><span class="e14y" style="position:absolute;right:0;top:44px;width:280px;color:var(--fg);font-weight:600">abrir o site da Caixa e agir rápido</span></div>
    <p class="abs t-m pl" style="${S(dx(9), 800, dx(14) - dx(9))};text-align:center;font-size:32px">Até lá: deixar tudo pronto pra fazer a proposta na hora</p>
    <svg class="ov"><path class="stroke thin dm" d="M${dx(9)},770 L${dx(14)},770 M${dx(9)},758 L${dx(9)},782 M${dx(14)},758 L${dx(14)},782"/></svg>
  `,
  build(B) {
    gsap.set('.tB,.band,.e9b,.e14y,.pl,.dm', { autoAlpha: 0 });
    gsap.set('.l3,.l4,.l9,.l14a,.l14b', { autoAlpha: 0 });
    B.enter((t) => {
      A.title(t, '.tA', 0);
      A.draw(t, '.rl', 0.2, { d: 1.2 }); A.draw(t, '.tk', 0.4, { d: 0.3, st: 0.04 });
      A.rise(t, '.dd', 0.5, { st: 0.04, y: 14 }); A.fade(t, '.mo', 0.6);
      gsap.set('.ev', { autoAlpha: 0 });
    }, ['Então o calendário fica assim:']);
    B.beat('03/12 e 04/12', (t) => { A.draw(t, '.l3', 0, { d: 0.4 }); A.rise(t, '.e3', 0.2); A.draw(t, '.l4', 0.3, { d: 0.4 }); A.rise(t, '.e4', 0.5); },
      ['Dia 3 eu fiz esse levantamento. Dia 4 teve o 2º leilão do 401 do bloco 4.']);
    B.beat('09/12: o pregão do nosso', (t) => { A.draw(t, '.l9', 0, { d: 0.5 }); A.rise(t, '.e9', 0.25); A.mark(t, '.e9 .mk', 0.6); },
      ['Dia 9, às 10h, é o pregão da licitação do nosso apartamento no Pestana.']);
    B.beat('14/12 10h: plano B', (t) => { A.draw(t, '.l14a', 0, { d: 0.4 }); A.rise(t, '.e14a', 0.2); },
      ['Dia 14, às 10h, tem o leilão do 204 do bloco 8, com a Tonial. É o nosso plano B.']);
    B.beat('14/12 12h: venda direta', (t) => { A.draw(t, '.l14b', 0, { d: 0.5 }); A.rise(t, '.e14b', 0.25); A.mark(t, '.e14b .mk', 0.6); },
      ['E dia 14, a partir do meio-dia, o nosso pode entrar na venda direta da Caixa, se ninguém arrematar.']);
    B.beat('o plano: deixar tudo pronto', (t) => {
      gsap.set('.tB', { autoAlpha: 1 }); A.swap(t, '.tA', '.tB', 0);
      A.dim(t, '.e3, .e4, .e14a, .l3, .l4, .l14a', 0.1, { to: 0.3 });
      t.to('.e9a, .e14x', { autoAlpha: 0, y: -10, duration: 0.3 }, 0.2);
      A.rise(t, '.e9b, .e14y', 0.45, { y: 14 });
      A.wipe(t, '.band', 0.6, { dir: 'l', d: 1.0 });
      A.draw(t, '.dm', 0.9, { d: 0.6 }); A.rise(t, '.pl', 1.1);
    }, ['O plano é esse: torcer pra passar o dia 9 sem ninguém dar lance...', '...e no dia 14, a partir do meio-dia, estar com tudo pronto pra fazer a proposta na hora, porque na Compra Direta a primeira proposta leva.', 'Até lá, tem coisas pra deixar prontas.']);
  },
});

/* ---------------- Resumo da etapa 1 ---------------- */
scene({
  id: 'e1-resumo', etapa: '1', title: 'Pra guardar da etapa 1',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">Pra guardar desta parte</h1>
    <div class="take k0" style="${S(120, 360)}"><div class="bar"></div><h3>Mesmo imóvel, etapas diferentes</h3><p>Primeiro a licitação no Pestana, depois o site da Caixa. Não são concorrentes.</p></div>
    <div class="take k1" style="${S(700, 360)}"><div class="bar"></div><h3>O financiamento vem no fim da fila</h3><p>Ele costuma aparecer quando o imóvel chega no site da Caixa.</p></div>
    <div class="take k2" style="${S(1280, 360)}"><div class="bar" style="background:var(--marker)"></div><h3>Nosso plano</h3><p>Passar o dia 9 sem lance e agir rápido no dia 14, a partir do meio-dia.</p></div>
  `,
  build(B) {
    B.enter((t) => { A.title(t, '.ttl', 0); gsap.set('.take', { autoAlpha: 0 }); }, ['Pra fechar essa parte, três coisas pra guardar:']);
    const n = [['Pestana e Caixa não são concorrentes: é o mesmo imóvel passando por etapas diferentes, primeiro a licitação no Pestana, depois o site da Caixa.'], ['O financiamento costuma aparecer no fim da fila, quando o imóvel chega no site da Caixa.'], ['E o nosso plano é passar o dia 9 sem lance e agir rápido no dia 14, a partir do meio-dia.']];
    ['mesmo imóvel, etapas diferentes', 'financiamento no fim da fila', 'nosso plano'].forEach((l, i) => B.beat(l, (t) => {
      A.rise(t, `.k${i}`, 0); t.fromTo(B.q(`.k${i} .bar`), { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: 0.7, ease: 'expo.out', immediateRender: false }, 0.1);
    }, n[i]));
  },
});
