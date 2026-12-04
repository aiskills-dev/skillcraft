// Open Source Store: sentence indexes 0..10
const LIME = '#c8f542';
function chip(parent, txt, st, bg, col) { return mk(parent, 'sticker', txt, Object.assign({ background: bg || '#fff', color: col || '#0a0a0a', position: 'absolute', fontSize: '26px', padding: '8px 18px', borderRadius: '999px', border: '2.5px solid #0a0a0a' }, st)); }
const pill = (sc, n, i) => { const p = mk(sc.stage, 'bignum', 'PASSO ' + n + ' / 4', { left: '40px', top: '10px', background: '#facc15' }); an(p, S0(i) + .1, 'pop', .5); };
const shotbox = (sc, src, at, top, h) => { const s = mk(sc.stage, 'shot', `<img src="${src}" style="width:100%;height:100%;object-fit:cover;object-position:top">`, { left: '40px', top: top + 'px', width: '640px', height: h + 'px' }); an(s, at, 'rise', .6, 'whoosh'); return s; };
// A hook
(function () {
  const sc = scene(0, 0, '#22d3ee');
  beat(sc, S0(0) + .05, S1(0) + .4, 'mini aula', [['Repo', 0], ['por', 0], ['repo?', 1], ['Chega.', 1]]);
  ['yt-dlp', 'uv', 'LocalSend', 'Logseq', 'Ollama'].forEach((n, k) => { const c = card(sc.stage, '', `<span class="mono" style="font-size:30px;font-weight:800">github.com/…/${n}</span>`, { left: (40 + (k % 2) * 160) + 'px', top: (40 + k * 78) + 'px', width: '460px', background: '#fff' }); an(c, S0(0) + .3 + k * .3, 'pop', .45, 'tick'); });
})();
// B intro
(function () {
  const sc = scene(1, 2, '#22d3ee');
  beat(sc, S0(1) + .05, S1(1) + .3, 'conheça', [['Open', 1], ['Source', 1], ['Store.', 0]]);
  beat(sc, S0(2) + .02, S1(2) + .3, 'em uma frase', [['Loja', 1], ['de', 0], ['apps', 0], ['livres.', 1]]);
  const w = card(sc.stage, '', `<div class="mono" style="font-size:40px;font-weight:800">Open Source Store</div><div style="font:600 26px Plus Jakarta Sans,sans-serif;margin-top:8px">releases do GitHub → um clique</div>`, { left: '60px', top: '70px', width: '600px', background: '#fff' });
  an(w, S0(1) + .3, 'pop', .6, 'whoosh');
  [['204 apps', LIME, 60, 300], ['grátis', '#4ade80', 330, 360], ['MIT', '#facc15', 150, 430]].forEach(([t, c, x, y], k) => { const s = chip(sc.stage, t, { left: x + 'px', top: y + 'px' }, c); an(s, WT(2, 'Uma') + .5 + k * .7, 'pop', .45, 'pop'); });
})();
// C passo 1
(function () {
  const sc = scene(3, 3, '#22d3ee');
  beat(sc, S0(3) + .05, S1(3) + .4, 'passo um', [['Busque', 1], ['204', 1], ['apps.', 0]]);
  pill(sc, 1, 3);
  shotbox(sc, 's1.png', S0(3) + .2, 110, 400);
  const n = chip(sc.stage, '204 apps curados', { left: '230px', top: '535px' }, LIME); an(n, WT(3, '204') + .1, 'pop', .45, 'pop');
})();
// D passo 2
(function () {
  const sc = scene(4, 4, '#f43f8a');
  beat(sc, S0(4) + .05, S1(4) + .4, 'passo dois', [['O', 0], ['arquivo', 1], ['certo.', 1]]);
  pill(sc, 2, 4);
  [['Windows', '.exe / .msi', 90], ['Linux', '.AppImage / .deb', 230], ['macOS', '.dmg', 370]].forEach(([n, f, y], k) => { const r = card(sc.stage, '', `<b style="font:800 32px Plus Jakarta Sans,sans-serif">${n}</b><span class="mono" style="float:right;font-size:24px">${f}</span>`, { left: '60px', top: (100 + k * 110) + 'px', width: '600px', background: '#fff' }); an(r, WT(4, ['Windows', 'Windows'][0]) + k * .5 - .3, 'slideL', .5, 'tick'); });
})();
// E passo 3
(function () {
  const sc = scene(5, 5, '#4ade80');
  beat(sc, S0(5) + .05, S1(5) + .4, 'passo três', [['Confere', 1], ['o', 0], ['SHA-256.', 1]]);
  pill(sc, 3, 5);
  const m = card(sc.stage, '', `<div class="mono" style="font-size:30px;font-weight:800">download…</div><div style="height:16px;border-radius:8px;background:#e5e7eb;margin-top:14px"><i id="dl" style="display:block;height:16px;border-radius:8px;background:#0a0a0a;width:0"></i></div><div class="mono" id="hs" style="font-size:20px;margin-top:14px;word-break:break-all"></div>`, { left: '60px', top: '110px', width: '600px', background: '#fff' });
  an(m, S0(5) + .3, 'pop', .5, 'whoosh');
  TICKS.push(t => { const p = clamp((t - S0(5) - .8) / 1.6); document.getElementById('dl').style.width = (100 * eo3(p)) + '%'; document.getElementById('hs').textContent = p >= 1 ? 'SHA-256 ✓ confere' : ''; });
  const ok = chip(sc.stage, '✓ verificado', { left: '230px', top: '330px' }, '#4ade80'); an(ok, WT(5, 'checksum') + .3, 'pop', .5, 'ding');
})();
// F passo 4
(function () {
  const sc = scene(6, 6, '#facc15');
  beat(sc, S0(6) + .05, S1(6) + .4, 'passo quatro', [['Instala', 1], ['e', 0], ['atualiza.', 1]]);
  pill(sc, 4, 6);
  const b = mk(sc.stage, 'btn big', 'Instalar', { left: '110px', top: '110px', width: '500px' }); an(b, S0(6) + .3, 'pop', .5, 'ding');
  const u = card(sc.stage, '', `<b style="font:800 30px Plus Jakarta Sans,sans-serif">yt-dlp</b><span class="mono" style="float:right;font-size:24px;background:${LIME};padding:2px 12px;border-radius:999px">nova versão</span>`, { left: '60px', top: '280px', width: '600px', background: '#fff' }); an(u, WT(6, 'checa') - .1, 'pop', .5, 'tick');
})();
// G navegador + Rust
(function () {
  const sc = scene(7, 8, '#22d3ee');
  beat(sc, S0(7) + .05, S1(7) + .2, 'sem instalar', [['Teste', 1], ['no', 0], ['navegador.', 1]]);
  beat(sc, S0(8) + .02, S1(8) + .4, 'por dentro', [['Rust', 1], ['+', 0], ['Tauri.', 1]]);
  shotbox(sc, 's2.png', S0(7) + .2, 90, 400);
  [['Rust', '#f43f8a', 60], ['Tauri 2.0', '#22d3ee', 210], ['sem Electron', '#facc15', 400]].forEach(([t, c, x], k) => { const s = chip(sc.stage, t, { left: x + 'px', top: '520px' }, c); an(s, S0(8) + .3 + k * .5, 'pop', .4, 'pop'); });
})();
// H outro
(function () {
  const sc = scene(9, 10, '#22d3ee');
  beat(sc, S0(9) + .05, S1(9) + .2, 'licença', [['Grátis.', 1], ['MIT.', 1]]);
  beat(sc, S0(10) + .02, S1(10) + .6, 'open source store', [['Instale', 0], ['o', 0], ['livre.', 1]]);
  shotbox(sc, 's1.png', S0(9) + .1, 10, 360);
  const src = mk(sc.stage, 'srcpill', 'github.com/marlon-agents/open-source-store', { left: '50px', top: '395px' }); an(src, S0(9) + .5, 'rise', .45, 'tick');
  const st1 = mk(sc.stage, 'sticker', 'MIT', { left: '500px', top: '-24px', background: '#4ade80', rotate: '6deg' }); an(st1, WT(9, 'É') - .05, 'pop', .45, 'pop');
  const st2 = mk(sc.stage, 'sticker', 'GRÁTIS', { left: '30px', top: '455px', background: '#facc15', rotate: '-5deg' }); an(st2, WT(10, 'Procure') + .1, 'pop', .45, 'pop');
})();
