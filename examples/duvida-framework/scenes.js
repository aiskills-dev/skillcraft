// duvida-framework — "Framework ou biblioteca: qual a diferença?"
const D = DUVIDA;

// ---- SCENE 0: hook ----
(function () {
  const sc = scene(0, 1, '#22d3ee');
  D.Q(sc, S0(0) + .05, S0(1), [['Framework', 1], ['ou', 0], ['biblioteca?', 1]]);
  D.Q(sc, S0(1) + .02, S1(1) + .5, [['Qual', 0], ['a', 0], ['diferença?', 1]], 'a dúvida');
  const b1 = D.dbox(sc, 'FRAMEWORK', { left: '60px', top: '120px', width: '250px', borderColor: '#f43f8a' });
  const b2 = D.dbox(sc, 'BIBLIOTECA', { left: '410px', top: '120px', width: '250px', borderColor: '#22d3ee' });
  an(b1, WT(0, 'framework') - .05, 'pop', .5); an(b2, WT(0, 'biblioteca') - .05, 'pop', .5);
  const vs = mk(sc.stage, 'bigq', 'VS', { left: '300px', top: '120px', fontSize: '90px', color: '#facc15' });
  an(vs, WT(1, 'confundir') - .05, 'pop', .5, 'ding');
})();

// ---- SCENE 1: ponto em comum ----
(function () {
  const sc = scene(2, 3, '#facc15');
  D.Q(sc, S0(2) + .05, S0(3), [['Código', 0], ['pronto.', 1]]);
  D.Q(sc, S0(3) + .02, S1(3) + .5, [['Quem', 0], ['manda', 1], ['no', 0], ['fluxo?', 0]]);
  const c1 = D.tagx(sc, '✓ código pronto', { left: '60px', top: '80px', borderColor: '#4ade80' });
  const c2 = D.tagx(sc, '✓ escrito por outra pessoa', { left: '60px', top: '180px', borderColor: '#4ade80' });
  an(c1, WT(2, 'prontos') - .05, 'pop', .45); an(c2, WT(2, 'pessoa') - .05, 'pop', .45);
  const q = mk(sc.stage, 'bigq', 'quem manda?', { left: '60px', top: '330px', fontSize: '74px' });
  an(q, WT(3, 'manda') - .05, 'pop', .55);
})();

// ---- SCENE 2: biblioteca ----
(function () {
  const sc = scene(4, 6, '#4ade80');
  D.Q(sc, S0(4) + .05, S0(5), [['Biblioteca', 1]], 'definição');
  D.Q(sc, S0(5) + .02, S0(6), [['Você', 0], ['chama.', 1]], 'definição');
  D.Q(sc, S0(6) + .02, S1(6) + .5, [['Você', 0], ['pede.', 0], ['Ela', 0], ['busca.', 1]], 'exemplo');
  const b = D.dbox(sc, 'BIBLIOTECA<small>caixa de ferramentas</small>', { left: '60px', top: '40px', width: '330px', borderColor: '#4ade80' });
  an(b, WT(4, 'caixa') - .05, 'pop', .5);
  const r = D.tagx(sc, '✓ devolve o resultado', { left: '60px', top: '210px', fontSize: '24px', borderColor: '#4ade80' });
  an(r, WT(5, 'resultado') - .05, 'pop', .45);
  const cd = D.codecard(sc, '<pre><span id="l1"></span><span class="caret"></span></pre>', { left: '60px', top: '300px', width: '600px' });
  an(cd, WT(6, 'axios') - .6, 'rise', .5);
  D.typeFx(cd.querySelector('#l1'), 'const r = await axios.get("/api/user")', WT(6, 'axios') - .1, 18);
})();

// ---- SCENE 3: framework ----
(function () {
  const sc = scene(7, 9, '#f43f8a');
  D.Q(sc, S0(7) + .05, S0(8), [['Framework', 1]], 'definição');
  D.Q(sc, S0(8) + .02, S0(9), [['Ele', 0], ['chama', 1], ['você.', 0]], 'definição');
  D.Q(sc, S0(9) + .02, S1(9) + .5, [['Inversão', 1], ['de', 0], ['controle.', 1]], 'tem nome');
  const b = D.dbox(sc, 'FRAMEWORK<small>a planta da casa</small>', { left: '60px', top: '40px', width: '330px', borderColor: '#f43f8a' });
  an(b, WT(7, 'planta') - .05, 'pop', .5);
  const b2 = D.dbox(sc, 'SEU CÓDIGO<small>ele te chama</small>', { left: '60px', top: '210px', width: '330px', borderColor: '#22d3ee' });
  an(b2, WT(8, 'chama') - .05, 'pop', .5);
  const ar = D.arrow(sc, { left: '200px', top: '150px', rotate: '90deg' });
  an(ar, WT(8, 'chama') + .2, 'fade', .3, 'tick');
  const inv = mk(sc.stage, 'bigq', 'inversão de controle', { left: '60px', top: '400px', fontSize: '58px', color: '#facc15' });
  an(inv, WT(9, 'inversao') - .05, 'pop', .55, 'ding');
})();

// ---- SCENE 4: react ----
(function () {
  const sc = scene(10, 11, '#a78bfa');
  D.Q(sc, S0(10) + .05, S0(11), [['E', 0], ['o', 0], ['React?', 1]]);
  D.Q(sc, S0(11) + .02, S1(11) + .5, [['Biblioteca', 1], ['ou', 0], ['framework?', 1]]);
  const b = D.dbox(sc, 'REACT<small>biblioteca de interface</small>', { left: '60px', top: '60px', width: '300px', borderColor: '#22d3ee' });
  an(b, WT(10, 'react') - .05, 'pop', .5);
  const c = D.tagx(sc, 'usado como framework', { left: '60px', top: '240px', borderColor: '#a78bfa' });
  an(c, WT(11, 'framework') - .05, 'pop', .45);
})();

// ---- SCENE 5: resumo / outro ----
(function () {
  const sc = scene(12, 13, '#22d3ee');
  D.Q(sc, S0(12) + .05, S0(13), [['Resumo:', 0], ['quem', 0], ['chama', 1], ['quem?', 0]]);
  D.Q(sc, S0(13) + .02, S1(13) + .6, [['Qual', 0], ['você', 0], ['usa', 0], ['mais?', 1]], 'sua vez');
  const b1 = D.dbox(sc, 'BIBLIOTECA<small>você chama ela</small>', { left: '40px', top: '60px', width: '300px', borderColor: '#22d3ee' });
  const b2 = D.dbox(sc, 'FRAMEWORK<small>ele chama você</small>', { left: '380px', top: '60px', width: '300px', borderColor: '#f43f8a' });
  an(b1, WT(12, 'biblioteca') - .05, 'pop', .5); an(b2, WT(12, 'framework') - .05, 'pop', .5);
  const cb = D.dbox(sc, 'comenta aí<small>sua dúvida de dev</small>', { left: '180px', top: '280px', width: '360px', padding: '30px 22px', borderColor: '#22d3ee' });
  an(cb, WT(13, 'comenta') - .05, 'pop', .5, 'ding');
})();
