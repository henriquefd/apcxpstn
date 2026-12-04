// Lê as cenas (e1, e3, e2, e4, fim) sem navegador e imprime o roteiro: folhas, passos e falas.
// Tudo que é desenho/animação vira "nada" (proxy); só os rótulos e as falas importam aqui.
const fs = require('fs'), path = require('path'), vm = require('vm');

const nothing = new Proxy(function () {}, {
  get: (t, k) => (k === Symbol.toPrimitive ? () => '' : k === 'length' ? 0 : nothing),
  apply: () => nothing, construct: () => nothing, set: () => true,
});
const scenes = [];
const ctx = {
  console, Math, String, Number, Array, Object, JSON, parseInt, parseFloat, isNaN,
  scene: (def) => scenes.push(def), gsap: nothing, A: nothing, G: nothing, SplitText: nothing,
  LEIS: {}, lei: () => '', $$: () => [], fmtBR: (v) => String(v), DECK: nothing, document: nothing, CustomEase: nothing,
};
// qualquer outro nome global (box, HUD, CUR...) também vira "nada"
const g = new Proxy(ctx, { has: () => true, get: (t, k) => (k in t ? t[k] : k === Symbol.unscopables ? undefined : nothing) });
ctx.window = g;
vm.createContext(ctx);
const wrap = (src) => `with (__g) {
${src}
}`;
ctx.__g = g;
for (const f of ['e1', 'e3', 'e2', 'e4', 'fim']) vm.runInContext(wrap(fs.readFileSync(path.join(__dirname, 'js', f + '.js'), 'utf8')), ctx, { filename: f + '.js' });

const out = [];
let k = 0;
scenes.forEach((sc, i) => {
  const beats = [];
  const B = {
    el: nothing, in: nothing, fix: nothing, idx: i, q: () => nothing, qa: () => [],
    enter: (fn, notes) => { beats.unshift({ label: null, notes }); return B; },
    beat: (label, fn, notes) => { beats.push({ label, notes }); return B; },
    ambient: () => B, retitle: () => {},
  };
  if (sc.build) sc.build(B);
  if (!beats.length || beats[0].label !== null) beats.unshift({ label: null, notes: null });
  out.push('', `FOLHA ${String(i + 1).padStart(2, '0')} — ${sc.etapa === 'Início' || sc.etapa === 'Fim' ? sc.etapa : 'Etapa ' + sc.etapa}: ${sc.title}`, '-'.repeat(72));
  let n = 0;
  beats.forEach((b) => {
    if (b.label == null) out.push(`Ao chegar na folha (passo #${k}):`);
    else out.push(`Scroll ${++n} (#${k}): ${b.label}`);
    (b.notes || []).forEach((t) => out.push('   • ' + t));
    k++;
  });
});
process.stdout.write(out.join('\n'));
