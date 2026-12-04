// tpl-noticia-30s — "Python 3.14 chegou" (fonte: python.org)
const D = DUVIDA;
(function () {
  const sc = scene(0, 1, '#22d3ee');
  D.Q(sc, S0(0) + .05, S0(1), [['Notícia', 1], ['em', 0], ['30s.', 1]], 'notícia em 30s');
  D.Q(sc, S0(1) + .02, S1(1) + .5, [['Python', 0], ['3.14', 1], ['chegou.', 0]], 'notícia em 30s');
  const n = D.tagx(sc, 'NOVO', { left: '40px', top: '60px', borderColor: '#f43f8a', fontSize: '34px', padding: '12px 28px' });
  an(n, S0(1) - .1, 'pop', .45, 'ding');
  const p = D.dbox(sc, 'Python<small>3.14</small>', { left: '40px', top: '160px', width: '340px', borderColor: '#22d3ee' });
  an(p, S0(1) + .05, 'pop', .5);
})();
(function () {
  const sc = scene(2, 5, '#22d3ee');
  D.Q(sc, S0(2) + .05, S0(3), [['Outubro', 0], ['de', 0], ['2025.', 1]], 'notícia em 30s');
  D.Q(sc, S0(3) + .02, S0(4), [['Threads', 1], ['sem', 0], ['GIL,', 0], ['oficiais.', 0]]);
  D.Q(sc, S0(4) + .02, S0(5), [['Template', 0], ['strings,', 1], ['as', 0], ['t-strings.', 0]]);
  D.Q(sc, S0(5) + .02, S1(5) + .5, [['Erros', 0], ['mais', 0], ['claros.', 1]]);
  const c = D.codecard(sc, '<pre><span class="tk-p">•</span> threads sem GIL (oficial)\n<span class="tk-p">•</span> template strings (t-strings)\n<span class="tk-p">•</span> erros mais claros</pre>', { left: '40px', top: '40px', width: '640px' });
  an(c, S0(3) - .1, 'rise', .5);
  const src = D.tagx(sc, 'fonte: python.org', { left: '40px', top: '380px', fontSize: '22px', borderColor: '#22d3ee' });
  an(src, S0(2) + .1, 'pop', .4, 'tick');
})();
(function () {
  const sc = scene(6, 7, '#f43f8a');
  D.Q(sc, S0(6) + .05, S0(7), [['Fonte:', 0], ['python.org', 1]], 'notícia em 30s');
  D.Q(sc, S0(7) + .02, S1(7) + .5, [['Salva', 0], ['pra', 0], ['ler', 0], ['com', 0], ['calma.', 1]], 'notícia em 30s');
  const fin = D.dbox(sc, 'SALVOU?<small>python 3.14 · out/2025</small>', { left: '100px', top: '120px', width: '520px', borderColor: '#f43f8a' });
  an(fin, S0(6) + .2, 'pop', .5, 'ding');
})();
