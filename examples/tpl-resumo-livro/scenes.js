// tpl-resumo-livro — "Código Limpo (Clean Code), Robert C. Martin, 2008"
const D = DUVIDA;
(function () {
  const sc = scene(0, 1, '#f43f8a');
  D.Q(sc, S0(0) + .05, S0(1), [['Resumo', 0], ['de', 0], ['livro', 1], ['em', 0], ['1', 0], ['minuto.', 0]], 'resumo de livro');
  D.Q(sc, S0(1) + .02, S1(1) + .5, [['Código', 1], ['Limpo,', 1], ['Robert', 0], ['C.', 0], ['Martin.', 0]], 'resumo de livro');
  const b = D.dbox(sc, 'CÓDIGO<br>LIMPO<small>robert c. martin</small>', { left: '160px', top: '60px', width: '400px', padding: '40px 0', borderColor: '#f43f8a', fontSize: '40px' });
  an(b, S0(1) - .1, 'pop', .55, 'ding');
})();
(function () {
  const sc = scene(2, 5, '#4ade80');
  D.Q(sc, S0(2) + .05, S1(5) + .4, [['Quatro', 0], ['ideias', 1], ['pra', 0], ['guardar.', 0]], 'resumo de livro');
  const itens = [['1', 'nomes que explicam', 2], ['2', 'funções pequenas', 3], ['3', 'código claro dispensa comentário', 4], ['4', 'testes, sempre', 5]];
  itens.forEach((it, k) => {
    const t = D.tagx(sc, it[0] + ' · ' + it[1], { left: '60px', top: (50 + k * 120) + 'px', fontSize: '26px', borderColor: ['#4ade80', '#22d3ee', '#facc15', '#f43f8a'][k] });
    an(t, WT(it[2], k === 3 ? 'testes' : 'ideia') - .1, 'slideR', .45, k === 3 ? 'ding' : 'tick');
  });
})();
(function () {
  const sc = scene(6, 7, '#a78bfa');
  D.Q(sc, S0(6) + .05, S0(7), [['De', 0], ['2008,', 1], ['e', 0], ['continua', 0], ['atual.', 1]], 'resumo de livro');
  D.Q(sc, S0(7) + .02, S1(7) + .5, [['Já', 0], ['leu?', 1], ['Comenta', 0], ['sua', 0], ['favorita.', 0]], 'resumo de livro');
  const fin = D.dbox(sc, 'CÓDIGO LIMPO<small>2008 · robert c. martin</small>', { left: '120px', top: '120px', width: '480px', borderColor: '#a78bfa', padding: '30px 0' });
  an(fin, S0(6) + .15, 'pop', .5, 'ding');
})();
