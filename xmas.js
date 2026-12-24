/* Christmas 2026: snow on every screen, red wreath cards with snow that shakes off on tap.
   Shows 24-26 Dec (Singapore time) only, then turns itself off. Safe to delete this whole block later. */
(function () {
  const inSeason = () => { const d = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10); return d >= '2026-12-24' && d <= '2026-12-26'; };
  if (!inSeason()) return;
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = Math.random, DPR = Math.min(window.devicePixelRatio || 1, 2), N = 48, MAX = 20;
  const grid = document.querySelector('#panel-practice .module-grid');
  const cards = grid ? Array.from(grid.querySelectorAll('.module-card')) : [];

  const style = document.createElement('style');
  style.textContent = `
.xmas body:has(#app-screen.active #panel-practice:not([style*="none"])){background:#8ea6e0}
.xmas #panel-practice .module-grid{position:relative;margin-top:22px}
.xmas #panel-practice .module-card{background:#c62828;border:3px solid #b91c1c;overflow:visible;touch-action:manipulation}
.xmas #panel-practice .module-card.active{border-color:#f5b82e;background:#c62828;box-shadow:0 0 0 3px rgba(245,184,46,.45)}
.xmas #panel-practice .module-card .module-name,.xmas #panel-practice .module-card .module-count{color:#fff}
.xmas #panel-practice .module-card .module-icon{margin-top:10px}
.xmas #panel-practice .module-card .module-today:not(.lit){background:#fff;color:#5a6a8a}
.xmas #panel-practice .module-card .topic-done-badge{top:auto;bottom:12px;color:#fff}
@media(max-width:480px){.xmas #panel-practice .module-grid{gap:30px}}
.xmas-wreath{position:absolute;right:0;top:-10px;width:48%;max-width:104px;height:auto;z-index:3;pointer-events:none}
.xmas-shake{animation:xmas-sh .28s}
@keyframes xmas-sh{20%{transform:translateX(-5px) rotate(-1deg)}45%{transform:translateX(5px) rotate(1deg)}70%{transform:translateX(-3px)}}
#xmas-sky{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:9000}
#xmas-pile{position:absolute;left:0;top:-40px;pointer-events:none;z-index:2}
#xmas-toggle{position:fixed;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:9001;font:600 12px Inter,sans-serif;color:#1a3a6b;background:#fff;border:1.5px solid #93c5fd;border-radius:999px;padding:8px 12px;box-shadow:0 2px 8px rgba(0,0,0,.18);cursor:pointer}
@media print{#xmas-sky,#xmas-pile,#xmas-toggle{display:none}}
/* Keep the fish game clear: no snow or button while it is open. */
.xmas body:has(.oc) #xmas-sky,.xmas body:has(.oc) #xmas-toggle{display:none!important}`;
  document.head.appendChild(style);
  document.documentElement.classList.add('xmas');

  cards.forEach(c => c.insertAdjacentHTML('beforeend', '<img class="xmas-wreath" src="/xmas-wreath.png" alt="">'));

  function canvas(id, parent) { const c = document.createElement('canvas'); c.id = id; c.setAttribute('aria-hidden', 'true'); parent.appendChild(c); return c; }
  function fit(c, w, h) {
    if (c._w === w && c._h === h) return;
    c._w = w; c._h = h; c.width = w * DPR; c.height = h * DPR; c.style.width = w + 'px'; c.style.height = h + 'px';
    c.getContext('2d').setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  function sprite(core, edge) {
    const s = document.createElement('canvas'); s.width = s.height = 32;
    const x = s.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, core); gr.addColorStop(.55, edge); gr.addColorStop(1, 'rgba(150,180,215,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 32, 32); return s;
  }
  // Soft dots are only used for the snow piled on the cards.
  const soft = sprite('rgba(255,255,255,1)', 'rgba(150,182,222,.85)');
  // Six-arm snowflake, drawn once and then stamped. The soft blue shadow keeps it visible on white pages.
  function crystal(branches) {
    const s = document.createElement('canvas'); s.width = s.height = 64;
    const g = s.getContext('2d');
    g.translate(32, 32); g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineWidth = branches ? 3.6 : 6;
    g.shadowColor = 'rgba(64,100,180,.9)'; g.shadowBlur = 3;
    g.beginPath();
    for (let i = 0; i < 6; i++) {
      g.moveTo(0, 0); g.lineTo(0, -27);
      if (branches) [[.45, .32], [.7, .22]].forEach(([d, l]) => { g.moveTo(-27 * l, -27 * (d + l)); g.lineTo(0, -27 * d); g.lineTo(27 * l, -27 * (d + l)); });
      g.rotate(Math.PI / 3);
    }
    g.stroke(); return s;
  }
  const small = crystal(false), big = crystal(true);
  const dot = (g, img, x, y, r, a) => { g.globalAlpha = a; g.drawImage(img, x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };

  const sky = canvas('xmas-sky', document.body), pile = cards.length ? canvas('xmas-pile', grid) : null;
  const shape = i => Math.min(1, Math.sin(Math.PI * (i + .5) / N) * 2.4);
  const lump = Array.from({ length: N }, (_, i) => 1 + Math.sin(i * .55) * .14 + (R() - .5) * .1);
  const piles = cards.map(() => Array.from({ length: N }, (_, i) => shape(i) * 12));
  let flakes = [], bits = [], W = 0, H = 0;

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    fit(sky, w, h);
    if (Math.abs(w - W) > 40 || !flakes.length) {
      const n = Math.round(Math.min(90, Math.max(40, w * h / 9000)));
      flakes = Array.from({ length: n }, (_, i) => {
        const k = i / n, size = k < .57 ? 3 + R() * 1.5 : k < .88 ? 6 + R() * 3 : 11 + R() * 4;
        return { x: R() * w, y: R() * h, size, z: k < .57 ? .4 : k < .88 ? .7 : 1.1, p: R() * 6, a: R() * 6, s: (R() - .5) * .016 };
      });
    }
    W = w; H = h;
  }

  const box = c => ({ x: c.offsetLeft + 4, y: c.offsetTop + 40 + 5, w: c.offsetWidth - 8 });
  function cap(g, c, k) {
    const b = box(c), p = piles[k], s = b.w / (N - 1);
    const top = p.map((h, i) => [b.x + i * s, b.y - h * lump[i]]);
    const low = p.map((h, i) => [b.x + i * s, b.y + (h > 3 ? Math.min(h * .3, 6) + Math.max(0, Math.sin(i * .7 + k)) * h * .28 : h * .2)]).reverse();
    const pts = top.concat(low);
    g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) { const a = pts[i], n = pts[(i + 1) % pts.length]; g.quadraticCurveTo(a[0], a[1], (a[0] + n[0]) / 2, (a[1] + n[1]) / 2); }
    g.closePath();
    const gr = g.createLinearGradient(0, b.y - MAX, 0, b.y + 10);
    gr.addColorStop(0, '#fff'); gr.addColorStop(.6, '#f4f8ff'); gr.addColorStop(1, '#c3d6f0');
    g.save(); g.shadowColor = 'rgba(40,20,60,.35)'; g.shadowBlur = 7; g.shadowOffsetY = 3; g.fillStyle = gr; g.fill(); g.restore();
    g.strokeStyle = 'rgba(147,180,220,.55)'; g.lineWidth = 1; g.stroke();
  }

  function drawPile() {
    if (!pile || !grid.offsetWidth) return;
    fit(pile, grid.offsetWidth, grid.offsetHeight + 130);
    const g = pile.getContext('2d');
    g.clearRect(0, 0, pile._w, pile._h);
    cards.forEach((c, k) => cap(g, c, k));
    bits.forEach(f => dot(g, soft, f.x, f.y, f.r * 1.5, Math.max(0, f.a)));
  }

  cards.forEach((c, k) => c.addEventListener('click', () => {
    const b = box(c);
    piles[k].forEach((h, i) => {
      const lose = h * .55;
      piles[k][i] = h - lose < 1.5 ? 0 : h - lose;
      if (!still && lose > 1) bits.push({ x: b.x + (i + R()) * b.w / N, y: b.y - h * R(), vx: (R() - .5) * 3, vy: -R() * 2, r: 1.5 + R() * lose * .4, a: 1 });
    });
    if (still) { drawPile(); return; }
    c.classList.remove('xmas-shake'); void c.offsetWidth; c.classList.add('xmas-shake');
  }));

  // Button to switch the falling snow off (snow piled on the cards stays). The choice is remembered on this device.
  let snowOn = true;
  try { snowOn = localStorage.getItem('al1_xmas_snow') !== 'off'; } catch (e) {}
  let btn = null;
  if (!still) {
    btn = document.createElement('button'); btn.id = 'xmas-toggle'; btn.type = 'button';
    const paint = () => { btn.textContent = snowOn ? '❄️ Snow: On' : '❄️ Snow: Off'; btn.setAttribute('aria-pressed', snowOn); sky.style.display = snowOn ? '' : 'none'; };
    btn.addEventListener('click', () => { snowOn = !snowOn; try { localStorage.setItem('al1_xmas_snow', snowOn ? 'on' : 'off'); } catch (e) {} paint(); });
    document.body.appendChild(btn); paint();
  }

  let last = 0, t = 0, raf = 0;
  function tick(now) {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(3, last ? (now - last) / 16.7 : 1); last = now; t += .01 * dt;
    const g = sky.getContext('2d'), wind = Math.sin(t * .7) * .35;
    g.clearRect(0, 0, W, H);
    if (snowOn) flakes.forEach(f => {
      f.p += (.015 + f.z * .01) * dt; f.y += f.z * .8 * dt; f.x += (wind + Math.sin(f.p) * .45) * f.z * dt;
      if (f.y > H + 18) { f.y = -18; f.x = R() * W; }
      f.x = (f.x + W) % W;
      f.a += f.s * dt;
      const q = f.size * 32 / 27; // sprite has a margin for the shadow
      g.save(); g.translate(f.x, f.y); g.rotate(f.a); g.globalAlpha = f.z < .6 ? .8 : .95;
      g.drawImage(f.size > 5.5 ? big : small, -q, -q, q * 2, q * 2); g.restore();
    });
    piles.forEach(p => {
      const i = R() * N | 0, add = .25 * dt;
      for (let d = -3; d <= 3; d++) { const j = i + d; if (j >= 0 && j < N) p[j] = Math.min(MAX * shape(j), p[j] + add * (1 - Math.abs(d) / 4)); }
    });
    bits.forEach(f => { f.vy += .22 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.a -= .016 * dt; });
    bits = bits.filter(f => f.a > 0);
    drawPile();
  }

  resize();
  window.addEventListener('resize', resize);
  if (still) {
    // Reduced motion: keep the Christmas look and a still snow pile, no falling snow.
    if (window.ResizeObserver && grid) new ResizeObserver(drawPile).observe(grid);
  } else raf = requestAnimationFrame(tick);

  const timer = setInterval(() => {
    if (inSeason()) return;
    clearInterval(timer); cancelAnimationFrame(raf);
    sky.remove(); if (btn) btn.remove(); if (pile) pile.remove(); style.remove();
    document.querySelectorAll('.xmas-wreath').forEach(e => e.remove());
    document.documentElement.classList.remove('xmas');
  }, 60000);
})();
