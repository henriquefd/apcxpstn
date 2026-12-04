/* ============================================================
   ETAPA 2 · Ocupação e posse
   ============================================================ */
const show = (t, sel, p = 0) => t.to(sel, { autoAlpha: 1, duration: 0.01 }, p);
const swapPanel = (t, from, to, p = 0) => { A.out(t, from, p, { y: -30 }); show(t, to, p + 0.35); };

/* ---------------- abertura ---------------- */
scene({
  id: 'e3-abre', etapa: '2', title: 'O apartamento está ocupado', theme: 'blue',
  html: `
    <div class="abs t-m dim2 kk" style="${S(124, 300)}">Etapa 2</div>
    <h1 class="abs t-hero ttl" style="${S(116, 340, 1150)};font-size:120px;white-space:nowrap">O apartamento<br>está ocupado.<br>E agora?</h1>
    <p class="abs t-m dim2 sb" style="${S(124, 750, 900)}">As dúvidas, os mitos e o que a lei diz</p>
    <svg class="ov">
      <path class="stroke dfl" stroke-width="2" d="M1250,880 L1790,880"/>
      <path class="stroke dfr" stroke-width="3" d="M1370,880 L1370,330 L1670,330 L1670,880"/>
      <rect class="stroke dlf" stroke-width="2.4" x="1394" y="354" width="252" height="526"/>
      <rect class="stroke thin dpn" x="1424" y="388" width="192" height="196"/>
      <rect class="stroke thin dpn" x="1424" y="622" width="192" height="226"/>
      <circle class="stroke dkb" stroke-width="2.4" cx="1614" cy="606" r="11"/>
      <path class="stroke thin dkh" d="M1614,632 L1614,650"/>
      <rect class="glow" x="1398" y="872" width="244" height="7" fill="#FFE04A"/>
    </svg>
    <div class="abs plate" style="${S(1470, 268, 100)};text-align:center"><span class="tag mkr" style="font-size:24px;font-weight:760">501</span></div>
  `,
  build(B) {
    gsap.set('.glow', { autoAlpha: 0 });
    B.enter((t) => {
      A.rise(t, '.kk', 0); A.title(t, '.ttl', 0.1); A.lines(t, '.sb', 0.7);
      A.draw(t, '.dfl', 0.2, { d: 0.8 }); A.draw(t, '.dfr', 0.4, { d: 1.2 }); A.draw(t, '.dlf', 0.8, { d: 1.0 });
      A.draw(t, '.dpn', 1.2, { d: 0.7, st: 0.12 }); A.draw(t, '.dkb, .dkh', 1.6, { d: 0.4 });
      A.pop(t, '.plate', 1.8); t.to('.glow', { autoAlpha: 0.9, duration: 0.6 }, 2.1);
    }, ['Digamos que deu certo e a gente comprou. Antes de pensar no que fazer depois, vem uma pergunta: quando a gente pega a chave?',
        'Porque o apartamento está ocupado. Essa é a parte com mais dúvida e mais mito, então eu pesquisei a lei de verdade e separei as nossas dúvidas uma por uma.']);
    // luz por baixo da porta: tem alguém lá dentro
    B.ambient(() => gsap.to('.glow', { autoAlpha: 0.35, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
  },
});

/* ---------------- as 8 dúvidas ---------------- */
const DQS = ['Se é nosso, por que não chamar a polícia?', 'Ser dono é o mesmo que ter a posse?', 'O site diz “ocupado”: vale o site ou a realidade?', 'E se estiver vazio? Dá pra trocar a fechadura?',
  'Se ele não sair, como funciona na Justiça?', 'E se bater o pé? E se tiver criança ou idoso?', 'É verdade que tem imóvel preso por anos?', 'E quem paga o condomínio enquanto isso?'];
scene({
  id: 'e3-lista', etapa: '2', title: 'As oito dúvidas',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">As oito dúvidas</h1>
    ${DQS.map((q, i) => `<div class="abs li dq interactive" style="${S(i < 4 ? 120 : 980, 300 + (i % 4) * 150, 800)};cursor:pointer"><div class="n">${i + 1}</div><div class="t-m" style="font-size:33px;line-height:1.2">${q}</div></div>`).join('')}
  `,
  build(B) {
    B.enter((t) => { A.title(t, '.ttl', 0); A.rise(t, B.qa('.dq'), 0.25, { st: 0.07, y: 30 }); },
      ['Essas são as dúvidas que eu tinha, e que eu sei que vocês também têm. São oito.', 'Vou responder uma por uma, sempre com o que a lei diz.', '(Dá pra clicar numa dúvida pra pular direto pra ela.)']);
    B.qa('.dq').forEach((el, i) => el.addEventListener('click', (e) => {
      e.stopPropagation();
      const k = DECK.beats.findIndex((b) => DECK.scenes[b.scene].id === 'e3-d' + (i + 1));
      if (k >= 0) DECK.go(k);
    }));
  },
});

/* ---------------- molde de cada dúvida ----------------
   entra a pergunta grande; no 1º passo ela sobe e vira o título */
const QP = (n) => `<div class="qprog" style="${S(1500, 120)}">${[...Array(8)].map((_, i) => `<i class="${i < n - 1 ? 'done' : i === n - 1 ? 'now' : ''}"></i>`).join('')}<span style="margin-left:10px">${n} de 8</span></div>`;
function duvida(n, o) {
  scene({
    id: 'e3-d' + n, etapa: '2', title: o.hud,
    html: `
      <div class="abs qnum" style="${S(1400, 170)}">${n}</div>
      <div class="abs qm" style="${S(120, 296, 150, 150)}"><div class="qmark" style="left:0;top:0">?</div></div>
      <div class="abs t-m qn" style="${S(300, 336)}">Dúvida ${n} <span class="dim2">de 8</span></div>
      <div class="abs qb" style="${S(120, 500, 1620)}"><h1 class="qbig" style="position:relative">${o.q}</h1></div>
      ${QP(n)}
      ${o.html}`,
    build(B) {
      gsap.set('.pnl', { autoAlpha: 0 });
      B.enter((t) => {
        A.pop(t, '.qm', 0, { from: 0.4, ease: 'back.out(2.2)' });
        A.rise(t, '.qn', 0.15, { x: -20, y: 0 });
        A.title(t, '.qbig', 0.2);
        gsap.set('.qnum', { autoAlpha: 0, x: 90 });
        t.to('.qnum', { autoAlpha: 1, x: 0, duration: 1.5, ease: 'draft' }, 0.1);
        A.fade(t, '.qprog', 0.4);
        t.fromTo(B.q('.qprog i.now'), { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: 0.6, ease: 'power2.out', immediateRender: false }, 0.7);
      }, o.qno);
      const up = (t, panel, p = 0) => {
        A.out(t, '.qm, .qn', p, { y: -24 });
        t.to('.qnum', { autoAlpha: 0, x: 140, duration: 0.6, ease: 'power2.in' }, p);
        t.to('.qb', { y: 96 - 500, scale: 66 / 92, transformOrigin: '0 0', duration: 1.05, ease: 'swift' }, p);
        if (panel) show(t, panel, p + 0.2);
      };
      o.build(B, up);
    },
  });
}

/* ---------- Dúvida 1 · polícia ---------- */
const NOPE = [['lock', 'trocar a fechadura'], ['zap-off', 'cortar luz ou água'], ['sofa', 'tirar os móveis'], ['door-open', 'entrar à força']];
duvida(1, {
  hud: 'Dúvida 1: chamar a polícia?', q: 'Se o apartamento é nosso, por que não chamar a polícia?',
  qno: ['Primeira, a mais comum: se o apartamento vai estar no nosso nome, por que a gente não pode simplesmente chamar a polícia e tirar quem está lá, como faria com um carro?'],
  html: `
    <div class="abs pnl pA" style="${S(0, 0, 1920, 1080)}">
      <svg class="ov"><path class="stroke thin dv" d="M940,300 L940,660"/></svg>
      <div class="abs cc0" style="${S(120, 300, 760)}">
        <div>${G.ic('car', '', 'width:84px;height:84px;stroke-width:1.3')}</div>
        <div class="t-h" style="font-size:48px;margin-top:16px">Carro levado</div>
        <div class="t-b dim2" style="margin-top:10px">É crime: furto ou roubo. A polícia age na hora e o carro volta.</div>
        <div style="margin-top:22px"><span class="tag ink">${G.ic('siren')}quem resolve: a polícia</span></div>
      </div>
      <div class="abs cc1" style="${S(1000, 300, 800)}">
        <div>${G.ic('house', '', 'width:84px;height:84px;stroke-width:1.3')}</div>
        <div class="t-h" style="font-size:48px;margin-top:16px">Apartamento com o antigo dono</div>
        <div class="t-b dim2" style="margin-top:10px">Ele entrou legalmente, quando era dono. Não sair vira briga cível, não crime em flagrante.</div>
        <div style="margin-top:22px"><span class="tag mkr">${G.ic('gavel')}quem resolve: o juiz</span></div>
      </div>
      <div class="abs t-s lw0" style="${S(120, 720, 1680)}">${lei('cf5')} a casa é protegida, mesmo de quem não é mais dono</div>
      <div class="abs t-s lw1" style="${S(120, 772, 1680)}">${lei('cp345')} fazer justiça com as próprias mãos é crime, mesmo tendo razão</div>
      <p class="abs t-m cl" style="${S(120, 862, 1500)}"><span class="mk">Quem mora lá fica protegido até o juiz mandar sair.</span></p>
    </div>
    <div class="abs pnl pB" style="${S(0, 0, 1920, 1080)}">
      <div class="abs t-m pbh" style="${S(120, 300, 1600)};font-size:36px">Sem ordem do juiz, mesmo com o apartamento no nosso nome, a gente não pode:</div>
      ${NOPE.map(([ic, tx], i) => `<div class="abs nope nope${i}" style="${S(120 + i * 425, 400, 380)}"><div class="nic">${G.ic(ic)}<svg class="xx" viewBox="0 0 132 132"><path class="stroke r" stroke-width="6" d="M18,18 L114,114 M114,18 L18,114"/></svg></div><div class="t-m" style="font-size:33px;margin-top:22px">${tx}</div></div>`).join('')}
      <div class="abs note r nr" style="${S(120, 660, 1600)}"><div class="t-m" style="font-size:36px"><b>Se a gente fizer isso, quem comete crime somos nós</b></div>
        <div class="t-s" style="margin-top:10px">${lei('cp345', 'exercício arbitrário das próprias razões')} ${lei('cp150', 'violação de domicílio')} e ainda pode ter que pagar indenização</div></div>
      <div class="abs note g ng" style="${S(120, 820, 1600)}"><div class="t-m" style="font-size:36px"><b>O direito de reaver o imóvel existe</b></div>
        <div class="t-s" style="margin-top:10px">${lei('cc1228')} mas o caminho é a Justiça ou um acordo, e ele é bem definido</div></div>
    </div>`,
  build(B, up) {
    gsap.set('.dv', { autoAlpha: 0 });
    B.beat('carro × casa', (t) => { up(t, '.pA'); A.draw(t, '.dv', 0.6, { d: 0.7 }); }, ['A diferença começa aqui.']);
    B.beat('o carro', (t) => { A.rise(t, B.qa('.cc0 > *'), 0, { st: 0.1 }); },
      ['Se alguém leva o meu carro sem autorização, é crime: furto ou roubo. A polícia age na hora e o carro volta pra mim.']);
    B.beat('o apartamento', (t) => { A.rise(t, B.qa('.cc1 > *'), 0, { st: 0.1 }); },
      ['No apartamento é diferente: quem mora lá não arrombou nada. É o antigo dono, que entrou legalmente, quando a casa era dele.', 'Quando ele perde o imóvel e não sai, isso vira uma briga cível, não um crime em flagrante. E briga cível quem resolve é o juiz, não a polícia na porta.']);
    B.beat('as duas leis', (t) => { A.rise(t, '.lw0, .lw1', 0, { st: 0.15, x: 24, y: 0 }); },
      ['Duas leis explicam: a Constituição diz que a casa é asilo inviolável, e isso vale pra quem mora, mesmo que não seja mais o dono.', 'E o Código Penal diz que fazer justiça com as próprias mãos é crime, mesmo quando a gente tem razão.']);
    B.beat('a conclusão', (t) => { A.rise(t, '.cl', 0); A.mark(t, '.cl .mk', 0.5); },
      ['Então: mesmo sem ser mais o dono, quem mora lá fica protegido até o juiz mandar sair.']);
    B.beat('o que a gente não pode fazer', (t) => {
      swapPanel(t, '.pA', '.pB'); A.rise(t, '.pbh', 0.4);
      A.rise(t, B.qa('.nope'), 0.55, { st: 0.1 }); A.draw(t, B.qa('.xx path'), 1.1, { d: 0.5, st: 0.12 });
    }, ['Na prática, isso quer dizer que, mesmo com o apartamento no nosso nome, sem ordem do juiz a gente não pode trocar a fechadura, cortar luz ou água, tirar os móveis ou entrar à força.']);
    B.beat('quem faz isso comete crime', (t) => { A.rise(t, '.nr', 0, { x: 24, y: 0 }); },
      ['Se a gente fizer isso, quem comete crime somos nós: exercício arbitrário das próprias razões e violação de domicílio, além de poder ter que pagar indenização.']);
    B.beat('o caminho certo', (t) => { A.rise(t, '.ng', 0, { x: 24, y: 0 }); A.dim(t, '.nr, .nope, .pbh', 0.1, { to: 0.4 }); },
      ['Mas o direito de reaver o imóvel existe, está no Código Civil. Só que o caminho é a Justiça (ou um acordo), e a gente já vai ver que esse caminho é bem definido.']);
  },
});

/* ---------- Dúvida 2 · dono × posse ---------- */
const SLX = [420, 960, 1500], SLY = 470;
const CAPS = [
  ['1. O financiamento', 'Alienação fiduciária: a Caixa fica com o papel, como garantia. O antigo dono fica com a chave e mora lá.', lei('l23')],
  ['2. Parou de pagar', 'Intimação, prazo, nada pago: o apartamento passa 100% pra Caixa e vai a leilão. A chave não se mexeu.', lei('l27')],
  ['3. A gente compra', 'Registrou no cartório: somos os donos. Mas a Caixa vende no estado em que está, e a chave continua lá.', lei('ed23')],
  ['4. Desocupação', 'Por acordo ou por ordem do juiz, a chave vem pra nós. Só aí as duas coisas se juntam.', ''],
];
duvida(2, {
  hud: 'Dúvida 2: dono × posse', q: 'Ser dono não é o mesmo que ter a posse?',
  qno: ['Segunda: no carro, ter o documento é praticamente ter o carro. No imóvel, ser dono e ter a posse são duas coisas diferentes.'],
  html: `
    <div class="abs pnl pA" style="${S(0, 0, 1920, 1080)}">
      <svg class="ov"><path class="stroke thin dv" d="M940,300 L940,660"/></svg>
      <div class="abs pp0" style="${S(120, 300, 780)}">
        <div style="display:flex;gap:28px;align-items:center"><div class="token p" style="position:relative;margin:0;width:120px;height:120px">${G.ic('file-text')}</div>
          <div><div class="t-h">Propriedade</div><div class="t-m dim2">é papel</div></div></div>
        <div class="t-b" style="margin-top:26px">O que está escrito na matrícula, no Registro de Imóveis.</div>
        <div class="t-s" style="margin-top:14px">${lei('cc1245')} só vira dono quem registra</div>
      </div>
      <div class="abs pp1" style="${S(1000, 300, 800)}">
        <div style="display:flex;gap:28px;align-items:center"><div class="token k" style="position:relative;margin:0;width:120px;height:120px">${G.ic('key-round')}</div>
          <div><div class="t-h">Posse</div><div class="t-m dim2">é fato</div></div></div>
        <div class="t-b" style="margin-top:26px">Quem está com a chave e usa o imóvel no dia a dia.</div>
        <div class="t-s" style="margin-top:14px">${lei('cc1196')} posse é uma situação de fato</div>
      </div>
      <div class="abs note y pf" style="${S(120, 760, 1600)}"><div class="t-m" style="font-size:38px"><b>Não existe “ir no cartório passar a posse”.</b></div>
        <div class="t-b dim2" style="margin-top:8px">O cartório registra a propriedade. A posse a gente pega: por acordo ou pela Justiça.</div></div>
    </div>
    <div class="abs pnl pB" style="${S(0, 0, 1920, 1080)}">
      <div class="abs lg" style="${S(120, 290)};display:flex;gap:16px"><span class="tag ink">${G.ic('file-text')}papel = propriedade</span><span class="tag mkr">${G.ic('key-round')}chave = posse</span></div>
      ${SLX.map((x, i) => `<div class="slot3 sl sl${i}" style="${S(x - 160, SLY - 90, 320, 180)}"></div>
        <div class="abs slb slb${i}" style="${S(x - 160, SLY + 108, 320)};display:flex;gap:12px;justify-content:center;align-items:center">${G.ic(['user-round', 'landmark', 'users'][i], '', 'width:34px;height:34px')}<span class="t-m" style="font-size:32px"><b>${['Ex-dono', 'Caixa', 'Nós'][i]}</b></span></div>`).join('')}
      <div class="abs s100" style="${S(SLX[1] + 40, SLY - 150)}"><span class="stamp sm" style="color:var(--fg)">100% CAIXA</span></div>
      <div class="token p tp" style="left:0;top:0;width:116px;height:116px;margin:-58px 0 0 -58px">${G.ic('file-text')}</div>
      <div class="token k tk" style="left:0;top:0;width:116px;height:116px;margin:-58px 0 0 -58px">${G.ic('key-round')}</div>
      ${CAPS.map((c, i) => `<div class="abs cap cap${i}" style="${S(120, 680, 1600)}"><div class="t-m" style="font-size:36px"><b>${c[0]}</b></div><div class="t-b dim2" style="margin-top:8px">${c[1]} ${c[2] ? `<span class="t-s">${c[2]}</span>` : ''}</div></div>`).join('')}
      <p class="abs t-h dk" style="${S(120, 880, 1500)};font-size:52px"><span class="mk">Dono no papel ≠ chave na mão</span></p>
    </div>`,
  build(B, up) {
    gsap.set('.dv', { autoAlpha: 0 });
    B.beat('propriedade × posse', (t) => { up(t, '.pA'); A.draw(t, '.dv', 0.6, { d: 0.7 }); }, ['Existem duas coisas diferentes.']);
    B.beat('propriedade é papel', (t) => { A.rise(t, B.qa('.pp0 > *'), 0, { st: 0.1 }); },
      ['A propriedade é papel: é o que está escrito na matrícula, no cartório de Registro de Imóveis. Pelo Código Civil, a gente só vira dono quando registra.']);
    B.beat('posse é fato', (t) => { A.rise(t, B.qa('.pp1 > *'), 0, { st: 0.1 }); },
      ['A posse é fato: é quem está com a chave e usa o imóvel no dia a dia. O Código Civil define assim mesmo, como uma situação de fato.']);
    B.beat('a frase-chave', (t) => { A.rise(t, '.pf', 0, { x: 24, y: 0 }); },
      ['Por isso não existe “ir no cartório passar a posse”. O cartório registra a propriedade. A posse a gente pega: por acordo ou pela Justiça.']);
    // tabuleiro: as fichas andam entre ex-dono, Caixa e nós
    const TP = B.q('.tp'), TK = B.q('.tk');
    gsap.set(TP, { x: SLX[1] - 66, y: SLY }); gsap.set(TK, { x: SLX[0] + 66, y: SLY });
    gsap.set('.cap, .dk, .s100', { autoAlpha: 0 });
    let cap = null;
    const capTo = (t, i, p) => { if (cap) A.out(t, cap, p, { y: -16 }); A.rise(t, '.cap' + i, p + 0.25, { y: 24 }); cap = '.cap' + i; };
    B.beat('1. o financiamento', (t) => {
      swapPanel(t, '.pA', '.pB'); A.rise(t, '.lg', 0.4);
      A.fade(t, '.sl', 0.5, { st: 0.1 }); A.rise(t, '.slb', 0.6, { st: 0.1, y: 16 });
      A.pop(t, TP, 1.0); A.pop(t, TK, 1.15); capTo(t, 0, 1.0);
    }, ['Pra entender, vamos acompanhar duas fichas: a azul é a propriedade, o papel. A amarela é a posse, a chave.',
        'Quando o antigo dono financiou pela Caixa, foi com alienação fiduciária: a Caixa fica com a propriedade como garantia, e ele fica com a posse, morando lá. Está na lei 9.514.']);
    B.beat('2. parou de pagar', (t) => {
      capTo(t, 1, 0); A.stamp(t, '.s100', 0.4, { rot: 0, shake: false });
      t.fromTo(TK, { scale: 1 }, { scale: 1.14, duration: 0.22, yoyo: true, repeat: 3, ease: 'power1.inOut', immediateRender: false }, 1.0);
    }, ['Ele parou de pagar. O cartório intimou, ele teve prazo pra quitar o atraso e não quitou.', 'Aí o apartamento passou 100% pro nome da Caixa e foi a leilão. Repara que a chave não se mexeu: ninguém tirou o morador nessa hora.']);
    B.beat('3. a gente compra', (t) => {
      capTo(t, 2, 0); A.out(t, '.s100', 0, { y: -10 });
      t.to(TP, { motionPath: { path: [{ x: SLX[1] - 66, y: SLY }, { x: (SLX[1] + SLX[2]) / 2 - 66, y: SLY - 150 }, { x: SLX[2] - 66, y: SLY }], curviness: 1.3 }, duration: 1.2, ease: 'swift' }, 0.2);
      t.to('.sl2', { borderColor: 'rgba(14,42,71,.6)', duration: 0.4 }, 1.1);
    }, ['Agora a gente compra e registra no cartório: a ficha azul vem pra nós. Somos os donos.', 'Mas a Caixa vende “no estado em que se encontra”, está no edital. Ela não despeja ninguém antes. A chave continua lá.']);
    B.beat('dono no papel ≠ chave na mão', (t) => { A.rise(t, '.dk', 0); A.mark(t, '.dk .mk', 0.5); },
      ['Esse é o resumo de tudo: dono no papel não é a mesma coisa que chave na mão.']);
    B.beat('4. desocupação', (t) => {
      capTo(t, 3, 0);
      t.to(TK, { motionPath: { path: [{ x: SLX[0] + 66, y: SLY }, { x: SLX[1], y: SLY - 230 }, { x: SLX[2] + 66, y: SLY }], curviness: 1.2 }, duration: 1.6, ease: 'swift' }, 0.2);
      t.fromTo('.sl2', { scale: 1 }, { scale: 1.05, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out', immediateRender: false }, 1.7);
    }, ['E só quando o morador sai, por acordo ou por ordem do juiz, a ficha amarela vem pra nós também.', 'Aí sim a gente junta as duas coisas. O resto desta etapa é sobre esse último passo.']);
  },
});

/* ---------- Dúvida 3 · site × realidade ---------- */
const AUS = ['móveis e roupas lá dentro', 'luz ligada', 'ainda tem a chave e aparece às vezes'];
const ABD = ['só parede, teto e chão', 'luz e água cortadas há meses', 'correspondência acumulando', 'o síndico confirma que se mudou'];
duvida(3, {
  hud: 'Dúvida 3: site × realidade', q: 'O site diz “ocupado”: vale o site ou a realidade?',
  qno: ['Terceira: no site da Caixa o apartamento aparece como “ocupado”. Isso vale como verdade? E se eu chegar lá e estiver vazio?'],
  html: `
    <div class="abs pnl pA" style="${S(0, 0, 1920, 1080)}">
      <div class="abs sA" style="${S(120, 300, 760)}">
        <div class="browser" style="height:330px">
          <div class="bar"><i></i><i></i><i></i><div class="url">venda-imoveis.caixa.gov.br</div></div>
          <div style="padding:28px 34px">
            <div class="t-m" style="font-size:30px;margin-bottom:18px"><b>Apto 501, Bloco 4</b></div>
            <dl class="kv" style="margin:0"><dt>Situação</dt><dd style="color:var(--red)">Ocupado</dd><dt>Visitação</dt><dd>não permitida</dd><dt>Venda</dt><dd>Licitação Aberta</dd></dl>
          </div>
        </div>
        <div class="t-s" style="margin-top:16px">um retrato do dia em que o avaliador passou lá</div>
      </div>
      <div class="abs sB" style="${S(1000, 300, 800)}">
        <div class="t-h" style="font-size:46px">A realidade, hoje</div>
        <div class="t-s" style="margin-top:10px">o erro acontece nos dois sentidos</div>
        ${[['ocupado', 'vazio'], ['desocupado', 'tem gente morando']].map(([a, b]) => `<div style="display:flex;align-items:center;gap:16px;margin-top:26px"><span class="tag line">site: ${a}</span>${G.ic('arrow-right', '', 'width:30px;height:30px')}<span class="tag ink">na real: ${b}</span></div>`).join('')}
      </div>
      <div class="abs vr" style="${S(1080, 600)}"><span class="stamp" style="color:var(--fg)">VALE A REALIDADE</span></div>
      <div class="abs ed" style="${S(120, 790, 1680)}">
        <div class="t-s" style="margin-bottom:14px">${lei('ed18', 'Edital da Caixa')} joga isso pra nós:</div>
        <div style="display:flex;gap:40px">${[['18.1.1', 'conferir a ocupação é com o comprador'], ['23.5', 'vende no estado em que está'], ['23.8', 'o anúncio é só colaborativo']].map(([n, x]) => `<div class="ei" style="display:flex;gap:14px;align-items:baseline"><b style="font-size:26px">${n}</b><span class="t-b" style="font-size:27px">${x}</span></div>`).join('')}</div>
      </div>
    </div>
    <div class="abs pnl pB" style="${S(0, 0, 1920, 1080)}">
      <svg class="ov"><path class="stroke thin dv2" d="M940,300 L940,740"/></svg>
      <div class="abs au" style="${S(120, 300, 760)}">
        <div class="hd" style="display:flex;gap:18px;align-items:center">${G.ic('user-x', '', 'width:56px;height:56px;stroke-width:1.4')}<div class="t-h" style="font-size:46px">Morador ausente</div></div>
        <div class="list it" style="gap:16px;margin-top:28px">${AUS.map((x) => `<div class="bul" style="font-size:29px">${G.ic('check')}<span>${x}</span></div>`).join('')}</div>
        <div class="it" style="margin-top:26px"><span class="tag ink">${G.ic('shield')}ainda tem a posse: é casa dela</span></div>
      </div>
      <div class="abs ab" style="${S(1000, 300, 800)}">
        <div class="hd" style="display:flex;gap:18px;align-items:center">${G.ic('door-open', '', 'width:56px;height:56px;stroke-width:1.4')}<div class="t-h" style="font-size:46px">Abandonado de verdade</div></div>
        <div class="list it" style="gap:16px;margin-top:28px">${ABD.map((x) => `<div class="bul" style="font-size:29px">${G.ic('check')}<span>${x}</span></div>`).join('')}</div>
        <div class="t-s it" style="margin-top:22px">${lei('cc1223')} a posse foi perdida</div>
      </div>
      <p class="abs t-h ro" style="${S(120, 860, 1500)};font-size:50px"><span class="mk">Regra de ouro: na dúvida, trata como ausente.</span></p>
    </div>`,
  build(B, up) {
    gsap.set('.sA, .sB, .vr, .ed, .dv2', { autoAlpha: 0 });
    B.beat('site × realidade', (t) => { up(t, '.pA'); }, ['A resposta curta: vale a realidade.']);
    B.beat('o anúncio', (t) => { A.rise(t, '.sA', 0); },
      ['O “ocupado” do site é um retrato do dia em que o avaliador passou lá. Pode estar desatualizado.']);
    B.beat('a realidade', (t) => { A.rise(t, B.qa('.sB > *'), 0, { st: 0.12 }); gsap.set('.sB', { autoAlpha: 1 }); },
      ['E o erro acontece nos dois sentidos: pode estar “ocupado” no site e vazio na real, ou “desocupado” no site e ter alguém morando.']);
    B.beat('vale a realidade', (t) => { A.stamp(t, '.vr', 0, { rot: 0 }); },
      ['Como a posse é um fato, o que vale é quem está lá de verdade, hoje.']);
    B.beat('o que diz o edital', (t) => { A.rise(t, '.ed', 0); A.rise(t, B.qa('.ed .ei'), 0.2, { st: 0.12, x: 20, y: 0 }); },
      ['E o próprio edital da Caixa joga isso pra nós: cabe ao comprador conferir a ocupação antes da proposta, o imóvel é vendido no estado em que está, e as informações do anúncio são só colaborativas.']);
    gsap.set('.it, .ro', { autoAlpha: 0 });
    B.beat('ausente × abandonado', (t) => { swapPanel(t, '.pA', '.pB'); A.draw(t, '.dv2', 0.4, { d: 0.7 }); A.rise(t, '.au .hd, .ab .hd', 0.45, { st: 0.15 }); },
      ['Mas tem um detalhe importante: “não ter ninguém lá agora” é diferente de “abandonado”.']);
    B.beat('morador ausente', (t) => { A.rise(t, B.qa('.au .it'), 0, { st: 0.12 }); },
      ['Se tem móveis, roupas, luz ligada, ou a pessoa ainda tem a chave e aparece às vezes, ela continua tendo a posse. Ainda é casa dela, protegida.']);
    B.beat('abandonado de verdade', (t) => { A.rise(t, B.qa('.ab .it'), 0, { st: 0.12 }); },
      ['Abandonado de verdade é vazio, só parede, teto e chão, luz e água cortadas há meses, correspondência acumulando e o síndico confirmando que a pessoa se mudou. Aí a posse foi perdida, pelo Código Civil.']);
    B.beat('a regra de ouro', (t) => { A.rise(t, '.ro', 0); A.mark(t, '.ro .mk', 0.5); }, ['Regra de ouro: na dúvida, trata como ausente.']);
  },
});

/* ---------- Dúvida 4 · apartamento vazio ---------- */
const PATHS = [
  ['key-round', 'Por conta própria', 'Chamar um chaveiro e entrar. Se o ex-dono aparecer dizendo que tinha coisas lá, é a nossa palavra contra a dele.', 'rrrrr', 'risco alto'],
  ['file-check', 'Com ata notarial', 'Chaveiro, testemunhas e um escrevente do cartório de notas, que filma e escreve que estava tudo vazio.', 'aa', 'risco baixo, se estiver vazio mesmo'],
  ['gavel', 'Pelo juiz', 'O oficial de justiça vai lá, constata, libera o chaveiro e entrega a posse.', 'g', 'mais lento, mas blindado'],
];
const TRAVAS = [['A matrícula já no nosso nome', 'boleto pago ou contrato assinado ainda não bastam'], ['Nenhum processo travando o apartamento', 'consulta no TJRS e na Justiça Federal, onde correm as ações contra a Caixa'],
  ['Combinar com o síndico', 'libera a portaria; e ver se o ex-dono não deixou a chave lá ou na Caixa'], ['Filmar tudo desde o corredor', 'se abrir e tiver móveis ou caixas: fecha a porta, não toca em nada e vai pra Justiça']];
duvida(4, {
  hud: 'Dúvida 4: apartamento vazio', q: 'E se estiver vazio? Dá pra trocar a fechadura?',
  qno: ['Quarta: e se, depois de tudo registrado, a gente for lá e o apartamento estiver completamente vazio? Dá pra chamar um chaveiro e entrar?'],
  html: `
    <div class="abs pnl pA" style="${S(0, 0, 1920, 1080)}">
      ${PATHS.map((p, i) => `<div class="card3 pc${i}" style="${S(120 + i * 580, 300, 520)}">
        ${G.ic(p[0])}<h3>${p[1]}</h3><p>${p[2]}</p>
        <div class="risk">${[0, 1, 2, 3, 4].map((k) => `<i class="${k < p[3].length ? p[3][k] : ''}"></i>`).join('')}</div>
        <div class="t-xs" style="margin-top:10px">${p[4]}</div></div>`).join('')}
      <svg class="ov"><path class="stroke thin sc" d="M120,700 L1780,700"/>${AH(1790, 700, 0, 'sch')}</svg>
      <div class="abs t-xs scl" style="${S(120, 712)}">do mais arriscado</div>
      <div class="abs t-xs scr" style="${S(1500, 712, 290)};text-align:right">ao mais seguro</div>
      <div class="abs note y at4" style="${S(120, 800, 1600)}"><div class="t-m" style="font-size:36px"><b>A ata notarial não é autorização: é prova do que estava lá.</b></div>
        <div class="t-s" style="margin-top:8px">${lei('cpc384')} por isso o caminho 2 só vale se estiver vazio de verdade</div></div>
    </div>
    <div class="abs pnl pB" style="${S(0, 0, 1920, 1080)}">
      <div class="abs t-m tvh" style="${S(120, 300, 1600)};font-size:36px">Antes de chamar o chaveiro, quatro travas:</div>
      ${TRAVAS.map((x, i) => `<div class="abs li tv tv${i}" style="${S(120, 380 + i * 118, 1500)};align-items:center">
        <div class="lk" style="position:relative;width:56px;height:56px;flex:0 0 56px">${G.ic('lock', 'l0', 'position:absolute;inset:0;width:56px;height:56px;stroke-width:1.5')}${G.ic('lock-open', 'l1', 'position:absolute;inset:0;width:56px;height:56px;stroke-width:1.5;color:var(--green)')}</div>
        <div><div class="t-m" style="font-size:34px"><b>${x[0]}</b></div><div class="t-s" style="margin-top:4px">${x[1]}</div></div></div>`).join('')}
      <div class="abs cost" style="${S(120, 870)}"><span class="tag mkr">${G.ic('receipt')}a ata no RS: a partir de uns R$ 700, com o deslocamento</span></div>
    </div>`,
  build(B, up) {
    gsap.set('.card3, .at4, .tv, .cost, .tvh', { autoAlpha: 0 }); gsap.set('.l1', { autoAlpha: 0 });
    B.beat('três caminhos', (t) => { up(t, '.pA'); A.draw(t, '.sc', 0.5, { d: 1.2, ease: 'power2.inOut' }); A.fade(t, '.sch, .scl, .scr', 1.2); },
      ['Se estiver vazio de verdade, existem três caminhos, do mais arriscado pro mais seguro.']);
    const n = [['Um: chamar um chaveiro por conta própria. Risco alto: se o ex-dono aparecer dizendo que tinha dinheiro ou móveis lá, é a nossa palavra contra a dele.'],
      ['Dois: entrar com o chaveiro, testemunhas e um escrevente do cartório de notas, que filma e escreve uma ata notarial dizendo que estava tudo vazio. Risco baixo, se estiver vazio mesmo.'],
      ['Três: pedir ao juiz. O oficial de justiça vai lá, constata, libera o chaveiro e entrega a posse. É mais lento, mas é blindado.']];
    ['por conta própria', 'com ata notarial', 'pelo juiz'].forEach((l, i) => B.beat(l, (t) => {
      A.rise(t, '.pc' + i, 0);
      const bars = B.qa(`.pc${i} .risk i`);
      gsap.set(bars, { scaleX: 0, transformOrigin: '0 50%' });
      t.to(bars, { scaleX: 1, duration: 0.35, ease: 'power2.out', stagger: 0.07 }, 0.4);
    }, n[i]));
    B.beat('a ata é prova', (t) => { A.rise(t, '.at4', 0, { x: 24, y: 0 }); },
      ['Importante: a ata notarial não é uma autorização, é uma prova do que estava lá. Por isso o caminho dois só vale se estiver vazio de verdade.']);
    const tn = [['Se for pelo caminho dois, tem quatro travas antes de chamar o chaveiro.', 'Um: a matrícula já tem que estar no nosso nome. Boleto pago ou contrato assinado ainda não bastam.'],
      ['Dois: confirmar que não tem processo travando o apartamento. Consulta no Tribunal de Justiça do RS e também na Justiça Federal, porque ações contra a Caixa correm lá.'],
      ['Três: combinar com o síndico, que libera a portaria, e perguntar se o ex-dono não deixou a chave lá ou na Caixa. Às vezes isso resolve tudo sem chaveiro.'],
      ['Quatro: filmar tudo desde o corredor. Se abrir e tiver móveis ou caixas, fecha a porta, não toca em nada e vai pra Justiça.', 'A ata no RS custa a partir de uns 700 reais, contando o deslocamento do escrevente.']];
    ['matrícula no nosso nome', 'nenhum processo', 'síndico', 'filmar tudo'].forEach((l, i) => B.beat(l, (t) => {
      let p = 0;
      if (i === 0) { swapPanel(t, '.pA', '.pB'); A.rise(t, '.tvh', 0.4); p = 0.55; }
      A.rise(t, '.tv' + i, p, { x: 30, y: 0 });
      t.to(B.q(`.tv${i} .l0`), { autoAlpha: 0, rotation: -12, duration: 0.3 }, p + 0.7);
      t.fromTo(B.q(`.tv${i} .l1`), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(2)', immediateRender: false }, p + 0.75);
      if (i === 3) A.rise(t, '.cost', 1.4);
    }, tn[i]));
  },
});

/* ---------- Dúvida 5 · na Justiça ---------- */
const NX = [330, 600, 870, 1140, 1410, 1680], NY = 420;
const STEPS = [['Registrar a compra', 'no cartório de imóveis'], ['Entrar com a ação', 'de imissão na posse'], ['A liminar', 'a lei garante a quem compra'], ['A intimação', 'o oficial de justiça vai lá'], ['60 dias', 'pra sair por conta própria'], ['Se não sair', 'mandado com polícia e chaveiro']];
const bl = (arr) => `<div class="list" style="gap:12px;margin-top:22px">${arr.map((x) => `<div class="bul" style="font-size:28px">${G.ic('chevron-right', '', 'width:30px;height:30px;flex-basis:30px;margin-top:2px')}<span>${x}</span></div>`).join('')}</div>`;
duvida(5, {
  hud: 'Dúvida 5: na Justiça', q: 'Se ele não sair, como funciona na Justiça?',
  qno: ['Quinta: e se tiver alguém morando e a pessoa não quiser sair? Como funciona o caminho da Justiça e quanto tempo leva?'],
  html: `
    <div class="abs pnl pA" style="${S(0, 0, 1920, 1080)}">
      <svg class="ov"><path class="stroke thin dv" d="M940,300 L940,720"/></svg>
      <div class="abs ac" style="${S(120, 300, 760)}">
        <div style="display:flex;gap:20px;align-items:center">${G.ic('handshake', '', 'width:64px;height:64px;stroke-width:1.4')}<div class="t-h" style="font-size:50px">Acordo</div><span class="tag grn" style="margin-left:auto">semanas</span></div>
        ${bl(['notificação mostrando a matrícula no nosso nome', 'prazo combinado, normalmente de 30 a 60 dias', 'ajuda na mudança, paga só na entrega da chave'])}
      </div>
      <div class="abs ju" style="${S(1000, 300, 800)}">
        <div style="display:flex;gap:20px;align-items:center">${G.ic('gavel', '', 'width:64px;height:64px;stroke-width:1.4')}<div class="t-h" style="font-size:50px">Justiça</div><span class="tag ink" style="margin-left:auto">meses</span></div>
        ${bl(['ação de imissão na posse', 'liminar com 60 dias pra pessoa sair'])}
        <div class="t-s" style="margin-top:14px">${lei('l30')} atualizada em 2023</div>
      </div>
      <p class="abs t-h or5" style="${S(120, 820, 1600)};font-size:48px"><span class="mk">Primeiro o acordo.</span> A Justiça é o plano B, e a lei está do nosso lado.</p>
    </div>
    <div class="abs pnl pB" style="${S(0, 0, 1920, 1080)}">
      <svg class="ov">
        <path class="stroke thin trk" stroke-dasharray="2 9" d="M170,${NY} L${NX[5]},${NY}"/>
        ${NX.slice(1).map((x, i) => `<path class="stroke tsg tsg${i + 1}" stroke-width="5" d="M${NX[i]},${NY} L${x},${NY}"/>`).join('')}
        <path class="stroke r marc" stroke-width="2.6" stroke-dasharray="9 8" d="M170,${NY + 170} C400,${NY + 350} 1180,${NY + 350} ${NX[4]},${NY + 170}"/>
        ${AH(NX[4], NY + 170, -40, 'mah r')}
        <path class="stroke g okb" stroke-width="3" d="M${NX[3]},${NY - 50} L${NX[3]},${NY - 76} L${NX[4]},${NY - 76} L${NX[4]},${NY - 50}"/>
        <path class="stroke dmt" stroke-width="2" d="M${NX[0]},640 L${NX[5]},640 M${NX[0]},624 L${NX[0]},656 M${NX[5]},624 L${NX[5]},656"/>
      </svg>
      <div class="abs lm" style="${S(150, NY - 20, 40, 40)}"><div style="width:40px;height:40px;border-radius:50%;background:var(--fg);display:grid;place-items:center;color:var(--paper)">${G.ic('gavel', '', 'width:22px;height:22px;stroke-width:2')}</div></div>
      <div class="abs t-s lml" style="${S(110, NY - 66, 120)};text-align:center">leilão</div>
      ${NX.map((x, i) => `<div class="nd nd${i}" style="${S(x, NY)}">${i + 1}</div><div class="nl nl${i}" style="${S(x, NY + 50)}"><b>${STEPS[i][0]}</b><span>${STEPS[i][1]}</span></div>`).join('')}
      <div class="abs okt" style="${S(NX[3] + 10, NY - 130)}"><span class="tag grn">${G.ic('check')}contam da intimação</span></div>
      <div class="abs t-m ml" style="${S(440, NY + 370, 700)};text-align:center;font-size:32px;color:var(--red)"><b>“Os 60 dias contam do leilão”</b></div>
      <div class="abs ms" style="${S(1180, NY + 340)}"><span class="stamp">MITO</span></div>
      <div class="abs tt" style="${S(NX[0], 666, 1400)}"><div class="t-h" style="font-size:46px">No total: de uns 4 meses a mais de 1 ano</div><div class="t-s" style="margin-top:8px">depende da vara e de recurso; é estimativa de quem trabalha com isso, não prazo da lei</div></div>
    </div>`,
  build(B, up) {
    gsap.set('.ac, .ju, .or5, .dv', { autoAlpha: 0 });
    B.beat('acordo × Justiça', (t) => { up(t, '.pA'); A.draw(t, '.dv', 0.6, { d: 0.7 }); }, ['Tem dois caminhos.']);
    B.beat('o acordo', (t) => { A.rise(t, '.ac', 0); },
      ['O acordo: depois do registro, a gente manda uma notificação mostrando a matrícula no nosso nome e combina um prazo, normalmente 30 a 60 dias.', 'Às vezes vale ajudar com a mudança, pagando só na entrega da chave. Isso resolve em semanas e evita que a pessoa estrague o apartamento por raiva.']);
    B.beat('a Justiça', (t) => { A.rise(t, '.ju', 0); },
      ['A Justiça: se a pessoa se recusar, a gente entra com uma ação de imissão na posse.', 'E aqui a lei ajuda muito: a lei 9.514, atualizada em 2023, garante uma liminar dando 60 dias pra pessoa sair. Leva meses, não semanas.']);
    B.beat('a ordem certa', (t) => { gsap.set('.or5', { autoAlpha: 1 }); A.lines(t, '.or5', 0); A.mark(t, '.or5 .mk', 0.6); },
      ['Então a ordem é: primeiro o acordo. A Justiça é o plano B, e a lei está do nosso lado.']);
    // passo a passo
    gsap.set('.tsg, .marc, .mah, .okb, .dmt', { autoAlpha: 0 }); gsap.set('.nl, .okt, .ml, .ms, .tt', { autoAlpha: 0 });
    B.beat('o caminho, passo a passo', (t) => {
      swapPanel(t, '.pA', '.pB');
      A.draw(t, '.trk', 0.4, { d: 1.2, ease: 'power2.inOut' }); A.pop(t, '.lm', 0.5); A.fade(t, '.lml', 0.7);
      A.pop(t, B.qa('.nd'), 0.7, { st: 0.08 });
    }, ['Passo a passo, o caminho da Justiça é assim:']);
    const sn = [['primeiro a gente registra a compra no cartório de imóveis;'], ['depois entra com a ação de imissão na posse;'], ['o juiz dá a liminar, que a lei garante pra quem compra imóvel retomado assim;'],
      ['o oficial de justiça vai lá e intima o morador;'], ['a partir daí correm os 60 dias pra ele sair por conta própria;'], ['e se não sair, sai um mandado com polícia e chaveiro.']];
    STEPS.forEach((s, i) => B.beat(`${i + 1}. ${s[0].toLowerCase()}`, (t) => {
      if (i > 0) { A.draw(t, '.tsg' + i, 0, { d: 0.5, ease: 'power2.inOut' }); t.to('.nd' + (i - 1), { backgroundColor: '#0E2A47', color: '#E6ECEF', borderColor: '#0E2A47', duration: 0.3 }, 0); }
      t.to('.nd' + i, { backgroundColor: '#FFE04A', borderColor: '#0E2A47', color: '#0E2A47', scale: 1.15, duration: 0.35, ease: 'back.out(2)' }, i > 0 ? 0.4 : 0);
      t.to('.nd' + i, { scale: 1, duration: 0.3 }, i > 0 ? 0.75 : 0.35);
      A.rise(t, '.nl' + i, i > 0 ? 0.45 : 0.1, { y: 20 });
    }, sn[i]));
    B.beat('mito: 60 dias do leilão', (t) => {
      A.draw(t, '.marc', 0, { d: 1.1 }); A.fade(t, '.mah', 0.95, { d: 0.2 }); A.rise(t, '.ml', 0.4);
      A.stamp(t, '.ms', 1.2, { rot: 0 });
      A.draw(t, '.okb', 1.8, { d: 0.6 }); A.pop(t, '.okt', 2.2);
    }, ['Repara num mito: muita gente acha que os 60 dias contam do leilão. Não: contam da intimação, lá no passo quatro. Antes disso tem registro, ação e a agenda do juiz.']);
    B.beat('tempo total', (t) => {
      A.out(t, '.marc, .mah, .ml, .ms', 0, { y: 20 });
      A.draw(t, '.dmt', 0.4, { d: 1.2, ease: 'power2.inOut' }); A.rise(t, '.tt', 0.8);
    }, ['Por isso, no total, uma desocupação pela Justiça leva de uns quatro meses a mais de um ano, dependendo da vara e de recurso. Isso é estimativa de quem trabalha com isso, não prazo da lei.']);
  },
});

/* ---------- Dúvida 6 · resistência, criança e idoso ---------- */
const icard = (ic, tx, cls = '') => `<div class="icard ${cls}">${G.ic(ic)}<span>${tx}</span></div>`;
duvida(6, {
  hud: 'Dúvida 6: resistência', q: 'E se bater o pé? E se tiver criança ou idoso?',
  qno: ['Sexta: e se passar o prazo e a pessoa simplesmente se recusar? E se tiver criança ou idoso morando lá?'],
  html: `
    <div class="abs pnl pA" style="${S(0, 0, 1920, 1080)}">
      <div class="abs t-m dd" style="${S(120, 300, 1600)};font-size:36px">O prazo acabou e não saiu: o juiz manda cumprir à força.</div>
      <div class="abs g1" style="${S(120, 390, 700)}"><div class="t-s gl">A Justiça manda</div>
        <div style="display:flex;gap:30px;margin-top:20px">${icard('scale', 'oficial de justiça', 'ic1')}${icard('shield', 'Polícia Militar', 'ic1')}</div></div>
      <div class="abs g2" style="${S(900, 390, 900)}"><div class="t-s gl">Quem contrata e paga: a gente</div>
        <div style="display:flex;gap:30px;margin-top:20px">${icard('key-round', 'chaveiro', 'ic2')}${icard('truck', 'caminhão de mudança', 'ic2')}${icard('warehouse', 'depósito pros móveis', 'ic2')}</div></div>
      <div class="abs note r rs" style="${S(120, 670, 1600)}"><div class="t-m" style="font-size:34px"><b>Se resistir, aí sim é crime: desobediência ou resistência.</b></div>
        <div class="t-s" style="margin-top:8px">${lei('cp329')} não é “invasão”: é descumprir uma ordem do juiz, e a polícia pode retirar a pessoa</div></div>
      <div class="abs note g dpc" style="${S(120, 830, 1600)}"><div class="t-m" style="font-size:34px"><b>Com a chave na mão, a situação se inverte.</b></div>
        <div class="t-s" style="margin-top:8px">${lei('cc1210')} se alguém tentar entrar à força, dá pra chamar a polícia e reagir na hora</div></div>
    </div>
    <div class="abs pnl pB" style="${S(0, 0, 1920, 1080)}">
      <p class="abs t-h cq" style="${S(120, 310, 1100)};font-size:54px">“Se tiver criança ou idoso, nunca mais sai.”</p>
      <div class="abs cm" style="${S(1340, 320)}"><span class="stamp">MITO</span></div>
      <div class="abs list cv" style="${S(120, 500, 1500)};gap:26px">
        ${[['calendar-clock', 'O juiz pode dar mais 30, 60 ou 90 dias. Não é automático.'], ['heart-handshake', 'Assistência social ou Conselho Tutelar oferecem acolhimento.'], ['ambulance', 'Se tiver alguém acamado, o oficial pode exigir ambulância no dia.']].map(([ic, x]) => `<div class="bul cvi" style="font-size:31px">${G.ic(ic, '', 'width:44px;height:44px;flex-basis:44px')}<span>${x}</span></div>`).join('')}
      </div>
      <div class="abs ct" style="${S(120, 790, 1600)}"><div class="t-h" style="font-size:50px"><span class="mk">Atrasa semanas ou meses, não anos.</span></div>
        <div class="t-s" style="margin-top:12px">${lei('adpf')} as regras do STF, com mediação obrigatória, valem pra ocupações coletivas, não pra um apartamento de condomínio</div></div>
    </div>`,
  build(B, up) {
    gsap.set('.dd, .g1, .g2, .rs, .dpc', { autoAlpha: 0 });
    B.beat('o dia D', (t) => { up(t, '.pA'); A.rise(t, '.dd', 0.6); }, ['Se o prazo acabar e a pessoa não sair, o juiz manda cumprir à força.']);
    B.beat('oficial e polícia', (t) => { gsap.set('.g1', { autoAlpha: 1 }); A.rise(t, '.g1 .gl', 0); A.pop(t, B.qa('.ic1'), 0.15, { from: 0.6, st: 0.12 }); },
      ['A Justiça manda o oficial de justiça, e a Polícia Militar vai junto.']);
    B.beat('chaveiro, mudança e depósito', (t) => { gsap.set('.g2', { autoAlpha: 1 }); A.rise(t, '.g2 .gl', 0); A.pop(t, B.qa('.ic2'), 0.15, { from: 0.6, st: 0.12 }); },
      ['Mas quem contrata e paga a logística somos nós: o chaveiro, o caminhão de mudança e um depósito pros móveis, se a pessoa não tiver pra onde levar.']);
    B.beat('se resistir', (t) => { A.rise(t, '.rs', 0, { x: 24, y: 0 }); },
      ['Se a pessoa resistir, aí sim é crime: desobediência, ou resistência se partir pra cima do oficial ou da polícia.', 'Repara que não é “invasão”: é descumprir uma ordem do juiz. A polícia pode retirar a pessoa.']);
    B.beat('depois da chave', (t) => { A.rise(t, '.dpc', 0, { x: 24, y: 0 }); },
      ['E depois que a chave está na nossa mão, a situação se inverte: se alguém tentar entrar à força, aí dá pra chamar a polícia e reagir na hora, o Código Civil permite.']);
    gsap.set('.cq, .cm, .cvi, .ct', { autoAlpha: 0 });
    B.beat('criança e idoso', (t) => { swapPanel(t, '.pA', '.pB'); gsap.set('.cq', { autoAlpha: 1 }); A.lines(t, '.cq', 0.4); },
      ['E o medo mais comum: “se tiver criança ou idoso, nunca mais sai”.']);
    B.beat('carimbo: MITO', (t) => { A.stamp(t, '.cm', 0, { rot: 0 }); },
      ['Isso é mito. A presença deles não impede a desocupação e não devolve o imóvel pra ninguém.']);
    B.beat('o que acontece de verdade', (t) => { A.rise(t, B.qa('.cvi'), 0, { st: 0.15, x: 24, y: 0 }); },
      ['O que acontece de verdade: o juiz pode dar um prazo maior, mais 30, 60 ou 90 dias, mas não é automático.', 'A assistência social ou o Conselho Tutelar são chamados pra oferecer acolhimento. E se tiver alguém acamado, o oficial pode exigir uma ambulância no dia.']);
    B.beat('atrasa, não trava', (t) => { A.rise(t, '.ct', 0); A.mark(t, '.ct .mk', 0.5); },
      ['Ou seja: atrasa semanas ou meses, não anos. As regras mais duras do STF, com mediação obrigatória antes, valem pra ocupações coletivas, de muitas famílias num terreno ou prédio, não pra um apartamento de condomínio.']);
  },
});

/* ---------- Dúvida 7 · preso por anos ---------- */
const MOT = [
  ['triangle-alert', 'Erro da Caixa no processo', 'O ex-dono diz que não foi avisado direito e pede pra anular.', '<span class="tag red">o risco de verdade</span>', 'color:var(--red)'],
  ['gavel', 'Leilão judicial', 'Penhora, herança ou dívida: outro tipo de leilão, com muito mais recurso.', `<span class="tag line">não é o nosso caso</span><div class="t-xs" style="margin-top:12px">${lei('l8009', 'Lei 8.009')} no financiamento não vale “bem de família”</div>`, ''],
  ['users', 'Invasão coletiva', 'Várias famílias num terreno ou prédio: entram as regras do STF.', `<span class="tag line">raro em condomínio</span><div class="t-xs" style="margin-top:12px">${lei('adpf')}</div>`, ''],
];
duvida(7, {
  hud: 'Dúvida 7: preso por anos?', q: 'É verdade que tem imóvel preso por anos?',
  qno: ['Sétima: a gente ouve histórias de imóvel de leilão que ficou preso cinco, dez anos na Justiça. Isso é verdade?'],
  html: `
    <div class="abs pnl pA" style="${S(0, 0, 1920, 1080)}">
      <div class="abs t-m i7" style="${S(120, 300, 1600)};font-size:36px">Existe, mas quase nunca por causa de um morador teimoso. Quando trava, é por um destes:</div>
      ${MOT.map((m, i) => `<div class="card3 mt${i}" style="${S(120 + i * 580, 390, 520)}">${G.ic(m[0], '', m[4])}<h3>${m[1]}</h3><p>${m[2]}</p><div style="margin-top:18px">${m[3]}</div></div>`).join('')}
      <div class="abs note g lp" style="${S(120, 790, 1600)}"><div class="t-m" style="font-size:34px"><b>A lei protege quem compra</b></div>
        <div class="t-s" style="margin-top:8px">${lei('l30pu')} depois da consolidação, briga sobre o contrato vira indenização paga pela Caixa e não impede a gente de entrar. Só a falta de aviso ao ex-dono desfaz a venda.</div></div>
    </div>
    <div class="abs pnl pB" style="${S(0, 0, 1920, 1080)}">
      <div class="abs t-h an" style="${S(120, 296, 1500)};font-size:48px">E se a venda for anulada?</div>
      <div class="abs dv7" style="${S(120, 400, 840)}">
        <div class="t-s">A Caixa devolve ${lei('ed19', 'edital, item 19')}</div>
        <div class="dvl" style="display:flex;flex-wrap:wrap;gap:12px;margin-top:18px">${['entrada e parcelas', 'cartório e impostos', 'condomínio', 'melhorias com nota fiscal', 'advogado, até 20%'].map((x) => `<span class="tag ink dvi">${G.ic('check')}${x}</span>`).join('')}</div>
        <div class="t-b dvi" style="margin-top:18px">tudo corrigido pela poupança</div>
      </div>
      <div class="abs tm7" style="${S(1060, 400, 740)};display:flex;gap:26px">${G.ic('hourglass', '', 'width:80px;height:80px;flex:0 0 80px;stroke-width:1.3')}
        <div><div class="t-m" style="font-size:38px"><b>O problema é o tempo</b></div><div class="t-b dim2" style="margin-top:8px">O dinheiro fica parado até o processo acabar. Isso pode levar anos.</div></div></div>
      <div class="abs note y ev7" style="${S(120, 760, 1600)};display:flex;gap:24px">${G.ic('search', '', 'width:52px;height:52px;flex:0 0 52px')}
        <div><div class="t-m" style="font-size:34px"><b>Como evitar: checar antes da proposta</b></div>
        <div class="t-s" style="margin-top:8px">processos do ex-dono contra a Caixa, pelo nome que aparece na matrícula, no TJRS e na Justiça Federal</div></div></div>
    </div>`,
  build(B, up) {
    gsap.set('.i7, .card3, .lp', { autoAlpha: 0 });
    B.beat('os motivos reais', (t) => { up(t, '.pA'); A.rise(t, '.i7', 0.6); },
      ['Existe, mas quase nunca é por causa de um morador teimoso. Quando trava por anos, costuma ser por um destes três motivos.']);
    const n = [['Um: erro da Caixa no processo. O ex-dono entra na Justiça dizendo que não foi avisado direito pra pagar ou das datas do leilão, e pede pra anular. Esse é o risco que existe de verdade.'],
      ['Dois: leilão judicial, de penhora, herança ou dívida. É outro tipo de leilão, com muito mais recurso possível. Não é o nosso caso.', 'Inclusive, no financiamento da Caixa, o ex-dono não pode alegar “bem de família” pra segurar o imóvel.'],
      ['Três: invasão coletiva, várias famílias num terreno ou prédio. Aí entram as regras do STF de mediação. É raro num apartamento de condomínio.']];
    ['erro da Caixa', 'leilão judicial', 'invasão coletiva'].forEach((l, i) => B.beat(l, (t) => { A.rise(t, '.mt' + i, 0); if (i > 0) A.dim(t, B.qa('.card3').slice(0, i).filter((e, k) => k > 0), 0.1, { to: 0.55 }); }, n[i]));
    B.beat('a lei protege quem compra', (t) => { A.rise(t, '.lp', 0, { x: 24, y: 0 }); },
      ['E tem uma proteção boa pra nós: depois que a propriedade foi consolidada na Caixa, qualquer briga sobre o contrato vira indenização paga pela Caixa e não impede a gente de entrar.', 'A única coisa que pode desfazer a venda é a falta de aviso ao ex-dono.']);
    gsap.set('.an, .dv7, .tm7, .ev7', { autoAlpha: 0 });
    B.beat('e se for anulada?', (t) => { swapPanel(t, '.pA', '.pB'); A.rise(t, '.an', 0.4); }, ['E se, mesmo assim, um juiz anular a venda lá no fim do processo?']);
    B.beat('o que a Caixa devolve', (t) => { gsap.set('.dv7', { autoAlpha: 1 }); A.rise(t, '.dv7 > .t-s', 0); A.pop(t, B.qa('.dvi'), 0.2, { from: 0.7, st: 0.09 }); },
      ['O edital da Caixa diz que ela devolve o que a gente pagou: entrada, parcelas, cartório, impostos e condomínio, as melhorias feitas no apartamento com nota fiscal, e até o advogado, limitado a 20% do valor. Corrigido pela poupança.']);
    B.beat('o problema é o tempo', (t) => { A.rise(t, '.tm7', 0); t.fromTo(B.q('.tm7 .ic'), { rotation: 0 }, { rotation: 180, duration: 0.9, ease: 'power2.inOut', immediateRender: false }, 0.5); },
      ['O problema é o tempo: o dinheiro fica parado até o processo acabar, e isso pode levar anos.']);
    B.beat('como evitar', (t) => { A.rise(t, '.ev7', 0, { x: 24, y: 0 }); },
      ['Como evitar: antes de fazer a proposta, consultar se o ex-dono já tem processo contra a Caixa. Pelo nome dele, que aparece na matrícula, no Tribunal de Justiça do RS e na Justiça Federal.']);
  },
});

/* ---------- Dúvida 8 · condomínio ---------- */
const RX0 = 470, RPX = 42; // escala: R$ mil -> px
const rx = (v) => RX0 + v * RPX;
duvida(8, {
  hud: 'Dúvida 8: condomínio', q: 'E quem paga o condomínio enquanto isso?',
  qno: ['Oitava: enquanto a pessoa não sai, quem paga o condomínio e o IPTU? A gente paga por um apartamento em que não pode entrar?'],
  html: `
    <div class="abs pnl pA" style="${S(0, 0, 1920, 1080)}">
      <svg class="ov"><path class="stroke thin dv" d="M940,300 L940,720"/></svg>
      <div class="abs t-s h8a" style="${S(120, 296)}">Na prática</div>
      <div class="abs t-s h8b" style="${S(1000, 296)}">O que a lei diz</div>
      <div class="abs pr8" style="${S(120, 350, 760)}">${G.ic('receipt', '', 'width:64px;height:64px;stroke-width:1.4')}
        <div class="t-h" style="font-size:46px;margin-top:14px">A conta chega pra gente</div>
        <div class="t-b dim2" style="margin-top:10px">O condomínio cobra de quem está na matrícula. Contar com pagar condomínio e IPTU até conseguir entrar.</div></div>
      <div class="abs lw8" style="${S(1000, 350, 800)}">
        <div class="t-b lwa">O ex-morador tem que reembolsar condomínio e IPTU até a gente entrar <span class="t-s">${lei('l27s8')}</span></div>
        <div class="t-b lwb" style="margin-top:16px">e pagar uma taxa de ocupação de 1% ao mês <span class="t-s">${lei('l37a')}</span></div>
      </div>
      <div class="abs tx8" style="${S(1000, 560, 800)}"><div style="display:flex;align-items:baseline;gap:14px"><span class="t-xl" style="font-size:96px">R$ <span class="txv">1.860</span></span><span class="t-m">por mês</span></div>
        <div class="t-xs" style="margin-top:6px">1% de R$ 186 mil, a avaliação do nosso apartamento</div></div>
      <div class="abs note y rl8" style="${S(120, 770, 1600)}"><div class="t-m" style="font-size:34px"><b>Na real, a taxa vira moeda de troca: “sai no prazo e a gente não cobra”.</b></div>
        <div class="t-s" style="margin-top:8px">Se quem mora for inquilino do ex-dono, ele não deve a taxa ${lei('resp')}, mas o aluguel dele pode ser encerrado com aviso prévio ${lei('l27s7')}</div></div>
    </div>
    <div class="abs pnl pB" style="${S(0, 0, 1920, 1080)}">
      <div class="abs t-m sh8" style="${S(120, 300, 1600)};font-size:36px">Por que tanta gente prefere o acordo? Por causa da conta.</div>
      <svg class="ov">
        <path class="stroke thin ax8" d="M${rx(0)},700 L${rx(30)},700"/>
        ${[0, 5, 10, 15, 20, 25, 30].map((v) => `<path class="stroke thin axt8" d="M${rx(v)},692 L${rx(v)},708"/>`).join('')}
      </svg>
      ${[0, 5, 10, 15, 20, 25, 30].map((v) => `<div class="abs t-xs axl8" style="${S(rx(v) - 40, 716, 80)};text-align:center">${v === 0 ? '0' : v + ' mil'}</div>`).join('')}
      <div class="abs la8" style="${S(120, 412, 320)}"><div class="t-m" style="font-size:32px"><b>Acordo</b></div><div class="t-xs">com ajuda na mudança</div></div>
      <div class="abs bar8 ba8" style="${S(rx(3), 410, rx(6) - rx(3), 70)};background:var(--green);border-radius:4px"></div>
      <div class="abs t-m va8" style="${S(rx(6) + 20, 422)};font-size:34px;color:var(--green)"><b>R$ 3 a 6 mil</b></div>
      <div class="abs lf8" style="${S(120, 552, 320)}"><div class="t-m" style="font-size:32px"><b>Forçada</b></div><div class="t-xs">advogado, chaveiro, caminhão, depósito e meses de condomínio</div></div>
      <div class="abs bar8 bf8" style="${S(rx(15), 550, rx(30) - rx(15), 70)};background:var(--red);border-radius:4px;display:flex;align-items:center;justify-content:center"><b class="vf8" style="color:#fff;font-size:34px">R$ 15 a 30 mil</b></div>
      <div class="abs c8" style="${S(120, 800, 1600)}"><div class="t-h" style="font-size:46px">Mesmo parecendo injusto, o acordo muitas vezes sai mais barato.</div>
        <div class="t-s" style="margin-top:10px">A ajuda só é paga na entrega da chave, com o apartamento vistoriado. São valores de exemplo do mercado, não uma tabela.</div></div>
    </div>`,
  build(B, up) {
    gsap.set('.dv, .h8a, .h8b, .pr8, .lwa, .lwb, .tx8, .rl8', { autoAlpha: 0 });
    B.beat('prática × lei', (t) => { up(t, '.pA'); A.draw(t, '.dv', 0.6, { d: 0.7 }); A.rise(t, '.h8a, .h8b', 0.7, { st: 0.12 }); },
      ['Essa é a parte que mais assusta, então vamos separar a prática da lei.']);
    B.beat('na prática, a conta chega pra gente', (t) => { A.rise(t, '.pr8', 0); },
      ['Na prática: o condomínio cobra de quem está na matrícula, que somos nós. Então a gente tem que contar com pagar condomínio e IPTU até conseguir entrar.']);
    B.beat('o que a lei diz', (t) => { A.rise(t, '.lwa', 0, { x: 20, y: 0 }); A.rise(t, '.lwb', 0.35, { x: 20, y: 0 }); },
      ['Mas a lei diz que o ex-morador tem que reembolsar condomínio e IPTU até a gente entrar, e ainda pagar uma taxa de ocupação de 1% ao mês do valor do imóvel, pelo tempo que ficar lá.']);
    B.beat('quanto daria no nosso caso', (t) => { A.rise(t, '.tx8', 0); A.count(t, '.txv', 1860, 0.2, { d: 1.3 }); },
      ['No nosso apartamento, se a base for a avaliação de 186 mil, isso dá uns 1.860 reais por mês.']);
    B.beat('a realidade', (t) => { A.rise(t, '.rl8', 0, { x: 24, y: 0 }); },
      ['Só que, na real, quem perdeu o apartamento por não conseguir pagar raramente tem dinheiro pra pagar isso. Por isso a taxa vira moeda de troca no acordo: “sai no prazo e a gente não cobra”.',
       'Detalhe: se quem mora for um inquilino do ex-dono, ele não deve essa taxa, mas o contrato de aluguel dele não obriga a gente e pode ser encerrado com aviso prévio.']);
    gsap.set('.sh8, .ax8, .axt8, .axl8, .la8, .bar8, .va8, .lf8, .c8', { autoAlpha: 0 });
    B.beat('acordo × força: a conta', (t) => { swapPanel(t, '.pA', '.pB'); A.rise(t, '.sh8', 0.4); A.draw(t, '.ax8', 0.5, { d: 1.0 }); A.draw(t, '.axt8', 0.8, { d: 0.3, st: 0.05 }); A.fade(t, '.axl8', 0.9, { st: 0.05 }); },
      ['E por que tanta gente que trabalha com leilão prefere o acordo? Por causa da conta.']);
    const grow = (t, el, p) => { gsap.set(el, { scaleX: 0, transformOrigin: '0 50%' }); t.to(el, { autoAlpha: 1, scaleX: 1, duration: 0.9, ease: 'expo.out' }, p); };
    B.beat('acordo com ajuda', (t) => { A.rise(t, '.la8', 0, { x: -20, y: 0 }); grow(t, '.ba8', 0.2); A.rise(t, '.va8', 0.7, { x: -10, y: 0 }); },
      ['Um acordo com ajuda na mudança costuma ficar em uns 3 a 6 mil reais.']);
    B.beat('desocupação forçada', (t) => { A.rise(t, '.lf8', 0, { x: -20, y: 0 }); grow(t, '.bf8', 0.2); },
      ['Uma desocupação forçada soma advogado, chaveiro, caminhão, depósito e vários meses de condomínio: facilmente 15 a 30 mil.']);
    B.beat('a conclusão', (t) => { A.rise(t, '.c8', 0); },
      ['Então, mesmo parecendo injusto pagar pra alguém sair do que já é nosso, muitas vezes sai mais barato.', 'E a ajuda só é paga na entrega da chave, com o apartamento vistoriado. São valores de exemplo do mercado, não uma tabela.']);
  },
});

/* ---------------- mito ou verdade ---------------- */
const MV = [
  ['Se é nosso, é só chamar a polícia.', 'só a Justiça tira quem mora lá', 0],
  ['Vale o que está escrito no site.', 'vale a realidade de hoje', 0],
  ['Os 60 dias contam do leilão.', 'contam da intimação do morador', 0],
  ['Com criança dentro, nunca sai.', 'atrasa, mas sai', 0],
  ['Na Caixa, quase sempre se consegue entrar.', 'caminho padronizado, e a lei dá liminar', 1],
  ['O risco maior é processo contra a Caixa.', 'é o que pode travar por anos, e dá pra checar antes', 1],
];
scene({
  id: 'e3-mitos', etapa: '2', title: 'Mito ou verdade?',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">Mito ou verdade?</h1>
    ${MV.map((m, i) => `<div class="mv mv${i}" style="${S(i % 2 ? 980 : 120, 280 + Math.floor(i / 2) * 215, 820, 190)}">
      <div class="q">“${m[0]}”</div><div class="ans">${m[1]}</div><span class="stamp sm ${m[2] ? 'ok' : ''}">${m[2] ? 'VERDADE' : 'MITO'}</span></div>`).join('')}
  `,
  build(B) {
    gsap.set('.mv .ans, .mv .stamp', { autoAlpha: 0 });
    B.enter((t) => { A.title(t, '.ttl', 0); A.rise(t, B.qa('.mv'), 0.25, { st: 0.08, y: 30 }); },
      ['Pra fechar as dúvidas, um jogo rápido: mito ou verdade?', '(Leia a frase, deixe eles responderem e só então avance pra carimbar.)']);
    const n = ['“Se é nosso, é só chamar a polícia”: mito. Só a Justiça tira quem mora lá.', '“Vale o que está escrito no site”: mito. Vale a realidade de hoje.', '“Os 60 dias contam do leilão”: mito. Contam da intimação do morador.',
      '“Com criança dentro, nunca sai”: mito. Atrasa, mas sai.', '“Na Caixa, quase sempre se consegue entrar”: verdade. O caminho é padronizado e a lei dá liminar.', '“O risco maior é processo contra a Caixa”: verdade. É o que pode travar por anos, e dá pra checar antes.'];
    MV.forEach((m, i) => B.beat(`carimbo ${i + 1}: ${m[2] ? 'VERDADE' : 'MITO'}`, (t) => {
      A.stamp(t, B.q(`.mv${i} .stamp`), 0, { rot: -7 });
      A.rise(t, B.q(`.mv${i} .ans`), 0.35, { y: 12 });
      t.to(B.q(`.mv${i}`), { borderColor: m[2] ? 'rgba(29,133,86,.7)' : 'rgba(214,64,43,.6)', duration: 0.4 }, 0.3);
    }, [n[i]]));
  },
});

/* ---------------- no nosso apartamento ---------------- */
const NOS = [
  ['O que a gente sabe', 'A Caixa informa: ocupado e sem visita. É retomado de financiamento: se veio de alienação fiduciária, como é o padrão, a liminar da lei vale pra nós.', `confirmar na matrícula 209392, 3º Registro de Imóveis ${lei('l30')}`],
  ['A nossa vantagem', 'A gente mora no condomínio: síndico, portaria, movimento e luz ligada. Dá pra saber se é o ex-dono ou um inquilino, e se tem criança ou idoso.', ''],
  ['O plano', 'Antes da proposta: matrícula e processos no TJRS e na Justiça Federal. Depois do registro: notificação e acordo. Se não der: advogado e liminar.', ''],
];
scene({
  id: 'e3-nosso', etapa: '2', title: 'E no nosso apartamento?',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1100)}">E no nosso apartamento?</h1>
    ${NOS.map((x, i) => `<div class="abs nb nb${i}" style="${S(120, 280 + i * 215, 1000)}"><div class="t-s" style="margin-bottom:6px"><b style="color:var(--fg)">${x[0]}</b></div><div class="t-b" style="font-size:29px">${x[1]}</div>${x[2] ? `<div class="t-xs" style="margin-top:8px">${x[2]}</div>` : ''}</div>`).join('')}
    <svg class="ov">
      ${G.building({ x: 1260, y: 300, w: 500 })}
      <path class="stroke thin ldr3" d="M1150,300 L1230,300 L1290,356"/>
      <circle class="ldd" cx="1290" cy="356" r="5" fill="var(--fg)"/>
    </svg>
    <div class="abs t-xs lb4" style="${S(1450, 822, 120)};text-align:center">Bloco 4</div>
  `,
  build(B) {
    gsap.set('.nb, .ldr3, .ldd', { autoAlpha: 0 });
    B.enter((t) => {
      A.title(t, '.ttl', 0);
      A.draw(t, '.b-outline', 0.1, { d: 1.2 }); A.draw(t, '.b-roof, .b-ground', 0.3, { d: 1.0 });
      A.draw(t, '.b-slab', 0.5, { d: 0.8, st: 0.06 }); A.draw(t, '.bld .win', 0.7, { d: 0.6, st: 0.02 }); A.draw(t, '.win-m, .b-door', 0.9, { d: 0.5, st: 0.012 });
      t.to('.win-hi', { fill: '#FFE04A', duration: 0.6 }, 1.6); A.fade(t, '.lb4', 1.6);
    }, ['Trazendo tudo pro nosso apartamento.']);
    const n = [['O que a gente sabe: a Caixa informa ocupado e sem visita. É um imóvel retomado de financiamento; se veio de alienação fiduciária, como é o padrão, a liminar da lei 9.514 vale pra nós.', 'Isso a gente confirma na matrícula, que é a 209392 do 3º Registro de Imóveis.'],
      ['E a gente tem uma vantagem enorme: a gente mora no condomínio. Dá pra perguntar pro síndico e na portaria quem mora lá, ver se tem movimento e luz ligada, e saber se é o ex-dono ou um inquilino, e se tem criança ou idoso.'],
      ['O plano: antes da proposta, puxar a matrícula e consultar processos no Tribunal de Justiça e na Justiça Federal. Depois do registro, notificação e tentativa de acordo. Se não der, advogado e liminar.']];
    ['o que já sabemos', 'a nossa vantagem', 'o plano'].forEach((l, i) => B.beat(l, (t) => {
      A.rise(t, '.nb' + i, 0, { x: -24, y: 0 });
      if (i === 0) { A.draw(t, '.ldr3', 0.4, { d: 0.6 }); A.fade(t, '.ldd', 0.9); }
      if (i > 0) A.dim(t, B.qa('.nb').slice(0, i), 0.1, { to: 0.45 });
    }, n[i]));
  },
});

/* ---------------- e o calendário? ---------------- */
const CM0 = 300, CMW = 82; // dez/26 = mês 0
const cmx = (m) => CM0 + m * CMW;
const LN = [400, 540, 680];
const MS = ['dez', 'jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez', 'jan', 'fev', 'mar', 'abr', 'mai'];
scene({
  id: 'e3-cal', etapa: '2', title: 'E o calendário?',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">E o calendário?</h1>
    <svg class="ov">
      <path class="stroke thin cax" d="M${cmx(0)},320 L${cmx(18)},320"/>
      ${MS.map((_, m) => `<path class="stroke thin cat" d="M${cmx(m)},314 L${cmx(m)},326"/>`).join('')}
      ${LN.map((y) => `<path class="stroke thin cgl" stroke-dasharray="2 8" d="M${cmx(0)},${y + 25} L${cmx(18)},${y + 25}"/>`).join('')}
      <path class="stroke r cra" stroke-width="3" d="M${cmx(15)},${LN[2] + 25} L${cmx(18) - 10},${LN[2] + 25}"/>${AH(cmx(18), LN[2] + 25, 0, 'crh r')}
    </svg>
    ${MS.map((m, i) => `<div class="abs cml" style="${S(cmx(i), 280, CMW)};text-align:center;font-size:16px;color:var(--fg3);font-weight:600">${m}</div>`).join('')}
    <div class="abs t-s cy" style="${S(cmx(1) + 6, 246)}"><b style="color:var(--fg)">2027</b></div>
    <div class="abs t-s cy" style="${S(cmx(13) + 6, 246)}"><b style="color:var(--fg)">2028</b></div>
    ${[['Acordo', ''], ['Justiça', 'sem recurso'], ['Justiça', 'com recurso']].map(([a, b], i) => `<div class="abs cll cll${i}" style="${S(120, LN[i] + 2, 170)}"><div class="t-m" style="font-size:30px"><b>${a}</b></div><div class="t-xs">${b}</div></div>`).join('')}
    ${LN.map((y, i) => `<div class="ph k cbk cbk${i}" style="${S(cmx(0) + 2, y, cmx(3) - cmx(0) - 4, 50)}"><span>papelada</span></div>`).join('')}
    <div class="abs ck0" style="${S(cmx(3) - 25, LN[0], 50, 50)};border-radius:50%;background:var(--paper);border:2px solid var(--ink);display:grid;place-items:center">${G.key('ap', 34)}</div>
    <div class="abs ct0" style="${S(cmx(3) + 36, LN[0] + 8)}"><span class="tag ink">posse no fim de fev/27</span></div>
    <div class="ph d cpr1" style="${S(cmx(3) + 2, LN[1], cmx(6) - cmx(3) - 4, 50)}"><span>processo</span></div>
    <div class="abs crg1" style="${S(cmx(6), LN[1], cmx(15) - cmx(6), 50)};border:2px solid var(--ink);border-radius:4px;background:repeating-linear-gradient(90deg,rgba(255,224,74,.85) 0 2px,rgba(255,224,74,.45) 2px 14px);display:flex;align-items:center;padding-left:16px;font-size:20px;font-weight:700;color:var(--ink)">posse em algum ponto entre jun/27 e fev/28</div>
    <div class="ph d cpr2" style="${S(cmx(3) + 2, LN[2], cmx(15) - cmx(3) - 4, 50)}"><span>processo e recurso</span></div>
    <div class="abs t-m cr2" style="${S(cmx(12) + 10, LN[2] - 46)};font-size:28px;color:var(--red)"><b>pode passar de 1 ano</b></div>
    <div class="abs note y crc" style="${S(120, 800, 1600)}"><div class="t-m" style="font-size:34px"><b>Cada mês de atraso empurra todo o resto do calendário.</b></div>
      <div class="t-s" style="margin-top:8px">Por isso: dinheiro reservado pra advogado, condomínio e IPTU desse período, e o acordo primeiro.</div></div>
  `,
  build(B) {
    gsap.set('.cll, .cbk, .ck0, .ct0, .cpr1, .crg1, .cpr2, .cr2, .cra, .crh, .crc', { autoAlpha: 0 });
    B.enter((t) => {
      A.title(t, '.ttl', 0); A.draw(t, '.cax', 0.2, { d: 1.0 }); A.draw(t, '.cat', 0.4, { d: 0.3, st: 0.02 });
      A.fade(t, '.cml', 0.5, { st: 0.02 }); A.rise(t, '.cy', 0.6, { y: 10 }); A.draw(t, '.cgl', 0.7, { d: 1.0, st: 0.1 });
    }, ['E o que isso muda no calendário? Daqui a pouco eu vou usar isso nos planos.']);
    const wipe = (t, el, p) => A.wipe(t, el, p, { dir: 'l', d: 0.9 });
    B.beat('acordo', (t) => { A.rise(t, '.cll0', 0, { x: -20, y: 0 }); wipe(t, '.cbk0', 0.2); A.pop(t, '.ck0', 0.9); A.rise(t, '.ct0', 1.0, { x: -16, y: 0 }); },
      ['Se sair por acordo, a posse fica no fim de fevereiro de 2027. É a chave preta, e é essa a data que eu vou usar nos dois planos da próxima etapa.']);
    B.beat('Justiça sem recurso', (t) => { A.rise(t, '.cll1', 0, { x: -20, y: 0 }); wipe(t, '.cbk1', 0.2); wipe(t, '.cpr1', 0.8); wipe(t, '.crg1', 1.3); },
      ['Se precisar da Justiça, sem recurso, soma uns 4 a 12 meses: a posse cai em algum ponto entre junho de 2027 e fevereiro de 2028.']);
    B.beat('com recurso', (t) => { A.rise(t, '.cll2', 0, { x: -20, y: 0 }); wipe(t, '.cbk2', 0.2); A.wipe(t, '.cpr2', 0.8, { dir: 'l', d: 1.4 }); A.draw(t, '.cra', 2.0, { d: 0.5 }); A.fade(t, '.crh', 2.4, { d: 0.2 }); A.rise(t, '.cr2', 2.3, { y: 14 }); },
      ['E se tiver recurso ou uma ação contra a Caixa, pode passar de um ano.']);
    B.beat('o recado', (t) => { A.rise(t, '.crc', 0, { x: 24, y: 0 }); },
      ['Cada mês de atraso empurra todo o resto junto, seja qual for o plano depois. Por isso a gente precisa ter dinheiro reservado pra advogado, condomínio e IPTU desse período, e tentar o acordo primeiro.']);
  },
});

/* ---------------- resumo ---------------- */
scene({
  id: 'e3-resumo', etapa: '2', title: 'Pra guardar da etapa 2',
  html: `
    <h1 class="abs t-l ttl" style="${S(120, 96, 1500)}">Pra guardar desta parte</h1>
    <div class="take k0" style="${S(120, 360)}"><div class="bar"></div><h3>Dono no papel ≠ chave na mão</h3><p>A posse se resolve por acordo ou pela Justiça, nunca na força.</p></div>
    <div class="take k1" style="${S(700, 360)}"><div class="bar"></div><h3>A lei está do nosso lado</h3><p>Liminar com 60 dias pra sair, e o ex-dono não pode alegar bem de família.</p></div>
    <div class="take k2" style="${S(1280, 360)}"><div class="bar" style="background:var(--marker)"></div><h3>O risco real é tempo</h3><p>E dinheiro parado. Por isso: checar processos antes, ter uma reserva e tentar o acordo primeiro.</p></div>
  `,
  build(B) {
    B.enter((t) => { A.title(t, '.ttl', 0); gsap.set('.take', { autoAlpha: 0 }); }, ['Pra resumir em três ideias:']);
    const n = [['Um: dono no papel não é chave na mão. A posse se resolve por acordo ou pela Justiça, nunca na força.'], ['Dois: a lei está do nosso lado. Liminar com 60 dias pra sair, e o ex-dono não pode alegar bem de família.'],
      ['Três: o risco real não é o morador ficar pra sempre, é tempo e dinheiro parado. Por isso: checar processos antes, ter uma reserva e tentar o acordo primeiro.']];
    ['dono ≠ chave', 'a lei ajuda', 'o risco real'].forEach((l, i) => B.beat(l, (t) => {
      A.rise(t, `.k${i}`, 0); t.fromTo(B.q(`.k${i} .bar`), { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: 0.7, ease: 'expo.out', immediateRender: false }, 0.1);
    }, n[i]));
  },
});
