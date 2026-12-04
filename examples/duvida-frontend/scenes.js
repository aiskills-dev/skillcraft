// duvida-frontend — "Front-end, back-end ou full stack?"
const D = DUVIDA;

// ---- SCENE 0: hook ----
(function () {
  const sc = scene(0, 1, '#22d3ee');
  D.Q(sc, S0(0) + .05, S0(1), [['Front-end,', 1], ['back-end', 1], ['ou', 0], ['full', 0], ['stack?', 1]]);
  D.Q(sc, S0(1) + .02, S1(1) + .5, [['O', 0], ['que', 0], ['cada', 0], ['um', 0], ['faz?', 1]], 'a dúvida');
  const t1 = D.dbox(sc, 'FRONT-END', { left: '30px', top: '130px', width: '210px', borderColor: '#22d3ee' });
  const t2 = D.dbox(sc, 'BACK-END', { left: '255px', top: '130px', width: '210px', borderColor: '#4ade80' });
  const t3 = D.dbox(sc, 'FULL STACK', { left: '480px', top: '130px', width: '210px', borderColor: '#f43f8a' });
  an(t1, WT(0, 'frontend') - .05, 'pop', .5); an(t2, WT(0, 'backend') - .05, 'pop', .5); an(t3, WT(0, 'full') - .05, 'pop', .5);
})();

// ---- SCENE 1: front-end ----
(function () {
  const sc = scene(2, 4, '#22d3ee');
  D.Q(sc, S0(2) + .05, S0(3), [['Front-end', 1], ['=', 0], ['o', 0], ['que', 0], ['você', 0], ['vê.', 1]]);
  D.Q(sc, S0(3) + .02, S0(4), [['Botões,', 0], ['cores,', 0], ['textos.', 1]]);
  D.Q(sc, S0(4) + .02, S1(4) + .5, [['HTML,', 1], ['CSS,', 1], ['JavaScript.', 1]]);
  const pg = mk(sc.stage, 'pg', '<i style="background:#111;height:30px;margin:16px 22px 0;width:55%"></i><i style="background:#22d3ee;height:12px;margin:10px 22px 0;width:75%"></i><i style="background:#f43f8a;height:44px;margin:14px 22px 0;width:38%"></i>', { left: '180px', top: '30px', width: '360px', height: '240px' });
  an(pg, WT(2, 've') - .1, 'rise', .55);
  const c1 = D.tagx(sc, 'HTML', { left: '60px', top: '330px', borderColor: '#f43f8a' });
  const c2 = D.tagx(sc, 'CSS', { left: '280px', top: '330px', borderColor: '#22d3ee' });
  const c3 = D.tagx(sc, 'JavaScript', { left: '470px', top: '330px', borderColor: '#facc15' });
  an(c1, WT(4, 'html') - .05, 'pop', .45); an(c2, WT(4, 'css') - .05, 'pop', .45); an(c3, WT(4, 'javascript') - .05, 'pop', .45);
})();

// ---- SCENE 2: back-end ----
(function () {
  const sc = scene(5, 7, '#4ade80');
  D.Q(sc, S0(5) + .05, S0(6), [['Back-end', 1], ['=', 0], ['por', 0], ['trás.', 1]]);
  D.Q(sc, S0(6) + .02, S0(7), [['Servidor', 1], ['+', 0], ['banco', 0], ['de', 0], ['dados.', 1]]);
  D.Q(sc, S0(7) + .02, S1(7) + .5, [['Python,', 0], ['Java,', 0], ['Node.', 1]]);
  const b1 = D.dbox(sc, 'SERVIDOR<small>regras de negócio</small>', { left: '60px', top: '60px', width: '270px', borderColor: '#4ade80' });
  const b2 = D.dbox(sc, 'BANCO<small>de dados</small>', { left: '400px', top: '60px', width: '260px', borderColor: '#facc15' });
  an(b1, WT(6, 'servidor') - .05, 'pop', .5); an(b2, WT(6, 'banco') - .05, 'pop', .5);
  const ar = D.arrow(sc, { left: '335px', top: '110px' });
  an(ar, WT(6, 'banco') + .2, 'fade', .3, 'tick');
  const langs = [['Python', WT(7, 'python')], ['Java', WT(7, 'java')], ['Node', WT(7, 'node')]];
  langs.forEach(([n, at], k) => {
    const c = D.tagx(sc, n, { left: (90 + k * 190) + 'px', top: '290px', borderColor: '#4ade80' });
    an(c, at - .05, 'pop', .45);
  });
})();

// ---- SCENE 3: exemplo da loja ----
(function () {
  const sc = scene(8, 9, '#f43f8a');
  D.Q(sc, S0(8) + .05, S0(9), [['Botão', 0], ['comprar', 1], ['=', 0], ['front.', 1]]);
  D.Q(sc, S0(9) + .02, S1(9) + .5, [['Cobrar', 1], ['=', 0], ['back.', 1]]);
  const pg = mk(sc.stage, 'pg', '<i style="background:#f43f8a;height:52px;margin:60px 90px 0;border-radius:14px;display:grid;place-items:center;color:#fff;font-weight:800;font-size:24px">COMPRAR</i>', { left: '180px', top: '30px', width: '360px', height: '180px' });
  an(pg, WT(8, 'botao') - .1, 'pop', .5);
  const ar = D.arrow(sc, { left: '330px', top: '230px', rotate: '90deg' });
  an(ar, WT(9, 'cobrar') - .1, 'fade', .3, 'tick');
  const b1 = D.dbox(sc, 'SERVIDOR<small>cobra o cartão</small>', { left: '40px', top: '290px', width: '300px', borderColor: '#4ade80' });
  const b2 = D.dbox(sc, 'BANCO<small>salva o pedido</small>', { left: '380px', top: '290px', width: '300px', borderColor: '#facc15' });
  an(b1, WT(9, 'cartao') - .05, 'pop', .5); an(b2, WT(9, 'pedido') - .05, 'pop', .5, 'ding');
})();

// ---- SCENE 4: full stack ----
(function () {
  const sc = scene(10, 11, '#a78bfa');
  D.Q(sc, S0(10) + .05, S0(11), [['Full', 0], ['stack', 1], ['=', 0], ['os', 0], ['dois', 0], ['lados.', 1]]);
  D.Q(sc, S0(11) + .02, S1(11) + .5, [['Conecta', 0], ['tudo.', 1]]);
  const b1 = D.dbox(sc, 'FRONT-END', { left: '30px', top: '80px', width: '220px', borderColor: '#22d3ee' });
  const b2 = D.dbox(sc, 'BACK-END', { left: '470px', top: '80px', width: '220px', borderColor: '#4ade80' });
  an(b1, S0(10) + .1, 'pop', .5); an(b2, S0(10) + .1, 'pop', .5);
  const fs = D.dbox(sc, 'FULL STACK<small>faz os dois lados</small>', { left: '255px', top: '70px', width: '210px', borderColor: '#a78bfa' });
  an(fs, WT(10, 'full') - .05, 'pop', .55, 'ding');
  const c = D.tagx(sc, 'conecta interface ↔ servidor', { left: '150px', top: '290px', fontSize: '24px', borderColor: '#a78bfa' });
  an(c, WT(11, 'conecta') - .05, 'pop', .45);
})();

// ---- SCENE 5: outro ----
(function () {
  const sc = scene(12, 12, '#22d3ee');
  D.Q(sc, S0(12) + .05, S1(12) + .6, [['Front,', 1], ['back', 1], ['ou', 0], ['full', 0], ['stack?', 1]], 'sua vez');
  const cb = D.dbox(sc, 'comenta aí<small>front, back ou full?</small>', { left: '180px', top: '110px', width: '360px', padding: '30px 22px', borderColor: '#22d3ee' });
  an(cb, WT(12, 'comenta') - .05, 'pop', .5, 'ding');
})();
