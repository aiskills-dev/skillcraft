// tpl-top-5 — "Top 5 comandos do Git"
const D = DUVIDA;
(function () {
  const sc = scene(0, 1, '#4ade80');
  D.Q(sc, S0(0) + .05, S0(1), [['Top', 0], ['5', 1], ['comandos', 0], ['do', 0], ['Git', 1]], 'top 5');
  D.Q(sc, S0(1) + .02, S1(1) + .5, [['Salva', 0], ['esse', 0], ['vídeo.', 1]], 'top 5');
  const itens = [['5', 'git status', 'o que mudou'], ['4', 'git add', 'prepara'], ['3', 'git commit', 'a foto'], ['2', 'git pull', 'baixa'], ['1', 'git push', 'envia']];
  itens.forEach((it, k) => {
    const r = D.dbox(sc, `<span style="color:#4ade80;margin-right:14px;font-weight:800">${it[0]}</span><span class="mono" style="font-family:JM">${it[1]}</span><small>${it[2]}</small>`, { left: '60px', top: (40 + k * 106) + 'px', width: '600px', textAlign: 'left', fontSize: '27px', padding: '14px 24px' });
    an(r, S0(0) + .3 + k * .18, 'slideR', .4);
  });
})();
(function () {
  const sc = scene(2, 6, '#4ade80');
  D.Q(sc, S0(2) + .05, S1(6) + .4, [['Do', 0], ['cinco', 0], ['ao', 0], ['um.', 1]], 'top 5');
  const itens = [['5', 'git status', 'mostra o que mudou', 2], ['4', 'git add', 'prepara as mudanças', 3], ['3', 'git commit', 'salva a foto', 4], ['2', 'git pull', 'baixa do time', 5], ['1', 'git push', 'envia pro GitHub', 6]];
  itens.forEach((it, k) => {
    const r = D.dbox(sc, `<span style="color:#4ade80;margin-right:14px;font-weight:800">${it[0]}</span><span class="mono" style="font-family:JM">${it[1]}</span><small>${it[2]}</small>`, { left: '60px', top: (30 + k * 106) + 'px', width: '600px', textAlign: 'left', fontSize: '27px', padding: '14px 24px' });
    an(r, WT(it[3], 'numero') - .1, 'slideR', .45, k === 4 ? 'ding' : 'tick');
  });
})();
(function () {
  const sc = scene(7, 9, '#facc15');
  D.Q(sc, S0(7) + .05, S0(8), [['Esses', 0], ['cinco', 1], ['resolvem', 0], ['o', 0], ['dia', 0], ['a', 0], ['dia.', 0]]);
  D.Q(sc, S0(8) + .02, S0(9), [['O', 0], ['resto', 0], ['você', 0], ['consulta.', 1]]);
  D.Q(sc, S0(9) + .02, S1(9) + .5, [['Segue', 0], ['pra', 0], ['mais.', 1]]);
  const fin = D.dbox(sc, 'TOP 5 ✓<small>git status · add · commit · pull · push</small>', { left: '60px', top: '120px', width: '600px', borderColor: '#facc15' });
  an(fin, S0(7) + .2, 'pop', .5, 'ding');
})();
