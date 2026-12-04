// duvida format ("dev question"): persistent question headline, colored-keyword
// answer beats, mac-style code cards, diagram boxes, packets and chips.
// Loaded after core.js; scenes.js uses these helpers via window.DUVIDA.
window.DUVIDA = (function () {
  const css = document.createElement('style');
  css.textContent = [
    '.codecard{position:absolute;background:#0d1117;border:1.5px solid #2a3242;border-radius:22px;overflow:hidden;box-shadow:0 24px 50px rgba(0,0,0,.5)}',
    '.codecard .cbar{height:50px;background:#161b26;display:flex;align-items:center;gap:9px;padding:0 20px}',
    '.codecard .cbar i{width:14px;height:14px;border-radius:50%;background:#f43f5e}.codecard .cbar i:nth-child(2){background:#facc15}.codecard .cbar i:nth-child(3){background:#4ade80}',
    '.codecard .cbar span{font:600 19px JM;color:#8b949e;margin-left:14px}',
    '.codecard pre{padding:24px 28px;font:600 30px JM;line-height:1.55;color:#e6edf3;white-space:pre-wrap;margin:0}',
    '.tk-p{color:#22d3ee}.tk-s{color:#4ade80}.tk-n{color:#facc15}.tk-k{color:#f43f8a}.tk-d{color:#8b949e}.tk-v{color:#a78bfa}',
    '.dbox{position:absolute;background:#14172e;border:3px solid var(--ac);border-radius:22px;padding:18px 22px;text-align:center;font-weight:800;font-size:28px;color:#fff;box-shadow:0 16px 34px rgba(0,0,0,.45)}',
    '.dbox small{display:block;font:600 16px JM;color:rgba(255,255,255,.6);margin-top:6px}',
    '.darr{position:absolute;opacity:0}',
    '.pkt{position:absolute;height:44px;border-radius:12px;background:#facc15;border:3px solid #111;box-shadow:0 8px 16px rgba(0,0,0,.5);opacity:0;z-index:6;display:grid;place-items:center;font:800 16px JM;color:#111;padding:0 14px}',
    '.ptile{position:absolute;background:#161b26;border:1.5px solid #2a3242;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;font-weight:800;font-size:26px;color:#fff}',
    '.ptile i{width:26px;height:26px;border-radius:8px;display:block}',
    '.tagx{position:absolute;padding:14px 22px;border-radius:999px;background:#14172e;border:2px solid var(--ac);font-weight:800;font-size:28px;color:#fff}',
    '.bigq{position:absolute;font-weight:800;color:var(--ac);line-height:1}',
    '.pg{position:absolute;background:#fff;border-radius:18px;border:3px solid #111;overflow:hidden;box-shadow:0 20px 44px rgba(0,0,0,.5)}',
    '.pg i{display:block;border-radius:6px}'
  ].join('');
  document.head.appendChild(css);
  // question/answer beat with the series seal as kicker
  function Q(sc, at, until, words, kick) { beat(sc, at, until, kick || 'dev em 1 minuto', words); }
  // typewriter with key ticks; cps = chars per second
  function typeFx(el, txt, t0, cps) {
    cps = cps || 10;
    TICKS.push(t => { const n = clamp((t - t0) * cps, 0, txt.length); el.textContent = txt.slice(0, Math.max(0, Math.floor(n))); });
    for (let k = 0; k < txt.length; k++) EVENTS.push({ t: t0 + k / cps, k: 'key' });
  }
  const codecard = (sc, inner, st) => mk(sc.stage, 'codecard', '<div class="cbar"><i></i><i></i><i></i></div>' + inner, st);
  const dbox = (sc, html, st) => mk(sc.stage, 'dbox', html, st);
  const tagx = (sc, txt, st) => mk(sc.stage, 'tagx', txt, st);
  const arrow = (sc, st, col) => mk(sc.stage, 'darr', `<svg width="50" height="40" viewBox="0 0 50 40"><path d="M4 20h32M26 8l14 12-14 12" fill="none" stroke="${col || '#facc15'}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`, st);
  const pkt = (sc, txt, st) => mk(sc.stage, 'pkt', txt, st);
  return { Q, typeFx, codecard, dbox, tagx, arrow, pkt };
})();
