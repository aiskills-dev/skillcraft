// voxcraft: 8 scenes (sentence indexes 0..13)
const LIME = '#c8f542';
function chip(parent, txt, st, bg, col) { return mk(parent, 'sticker', txt, Object.assign({ background: bg || '#fff', color: col || '#0a0a0a', position: 'absolute', fontSize: '26px', padding: '8px 18px', borderRadius: '999px', border: '2.5px solid #0a0a0a' }, st)); }
const pill = (sc, n, i) => { const p = mk(sc.stage, 'bignum', 'PASSO ' + n + ' / 4', { left: '40px', top: '10px', background: '#facc15' }); an(p, S0(i) + .1, 'pop', .5); };
// A hook
(function () {
  const sc = scene(0, 0, '#22d3ee');
  beat(sc, S0(0) + .05, S1(0) + .4, 'mini aula', [['Cada', 0], ['personagem', 1], ['com', 0], ['a', 0], ['sua', 0], ['voz.', 1]]);
  const names = [['Ana', '#f43f8a', 40], ['Rui', '#22d3ee', 270], ['Narrador', '#facc15', 400]];
  names.forEach(([n, c, x], k) => { const b = card(sc.stage, '', `<div style="font:700 30px Plus Jakarta Sans,sans-serif;color:#0a0a0a">${n}</div><div class="wv" style="display:flex;gap:5px;align-items:end;height:70px;margin-top:10px">${'<i style="width:8px;border-radius:4px;background:' + c + '"></i>'.repeat(7)}</div>`, { left: (40 + k * 215) + 'px', top: (60 + k * 90) + 'px', width: '200px', background: '#fff' }); an(b, S0(0) + .3 + k * .35, 'pop', .5); b.querySelectorAll('i').forEach((q, j) => TICKS.push(t => { q.style.height = (14 + 56 * Math.abs(Math.sin(t * 3 + j + k))) + 'px'; })); });
})();
// B intro
(function () {
  const sc = scene(1, 2, '#22d3ee');
  beat(sc, S0(1) + .05, S1(1) + .3, 'conheça', [['Esse', 0], ['é', 0], ['o', 0], ['voxcraft.', 1]]);
  beat(sc, S0(2) + .02, S1(2) + .3, 'em uma frase', [['Leitor', 0], ['de', 0], ['roteiros', 1], ['em', 0], ['voz', 1], ['alta.', 0]]);
  const w = card(sc.stage, '', `<div class="mono" style="font-size:44px;font-weight:800">voxcraft</div><div style="font:600 26px Plus Jakarta Sans,sans-serif;margin-top:8px">texto  →  vozes</div>`, { left: '110px', top: '70px', width: '500px', background: '#fff' });
  an(w, S0(1) + .3, 'pop', .6, 'whoosh');
  [['grátis', '#4ade80', 60, 330], ['open source', LIME, 250, 390], ['sem conta', '#facc15', 120, 450]].forEach(([t, c, x, y], k) => { const s = chip(sc.stage, t, { left: x + 'px', top: y + 'px' }, c); an(s, WT(2, ['Um', 'leitor'][0]) + .5 + k * .7, 'pop', .45, 'pop'); });
})();
// C passo 1
(function () {
  const sc = scene(3, 3, '#22d3ee');
  beat(sc, S0(3) + .05, S1(3) + .4, 'passo um', [['Cole', 1], ['o', 0], ['seu', 0], ['capítulo.', 0]]);
  pill(sc, 1, 3);
  const box = card(sc.stage, '', `<div style="font:600 24px Plus Jakarta Sans,sans-serif;line-height:1.5;text-align:left"><span id="vt"></span><span style="border-left:3px solid #0a0a0a"> </span></div>`, { left: '60px', top: '100px', width: '600px', height: '250px', background: '#fff' });
  an(box, S0(3) + .2, 'rise', .5, 'whoosh');
  const txt = '— Cadê a chave? — perguntou Ana.\nRui olhou pela janela. A chuva não parava.';
  TICKS.push(t => { const n = Math.floor(clamp((t - S0(3) - .5) / 3) * txt.length); document.getElementById('vt').innerHTML = txt.slice(0, n).replace(/\n/g, '<br>'); });
  [['texto', 60], ['.txt', 240], ['link', 400]].forEach(([t, x], k) => { const s = chip(sc.stage, t, { left: x + 'px', top: '400px' }, '#fff'); an(s, WT(3, 'Pode') + .3 + k * .45, 'pop', .4, 'pop'); });
})();
// D passo 2
(function () {
  const sc = scene(4, 5, '#f43f8a');
  beat(sc, S0(4) + .05, S1(4) + .2, 'passo dois', [['Ele', 0], ['separa', 1], ['quem', 0], ['fala.', 1]]);
  beat(sc, S0(5) + .02, S1(5) + .4, 'você revisa', [['Corrija', 1], ['cada', 0], ['linha.', 0]]);
  pill(sc, 2, 4);
  const rows = [['Narrador', '#facc15', 'Rui olhou pela janela.'], ['Ana', '#f43f8a', '— Cadê a chave?'], ['???', '#e5e7eb', 'Ninguém sabe.']];
  rows.forEach(([n, c, l], k) => { const r = card(sc.stage, '', `<span style="background:${c};border:2.5px solid #0a0a0a;border-radius:999px;padding:4px 16px;font:800 24px Plus Jakarta Sans,sans-serif;margin-right:14px">${n}</span><span style="font:600 24px Plus Jakarta Sans,sans-serif">${l}</span>`, { left: '40px', top: (90 + k * 100) + 'px', width: '640px', background: '#fff', textAlign: 'left' }); an(r, S0(4) + .5 + k * .6, 'slideL', .5, 'tick'); if (k === 2) TICKS.push(t => { const on = t > S0(5) + .6; r.firstChild.textContent = on ? 'Rui' : '???'; r.firstChild.style.background = on ? '#22d3ee' : '#e5e7eb'; r.lastChild.textContent = on ? '— Não sei.' : 'Quem diz isso?'; }); });
})();
// E passo 3
(function () {
  const sc = scene(6, 7, '#22d3ee');
  beat(sc, S0(6) + .05, S1(6) + .2, 'passo três', [['Uma', 0], ['voz', 1], ['para', 0], ['cada', 0], ['um.', 1]]);
  beat(sc, S0(7) + .02, S1(7) + .4, 'ajuste fino', [['Ritmo,', 1], ['tom', 1], ['e', 0], ['emoção.', 1]]);
  pill(sc, 3, 6);
  [['Ana', '#f43f8a', 'Francisca'], ['Rui', '#22d3ee', 'Antônio'], ['Narrador', '#facc15', 'Thalita']].forEach(([n, c, v], k) => { const r = card(sc.stage, '', `<b style="font:800 28px Plus Jakarta Sans,sans-serif">${n}</b><span class="mono" style="float:right;font-size:24px">${v}</span>`, { left: '60px', top: (90 + k * 90) + 'px', width: '600px', background: '#fff', borderLeft: '14px solid ' + c }); an(r, S0(6) + .4 + k * .5, 'slideR', .5, 'tick'); });
  ['ritmo', 'tom'].forEach((l, k) => { const s = card(sc.stage, '', `<div style="font:700 22px Plus Jakarta Sans,sans-serif;text-align:left">${l}</div><div style="height:10px;border-radius:5px;background:#e5e7eb;margin-top:10px"><i class="sl${k}" style="display:block;height:10px;border-radius:5px;background:#0a0a0a;width:30%"></i></div>`, { left: (60 + k * 310) + 'px', top: '380px', width: '280px', background: '#fff' }); an(s, S0(7) + .3, 'pop', .45); TICKS.push(t => { s.querySelector('i').style.width = (30 + 55 * eio((t - S0(7) - .8 - k * .5) / 1.2)) + '%'; }); });
  ['neutra', 'alegre', 'triste', 'sussurrada'].forEach((e, k) => { const s = chip(sc.stage, e, { left: (30 + k * 170) + 'px', top: '490px', fontSize: '22px' }, k === 1 ? LIME : '#fff'); an(s, WT(7, 'emoção') + .1 + k * .25, 'pop', .35, 'pop'); });
})();
// F passo 4
(function () {
  const sc = scene(8, 9, '#4ade80');
  beat(sc, S0(8) + .05, S1(8) + .3, 'passo quatro', [['Aperte', 0], ['ouvir.', 1]]);
  beat(sc, S0(9) + .02, S1(9) + .4, 'sem instalar', [['No', 0], ['navegador.', 1]]);
  pill(sc, 4, 8);
  const words = '— Cadê a chave? — perguntou Ana. Rui olhou pela janela.'.split(' ');
  const pg = card(sc.stage, '', `<div style="font:600 30px Plus Jakarta Sans,sans-serif;line-height:1.7;text-align:left">${words.map((w, k) => `<span class="pw" data-k="${k}">${w}</span>`).join(' ')}</div>`, { left: '60px', top: '100px', width: '600px', background: '#fff' });
  an(pg, S0(8) + .2, 'rise', .5, 'whoosh');
  const sp = pg.querySelectorAll('.pw');
  TICKS.push(t => { const k = Math.floor((t - WT(8, 'é') ) / .38); sp.forEach((s, j) => { s.style.background = j === k ? LIME : 'transparent'; s.style.borderRadius = '8px'; }); });
  const bt = mk(sc.stage, 'btn big', '▶ Ouvir no navegador', { left: '110px', top: '400px', width: '500px' }); an(bt, WT(8, 'apertar') - .2, 'pop', .5, 'ding');
  const s = chip(sc.stage, 'zero instalação', { left: '210px', top: '510px' }, '#4ade80'); an(s, S0(9) + .4, 'pop', .45, 'pop');
})();
// G mp3 + idiomas
(function () {
  const sc = scene(10, 11, '#facc15');
  beat(sc, S0(10) + .05, S1(10) + .3, 'bônus', [['Gere', 0], ['o', 0], ['MP3.', 1]]);
  beat(sc, S0(11) + .02, S1(11) + .4, 'idiomas', [['10', 1], ['idiomas.', 0]]);
  const m = card(sc.stage, '', `<div class="mono" style="font-size:34px;font-weight:800">capitulo-1.mp3</div><div style="height:14px;border-radius:7px;background:#e5e7eb;margin-top:14px"><i id="mp" style="display:block;height:14px;border-radius:7px;background:#0a0a0a;width:0"></i></div><div style="font:600 22px Plus Jakarta Sans,sans-serif;margin-top:10px">vozes neurais, servidor local</div>`, { left: '90px', top: '90px', width: '540px', background: '#fff' });
  an(m, S0(10) + .3, 'pop', .5, 'whoosh');
  TICKS.push(t => { document.getElementById('mp').style.width = (100 * eo3((t - S0(10) - 1.2) / 2.2)) + '%'; });
  ['pt-BR', 'pt-PT', 'en', 'es', 'fr', 'de', 'it', 'ja'].forEach((l, k) => { const s = chip(sc.stage, l, { left: (50 + (k % 4) * 160) + 'px', top: (320 + Math.floor(k / 4) * 80) + 'px' }, k === 0 ? LIME : '#fff'); an(s, S0(11) + .2 + k * .18, 'pop', .35, 'pop'); });
})();
// H outro
(function () {
  const sc = scene(12, 13, '#22d3ee');
  beat(sc, S0(12) + .05, S1(12) + .2, 'licença', [['Sem', 0], ['conta.', 1], ['MIT.', 1]]);
  beat(sc, S0(13) + .02, S1(13) + .6, 'voxcraft', [['Ouça', 0], ['o', 0], ['seu', 0], ['roteiro.', 1]]);
  const shot = mk(sc.stage, 'shot', `<img src="readme.png" style="width:100%;height:100%;object-fit:cover;object-position:top">`, { left: '40px', top: '10px', width: '640px', height: '360px' });
  an(shot, S0(12) + .1, 'rise', .6, 'whoosh');
  const src = mk(sc.stage, 'srcpill', 'github.com/marlon-agents/voxcraft', { left: '90px', top: '395px' }); an(src, S0(12) + .5, 'rise', .45, 'tick');
  const st1 = mk(sc.stage, 'sticker', 'MIT', { left: '500px', top: '-24px', background: '#4ade80', rotate: '6deg' }); an(st1, WT(12, 'É') - .05, 'pop', .45, 'pop');
  const st2 = mk(sc.stage, 'sticker', 'GRÁTIS', { left: '30px', top: '455px', background: '#facc15', rotate: '-5deg' }); an(st2, WT(13, 'Procure') + .1, 'pop', .45, 'pop');
})();
