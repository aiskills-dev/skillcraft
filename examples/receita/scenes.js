// Receita / RTC: sentence indexes 0..10
const LIME = '#c8f542';
function chip(parent, txt, st, bg, col) { return mk(parent, 'sticker', txt, Object.assign({ background: bg || '#fff', color: col || '#0a0a0a', position: 'absolute', fontSize: '26px', padding: '8px 18px', borderRadius: '999px', border: '2.5px solid #0a0a0a' }, st)); }
const pill = (sc, n, i) => { const p = mk(sc.stage, 'bignum', 'PROJETO ' + n + ' / 4', { left: '40px', top: '10px', background: '#facc15' }); an(p, S0(i) + .1, 'pop', .5); };
const shotbox = (sc, src, at, top, h) => { const s = mk(sc.stage, 'shot', `<img src="${src}" style="width:100%;height:100%;object-fit:cover;object-position:top">`, { left: '40px', top: top + 'px', width: '640px', height: h + 'px' }); an(s, at, 'rise', .6, 'whoosh'); return s; };
// A hook
(function () {
  const sc = scene(0, 0, '#22d3ee');
  beat(sc, S0(0) + .05, S1(0) + .4, 'reforma tributária', [['CBS', 1], ['e', 0], ['IBS', 1], ['na', 0], ['rotina.', 0]]);
  [['CBS', '#facc15', 60, 80], ['IBS', '#22d3ee', 270, 150], ['IS', '#f43f8a', 130, 260]].forEach(([t, c, x, y], k) => { const b = card(sc.stage, '', `<div class="mono" style="font-size:64px;font-weight:800">${t}</div>`, { left: x + 'px', top: y + 'px', width: '220px', background: c }); an(b, S0(0) + .4 + k * .5, 'pop', .5, 'pop'); });
  const l = chip(sc.stage, 'LC 214/2025', { left: '220px', top: '420px' }, LIME); an(l, WT(0, 'reforma') + .3, 'pop', .45, 'ding');
})();
// B intro
(function () {
  const sc = scene(1, 2, '#22d3ee');
  beat(sc, S0(1) + .05, S1(1) + .3, 'família', [['4', 1], ['projetos', 0], ['open', 1], ['source.', 1]]);
  beat(sc, S0(2) + .02, S1(2) + .3, 'atenção', [['Independentes.', 1], ['Sem', 0], ['vínculo.', 1]]);
  [['API + SDK', 60, 70], ['Copiloto MCP', 250, 70], ['Auditor em lote', 60, 190], ['Simulador web', 250, 190]].forEach(([t, x, y], k) => { const c = card(sc.stage, '', `<b style="font:800 26px Plus Jakarta Sans,sans-serif">${t}</b>`, { left: x + 'px', top: y + 'px', width: '210px', background: '#fff' }); an(c, S0(1) + .5 + k * .5, 'pop', .45, 'pop'); });
  const w = chip(sc.stage, 'sem vínculo com a Receita Federal', { left: '70px', top: '380px', fontSize: '24px' }, '#facc15'); an(w, S0(2) + .4, 'pop', .5, 'ding');
})();
const proj = (a, b, n, kick, words, img, name) => {
  const sc = scene(a, b, '#f43f8a');
  beat(sc, S0(a) + .05, S1(b) + .4, kick, words);
  pill(sc, n, a);
  shotbox(sc, img, S0(a) + .2, 110, 400);
  const s = chip(sc.stage, name, { left: '150px', top: '535px' }, LIME); an(s, S0(a) + .9, 'pop', .45, 'pop');
};
proj(3, 3, 1, 'um', [['API', 1], ['e', 0], ['SDK.', 1]], 'l1.png', 'Python + TypeScript');
proj(4, 4, 2, 'dois', [['Copiloto', 1], ['de', 0], ['IA.', 1]], 'l2.png', 'via MCP, sem chutar');
proj(5, 5, 3, 'três', [['Auditor', 1], ['em', 0], ['lote.', 1]], 'l3.png', 'XML de nota fiscal');
proj(6, 6, 4, 'quatro', [['Simulador', 1], ['web.', 1]], 'l4.png', 'compara os regimes');
// G lei + aviso
(function () {
  const sc = scene(7, 8, '#facc15');
  beat(sc, S0(7) + .05, S1(7) + .2, 'base legal', [['LC', 1], ['214', 1], ['de', 0], ['2025.', 0]]);
  beat(sc, S0(8) + .02, S1(8) + .4, 'importante', [['Não', 1], ['é', 0], ['consultoria.', 1]]);
  const c = card(sc.stage, '', `<div class="mono" style="font-size:44px;font-weight:800">LC 214/2025</div><div style="font:600 26px Plus Jakarta Sans,sans-serif;margin-top:10px">CBS · IBS · Imposto Seletivo</div>`, { left: '90px', top: '90px', width: '540px', background: '#fff' }); an(c, S0(7) + .3, 'pop', .5, 'whoosh');
  const w = card(sc.stage, '', `<b style="font:800 28px Plus Jakarta Sans,sans-serif">Confira com um contador</b><div style="font:600 22px Plus Jakarta Sans,sans-serif;margin-top:6px">apoio ao cálculo, não consultoria tributária</div>`, { left: '90px', top: '300px', width: '540px', background: LIME }); an(w, S0(8) + .4, 'pop', .5, 'ding');
})();
// H outro
(function () {
  const sc = scene(9, 10, '#22d3ee');
  beat(sc, S0(9) + .05, S1(9) + .2, 'licença', [['Tudo', 0], ['MIT.', 1]]);
  beat(sc, S0(10) + .02, S1(10) + .6, 'rtc', [['Calculadora', 0], ['RTC', 1], ['no', 0], ['GitHub.', 1]]);
  shotbox(sc, 'l4.png', S0(9) + .1, 10, 360);
  const src = mk(sc.stage, 'srcpill', 'github.com/marlon-agents · 4 repos rtc', { left: '60px', top: '395px', fontSize: '24px' }); an(src, S0(9) + .5, 'rise', .45, 'tick');
  const st1 = mk(sc.stage, 'sticker', 'MIT', { left: '500px', top: '-24px', background: '#4ade80', rotate: '6deg' }); an(st1, WT(9, 'MIT') - .05, 'pop', .45, 'pop');
  const st2 = mk(sc.stage, 'sticker', 'GRÁTIS', { left: '30px', top: '455px', background: '#facc15', rotate: '-5deg' }); an(st2, WT(10, 'Procure') + .1, 'pop', .45, 'pop');
})();
