/* ============================================================
   FIM · Agora é cruzar os dedos
   ============================================================ */

/* ---------------- encerramento ----------------
   dedos cruzados: OpenMoji 1F91E (CC BY-SA 4.0), redesenhado com DrawSVG */
const FG_FILL = ['M21.6616,43.9634c-2.0638-0.1527-3.6226-1.9342-3.5-4v-7c-0.2578-1.933,1.1001-3.709,3.0331-3.9669c1.933-0.2578,3.709,1.1001,3.9669,3.0331c0.0413,0.3099,0.0413,0.6239,0,0.9337v7C25.2842,42.0292,23.7254,43.8107,21.6616,43.9634z',
  'M28.724,50.1933c-2.0638-0.1527-3.6226-1.9342-3.5-4v-15c-0.2578-1.933,1.1001-3.709,3.0331-3.9669c1.933-0.2578,3.709,1.1001,3.9669,3.0331c0.0413,0.3099,0.0413,0.6239,0,0.9337v15C32.3466,48.2591,30.7878,50.0406,28.724,50.1933z',
  'M54.3862,37.9375L42.2667,7.68c-2.0167-4.6175-9.2042-1.7425-7.5148,2.7128l3.1856,9.0447L40.5,35.6042',
  'M46.6991,19.3468l3.2966-9.6649c0.9549-4.9474-6.5964-6.6514-7.729-2.0232',
  'M33.9375,54.375l9.9333-30.5202c0.9549-4.9474-3.1207-16.3312-11.6157,7.9577',
  'M18.6704,46.5v6.1723c1.1617,8.6001,8.6874,14.9847,17.5125,14.857c9.8346,0,18.2033-6.833,18.2033-16.878l-0.0011-0.001l-0.6684-11.129c-0.1659-2.228-2.037-3.9616-4.3095-3.993H39.2339c-2.1016-0.1226-3.914,1.4362-4.0694,3.5c0.1852,2.1099,1.8969,3.7781,4.045,3.942l1.0672,0.117c2.2249,0.242,4.045,1.342,4.045,2.442v2v0.44c-2.1907,0.4577-4.2188,1.4784-5.8772,2.958',
  'M43.4375,54.875L17.1667,46.9172L17.1667,39.9583L44.5938,39.7812Z'];
const FG_LINE = ['M21.6616,43.9634c-2.0638-0.1527-3.6226-1.9342-3.5-4v-7c-0.2578-1.933,1.1001-3.709,3.0331-3.9669c1.933-0.2578,3.709,1.1001,3.9669,3.0331c0.0413,0.3099,0.0413,0.6239,0,0.9337v7C25.2842,42.0292,23.7254,43.8107,21.6616,43.9634z',
  'M28.724,50.1933c-2.0638-0.1527-3.6226-1.9342-3.5-4v-15c-0.2578-1.933,1.1001-3.709,3.0331-3.9669c1.933-0.2578,3.709,1.1001,3.9669,3.0331c0.0413,0.3099,0.0413,0.6239,0,0.9337v15C32.3466,48.2591,30.7878,50.0406,28.724,50.1933z',
  'M37.9375,19.4375L34.9665,27.195',
  'M51.5391,32.0863L42.2667,7.68c-2.0167-4.6175-9.2042-1.7425-7.5148,2.7128l3.1856,9.0447l4.4316,12.533',
  'M46.6991,19.3468l3.2966-9.6649c0.9549-4.9474-6.5964-6.6514-7.729-2.0232',
  'M18.1302,47.0806c0,0-0.0905,4.1182,0,5.487c0.5722,8.6567,9.6883,15.0894,18.363,14.9617c9.667,0,17.893-6.833,17.893-16.878l-0.001-0.001l-0.657-11.129c-0.1631-2.228-2.0023-3.9616-4.236-3.993h-10c-2.0658-0.1226-3.8473,1.4362-4,3.5c0.1821,2.1099,1.8646,3.7781,3.976,3.942l1.049,0.117c2.187,0.242,3.976,1.342,3.976,2.442v2v0.44c-2.1534,0.4577-4.1469,1.4784-5.777,2.958'];
const FZ = { x: 1390, y: 520, r: 372 };
const ORB = [[-150, 'banknote'], [-108, 'coins'], [-66, 'building-2'], [-24, 'key-ap'], [20, 'piggy-bank'], [62, 'key-casa'], [108, 'house'], [154, 'sparkles']];
scene({
  id: 'fim', etapa: 'Fim', title: 'Agora é cruzar os dedos',
  html: `
    <h1 class="abs t-hero ttl" style="${S(116, 300, 900)};font-size:136px">Agora é<br>cruzar<br>os dedos.</h1>
    <p class="abs t-m dim2 sb" style="${S(124, 770, 760)}">Obrigado por ouvirem.</p>
    <div class="abs fz" style="${S(FZ.x - 300, FZ.y - 300, 600, 600)}">
      <div class="fz-disc"></div>
      <svg class="fz-f" viewBox="0 0 72 72">
        <g class="fz-hand">${FG_FILL.map((d) => `<path class="fz-fill" d="${d}"/>`).join('')}${FG_LINE.map((d) => `<path class="fz-line" d="${d}"/>`).join('')}</g>
      </svg>
      ${G.sparkles(46, [[8, 14, 1], [94, 18, 0.75], [90, 86, 0.9], [12, 84, 0.6]])}
    </div>
    ${ORB.map(([a, ic], i) => {
      const x = FZ.x + FZ.r * Math.cos((a * Math.PI) / 180), y = FZ.y + FZ.r * Math.sin((a * Math.PI) / 180);
      const inner = ic === 'key-ap' ? G.key('ap', 58) : ic === 'key-casa' ? G.key('casa', 66) : G.ic(ic, '', `width:58px;height:58px;stroke-width:1.5${ic === 'banknote' || ic === 'coins' || ic === 'piggy-bank' ? ';color:var(--green)' : ic === 'sparkles' ? ';color:#D9A21B' : ''}`);
      return `<div class="abs orb orb${i}" style="${S(x - 40, y - 40, 80, 80)};display:grid;place-items:center">${inner}</div>`;
    }).join('')}
    <div class="abs t-xs cred" style="${S(124, 1000, 760)}">ícone dos dedos cruzados: OpenMoji, CC BY-SA 4.0</div>
  `,
  build(B) {
    gsap.set('.fz-fill', { autoAlpha: 0 });
    B.enter((t) => {
      A.pop(t, '.fz-disc', 0, { from: 0.2, d: 0.9, ease: 'back.out(1.6)' });
      A.draw(t, '.fz-line', 0.35, { d: 1.2, st: 0.12 });
      t.to('.fz-fill', { autoAlpha: 1, duration: 0.6, ease: 'power1.out' }, 1.3);
      A.title(t, '.ttl', 0.5); A.lines(t, '.sb', 1.3); A.fade(t, '.cred', 1.8);
      A.pop(t, B.qa('.orb'), 1.4, { from: 0, st: 0.09, ease: 'back.out(2.2)' });
    }, ['E é isso. Agora é cruzar os dedos pro dia 9 passar sem lance, e no dia 14 a gente age rápido.', 'Obrigado por ouvirem. Alguma dúvida?']);
    // vida em volta: os ícones flutuam, a mão balança de leve e a chave da casa brilha
    B.ambient(() => {
      const tl = gsap.timeline();
      B.qa('.orb').forEach((o, i) => tl.to(o, { y: i % 2 ? 12 : -12, rotation: i % 2 ? -5 : 5, duration: 1.6 + (i % 3) * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1 }, i * 0.15));
      tl.fromTo(B.q('.fz-f'), { rotation: -2.5 }, { rotation: 2.5, transformOrigin: '50% 80%', duration: 1.3, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0);
      return tl;
    });
    shine(B);
  },
});
