// tpl-passo-a-passo — "Seu primeiro commit em 4 passos"
const D = DUVIDA;
(function () {
  const sc = scene(0, 1, '#a78bfa');
  D.Q(sc, S0(0) + .05, S0(1), [['Primeiro', 0], ['commit', 1], ['em', 0], ['4', 1], ['passos.', 0]], 'passo a passo');
  D.Q(sc, S0(1) + .02, S1(1) + .5, [['Bora', 0], ['pro', 0], ['teclado.', 1]], 'passo a passo');
  ['1', '2', '3', '4'].forEach((n, k) => {
    const b = D.dbox(sc, `<span style="font-weight:800;font-size:44px">${n}</span>`, { left: (60 + k * 165) + 'px', top: '120px', width: '130px', padding: '26px 0', borderColor: '#a78bfa' });
    an(b, S0(0) + .3 + k * .15, 'pop', .4);
  });
})();
function passo(i0, num, cmd, legenda, cor) {
  const sc = scene(i0, i0, cor);
  D.Q(sc, S0(i0) + .05, S1(i0) + .5, [['Passo', 0], [num, 1]], 'passo a passo');
  const b = D.dbox(sc, `<span style="font-weight:800;font-size:60px">${num}</span>`, { left: '40px', top: '30px', width: '110px', padding: '20px 0', borderColor: cor });
  an(b, S0(i0) + .05, 'pop', .4);
  const c = D.codecard(sc, '<pre><span id="t' + i0 + '"></span><span class="caret"></span></pre>', { left: '40px', top: '200px', width: '640px' });
  an(c, S0(i0) + .2, 'rise', .4);
  D.typeFx(c.querySelector('#t' + i0), cmd, S0(i0) + .5, 14);
  const ok = D.tagx(sc, '✓ ' + legenda, { left: '40px', top: '400px', fontSize: '26px', borderColor: '#4ade80' });
  an(ok, S1(i0) - .4, 'pop', .4, 'tick');
}
passo(2, '1', '$ git init', 'repositório criado', '#a78bfa');
passo(3, '2', '$ git add .', 'arquivos escolhidos', '#22d3ee');
passo(4, '3', '$ git commit -m "v1"', 'foto salva', '#f43f8a');
passo(5, '4', '$ git push', 'tudo no GitHub', '#4ade80');
(function () {
  const sc = scene(6, 7, '#facc15');
  D.Q(sc, S0(6) + .05, S0(7), [['Quatro', 0], ['comandos.', 1]]);
  D.Q(sc, S0(7) + .02, S1(7) + .5, [['Projeto', 0], ['no', 0], ['ar,', 1], ['com', 0], ['histórico.', 1]]);
  const fin = D.dbox(sc, 'FEITO ✓<small>init · add · commit · push</small>', { left: '90px', top: '120px', width: '540px', borderColor: '#facc15' });
  an(fin, S0(6) + .2, 'pop', .5, 'ding');
})();
