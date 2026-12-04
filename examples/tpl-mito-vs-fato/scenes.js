// tpl-mito-vs-fato — "Java e JavaScript são a mesma coisa?"
const D = DUVIDA;
(function () {
  const sc = scene(0, 1, '#facc15');
  D.Q(sc, S0(0) + .05, S0(1), [['Mito', 1], ['ou', 0], ['fato?', 1]], 'mito vs fato');
  D.Q(sc, S0(1) + .02, S1(1) + .5, [['Java', 1], ['e', 0], ['JavaScript:', 0], ['a', 0], ['mesma', 0], ['coisa?', 1]], 'mito vs fato');
  const m = D.dbox(sc, 'MITO ✕', { left: '60px', top: '120px', width: '280px', borderColor: '#f43f8a', padding: '30px 0' });
  const f = D.dbox(sc, 'FATO ✓', { left: '400px', top: '120px', width: '280px', borderColor: '#4ade80', padding: '30px 0' });
  an(m, S0(0) + .2, 'pop', .45); an(f, S0(0) + .35, 'pop', .45);
})();
(function () {
  const sc = scene(2, 2, '#f43f8a');
  D.Q(sc, S0(2) + .05, S1(2) + .5, [['Mito.', 1], ['Não', 0], ['têm', 0], ['parentesco.', 0]], 'mito vs fato');
  const m = D.dbox(sc, 'MITO ✕<small>"java = javascript"</small>', { left: '60px', top: '90px', width: '600px', borderColor: '#f43f8a', padding: '34px 0' });
  an(m, S0(2) + .1, 'pop', .5, 'ding');
})();
(function () {
  const sc = scene(3, 5, '#4ade80');
  D.Q(sc, S0(3) + .05, S0(4), [['Fato:', 1], ['linguagens', 0], ['diferentes.', 1]], 'mito vs fato');
  D.Q(sc, S0(4) + .02, S0(5), [['Java:', 1], ['servidor', 0], ['e', 0], ['Android.', 0]]);
  D.Q(sc, S0(5) + .02, S1(5) + .5, [['JavaScript:', 1], ['nasceu', 0], ['no', 0], ['navegador.', 0]]);
  const j = D.dbox(sc, 'JAVA<small>servidor · android</small>', { left: '60px', top: '60px', width: '280px', borderColor: '#f43f8a' });
  const js = D.dbox(sc, 'JAVASCRIPT<small>o navegador</small>', { left: '400px', top: '60px', width: '280px', borderColor: '#facc15' });
  an(j, WT(4, 'java') - .1, 'pop', .45); an(js, WT(5, 'javascript') - .1, 'pop', .45);
  const vs = mk(sc.stage, 'bigq', '≠', { left: '330px', top: '110px', fontSize: '90px', color: '#4ade80' });
  an(vs, S0(4) + .3, 'pop', .4);
  const tag = D.tagx(sc, 'linguagens diferentes ✓', { left: '180px', top: '330px', fontSize: '26px', borderColor: '#4ade80' });
  an(tag, S0(5) + .2, 'pop', .4, 'tick');
})();
(function () {
  const sc = scene(6, 7, '#a78bfa');
  D.Q(sc, S0(6) + .05, S0(7), [['O', 0], ['nome?', 0], ['Marketing', 1], ['de', 0], ['1995.', 0]], 'mito vs fato');
  D.Q(sc, S0(7) + .02, S1(7) + .5, [['Java', 0], ['em', 0], ['alta,', 1], ['e', 0], ['a', 0], ['Netscape', 0], ['embarcou.', 1]], 'mito vs fato');
  const t = D.dbox(sc, '1995<small>netscape · marketing</small>', { left: '120px', top: '90px', width: '480px', borderColor: '#a78bfa', padding: '34px 0' });
  an(t, S0(6) + .1, 'pop', .5);
})();
(function () {
  const sc = scene(8, 8, '#facc15');
  D.Q(sc, S0(8) + .05, S1(8) + .5, [['Java', 1], ['é', 0], ['Java.', 0], ['JavaScript', 1], ['é', 0], ['JavaScript.', 0]], 'mito vs fato');
  const fin = D.dbox(sc, 'FATO ✓<small>não são parentes</small>', { left: '120px', top: '120px', width: '480px', borderColor: '#4ade80', padding: '34px 0' });
  an(fin, S0(8) + .1, 'pop', .5, 'ding');
})();
