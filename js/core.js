/* ============================================================
   Motor da apresentação
   - cada cena registra "batidas" (beats); cada scroll avança uma batida
   - tudo vira UMA timeline mestre do GSAP; avançar = tocar até o próximo
     rótulo, voltar = tocar ao contrário até o anterior
   ============================================================ */
(function () {
  gsap.registerPlugin(SplitText, DrawSVGPlugin, CustomEase, ScrambleTextPlugin, MorphSVGPlugin, MotionPathPlugin);
  CustomEase.create('draft', 'M0,0 C0.13,0.68 0.22,1 1,1');      // entrada: rápida e assenta macio
  CustomEase.create('swift', 'M0,0 C0.62,0 0.14,1 1,1');         // movimento em tela: arranca e freia
  CustomEase.create('pen', 'M0,0 C0.45,0 0.25,1 1,1');           // traço de caneta
  gsap.defaults({ ease: 'draft', duration: 0.8 });

  const D = (window.DECK = { scenes: [], beats: [], master: null, target: 0, ready: false });
  window.scene = (def) => D.scenes.push(def);

  /* ---------------- utilidades ---------------- */
  let CUR = null, CURIN = null;
  const toArr = (x) => (x == null ? [] : Array.isArray(x) ? x.flat() : x instanceof NodeList || x instanceof HTMLCollection ? [...x] : [x]);
  const $ = (sel) => (typeof sel === 'string' ? [...CUR.querySelectorAll(sel)] : toArr(sel)).filter(Boolean);
  window.$$ = $;

  // posição de um elemento HTML no palco, ignorando transforms
  function box(el) {
    let x = 0, y = 0, e = el;
    while (e && e.id !== 'stage') { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  }
  window.box = box;

  const fmtBR = (v, dec = 0) => Number(v).toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  window.fmtBR = fmtBR;

  /* ---------------- desenho ---------------- */
  const G = (window.G = {
    ic: (n, cls = '', st = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" style="${st}">${(window.ICONS || {})[n] || ''}</svg>`,
    logo: (n, h, st = '') =>
      `<img class="logo logo-${n}" alt="${n}" style="height:${h}px;${st}" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(LOGOS[n])}">`,
    img: (k, cls = '', st = '') => `<div class="photo ${cls}" style="${st}"><img src="${IMG[k]}" alt=""></div>`,
    // nuvem de revisão (marca vermelha de desenho técnico) em volta de um retângulo
    cloud(x, y, w, h, r = 20) {
      const pts = [];
      const side = (x1, y1, x2, y2) => {
        const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(L / (r * 1.7)));
        for (let i = 1; i <= n; i++) pts.push([x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n, L / n]);
      };
      side(x, y, x + w, y); side(x + w, y, x + w, y + h); side(x + w, y + h, x, y + h); side(x, y + h, x, y);
      let d = `M${x},${y}`;
      pts.forEach(([px, py, seg]) => { const rr = seg * 0.62; d += ` A${rr.toFixed(1)},${rr.toFixed(1)} 0 0 1 ${px.toFixed(1)},${py.toFixed(1)}`; });
      return d;
    },
    // fachada do bloco (elevação) com a janela do 501
    building({ x = 0, y = 0, w = 560, floors = 5, cols = 4, id = 'bd', hi = [4, 0] } = {}) {
      const fh = 92, h = floors * fh + 40, cw = w / cols;
      let s = `<g class="bld" id="${id}" transform="translate(${x},${y})">`;
      s += `<path class="stroke b-outline" d="M0,${h} L0,20 L${w},20 L${w},${h}"/>`;
      s += `<path class="stroke thin b-roof" d="M-14,20 L${w + 14},20 M-14,8 L${w + 14},8 M-14,8 L-14,20 M${w + 14},8 L${w + 14},20"/>`;
      s += `<path class="stroke b-ground" d="M-120,${h} L${w + 120},${h}"/>`;
      for (let f = 0; f < floors; f++) {
        const fy = 20 + (floors - 1 - f) * fh;
        if (f > 0) s += `<path class="stroke thin b-slab" d="M0,${fy + fh} L${w},${fy + fh}"/>`;
        for (let c = 0; c < cols; c++) {
          const wx = c * cw + cw * 0.22, wy = fy + 22, ww = cw * 0.56, wh = fh * 0.5;
          const isHi = f === hi[0] && c === hi[1];
          if (f === 0 && c === 1) { // porta de entrada do bloco
            s += `<path class="stroke b-door" d="M${c * cw + cw * 0.3},${fy + fh} L${c * cw + cw * 0.3},${fy + 18} L${c * cw + cw * 0.7},${fy + 18} L${c * cw + cw * 0.7},${fy + fh}"/>`;
            continue;
          }
          s += `<rect class="win${isHi ? ' win-hi' : ''}" x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="1"/>`;
          s += `<path class="stroke thin win-m" d="M${wx + ww / 2},${wy} L${wx + ww / 2},${wy + wh} M${wx - 6},${wy + wh + 6} L${wx + ww + 6},${wy + wh + 6}"/>`;
        }
      }
      return s + '</g>';
    },
    // símbolo de porta em planta: parede + folha + arco de abertura
    door(cx, cy, size = 120, id = '') {
      return `<g class="door" id="${id}" transform="translate(${cx},${cy})">
        <path class="stroke d-wall" stroke-width="7" d="M${-size - 70},0 L${-size / 2},0 M${size / 2},0 L${size + 70},0"/>
        <path class="stroke thin d-arc" stroke-dasharray="5 7" d="M${size / 2},0 A${size},${size} 0 0 0 ${-size / 2},${-size}"/>
        <line class="stroke d-leaf" stroke-width="4" x1="${-size / 2}" y1="0" x2="${size / 2}" y2="0"/>
      </g>`;
    },
  });

  /* ---------------- animações reutilizáveis ---------------- */
  const A = (window.A = {
    rise(t, els, p, o = {}) {
      els = $(els); if (!els.length) return t;
      gsap.set(els, { autoAlpha: 0, y: o.y ?? 46, x: o.x ?? 0 });
      return t.to(els, { autoAlpha: 1, y: 0, x: 0, duration: o.d ?? 0.9, ease: o.ease ?? 'draft', stagger: o.st ?? 0.08 }, p);
    },
    fade(t, els, p, o = {}) {
      els = $(els); if (!els.length) return t; gsap.set(els, { autoAlpha: 0 });
      return t.to(els, { autoAlpha: 1, duration: o.d ?? 0.6, ease: 'power1.out', stagger: o.st ?? 0.06 }, p);
    },
    pop(t, els, p, o = {}) {
      els = $(els); gsap.set(els, { autoAlpha: 0, scale: o.from ?? 0.3, transformOrigin: o.origin ?? '50% 50%' });
      return t.to(els, { autoAlpha: 1, scale: 1, duration: o.d ?? 0.75, ease: o.ease ?? 'back.out(1.7)', stagger: o.st ?? 0.06 }, p);
    },
    lines(t, els, p, o = {}) {
      els = $(els); const all = [];
      els.forEach((e) => all.push(...SplitText.create(e, { type: 'lines', mask: 'lines', linesClass: 'ln', aria: 'none' }).lines));
      gsap.set(all, { yPercent: 118 });
      return t.to(all, { yPercent: 0, duration: o.d ?? 1.05, ease: 'draft', stagger: o.st ?? 0.09 }, p);
    },
    // título: linhas sobem pela máscara enquanto a fonte "estica" até a largura final
    title(t, els, p, o = {}) {
      els = $(els); const all = [];
      els.forEach((e) => all.push(...SplitText.create(e, { type: 'lines', mask: 'lines', linesClass: 'ln', aria: 'none' }).lines));
      const fs = parseFloat(getComputedStyle(els[0]).fontStretch) || 100;
      gsap.set(all, { yPercent: 120, fontStretch: fs - 34 + '%' });
      t.to(all, { yPercent: 0, duration: o.d ?? 1.1, ease: 'draft', stagger: o.st ?? 0.1 }, p);
      return t.to(all, { fontStretch: fs + '%', duration: (o.d ?? 1.1) + 0.5, ease: 'expo.out', stagger: o.st ?? 0.1 }, '<');
    },
    draw(t, els, p, o = {}) {
      els = $(els); if (!els.length) return t;
      gsap.set(els, { drawSVG: o.from ?? '0%', autoAlpha: 1 });
      return t.to(els, { drawSVG: o.to ?? '100%', duration: o.d ?? 1.1, ease: o.ease ?? 'pen', stagger: o.st ?? 0.08 }, p);
    },
    wipe(t, els, p, o = {}) {
      els = $(els);
      const from = { l: 'inset(0% 100% 0% 0%)', r: 'inset(0% 0% 0% 100%)', t: 'inset(0% 0% 100% 0%)', b: 'inset(100% 0% 0% 0%)' }[o.dir || 'l'];
      gsap.set(els, { clipPath: from, autoAlpha: 1 });
      return t.to(els, { clipPath: 'inset(0% 0% 0% 0%)', duration: o.d ?? 0.9, ease: o.ease ?? 'swift', stagger: o.st ?? 0.08 }, p);
    },
    mark(t, els, p, o = {}) {
      return t.to($(els), { backgroundSize: '100% 100%', duration: o.d ?? 0.6, ease: 'power2.inOut', stagger: o.st ?? 0.18 }, p);
    },
    count(t, el, to, p, o = {}) {
      el = $(el)[0]; const from = o.from ?? 0, fmt = o.fmt || ((v) => fmtBR(Math.round(v))); const obj = { v: from };
      el.textContent = fmt(from);
      return t.to(obj, { v: to, duration: o.d ?? 1.3, ease: o.ease ?? 'power2.out', onUpdate: () => (el.textContent = fmt(obj.v)) }, p);
    },
    dim(t, els, p, o = {}) { if (!$(els).length) return t; return t.to($(els), { opacity: o.to ?? 0.22, duration: o.d ?? 0.5, ease: 'power1.inOut' }, p); },
    undim(t, els, p, o = {}) { return t.to($(els), { opacity: 1, duration: o.d ?? 0.5, ease: 'power1.inOut' }, p); },
    out(t, els, p, o = {}) {
      return t.to($(els), { autoAlpha: 0, y: o.y ?? -34, x: o.x ?? 0, duration: o.d ?? 0.45, ease: 'power2.in', stagger: o.st ?? 0.04 }, p);
    },
    stamp(t, els, p, o = {}) {
      els = $(els); const r = o.rot ?? -8;
      gsap.set(els, { autoAlpha: 0, scale: 2.7, rotation: r - 16 });
      t.to(els, { autoAlpha: 1, scale: 1, rotation: r, duration: 0.32, ease: 'power4.in', stagger: o.st ?? 0 }, p);
      if (o.shake !== false) t.fromTo(CURIN, { x: 0 }, { x: 6, duration: 0.045, yoyo: true, repeat: 3, ease: 'none', immediateRender: false }, '>-0.02');
      return t;
    },
    // leva um elemento até a caixa de outro (posição + escala)
    move(t, el, target, p, o = {}) {
      el = $(el)[0]; target = $(target)[0];
      const a = box(el), b = box(target), sc = o.scale ?? b.w / a.w;
      gsap.set(el, { transformOrigin: '0 0' });
      return t.to(el, { x: b.x - a.x + (o.dx || 0), y: b.y - a.y + (o.dy || 0), scale: sc, duration: o.d ?? 1.1, ease: o.ease ?? 'swift' }, p);
    },
    // revela itens um a um: o novo entra, os anteriores saem de foco
    focus(t, items, i, p, o = {}) {
      items = $(items);
      A.rise(t, items[i], p, o);
      if (i > 0) A.dim(t, items.slice(0, i), p, { to: o.to ?? 0.32 });
      return t;
    },
  });

  /* ---------------- leis (popover ao clicar nas etiquetas §) ---------------- */
  window.LEIS = {
    'cf5': ['Constituição, art. 5º, XI', 'A casa é asilo inviolável: ninguém entra sem consentimento do morador, salvo flagrante, desastre, socorro ou, de dia, por ordem judicial.'],
    'cc1196': ['Código Civil, art. 1.196', 'Possuidor é quem tem, de fato, o exercício de algum dos poderes de dono. A posse é uma situação de fato.'],
    'cc1210': ['Código Civil, art. 1.210, §1º', 'Quem tem a posse pode se defender ou recuperá-la pela própria força, desde que reaja logo e sem exagero.'],
    'cc1223': ['Código Civil, art. 1.223', 'Perde-se a posse quando cessa o poder sobre o bem, por exemplo pelo abandono.'],
    'cc1228': ['Código Civil, art. 1.228', 'O dono pode usar, gozar e dispor do bem, e reavê-lo de quem o possua ou detenha injustamente.'],
    'cc1245': ['Código Civil, art. 1.245', 'A propriedade de imóvel só se transfere com o registro do título no Registro de Imóveis.'],
    'cp150': ['Código Penal, art. 150', 'Violação de domicílio: entrar ou permanecer em casa alheia contra a vontade de quem mora.'],
    'cp161': ['Código Penal, art. 161, §1º, II', 'Esbulho possessório como crime exige violência, grave ameaça ou mais de duas pessoas.'],
    'cp329': ['Código Penal, arts. 329 e 330', 'Resistência (opor-se com violência ou ameaça ao funcionário) e desobediência (descumprir ordem legal).'],
    'cp345': ['Código Penal, art. 345', 'Exercício arbitrário das próprias razões: fazer justiça com as próprias mãos, mesmo tendo razão.'],
    'cpc384': ['CPC, art. 384', 'Ata notarial: o tabelião atesta e documenta um fato que viu. É prova, não autorização.'],
    'l23': ['Lei 9.514/97, art. 23', 'Na alienação fiduciária a posse se divide: o banco fica com a posse indireta e o morador com a posse direta.'],
    'l27': ['Lei 9.514/97, arts. 26 e 27', 'Sem pagamento após a intimação, a propriedade se consolida no banco, que faz os leilões.'],
    'l27s7': ['Lei 9.514/97, art. 27, §7º', 'Aluguel de imóvel retomado pode ser encerrado com aviso prévio de 30 dias.'],
    'l27s8': ['Lei 9.514/97, art. 27, §8º', 'O ex-morador responde por condomínio e IPTU até a data da imissão na posse.'],
    'l30': ['Lei 9.514/97, art. 30', 'Quem compra o imóvel retomado tem direito a liminar de reintegração, com 60 dias para desocupar (redação da Lei 14.711/2023).'],
    'l30pu': ['Lei 9.514/97, art. 30, parágrafo único', 'Depois da consolidação, brigas sobre o contrato viram perdas e danos e não impedem a desocupação, salvo falta de notificação do devedor.'],
    'l37a': ['Lei 9.514/97, art. 37-A', 'Taxa de ocupação de 1% ao mês sobre o valor do imóvel, da consolidação até a imissão na posse.'],
    'l8009': ['Lei 8.009/90, art. 3º, II', 'Bem de família não protege contra a cobrança do próprio financiamento do imóvel.'],
    'adpf': ['STF, ADPF 828', 'Mediação obrigatória antes de desocupações coletivas (muitas famílias num terreno ou prédio).'],
    'resp': ['STJ, REsp 1.966.030', 'O inquilino do ex-dono não responde pela taxa de ocupação.'],
    'ed62': ['Edital da Caixa, item 6.2', 'Vale a forma de pagamento que estiver no anúncio da Caixa no dia do leilão.'],
    'ed111': ['Edital, item 11.1', 'O vencedor só pode mudar a forma de pagamento dentro do que o anúncio permite.'],
    'ed18': ['Edital, itens 18.1.1, 23.5 e 23.8', 'Cabe ao comprador conferir a ocupação; o imóvel é vendido no estado em que está; as informações do anúncio são só colaborativas.'],
    'ed19': ['Edital, item 19', 'Se a venda for anulada, a Caixa devolve o que foi pago, despesas, benfeitorias e honorários até 20%, corrigidos pela poupança.'],
    'ed23': ['Edital, item 23.5', 'O imóvel é vendido no estado de ocupação em que se encontra; a desocupação é por conta do comprador.'],
  };
  window.lei = (k, txt) => `<span class="lei" data-k="${k}">${txt || LEIS[k][0]}</span>`;

  /* ---------------- carimbo da prancha (HUD) ---------------- */
  const HUD = (window.HUD = {
    cells: {}, last: {},
    init() {
      const tb = document.getElementById('tb');
      tb.innerHTML = `
        <div class="cell c-etapa"><span class="k">Etapa</span><span class="v" data-c="etapa"></span></div>
        <div class="cell c-title"><span class="k">Desenho</span><span class="v" data-c="title"></span></div>
        <div class="cell c-sheet"><span class="k">Folha</span><span class="v" data-c="sheet"></span></div>`;
      tb.querySelectorAll('.v').forEach((v) => (this.cells[v.dataset.c] = v));
    },
    set(t, cell, text, p) {
      if (this.last[cell] && this.last[cell].textContent === String(text)) return;
      const sp = document.createElement('span');
      sp.className = 'roll'; sp.textContent = text; this.cells[cell].appendChild(sp);
      const prev = this.last[cell]; this.last[cell] = sp;
      if (!prev) return; // primeiro valor já aparece
      gsap.set(sp, { yPercent: 110, autoAlpha: 0 });
      t.to(prev, { yPercent: -110, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, p);
      t.to(sp, { yPercent: 0, autoAlpha: 1, duration: 0.7, ease: 'draft' }, `>-0.18`);
    },
  });

  /* ---------------- temas ---------------- */
  const THEMES = {
    paper: { '--fg': '#0E2A47', '--fg2': '#4F6479', '--fg3': '#8797A8', '--line': 'rgba(14,42,71,.22)', '--soft': 'rgba(14,42,71,.06)' },
    blue: { '--fg': '#EEF4FB', '--fg2': '#B8CCE2', '--fg3': '#86A2C2', '--line': 'rgba(220,234,250,.34)', '--soft': 'rgba(220,234,250,.08)' },
  };
  function themeTween(theme) {
    const t = gsap.timeline(), blue = document.querySelector('#bg .blue');
    if (theme === 'blue') t.fromTo(blue, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'swift', immediateRender: false }, 0);
    else t.fromTo(blue, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'swift', immediateRender: false }, 0);
    t.set(document.documentElement, THEMES[theme], 0.42);
    return t;
  }

  /* ---------------- fundo: deriva da grade ---------------- */
  let gridY = 0;
  const grids = () => [...document.querySelectorAll('#bg .grid')];
  function gridShift(t, dy, p, d = 1.2) {
    const s = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--s')) || 1;
    gridY += dy;
    t.to(grids(), { backgroundPosition: `0px ${(gridY * s).toFixed(1)}px`, duration: d, ease: 'swift' }, p);
  }

  /* ---------------- montagem ---------------- */
  function makeB(sc, i) {
    const B = {
      el: sc.el, in: sc.inEl, fix: sc.fixEl, idx: i,
      q: (s) => sc.el.querySelector(s), qa: (s) => [...sc.el.querySelectorAll(s)],
      _enter: gsap.timeline(), _enterNotes: null, _beats: [], _amb: [],
      enter(fn, notes) { fn && fn(B._enter, B); B._enterNotes = notes || null; return B; },
      beat(label, fn, notes) { const t = gsap.timeline(); fn(t, B); B._beats.push({ t, label, notes }); return B; },
      ambient(fn) { B._amb.push(fn); return B; },
      // o título do carimbo só é trocado na montagem, na ordem certa (senão a cadeia de textos embaralha)
      _re: [], retitle(t, text, p = 0) { B._re.push({ t, text, p }); },
    };
    return B;
  }

  function transition(prev, sc, i) {
    const t = gsap.timeline();
    const keep = prev && prev.keepWithNext;
    const themeChange = prev && prev.theme !== sc.theme;
    let tin = 0;
    if (prev) {
      if (prev.exitFn) t.add(prev.exitFn(), 0);
      else t.to(prev.inEl, { y: -130, autoAlpha: 0, duration: 0.55, ease: 'power2.in' }, 0);
      if (!keep) t.to(prev.fixEl, { autoAlpha: 0, duration: 0.45, ease: 'power1.in' }, 0);
      tin = themeChange ? 0.95 : keep ? 0.5 : 0.42;
      if (themeChange) t.add(themeTween(sc.theme), 0.22);
      t.set(prev.el, { autoAlpha: 0 }, tin);
      gridShift(t, themeChange ? -320 : -128, 0.05, 1.5);
    }
    t.set(sc.el, { autoAlpha: 1 }, tin);
    if (prev && !keep) t.fromTo(sc.fixEl, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: 'power1.out', immediateRender: false }, tin);
    if (prev) t.fromTo(sc.inEl, { y: 150, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.05, ease: 'draft', immediateRender: false }, tin);
    else t.fromTo(sc.inEl, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, immediateRender: false }, 0);
    // carimbo da prancha
    HUD.set(t, 'etapa', sc.etapa, tin);
    HUD.set(t, 'title', sc.title, tin);
    HUD.set(t, 'sheet', String(i + 1).padStart(2, '0') + '/' + String(D.scenes.length).padStart(2, '0'), tin + 0.05);
    return { t, tin };
  }

  function build() {
    const stage = document.getElementById('stage');
    const host = document.getElementById('scenes');
    HUD.init();
    gsap.set(document.documentElement, THEMES[D.scenes[0].theme || 'paper']);
    if (D.scenes[0].theme === 'blue') gsap.set('#bg .blue', { clipPath: 'inset(0% 0% 0% 0%)' });

    // 1) cria o DOM de todas as cenas (precisa existir antes de medir/splitar)
    D.scenes.forEach((sc, i) => {
      sc.theme = sc.theme || 'paper';
      const el = document.createElement('section');
      el.className = 'scene ' + (sc.cls || '');
      el.dataset.id = sc.id;
      el.innerHTML = `<div class="fix">${sc.fixed || ''}</div><div class="in">${sc.html || ''}</div>`;
      host.appendChild(el);
      sc.el = el; sc.inEl = el.querySelector('.in'); sc.fixEl = el.querySelector('.fix');
    });

    // 2) monta a timeline mestre
    const master = (D.master = gsap.timeline({ paused: true }));
    let prev = null;
    D.scenes.forEach((sc, i) => {
      CUR = sc.el; CURIN = sc.inEl;
      const B = makeB(sc, i);
      try { gsap.context(() => sc.build && sc.build(B), sc.el); } catch (err) { console.error('cena', sc.id, err); }
      const { t, tin } = transition(prev, sc, i);
      const applyRe = (tl) => B._re.filter((r) => r.t === tl).forEach((r) => HUD.set(r.t, 'title', r.text, r.p));
      applyRe(B._enter);
      t.add(B._enter, prev ? tin + 0.3 : 0.15);
      master.add(t);
      D.beats.push({ scene: i, label: null, notes: B._enterNotes, time: master.duration() });
      B._beats.forEach((b) => {
        gridShift(b.t, -16, 0, 1);
        applyRe(b.t);
        master.add(b.t);
        D.beats.push({ scene: i, label: b.label, notes: b.notes, time: master.duration() });
      });
      sc._amb = B._amb; sc._ambLive = [];
      prev = sc;
    });
    master.time(0);
    D.ready = true;
  }

  /* ---------------- navegação ---------------- */
  let tween = null, settled = -1;
  function nearest() {
    const tm = D.master.time(); let k = 0;
    D.beats.forEach((b, i) => { if (Math.abs(b.time - tm) < Math.abs(D.beats[k].time - tm)) k = i; });
    return k;
  }
  function go(k, o = {}) {
    hidePop();
    k = gsap.utils.clamp(0, D.beats.length - 1, k);
    const busy = tween && tween.isActive();
    D.target = k;
    navMark(D.beats[k].scene);
    const to = D.beats[k].time, from = D.master.time(), dist = Math.abs(to - from);
    tween && tween.kill();
    if (o.instant || dist < 1e-4) { D.master.time(to); settle(k); return; }
    const steps = Math.abs(k - (busy ? nearest() : settled));
    let dur = dist, ease = 'none';
    if (to < from) { dur = steps > 1 ? Math.min(dist, 0.9) : Math.min(dist, Math.max(0.5, dist * 0.6)); ease = 'power1.inOut'; }
    else if (busy || steps > 1) { dur = Math.min(dist, 0.55 + 0.22 * steps); ease = 'power1.inOut'; }
    stopAmbient();
    tween = gsap.to(D.master, { time: to, duration: dur, ease, onComplete: () => settle(k) });
  }
  const next = () => go(D.target + 1);
  const prevB = () => go(D.target - 1);
  D.go = go; D.next = next; D.prev = prevB;

  function stopAmbient() {
    D.scenes.forEach((sc) => { sc._ambLive.forEach((a) => a.kill()); sc._ambLive = []; });
  }
  function settle(k) {
    settled = k;
    const sc = D.scenes[D.beats[k].scene];
    stopAmbient();
    CUR = sc.el; CURIN = sc.inEl;
    sc._ambLive = sc._amb.map((f) => f());
    history.replaceState(null, '', '#' + k);
    document.getElementById('progress').style.transform = `scaleX(${k / (D.beats.length - 1)})`;
    renderNotes();
    if (k > 0) gsap.to('#hint', { autoAlpha: 0, duration: 0.4 });
  }

  /* ---------------- notas do apresentador ---------------- */
  function renderNotes() {
    const el = document.getElementById('notes');
    if (!el.classList.contains('open')) return;
    const k = D.target, b = D.beats[k], sc = D.scenes[b.scene], nx = D.beats[k + 1];
    const notes = (b.notes || []).map((n) => `<p>${n}</p>`).join('') || '<p style="opacity:.6">(sem fala específica: deixe a tela respirar)</p>';
    el.innerHTML = `<h4>Folha ${b.scene + 1} · ${sc.title} · ${b.label ? 'scroll: ' + b.label : 'ao entrar'} · passo ${k + 1}/${D.beats.length}</h4>
      <div class="now">${notes}</div>
      <div class="next">${nx ? 'Próximo scroll: ' + (nx.label || 'troca de folha → ' + D.scenes[nx.scene].title) : 'Fim'}</div>`;
  }

  /* ---------------- menu ---------------- */
  function buildMenu() {
    const m = document.getElementById('menu');
    const groups = {};
    D.scenes.forEach((sc, i) => { (groups[sc.etapa] = groups[sc.etapa] || []).push(i); });
    const first = (i) => D.beats.findIndex((b) => b.scene === i);
    m.innerHTML = `<h2>Índice</h2><div class="cols">${Object.entries(groups).map(([e, ids]) => `
      <div><h3>${e === 'Início' || e === 'Fim' ? e : 'Etapa ' + e}</h3>${ids.map((i) => `<a data-go="${first(i)}"><span>${String(i + 1).padStart(2, '0')}</span>${D.scenes[i].title}</a>`).join('')}</div>`).join('')}</div>
      <div class="keys"><kbd>scroll</kbd><kbd>→</kbd><kbd>espaço</kbd> avança &nbsp; <kbd>←</kbd><kbd>↑</kbd> volta &nbsp; <kbd>N</kbd> notas &nbsp; <kbd>M</kbd> índice &nbsp; <kbd>F</kbd> tela cheia &nbsp; <kbd>B</kbd> tela preta &nbsp; <kbd>Home</kbd> início</div>`;
    m.addEventListener('click', (e) => {
      const a = e.target.closest('[data-go]');
      if (a) { toggleMenu(false); go(+a.dataset.go, { instant: true }); }
      e.stopPropagation();
    });
  }
  function toggleMenu(v) { document.getElementById('menu').classList.toggle('open', v); }

  /* ---------------- régua lateral: uma marca por folha, agrupadas por etapa ----------------
     fica na margem direita da prancha, encostada na moldura; clicar numa marca pula pra folha
     (pula até o fim da folha anterior e toca a entrada da folha escolhida) */
  function jumpScene(i) {
    const k = D.beats.findIndex((b) => b.scene === i);
    if (k < 0 || k === D.target) return;
    if (k === 0) { go(0, { instant: true }); return; }
    go(k - 1, { instant: true });
    go(k);
  }
  D.jumpScene = jumpScene;
  function buildNav() {
    const nav = document.getElementById('snav'); if (!nav) return;
    let html = '', last = null;
    D.scenes.forEach((sc, i) => {
      if (sc.etapa !== last) {
        const lb = /^\d+$/.test(sc.etapa) ? sc.etapa : '';
        html += `${last !== null ? '</div>' : ''}<div class="sn-grp${lb ? '' : ' solo'}">${lb ? `<span class="sn-g">${lb}</span>` : ''}`;
        last = sc.etapa;
      }
      html += `<a class="sn-t" data-s="${i}" aria-label="Folha ${i + 1}: ${sc.title}"><i></i></a>`;
    });
    nav.innerHTML = html + '</div><div class="sn-tip"></div>';
    const tip = nav.querySelector('.sn-tip');
    nav.addEventListener('mouseover', (e) => {
      const a = e.target.closest('.sn-t'); if (!a) return;
      const i = +a.dataset.s, sc = D.scenes[i];
      tip.innerHTML = `<span>${sc.etapa === 'Início' || sc.etapa === 'Fim' ? sc.etapa : 'Etapa ' + sc.etapa} · ${String(i + 1).padStart(2, '0')}</span>${sc.title}`;
      tip.style.top = a.offsetTop + a.offsetHeight / 2 + 'px';
      tip.classList.add('on');
    });
    nav.addEventListener('mouseleave', () => tip.classList.remove('on'));
    nav.addEventListener('click', (e) => {
      e.stopPropagation();
      const a = e.target.closest('.sn-t'); if (a) jumpScene(+a.dataset.s);
    });
    nav.addEventListener('contextmenu', (e) => e.stopPropagation());
  }
  let navCur = -1;
  function navMark(si) {
    if (si === navCur) return;
    const nav = document.getElementById('snav'); if (!nav) return;
    navCur = si;
    nav.querySelectorAll('.on, .cur').forEach((x) => x.classList.remove('on', 'cur'));
    const a = nav.querySelector(`.sn-t[data-s="${si}"]`); if (!a) return;
    a.classList.add('on'); a.parentElement.classList.add('cur');
  }

  /* ---------------- entrada ---------------- */
  function fit() {
    const vw = innerWidth, vh = innerHeight, s = Math.min(vw / 1920, vh / 1080);
    document.documentElement.style.setProperty('--s', s);
    gsap.set('#stage', { x: (vw - 1920 * s) / 2, y: (vh - 1080 * s) / 2, scale: s });
  }
  function input() {
    let last = 0, acc = 0, locked = false;
    addEventListener('wheel', (e) => {
      e.preventDefault();
      if (document.getElementById('menu').classList.contains('open')) return;
      const now = performance.now(), gap = now - last; last = now;
      if (gap > 170) { locked = false; acc = 0; }
      if (locked) return;
      acc += e.deltaY * (e.deltaMode === 1 ? 40 : 1);
      if (Math.abs(acc) >= 22) { acc > 0 ? next() : prevB(); locked = true; acc = 0; }
    }, { passive: false });
    addEventListener('keydown', (e) => {
      const k = e.key;
      if (document.getElementById('menu').classList.contains('open') && k !== 'm' && k !== 'M' && k !== 'Escape') return;
      if (['ArrowDown', 'ArrowRight', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); next(); }
      else if (['ArrowUp', 'ArrowLeft', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); prevB(); }
      else if (k === 'Home') go(0, { instant: true });
      else if (k === 'End') go(D.beats.length - 1, { instant: true });
      else if (k === 'f' || k === 'F') { (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.())?.catch?.(() => {}); }
      else if (k === 'n' || k === 'N') { document.getElementById('notes').classList.toggle('open'); renderNotes(); }
      else if (k === 'm' || k === 'M') toggleMenu(!document.getElementById('menu').classList.contains('open'));
      else if (k === 'Escape') { toggleMenu(false); hidePop(); }
      else if (k === 'b' || k === 'B' || k === '.') { const b = document.getElementById('blackout'); b.style.display = b.style.display === 'block' ? 'none' : 'block'; }
    });
    let ptype = 'mouse';
    addEventListener('pointerdown', (e) => (ptype = e.pointerType), true);
    // clique avança (menos em elementos interativos)
    addEventListener('click', (e) => {
      if (e.target.closest('.lei')) { showPop(e.target.closest('.lei')); e.stopPropagation(); return; }
      if (e.target.closest('#pop, input, button, a, label, .interactive, #notes')) return;
      if (document.getElementById('pop').style.display === 'block') { hidePop(); return; }
      // no tablet: tocar no terço esquerdo da tela volta um passo
      if (ptype === 'touch' && e.clientX < innerWidth * 0.3) { prevB(); return; }
      next();
    });
    addEventListener('contextmenu', (e) => { e.preventDefault(); prevB(); });
    let ty = null;
    addEventListener('touchstart', (e) => (ty = e.target.closest('#menu, #notes, #touch, #pop, input') ? null : e.touches[0].clientY), { passive: true });
    // botões de toque: voltar, índice, falas
    document.querySelectorAll('#touch button').forEach((b) => b.addEventListener('click', () => {
      const a = b.dataset.a;
      if (a === 'prev') prevB();
      else if (a === 'menu') toggleMenu(!document.getElementById('menu').classList.contains('open'));
      else { document.getElementById('notes').classList.toggle('open'); renderNotes(); }
    }));
    addEventListener('touchend', (e) => { if (ty == null) return; const dy = ty - e.changedTouches[0].clientY; if (Math.abs(dy) > 40) dy > 0 ? next() : prevB(); ty = null; });
    // esconde o cursor parado
    let tm;
    addEventListener('mousemove', () => { document.body.classList.remove('hide-cursor'); clearTimeout(tm); tm = setTimeout(() => document.body.classList.add('hide-cursor'), 2500); });
    addEventListener('resize', fit);
  }
  function showPop(el) {
    const p = document.getElementById('pop'), d = LEIS[el.dataset.k]; if (!d) return;
    p.innerHTML = `<b>${d[0]}</b>${d[1]}`; p.style.display = 'block';
    const r = el.getBoundingClientRect();
    const x = Math.min(innerWidth - p.offsetWidth - 16, Math.max(16, r.left));
    const y = r.top - p.offsetHeight - 12 > 10 ? r.top - p.offsetHeight - 12 : r.bottom + 12;
    p.style.left = x + 'px'; p.style.top = y + 'px';
  }
  function hidePop() { document.getElementById('pop').style.display = 'none'; }

  /* ---------------- roteiro (texto) ---------------- */
  D.roteiro = function () {
    const out = [];
    D.scenes.forEach((sc, i) => {
      const bs = D.beats.map((b, k) => ({ ...b, k })).filter((b) => b.scene === i);
      out.push('', `FOLHA ${String(i + 1).padStart(2, '0')} — ${sc.etapa === 'Início' ? 'Início' : 'Etapa ' + sc.etapa}: ${sc.title}`, '-'.repeat(72));
      let n = 0;
      bs.forEach((b) => {
        if (b.label == null) out.push(`Ao chegar na folha (passo #${b.k}):`);
        else out.push(`Scroll ${++n} (#${b.k}): ${b.label}`);
        (b.notes || []).forEach((t) => out.push('   • ' + t));
      });
    });
    return out.join(String.fromCharCode(10));
  };

  /* ---------------- início ---------------- */
  D.start = function () {
    fit();
    build();
    buildMenu();
    buildNav();
    navMark(0);
    input();
    const h = parseInt(location.hash.slice(1));
    if (!isNaN(h) && h > 0) go(h, { instant: true });
    else { D.target = 0; tween = gsap.to(D.master, { time: D.beats[0].time, duration: D.beats[0].time, ease: 'none', delay: 0.25, onComplete: () => settle(0) }); gsap.to('#hint', { autoAlpha: 1, duration: 0.8, delay: 2.4 }); }
  };
})();
