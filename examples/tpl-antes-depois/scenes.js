// tpl-antes-depois — "Seu projeto antes e depois de aprender Git"
const D = DUVIDA;
(function () {
  const sc = scene(0, 1, '#f43f8a');
  D.Q(sc, S0(0) + .05, S0(1), [['antes', 1], ['e', 0], ['depois', 1]], 'antes e depois');
  D.Q(sc, S0(1) + .02, S1(1) + .5, [['Olha', 0], ['a', 0], ['diferença.', 1]], 'antes e depois');
  const a = D.dbox(sc, 'ANTES<small>sem Git</small>', { left: '60px', top: '60px', width: '250px', borderColor: '#f43f8a' });
  const b = D.dbox(sc, 'DEPOIS<small>com Git</small>', { left: '410px', top: '60px', width: '250px', borderColor: '#4ade80' });
  an(a, S0(0) + .3, 'pop', .5); an(b, S0(0) + .45, 'pop', .5);
  const zip = D.codecard(sc, '<pre><span class="tk-n">projeto-final/</span>\n<span class="tk-n">projeto-final2/</span>\n<span class="tk-n">final-AGORA-VAI.zip</span></pre>', { left: '60px', top: '230px', width: '300px' });
  const log = D.codecard(sc, '<pre><span class="tk-p">* a3f9c1e</span> <span class="tk-d">login</span>\n<span class="tk-p">* 7b2d04a</span> <span class="tk-d">cadastro</span>\n<span class="tk-p">* 91e0f2c</span> <span class="tk-d">primeiro commit</span></pre>', { left: '380px', top: '230px', width: '320px' });
  an(zip, WT(0, 'antes') + .1, 'rise', .5); an(log, WT(0, 'depois') + .1, 'rise', .5, 'ding');
})();
(function () {
  const sc = scene(2, 4, '#f43f8a');
  D.Q(sc, S0(2) + .05, S0(3), [['Antes', 0], ['do', 0], ['Git:', 1]]);
  D.Q(sc, S0(3) + .02, S0(4), [['final.', 0], ['final', 0], ['2.', 1], ['final', 0], ['de', 0], ['verdade.', 1]]);
  D.Q(sc, S0(4) + .02, S1(4) + .5, [['Um', 0], ['zip', 1], ['atrás', 0], ['do', 0], ['outro.', 0]]);
  const pastas = ['pasta final', 'final 2', 'final de verdade'];
  pastas.forEach((p, k) => {
    const r = D.dbox(sc, `<span class="mono" style="font-family:JM">${p}</span>`, { left: (60 + k * 220) + 'px', top: '90px', width: '200px', padding: '20px 14px', fontSize: '22px' });
    an(r, WT(3, k === 0 ? 'final' : k === 1 ? 'dois' : 'verdade') - .1, 'pop', .45);
  });
  const z = D.tagx(sc, '🗜️ v3.zip, v4.zip, v5.zip...', { left: '60px', top: '250px', fontSize: '26px', borderColor: '#f43f8a' });
  an(z, WT(4, 'zip') - .05, 'pop', .45, 'tick');
})();
(function () {
  const sc = scene(5, 8, '#4ade80');
  D.Q(sc, S0(5) + .05, S0(6), [['Depois', 0], ['do', 0], ['Git:', 1]]);
  D.Q(sc, S0(6) + .02, S0(7), [['Cada', 0], ['mudança', 0], ['=', 0], ['commit.', 1]]);
  D.Q(sc, S0(7) + .02, S0(8), [['Mensagem,', 0], ['data', 0], ['e', 0], ['autor.', 1]]);
  D.Q(sc, S0(8) + .02, S1(8) + .5, [['Voltou', 0], ['atrás?', 0], ['É', 0], ['um', 0], ['comando.', 1]]);
  const log = D.codecard(sc, '<pre><span class="tk-p">* a3f9c1e</span> login social\n<span class="tk-p">* 7b2d04a</span> tela de cadastro\n<span class="tk-p">* 91e0f2c</span> primeiro commit</pre>', { left: '60px', top: '60px', width: '600px' });
  an(log, WT(6, 'commit') - .1, 'rise', .5);
  const undo = D.tagx(sc, 'git revert ✓ desfeito', { left: '60px', top: '330px', fontSize: '26px', borderColor: '#4ade80' });
  an(undo, WT(8, 'comando') - .05, 'pop', .45, 'ding');
})();
(function () {
  const sc = scene(9, 10, '#facc15');
  D.Q(sc, S0(9) + .05, S0(10), [['Git', 1], ['=', 0], ['memória', 1], ['do', 0], ['projeto.', 0]]);
  D.Q(sc, S0(10) + .02, S1(10) + .5, [['Começa', 0], ['hoje.', 1]]);
  const fin = D.dbox(sc, 'GIT<small>a memória do seu projeto</small>', { left: '150px', top: '90px', width: '420px', borderColor: '#facc15' });
  an(fin, S0(9) + .2, 'pop', .5, 'ding');
})();
