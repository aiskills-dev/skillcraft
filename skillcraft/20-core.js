// Deterministic, time-seekable scene engine. render(t) draws the frame at time t (seconds).
const TIM = window.TIM, SENT = TIM.sent;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const eo3 = x => 1 - Math.pow(1 - clamp(x), 3);
const eob = x => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const eio = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const fmt = n => Math.round(n).toLocaleString('pt-BR');
const S0 = i => SENT[i].start, S1 = i => SENT[i].start + SENT[i].dur;
const strip = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
const WT = (i, key) => { // absolute time a word starts in sentence i (match by prefix)
  const k = strip(key); const w = SENT[i].words.find(w => strip(w.t).startsWith(k));
  if (!w) throw new Error('word ' + key + ' not in sentence ' + i);
  return SENT[i].start + w.o;
};
const EVENTS = []; window.EVENTS = EVENTS;
const ANIMS = [], TICKS = [];
const stageRoot = document.getElementById('root');

function mk(parent, cls, html, style) {
  const n = document.createElement('div'); if (cls) n.className = cls; if (html != null) n.innerHTML = html;
  if (style) Object.assign(n.style, style); parent.appendChild(n); return n;
}
// register an animation on node: kinds rise | pop | fade | slideL | slideR
function an(node, at, kind = 'rise', dur = .5, sfx = 'pop') {
  node.style.opacity = 0; ANIMS.push({ node, at, kind, dur });
  if (sfx) EVENTS.push({ t: at, k: sfx });
  return node;
}
function applyAnim(a, t) {
  const p = (t - a.at) / a.dur, n = a.node;
  if (p <= 0) { n.style.opacity = 0; return; }
  const e = eo3(p), b = eob(p);
  n.style.opacity = clamp(p * 2.2);
  if (a.kind === 'rise') { n.style.translate = `0 ${(1 - e) * 30}px`; n.style.scale = String(.96 + .04 * e); n.style.filter = p < 1 ? `blur(${(1 - e) * 6}px)` : 'none'; }
  else if (a.kind === 'pop') { n.style.scale = String(.55 + .45 * b); n.style.filter = 'none'; }
  else if (a.kind === 'slideL') { n.style.translate = `${-(1 - e) * 80}px 0`; }
  else if (a.kind === 'slideR') { n.style.translate = `${(1 - e) * 80}px 0`; }
  else if (a.kind === 'fade') { }
}

// ---------- scenes ----------
const scenes = [];
function scene(i0, i1, accent) {
  const el = mk(stageRoot, 'scene', null);
  const hl = mk(el, 'headline', null);
  const stage = mk(el, 'stage', null);
  const sc = { el, hl, stage, s0: S0(i0) - .05, s1: S1(i1) + .12, accent, beats: [] };
  el.style.setProperty('--ac', accent);
  scenes.push(sc); return sc;
}
// headline beat: kicker + words [[text, accent?]]
function beat(sc, at, until, kick, words) {
  const b = mk(sc.hl, 'beat', null);
  mk(b, 'kick', kick);
  const h = mk(b, 'h', null);
  const spans = words.map(([w, ac], k) => {
    const s = mk(h, 'w' + (ac ? ' ac' : ''), w + '&nbsp;'); s.style.opacity = 0; return s;
  });
  sc.beats.push({ b, spans, at, until });
  EVENTS.push({ t: at, k: 'tick' });
}
function drawBeats(sc, t) {
  sc.beats.forEach(bt => {
    const on = t >= bt.at - .02 && t < bt.until;
    bt.b.style.display = on ? 'block' : 'none';
    if (!on) return;
    bt.spans.forEach((s, k) => {
      const p = (t - bt.at - k * .07) / .4, e = eo3(p);
      s.style.opacity = clamp(p * 2); s.style.translate = `0 ${(1 - e) * 26}px`; s.style.filter = p < 1 ? `blur(${(1 - e) * 8}px)` : 'none';
    });
    const out = clamp((t - (bt.until - .18)) / .18); bt.b.style.opacity = 1 - out;
  });
}

const card = (parent, cls, html, st) => mk(parent, 'card ' + (cls || ''), html, st);

