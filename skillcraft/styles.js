// Animation styles for skillcraft. Loaded after post.js. Pick one with: python3 make.py examples/anim-<style> --style <style>
// Styles: papercut, chalkboard, clay, isometric, collage, lowpoly, anime, flat, kinetic.
// Every style is original code: CSS + SVG drawn here, no third-party art or prompts.
window.STY = (function () {
  const STYLE = new URLSearchParams(location.search).get('style') || window.STYLE_NAME || 'flat';
  document.body.classList.add('st-' + STYLE);
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const css = document.createElement('style');
  css.textContent = `
  body[class*=st-] #mascot,body[class*=st-] #dots,body[class*=st-] .band,body[class*=st-] .glow,body[class*=st-] .dotgrid{display:none!important}
  body[class*=st-] #root::before{display:none}
  body[class*=st-] .headline{left:40px;width:640px;top:70px;height:260px;text-align:left}
  body[class*=st-] .kick{font:700 28px JM;letter-spacing:.04em;text-transform:uppercase}
  body[class*=st-] .h{font-size:70px;font-weight:800;letter-spacing:-.03em;line-height:1.02}
  body[class*=st-] .w.ac{background:none;padding:0;margin:0}
  body[class*=st-] #sub{top:1090px}
  body[class*=st-] #sub span{background:none;border:none;font-size:38px;padding:2px 5px;border-radius:10px;scale:1}
  body[class*=st-] .stage{top:360px}
  .pc{position:absolute;display:flex;align-items:center;gap:22px;left:50px;width:620px;padding:22px 28px;font-weight:800}
  .pc .pn{font:800 64px JK;min-width:70px;text-align:center}
  .pc .pt{font-size:36px;line-height:1.1}.pc .pt small{display:block;font:600 22px JM;opacity:.7;margin-top:6px}
  .hero{position:absolute;left:0;top:110px;width:720px;height:560px}
  .hero svg{position:absolute;left:0;top:0;width:720px;height:560px;overflow:visible}

  /* ---------- papercut ---------- */
  body.st-papercut #root{background:#e8dcc4}
  body.st-papercut #root::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(120,90,50,.045) 0 2px,transparent 2px 5px);pointer-events:none;z-index:30}
  body.st-papercut .h{font-family:"Century Schoolbook L","C059",serif;font-weight:700;color:#2b2118;text-shadow:3px 3px 0 #f2b134}
  body.st-papercut .kick{color:#8a3b2e}
  body.st-papercut .w.ac{color:#d6452e}
  body.st-papercut .pc{background:#fbf5e6;color:#2b2118;box-shadow:5px 7px 0 rgba(60,40,20,.35);clip-path:polygon(0 3%,4% 0,18% 2%,36% 0,58% 3%,80% 0,100% 2%,99% 40%,100% 70%,98% 100%,70% 97%,44% 100%,20% 98%,2% 100%,0 70%,1% 35%);filter:drop-shadow(6px 8px 0 rgba(60,40,20,.35))}
  body.st-papercut #sub span{color:#2b2118;font-family:"Century Schoolbook L",serif;font-weight:700}
  body.st-papercut #sub span.on{background:#f2b134}
  body.st-papercut #prog{background:#d6452e}

  /* ---------- chalkboard ---------- */
  body.st-chalkboard #root{background:radial-gradient(ellipse at 40% 30%,#2f4a3f,#1f332b 70%)}
  body.st-chalkboard #root::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 20% 80%,rgba(255,255,255,.07),transparent 35%),radial-gradient(circle at 80% 20%,rgba(255,255,255,.05),transparent 30%);pointer-events:none;z-index:30}
  body.st-chalkboard .h{font-family:"Courier 10 Pitch","DejaVu Sans Mono",monospace;font-weight:700;color:#f3f1e7;text-shadow:0 0 2px #fff,1px 1px 0 rgba(255,255,255,.4);filter:url(#chalk)}
  body.st-chalkboard .kick{color:#f6d36b;filter:url(#chalk)}
  body.st-chalkboard .w.ac{color:#f6d36b}
  body.st-chalkboard .pc{border:4px solid #f3f1e7;border-radius:14px 22px 16px 24px;color:#f3f1e7;filter:url(#chalk);background:rgba(255,255,255,.03)}
  body.st-chalkboard .pc .pn{color:#f6d36b;font-family:"Courier 10 Pitch",monospace}
  body.st-chalkboard #sub span{color:#f3f1e7;font-family:"Courier 10 Pitch",monospace;font-weight:700}
  body.st-chalkboard #sub span.on{background:none;color:#f6d36b;text-decoration:underline wavy #f6d36b}
  body.st-chalkboard #prog{background:#f3f1e7}

  /* ---------- clay ---------- */
  body.st-clay #root{background:radial-gradient(circle at 50% 20%,#ffe9cf,#f6c9a0)}
  body.st-clay .h{color:#fff;font-weight:800;-webkit-text-stroke:0;text-shadow:0 4px 0 #c8553d,0 8px 0 #a8432f,0 14px 16px rgba(80,30,10,.35)}
  body.st-clay .kick{color:#a8432f}
  body.st-clay .w.ac{color:#ffd24a}
  body.st-clay .pc{border-radius:46px;color:#fff;background:linear-gradient(160deg,var(--cc),var(--cd));box-shadow:inset 0 10px 14px rgba(255,255,255,.35),inset 0 -14px 18px rgba(0,0,0,.2),0 18px 22px rgba(120,50,20,.35)}
  body.st-clay .pc .pn{text-shadow:0 3px 0 rgba(0,0,0,.2)}
  body.st-clay #sub span{color:#7a2f1f}
  body.st-clay #sub span.on{background:#ffd24a}
  body.st-clay #prog{background:#c8553d}

  /* ---------- isometric ---------- */
  body.st-isometric #root{background:linear-gradient(180deg,#dff1ff,#b9dcf5)}
  body.st-isometric #root::after{content:"";position:absolute;left:-200px;right:-200px;top:380px;bottom:-200px;background-image:linear-gradient(30deg,rgba(40,90,140,.18) 1px,transparent 1px),linear-gradient(150deg,rgba(40,90,140,.18) 1px,transparent 1px);background-size:70px 40px;pointer-events:none;z-index:0}
  body.st-isometric .h{color:#10345a}
  body.st-isometric .kick{color:#2f7bc6}
  body.st-isometric .w.ac{color:#e8483a}
  body.st-isometric .pc{background:#fff;color:#10345a;border-radius:10px;box-shadow:12px 12px 0 #2f7bc6;transform:skewY(-4deg)}
  body.st-isometric #sub span{color:#10345a}
  body.st-isometric #sub span.on{background:#ffd34a}
  body.st-isometric #prog{background:#e8483a}

  /* ---------- collage ---------- */
  body.st-collage #root{background:#d9d2c3}
  body.st-collage #root::after{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(0,0,0,.18) 1.4px,transparent 1.6px);background-size:14px 14px;opacity:.35;pointer-events:none;z-index:30;mix-blend-mode:multiply}
  body.st-collage .h{font-family:"DejaVu Serif",serif;font-weight:800;color:#111}
  body.st-collage .h .w{background:#fff;padding:0 .12em;margin:.04em .05em;box-shadow:3px 3px 0 #111;rotate:var(--r,0deg)}
  body.st-collage .h .w:nth-child(2n){background:#111;color:#fff;--r:-2deg}.body-c{}
  body.st-collage .h .w:nth-child(3n){--r:1.8deg}
  body.st-collage .h .w.ac{background:#ff4d2e;color:#fff}
  body.st-collage .kick{color:#111;background:#ffd34a;display:inline-block;padding:2px 12px;rotate:-2deg}
  body.st-collage .pc{background:#fff;color:#111;box-shadow:6px 6px 0 #111;border:3px solid #111;border-radius:2px}
  body.st-collage #sub span{color:#111;background:#fff;font-weight:800;border-radius:0}
  body.st-collage #sub span.on{background:#ffd34a}
  body.st-collage #prog{background:#ff4d2e}

  /* ---------- lowpoly ---------- */
  body.st-lowpoly #root{background:#0f1830}
  body.st-lowpoly .h{color:#fff;text-shadow:0 4px 0 rgba(0,0,0,.35)}
  body.st-lowpoly .kick{color:#7fe0d0}
  body.st-lowpoly .w.ac{color:#ffb454}
  body.st-lowpoly .pc{color:#fff;background:linear-gradient(135deg,rgba(80,120,255,.85),rgba(40,200,190,.8));clip-path:polygon(4% 0,100% 0,96% 100%,0 100%);padding-left:44px}
  body.st-lowpoly #sub span{color:#fff}
  body.st-lowpoly #sub span.on{background:#ffb454;color:#111}
  body.st-lowpoly #prog{background:#7fe0d0}

  /* ---------- anime ---------- */
  body.st-anime #root{background:#fff}
  body.st-anime .h{font-weight:800;color:#111;font-style:italic;-webkit-text-stroke:2px #111;paint-order:stroke fill;text-shadow:5px 5px 0 #ff3d71}
  body.st-anime .kick{color:#fff;background:#111;display:inline-block;padding:3px 14px;transform:skewX(-12deg)}
  body.st-anime .w.ac{color:#ffe14a;-webkit-text-stroke:3px #111}
  body.st-anime .pc{background:#fff;color:#111;border:5px solid #111;transform:skewX(-8deg);box-shadow:10px 10px 0 #ff3d71}
  body.st-anime .pc>*{transform:skewX(8deg)}
  body.st-anime #sub span{color:#111;font-style:italic;font-weight:800;-webkit-text-stroke:1px #fff;paint-order:stroke fill}
  body.st-anime #sub span.on{background:#ffe14a}
  body.st-anime #prog{background:#ff3d71}

  /* ---------- flat motion ---------- */
  body.st-flat #root{background:#fdf3e3}
  body.st-flat .h{color:#1b1b3a}
  body.st-flat .kick{color:#6c5ce7}
  body.st-flat .w.ac{color:#ff6b57}
  body.st-flat .pc{border-radius:28px;color:#fff;background:var(--cc)}
  body.st-flat #sub span{color:#1b1b3a}
  body.st-flat #sub span.on{background:#ffd23f}
  body.st-flat #prog{background:#6c5ce7}

  /* ---------- kinetic type ---------- */
  body.st-kinetic #root{background:#0b0b0b}
  body.st-kinetic .h{color:#fff;font-size:88px;line-height:.94;letter-spacing:-.05em;text-transform:uppercase}
  body.st-kinetic .kick{color:#c6ff3d}
  body.st-kinetic .w.ac{color:#c6ff3d}
  body.st-kinetic .pc{background:none;color:#fff;padding:0;border-bottom:3px solid #333;border-radius:0}
  body.st-kinetic .pc .pn{color:#c6ff3d;font-size:92px}
  body.st-kinetic .pc .pt{font-size:50px;text-transform:uppercase;letter-spacing:-.03em}
  body.st-kinetic #sub span{color:#fff;font-weight:800;text-transform:uppercase}
  body.st-kinetic #sub span.on{background:#c6ff3d;color:#111}
  body.st-kinetic #prog{background:#c6ff3d}
  `;
  document.head.appendChild(css);
  // svg filters (rough chalk edge, paper edge)
  const defs = document.createElement('div');
  defs.innerHTML = '<svg width="0" height="0" style="position:absolute"><filter id="chalk"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2"/></filter><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="6"/></filter></svg>';
  document.body.appendChild(defs);

  const NS = 'http://www.w3.org/2000/svg';
  const svg = (parent, html) => { const d = mk(parent, 'hero', null); d.innerHTML = '<svg viewBox="0 0 720 700">' + html + '</svg>'; return d; };
  const poly = (pts, fill, extra) => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${fill}" ${extra || ''}/>`;

  // ---------- hero art (one per style), drawn in the stage of the hook scene ----------
  const HERO = {
    papercut(sc, t0) {
      const h = svg(sc.stage, `
        <g id="l1"><path d="M0 520 L90 430 L170 480 L280 380 L400 470 L520 400 L720 520 L720 700 L0 700Z" fill="#6a8f6b" filter="drop-shadow(0 10px 0 rgba(60,40,20,.35))"/></g>
        <g id="l2"><path d="M0 590 L120 520 L240 570 L380 500 L520 565 L640 510 L720 560 L720 700 L0 700Z" fill="#c8553d" filter="drop-shadow(0 10px 0 rgba(60,40,20,.35))"/></g>
        <g id="sun"><circle cx="540" cy="250" r="95" fill="#f2b134" filter="drop-shadow(0 8px 0 rgba(60,40,20,.35))"/></g>
        <g id="c1"><path d="M70 200q30-50 80-30q40-40 90 0q50 0 40 40h-210q-20-5 0-10z" fill="#fbf5e6" filter="drop-shadow(0 8px 0 rgba(60,40,20,.35))"/></g>
        <g id="bird"><path d="M0 0l40 20l-12 6l10 24l-30-26z" fill="#2b2118"/></g>`);
      const g = id => h.querySelector('#' + id);
      TICKS.push(t => { const p = eo3((t - t0) / .8);
        g('l1').style.transform = `translateY(${(1 - p) * 260}px)`; g('l2').style.transform = `translateY(${(1 - eo3((t - t0 - .2) / .8)) * 300}px)`;
        g('sun').style.transform = `translateY(${(1 - eo3((t - t0 - .4) / .8)) * -300 + Math.sin(t * 2) * 5}px)`;
        g('c1').style.transform = `translateX(${((t - t0) * 30) % 900 - 100}px)`; g('bird').style.transform = `translate(${200 + ((t - t0) * 90) % 600}px,${340 + Math.sin(t * 3) * 16}px) rotate(${Math.sin(t * 6) * 8}deg)`; });
      return h;
    },
    chalkboard(sc, t0) {
      const h = svg(sc.stage, `<g filter="url(#chalk)" fill="none" stroke="#f3f1e7" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
        <path class="dr" d="M360 90 q-110 0 -110 120 q0 60 50 100 q20 20 20 50 h80 q0 -30 20 -50 q50 -40 50 -100 q0 -120 -110 -120z"/>
        <path class="dr" d="M310 390 h100 M320 430 h80 M335 470 h50"/>
        <path class="dr" stroke="#f6d36b" d="M360 20 v-30 M470 60 l30 -30 M250 60 l-30 -30 M520 200 h40 M160 200 h-40"/>
        <path class="dr" d="M70 620 q150 -50 300 0 t280 0"/></g>
        <g fill="#f3f1e7" font-family="Courier 10 Pitch,monospace" font-size="54" font-weight="700" filter="url(#chalk)"><text x="360" y="600" text-anchor="middle">E = mc²</text></g>`);
      const ps = [...h.querySelectorAll('.dr')]; ps.forEach(p => { p._L = p.getTotalLength(); p.style.strokeDasharray = p._L; });
      TICKS.push(t => ps.forEach((p, k) => { p.style.strokeDashoffset = p._L * (1 - clamp((t - t0 - k * .45) / .9)); }));
      return h;
    },
    clay(sc, t0) {
      const h = svg(sc.stage, `<ellipse cx="360" cy="640" rx="260" ry="26" fill="rgba(120,50,20,.25)"/>
        <g id="b1"><ellipse cx="220" cy="470" rx="105" ry="125" fill="#4cc9a8"/><ellipse cx="190" cy="420" rx="38" ry="22" fill="rgba(255,255,255,.35)"/><circle cx="185" cy="455" r="20" fill="#fff"/><circle cx="255" cy="455" r="20" fill="#fff"/><circle cx="190" cy="458" r="9" fill="#222"/><circle cx="250" cy="458" r="9" fill="#222"/><path d="M190 510q30 30 65 0" stroke="#7a2f1f" stroke-width="9" fill="none" stroke-linecap="round"/></g>
        <g id="b2"><ellipse cx="500" cy="500" rx="90" ry="100" fill="#ff7a59"/><ellipse cx="475" cy="460" rx="30" ry="18" fill="rgba(255,255,255,.35)"/><circle cx="470" cy="490" r="17" fill="#fff"/><circle cx="530" cy="490" r="17" fill="#fff"/><circle cx="474" cy="493" r="8" fill="#222"/><circle cx="526" cy="493" r="8" fill="#222"/><ellipse cx="500" cy="540" rx="20" ry="13" fill="#7a2f1f"/></g>
        <g id="b3"><circle cx="365" cy="270" r="62" fill="#ffd24a"/><ellipse cx="345" cy="245" rx="22" ry="12" fill="rgba(255,255,255,.4)"/></g>`);
      const g = id => h.querySelector('#' + id);
      TICKS.push(t => { const p = eob((t - t0) / .7), q = eob((t - t0 - .25) / .7), r = eob((t - t0 - .5) / .7);
        g('b1').style.transformOrigin = '220px 640px'; g('b1').style.transform = `scale(${p * (1 + Math.sin(t * 5) * .03)},${p * (1 - Math.sin(t * 5) * .03)})`;
        g('b2').style.transformOrigin = '500px 640px'; g('b2').style.transform = `scale(${q * (1 - Math.sin(t * 5) * .03)},${q * (1 + Math.sin(t * 5) * .03)})`;
        g('b3').style.transform = `translateY(${(1 - r) * -300 + Math.abs(Math.sin((t - t0) * 3)) * -26}px)`; });
      return h;
    },
    isometric(sc, t0) {
      const cube = (x, y, s, a, b, c) => `<g><polygon points="${x},${y - s} ${x + s * .87},${y - s * .5} ${x},${y} ${x - s * .87},${y - s * .5}" fill="${a}"/><polygon points="${x - s * .87},${y - s * .5} ${x},${y} ${x},${y + s} ${x - s * .87},${y + s * .5}" fill="${b}"/><polygon points="${x + s * .87},${y - s * .5} ${x},${y} ${x},${y + s} ${x + s * .87},${y + s * .5}" fill="${c}"/></g>`;
      const cols = [['#7cc4ff', '#3d8fe0', '#2a6fb8'], ['#ffd34a', '#e0a91f', '#b8870f'], ['#ff8f7a', '#e0533e', '#b83b28']];
      let s = ''; const pos = [[360, 520, 110, 0], [250, 460, 110, 1], [470, 460, 110, 2], [360, 400, 110, 0], [360, 290, 110, 1], [360, 180, 110, 2]];
      pos.forEach((p, k) => { s += `<g class="cb" data-k="${k}">${cube(p[0], p[1], p[2], ...cols[p[3]])}</g>`; });
      const h = svg(sc.stage, s); const cs = [...h.querySelectorAll('.cb')];
      TICKS.push(t => cs.forEach((c, k) => { const p = eob((t - t0 - k * .22) / .6); c.style.opacity = clamp(p * 3); c.style.transform = `translateY(${(1 - p) * -260 + Math.sin(t * 2 + k) * 5}px)`; }));
      return h;
    },
    collage(sc, t0) {
      const h = svg(sc.stage, `<g class="sc" data-r="-8"><rect x="60" y="120" width="300" height="220" fill="#ff4d2e" stroke="#111" stroke-width="5"/><circle cx="210" cy="230" r="70" fill="#ffd34a" stroke="#111" stroke-width="5"/></g>
        <g class="sc" data-r="6"><rect x="330" y="200" width="320" height="250" fill="#2e6bff" stroke="#111" stroke-width="5"/><path d="M360 420l90-150l70 100l40-60l60 110z" fill="#fff" stroke="#111" stroke-width="5"/></g>
        <g class="sc" data-r="-3"><rect x="120" y="400" width="280" height="190" fill="#fff" stroke="#111" stroke-width="5"/><g stroke="#111" stroke-width="5"><path d="M150 450h220M150 490h180M150 530h200"/></g></g>
        <g class="sc" data-r="14"><rect x="470" y="470" width="150" height="40" fill="#ffd34a" opacity=".9"/></g>`);
      const cs = [...h.querySelectorAll('.sc')];
      TICKS.push(t => cs.forEach((c, k) => { const p = eo3((t - t0 - k * .25) / .45); const st = Math.floor(t * 8) % 2 ? 1 : -1; c.style.transformBox = 'fill-box'; c.style.transformOrigin = 'center'; c.style.opacity = clamp(p * 4); c.style.transform = `rotate(${+c.dataset.r + st * .6}deg) scale(${1.4 - .4 * p}) translateY(${(1 - p) * 120}px)`; }));
      return h;
    },
    lowpoly(sc, t0) {
      const R = rng(7); const cols = 7, rows = 5, W = 720 / cols, H = 520 / rows; const pts = [];
      for (let j = 0; j <= rows; j++) { pts[j] = []; for (let i = 0; i <= cols; i++) pts[j][i] = [i * W + (i > 0 && i < cols ? (R() - .5) * W * .7 : 0), 90 + j * H + (j > 0 && j < rows ? (R() - .5) * H * .7 : 0)]; }
      let s = '';
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const a = pts[j][i], b = pts[j][i + 1], c = pts[j + 1][i], d = pts[j + 1][i + 1];
        [[a, b, c], [b, d, c]].forEach((tr, k) => { const cx = (tr[0][0] + tr[1][0] + tr[2][0]) / 3, cy = (tr[0][1] + tr[1][1] + tr[2][1]) / 3;
          const l = clamp(.25 + .55 * (1 - cy / 700) + (R() - .5) * .25), hue = 190 + 90 * (cx / 720);
          s += `<polygon class="tri" data-d="${(cx / 720 + cy / 700) * .5}" points="${tr.map(p => p.join(',')).join(' ')}" fill="hsl(${hue} 70% ${Math.round(l * 100)}%)" stroke="rgba(255,255,255,.12)" stroke-width="1.2"/>`; });
      }
      const h = svg(sc.stage, s); const ts = [...h.querySelectorAll('.tri')];
      TICKS.push(t => ts.forEach(tr => { const p = eo3((t - t0 - tr.dataset.d * 1.2) / .5); tr.style.opacity = clamp(p * 2); tr.style.transformBox = 'fill-box'; tr.style.transformOrigin = 'center'; tr.style.transform = `scale(${.3 + .7 * p}) rotate(${(1 - p) * 40}deg)`; }));
      return h;
    },
    anime(sc, t0) {
      let rays = ''; const R = rng(11);
      for (let k = 0; k < 46; k++) { const a = k / 46 * Math.PI * 2, w = .02 + R() * .035, r0 = 150 + R() * 70, r1 = 520; rays += `<polygon fill="#111" points="${360 + Math.cos(a - w) * r1},${330 + Math.sin(a - w) * r1} ${360 + Math.cos(a + w) * r1},${330 + Math.sin(a + w) * r1} ${360 + Math.cos(a) * r0},${330 + Math.sin(a) * r0}"/>`; }
      const h = svg(sc.stage, `<g class="rays">${rays}</g>
        <circle cx="360" cy="330" r="130" fill="#ffe14a" stroke="#111" stroke-width="8"/>
        <g class="face"><path d="M290 310q30-30 60 0M370 310q30-30 60 0" stroke="#111" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M310 360q50 55 100 0z" fill="#ff3d71" stroke="#111" stroke-width="7" stroke-linejoin="round"/><circle cx="290" cy="345" r="14" fill="#ff8aa6" opacity=".8"/><circle cx="430" cy="345" r="14" fill="#ff8aa6" opacity=".8"/></g>
        <g class="pet"></g>`);
      const rays_ = h.querySelector('.rays'), petG = h.querySelector('.pet'); const P = []; const R2 = rng(5);
      for (let k = 0; k < 14; k++) { const n = document.createElementNS(NS, 'path'); n.setAttribute('d', 'M0 0q10-18 22 0q-10 18-22 0z'); n.setAttribute('fill', '#ffb7c9'); n.setAttribute('stroke', '#111'); n.setAttribute('stroke-width', '2'); petG.appendChild(n); P.push([n, R2() * 720, R2() * 700, .5 + R2()]); }
      TICKS.push(t => { const p = clamp((t - t0) / .35); rays_.style.transformOrigin = '360px 330px'; rays_.style.transform = `rotate(${(t * 6) % 360}deg) scale(${.2 + .8 * eo3(p)})`; rays_.style.opacity = (Math.floor(t * 12) % 2 ? .85 : 1) * p;
        h.querySelector('.face').style.transform = `translateY(${Math.sin(t * 6) * 3}px)`;
        P.forEach(([n, x, y, v]) => { const q = ((t - t0) * 60 * v + y) % 760; n.setAttribute('transform', `translate(${(x + Math.sin(t * 2 + x) * 40 + (t - t0) * 40 * v) % 760},${q - 30}) rotate(${t * 120 * v})`); }); });
      return h;
    },
    flat(sc, t0) {
      const h = svg(sc.stage, `<circle class="s" data-i="0" cx="200" cy="470" r="110" fill="#ff6b57"/><rect class="s" data-i="1" x="330" y="360" width="200" height="200" rx="26" fill="#6c5ce7"/><polygon class="s" data-i="2" points="470,150 590,360 350,360" fill="#ffd23f"/><circle class="s" data-i="3" cx="580" cy="520" r="55" fill="#1b1b3a"/><rect class="s" data-i="4" x="90" y="200" width="150" height="40" rx="20" fill="#2ec4b6"/>`);
      const ss = [...h.querySelectorAll('.s')];
      TICKS.push(t => ss.forEach((s, k) => { const i = +s.dataset.i, p = eob((t - t0 - i * .12) / .55); s.style.transformBox = 'fill-box'; s.style.transformOrigin = 'center'; s.style.transform = `translateY(${Math.sin(t * 2.4 + i) * 14}px) rotate(${Math.sin(t * 1.3 + i) * 12 + (1 - p) * 90}deg) scale(${p})`; }));
      return h;
    },
    kinetic(sc, t0) {
      const words = ['MOVE', 'TYPE', 'FRAME', 'BEAT', 'CUT']; const h = mk(sc.stage, 'hero', null); const els = words.map((w, k) => mk(h, null, w, { position: 'absolute', left: '20px', top: (k * 130) + 'px', font: '800 150px JK', letterSpacing: '-.06em', color: k % 2 ? '#c6ff3d' : 'transparent', webkitTextStroke: k % 2 ? '0' : '3px #fff', whiteSpace: 'nowrap' }));
      TICKS.push(t => els.forEach((e, k) => { const p = eo3((t - t0 - k * .18) / .5); e.style.opacity = clamp(p * 3); e.style.translate = `${(k % 2 ? 1 : -1) * (1 - p) * 700 + Math.sin(t * 1.5 + k) * 18}px 0`; }));
      return h;
    }
  };

  const COLS = ['#4cc9a8', '#ff7a59', '#5b8def'], COLD = ['#2a9b7e', '#d9532f', '#3a64c4'];
  // standard layout: sentence 0 hook, 1..3 points, 4..5 outro (script scene fields 0,1,2)
  function standard(c) {
    const acc = c.accent || '#ffd24a';
    let sc = scene(0, 0, acc);
    beat(sc, S0(0) + .05, S1(0) + .6, c.kick, c.hook);
    HERO[STYLE](sc, S0(0) + .1);
    sc = scene(1, 3, acc);
    c.points.forEach((p, k) => {
      const row = mk(sc.stage, 'pc', `<div class="pn">${k + 1}</div><div class="pt">${p[0]}<small>${p[1]}</small></div>`, { top: (40 + k * 190) + 'px', '--cc': COLS[k], '--cd': COLD[k], height: '160px' });
      an(row, S0(k + 1) + .02, k % 2 ? 'slideL' : 'slideR', .45, 'pop');
      row.style.setProperty('--cc', COLS[k]); row.style.setProperty('--cd', COLD[k]);
    });
    beat(sc, S0(1) + .05, S1(3) + .4, c.kick2 || c.kick, c.mid);
    sc = scene(4, 5, acc);
    beat(sc, S0(4) + .05, S0(5), c.kick, c.outro1);
    beat(sc, S0(5) + .02, S1(5) + .6, c.kick, c.outro2);
    const h = HERO[STYLE](sc, S0(4) + .1); h.style.transformOrigin = '50% 40%'; h.style.scale = '.8';
    EVENTS.push({ t: S0(5) + .3, k: 'ding' });
  }

  window.addEventListener('load', function () {
  // stepped motion for stop-motion looks
  const STEP = { papercut: 12, clay: 10, anime: 12, collage: 10 }[STYLE];
  if (STEP) { const _r = window.render; window.render = t => _r(Math.floor(t * STEP) / STEP + .0001); }
  // wobble (hand-made feel)
  if (STYLE === 'clay' || STYLE === 'papercut') {
    const R = rng(3); const _r2 = window.render; window.render = t => { _r2(t); const f = Math.floor(t * (STEP || 12)); const q = rng(f * 7 + 1); document.querySelectorAll('.pc,.h').forEach((e, k) => { e.style.rotate = ((q() - .5) * (STYLE === 'clay' ? 1.4 : 1.8)) + 'deg'; }); };
  }
  });
  return { standard, HERO, STYLE };
})();
