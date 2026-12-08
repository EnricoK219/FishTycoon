// ============================================================
//  ANGEL TYCOON – Grafik (Canvas, Cartoon-Stil)
// ============================================================

const W = 1600, H = 900;
const POND = { x: 800, y: 395, rx: 330, ry: 175 };
const FISHER_ANGLES = [165, 205, 250, 290, 335, 15];
const FONT = '"Fredoka", "Segoe UI", sans-serif';

function fisherPos(i) {
  const a = FISHER_ANGLES[i] * Math.PI / 180;
  return { x: POND.x + Math.cos(a) * (POND.rx + 85), y: POND.y + Math.sin(a) * (POND.ry + 72) };
}
const PLAYER_POS = { x: 800, y: POND.y + POND.ry + 44 };
function bobberPos(p) { return { x: POND.x + (p.x - POND.x) * 0.52, y: POND.y + (p.y - POND.y) * 0.5 }; }

function rng(seed) {
  return function () {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function shade(hex, amt) {
  let c = hex.replace('#', ''); if (c.length === 3) c = c.split('').map(x => x + x).join('');
  let r = parseInt(c.substr(0, 2), 16), g = parseInt(c.substr(2, 2), 16), b = parseInt(c.substr(4, 2), 16);
  if (amt < 0) { r *= 1 + amt; g *= 1 + amt; b *= 1 + amt; }
  else { r += (255 - r) * amt; g += (255 - g) * amt; b += (255 - b) * amt; }
  return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
}
function rrect(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
let OL = '#2b1d12';
function fs(ctx, fill, lw) { ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = lw || 3.5; ctx.strokeStyle = OL; ctx.stroke(); }
function circ(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); }
function ell(ctx, x, y, rx, ry, rot) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2); }
function shadow(ctx, x, y, rx, ry) { ctx.save(); ctx.globalAlpha = 0.22; ell(ctx, x, y, rx, ry); ctx.fillStyle = '#000'; ctx.fill(); ctx.restore(); }

// ---------------- Teich-Form ----------------
function pondPath(scaleR) {
  const p = new Path2D(); const n = 90;
  for (let i = 0; i <= n; i++) {
    const t = i / n * Math.PI * 2;
    const k = 1 + 0.045 * Math.sin(3 * t + 1) + 0.03 * Math.sin(5 * t + 2) + 0.02 * Math.sin(8 * t);
    const x = POND.x + Math.cos(t) * POND.rx * k * scaleR, y = POND.y + Math.sin(t) * POND.ry * k * scaleR;
    i ? p.lineTo(x, y) : p.moveTo(x, y);
  }
  p.closePath(); return p;
}
const PATH_POND = pondPath(1), PATH_POND_IN = pondPath(0.93), PATH_RIM = pondPath(1.07);
function clearingPath() {
  const p = new Path2D(); const n = 90;
  for (let i = 0; i <= n; i++) {
    const t = i / n * Math.PI * 2;
    const k = 1 + 0.05 * Math.sin(4 * t + 0.5) + 0.04 * Math.sin(7 * t + 1.3) + 0.03 * Math.sin(11 * t);
    const x = POND.x + Math.cos(t) * (POND.rx + 200) * k, y = POND.y + 25 + Math.sin(t) * (POND.ry + 160) * k;
    i ? p.lineTo(x, y) : p.moveTo(x, y);
  }
  p.closePath(); return p;
}
const PATH_CLEARING = clearingPath();

// ---------------- Deko-Elemente ----------------
const Props = {
  bush(ctx, x, y, s, c) {
    c = c || '#58b83a'; shadow(ctx, x, y + 4 * s, 46 * s, 14 * s);
    ctx.beginPath();
    ctx.arc(x - 26 * s, y - 14 * s, 22 * s, Math.PI * 0.6, Math.PI * 1.6);
    ctx.arc(x - 6 * s, y - 34 * s, 26 * s, Math.PI * 1.05, Math.PI * 1.85);
    ctx.arc(x + 22 * s, y - 22 * s, 24 * s, Math.PI * 1.3, Math.PI * 0.35);
    ctx.lineTo(x - 32 * s, y);
    ctx.closePath(); fs(ctx, c);
    ctx.fillStyle = shade(c, 0.25);
    circ(ctx, x - 10 * s, y - 38 * s, 7 * s); ctx.fill(); circ(ctx, x + 16 * s, y - 28 * s, 5 * s); ctx.fill();
  },
  tree(ctx, x, y, s, c) {
    c = c || '#4fa832'; shadow(ctx, x, y + 2, 50 * s, 16 * s);
    ctx.beginPath(); rrect(ctx, x - 9 * s, y - 50 * s, 18 * s, 52 * s, 5 * s); fs(ctx, '#8a5a2e');
    ctx.beginPath(); circ(ctx, x, y - 92 * s, 50 * s); fs(ctx, c);
    ctx.beginPath(); circ(ctx, x - 34 * s, y - 66 * s, 30 * s); fs(ctx, c);
    ctx.beginPath(); circ(ctx, x + 34 * s, y - 66 * s, 30 * s); fs(ctx, c);
    ctx.fillStyle = shade(c, 0.25); circ(ctx, x - 14 * s, y - 112 * s, 12 * s); ctx.fill();
  },
  pine(ctx, x, y, s, snow) {
    shadow(ctx, x, y + 2, 34 * s, 12 * s);
    ctx.beginPath(); rrect(ctx, x - 7 * s, y - 24 * s, 14 * s, 26 * s, 3 * s); fs(ctx, '#7a4a2a');
    const c = '#2f8a5a';
    for (let i = 0; i < 3; i++) {
      const yy = y - 20 * s - i * 34 * s, w = (48 - i * 11) * s;
      ctx.beginPath(); ctx.moveTo(x - w, yy); ctx.lineTo(x, yy - 58 * s); ctx.lineTo(x + w, yy); ctx.closePath(); fs(ctx, c);
      if (snow) { ctx.beginPath(); ctx.moveTo(x - w * 0.45, yy - 32 * s); ctx.lineTo(x, yy - 58 * s); ctx.lineTo(x + w * 0.45, yy - 32 * s);
        ctx.quadraticCurveTo(x, yy - 26 * s, x - w * 0.45, yy - 32 * s); ctx.fillStyle = '#fff'; ctx.fill(); }
    }
  },
  rock(ctx, x, y, s, c, snow) {
    c = c || '#9aa0a8'; shadow(ctx, x, y + 2, 30 * s, 9 * s);
    ctx.beginPath(); ctx.moveTo(x - 30 * s, y); ctx.lineTo(x - 22 * s, y - 26 * s); ctx.lineTo(x - 2 * s, y - 38 * s);
    ctx.lineTo(x + 20 * s, y - 28 * s); ctx.lineTo(x + 30 * s, y); ctx.closePath(); fs(ctx, c);
    ctx.beginPath(); ctx.moveTo(x - 18 * s, y - 24 * s); ctx.lineTo(x - 2 * s, y - 34 * s); ctx.lineTo(x + 4 * s, y - 20 * s); ctx.closePath();
    ctx.fillStyle = snow ? '#fff' : shade(c, 0.3); ctx.fill();
  },
  tent(ctx, x, y, s) {
    shadow(ctx, x, y + 4, 90 * s, 22 * s);
    ctx.beginPath(); ctx.moveTo(x - 90 * s, y); ctx.lineTo(x, y - 120 * s); ctx.lineTo(x + 90 * s, y); ctx.closePath(); fs(ctx, '#e8d4b0');
    ctx.save(); ctx.clip();
    ctx.fillStyle = '#d0503a'; ctx.fillRect(x - 60 * s, y - 70 * s, 34 * s, 30 * s); ctx.fillRect(x + 20 * s, y - 40 * s, 40 * s, 40 * s);
    ctx.fillStyle = '#7aa04a'; ctx.fillRect(x - 20 * s, y - 100 * s, 30 * s, 26 * s);
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(x - 90 * s, y); ctx.lineTo(x, y - 120 * s); ctx.lineTo(x + 90 * s, y); ctx.closePath();
    ctx.lineWidth = 4; ctx.strokeStyle = OL; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 26 * s, y); ctx.lineTo(x, y - 62 * s); ctx.lineTo(x + 26 * s, y); ctx.closePath(); fs(ctx, '#3a2414');
    ctx.lineWidth = 6 * s; ctx.strokeStyle = '#8a5a2e'; ctx.beginPath(); ctx.moveTo(x, y - 120 * s); ctx.lineTo(x - 14 * s, y - 140 * s);
    ctx.moveTo(x, y - 120 * s); ctx.lineTo(x + 14 * s, y - 140 * s); ctx.stroke();
  },
  campfire(ctx, x, y, s) {
    shadow(ctx, x, y + 4, 44 * s, 12 * s);
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; ctx.beginPath(); ell(ctx, x + Math.cos(a) * 32 * s, y + Math.sin(a) * 12 * s, 11 * s, 8 * s); fs(ctx, '#8a8e96', 2.5); }
    ctx.beginPath(); ctx.moveTo(x - 16 * s, y); ctx.quadraticCurveTo(x - 18 * s, y - 34 * s, x, y - 52 * s); ctx.quadraticCurveTo(x + 18 * s, y - 34 * s, x + 16 * s, y); ctx.closePath(); fs(ctx, '#ff7a1a', 3);
    ctx.beginPath(); ctx.moveTo(x - 8 * s, y); ctx.quadraticCurveTo(x - 8 * s, y - 20 * s, x, y - 30 * s); ctx.quadraticCurveTo(x + 8 * s, y - 20 * s, x + 8 * s, y); ctx.closePath(); ctx.fillStyle = '#ffd84a'; ctx.fill();
  },
  barrel(ctx, x, y, s) {
    shadow(ctx, x, y + 2, 24 * s, 8 * s);
    ctx.beginPath(); ctx.moveTo(x - 20 * s, y - 50 * s); ctx.quadraticCurveTo(x - 27 * s, y - 25 * s, x - 20 * s, y);
    ctx.lineTo(x + 20 * s, y); ctx.quadraticCurveTo(x + 27 * s, y - 25 * s, x + 20 * s, y - 50 * s); ctx.closePath(); fs(ctx, '#a8703a');
    ctx.strokeStyle = OL; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 24 * s, y - 14 * s); ctx.lineTo(x + 24 * s, y - 14 * s);
    ctx.moveTo(x - 24 * s, y - 36 * s); ctx.lineTo(x + 24 * s, y - 36 * s); ctx.stroke();
    ctx.beginPath(); ell(ctx, x, y - 50 * s, 20 * s, 7 * s); fs(ctx, '#c88a4a', 3);
  },
  log(ctx, x, y, s) {
    shadow(ctx, x, y + 2, 40 * s, 9 * s);
    ctx.beginPath(); rrect(ctx, x - 38 * s, y - 20 * s, 76 * s, 20 * s, 9 * s); fs(ctx, '#8a5a2e');
    ctx.beginPath(); ell(ctx, x + 36 * s, y - 10 * s, 8 * s, 10 * s); fs(ctx, '#e8c890', 3);
  },
  mushroom(ctx, x, y, s, c) {
    c = c || '#e84a3a';
    ctx.beginPath(); rrect(ctx, x - 5 * s, y - 16 * s, 10 * s, 16 * s, 3 * s); fs(ctx, '#f4ead8', 2.5);
    ctx.beginPath(); ctx.arc(x, y - 14 * s, 14 * s, Math.PI, 0); ctx.closePath(); fs(ctx, c, 2.5);
    ctx.fillStyle = '#fff'; circ(ctx, x - 5 * s, y - 20 * s, 2.5 * s); ctx.fill(); circ(ctx, x + 5 * s, y - 22 * s, 2 * s); ctx.fill();
  },
  flower(ctx, x, y, s, c) {
    ctx.fillStyle = c || '#fff';
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; circ(ctx, x + Math.cos(a) * 4 * s, y + Math.sin(a) * 4 * s, 3.4 * s); ctx.fill(); }
    ctx.fillStyle = '#ffcf3a'; circ(ctx, x, y, 2.6 * s); ctx.fill();
  },
  lantern(ctx, x, y, s) {
    shadow(ctx, x, y + 2, 14 * s, 5 * s);
    ctx.beginPath(); rrect(ctx, x - 13 * s, y - 40 * s, 26 * s, 38 * s, 5 * s); fs(ctx, '#4a4e58');
    ctx.beginPath(); rrect(ctx, x - 8 * s, y - 34 * s, 16 * s, 26 * s, 3 * s); ctx.fillStyle = '#ffd84a'; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y - 44 * s, 8 * s, Math.PI, 0); ctx.lineWidth = 3; ctx.strokeStyle = OL; ctx.stroke();
  },
  fence(ctx, x, y, s) {
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x + i * 22 * s - 8 * s, y); ctx.lineTo(x + i * 22 * s - 8 * s, y - 40 * s); ctx.lineTo(x + i * 22 * s, y - 52 * s);
      ctx.lineTo(x + i * 22 * s + 8 * s, y - 40 * s); ctx.lineTo(x + i * 22 * s + 8 * s, y); ctx.closePath(); fs(ctx, '#c8935a', 3); }
  },
  cabin(ctx, x, y, s) {
    shadow(ctx, x, y + 4, 90 * s, 18 * s);
    ctx.beginPath(); ctx.rect(x - 70 * s, y - 70 * s, 140 * s, 70 * s); fs(ctx, '#9a6a3a');
    ctx.strokeStyle = shade('#9a6a3a', -0.35); ctx.lineWidth = 2;
    for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x - 70 * s, y - i * 14 * s); ctx.lineTo(x + 70 * s, y - i * 14 * s); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(x - 86 * s, y - 66 * s); ctx.lineTo(x, y - 130 * s); ctx.lineTo(x + 86 * s, y - 66 * s); ctx.closePath(); fs(ctx, '#6a3a2a');
    ctx.beginPath(); ctx.moveTo(x - 60 * s, y - 88 * s); ctx.lineTo(x, y - 130 * s); ctx.lineTo(x + 60 * s, y - 88 * s); ctx.quadraticCurveTo(x, y - 100 * s, x - 60 * s, y - 88 * s); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.beginPath(); rrect(ctx, x - 14 * s, y - 44 * s, 28 * s, 44 * s, 4 * s); fs(ctx, '#5a3418', 3);
    ctx.beginPath(); ctx.rect(x + 28 * s, y - 52 * s, 26 * s, 22 * s); fs(ctx, '#ffe08a', 3);
  },
  mountain(ctx, x, y, s) {
    ctx.beginPath(); ctx.moveTo(x - 160 * s, y); ctx.lineTo(x - 20 * s, y - 190 * s); ctx.lineTo(x + 30 * s, y - 150 * s); ctx.lineTo(x + 70 * s, y - 210 * s); ctx.lineTo(x + 200 * s, y); ctx.closePath(); fs(ctx, '#8a94a8');
    ctx.beginPath(); ctx.moveTo(x - 62 * s, y - 132 * s); ctx.lineTo(x - 20 * s, y - 190 * s); ctx.lineTo(x + 12 * s, y - 164 * s); ctx.lineTo(x - 10 * s, y - 140 * s); ctx.lineTo(x - 30 * s, y - 150 * s); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + 40 * s, y - 166 * s); ctx.lineTo(x + 70 * s, y - 210 * s); ctx.lineTo(x + 104 * s, y - 160 * s); ctx.lineTo(x + 80 * s, y - 170 * s); ctx.closePath(); ctx.fill();
  },
  snow(ctx, x, y, s) { ctx.save(); ctx.globalAlpha = 0.85; ell(ctx, x, y, 60 * s, 18 * s); ctx.fillStyle = '#f4fbff'; ctx.fill(); ctx.restore(); },
  palm(ctx, x, y, s) {
    shadow(ctx, x + 20 * s, y + 2, 50 * s, 14 * s);
    ctx.beginPath(); ctx.moveTo(x - 8 * s, y); ctx.quadraticCurveTo(x - 4 * s, y - 70 * s, x + 18 * s, y - 130 * s); ctx.lineTo(x + 30 * s, y - 128 * s);
    ctx.quadraticCurveTo(x + 10 * s, y - 70 * s, x + 10 * s, y); ctx.closePath(); fs(ctx, '#b8844a');
    const cx = x + 24 * s, cy = y - 132 * s;
    [[-1, -0.3], [1, -0.2], [-0.8, 0.5], [0.9, 0.6], [0.1, -1]].forEach(([dx, dy]) => {
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.quadraticCurveTo(cx + dx * 50 * s, cy + dy * 50 * s - 30 * s, cx + dx * 80 * s, cy + dy * 60 * s + 10 * s);
      ctx.quadraticCurveTo(cx + dx * 40 * s, cy + dy * 30 * s, cx, cy); fs(ctx, '#3ab85a');
    });
    ctx.fillStyle = '#7a4a1a'; circ(ctx, cx - 6 * s, cy + 8 * s, 7 * s); ctx.fill(); circ(ctx, cx + 7 * s, cy + 9 * s, 7 * s); ctx.fill();
  },
  umbrella(ctx, x, y, s) {
    shadow(ctx, x, y + 4, 60 * s, 16 * s);
    ctx.lineWidth = 5 * s; ctx.strokeStyle = '#8a6a4a'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 90 * s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 70 * s, y - 70 * s); ctx.quadraticCurveTo(x, y - 140 * s, x + 70 * s, y - 70 * s); ctx.closePath(); fs(ctx, '#ff5a5a');
    ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(x - 25 * s, y - 130 * s, 18 * s, 70 * s); ctx.fillRect(x + 12 * s, y - 130 * s, 18 * s, 70 * s); ctx.restore();
    ctx.beginPath(); ctx.moveTo(x - 70 * s, y - 70 * s); ctx.quadraticCurveTo(x, y - 140 * s, x + 70 * s, y - 70 * s); ctx.closePath(); ctx.lineWidth = 3.5; ctx.strokeStyle = OL; ctx.stroke();
  },
  hut(ctx, x, y, s) {
    shadow(ctx, x, y + 4, 80 * s, 18 * s);
    ctx.beginPath(); ctx.rect(x - 55 * s, y - 55 * s, 110 * s, 55 * s); fs(ctx, '#d8b07a');
    ctx.beginPath(); rrect(ctx, x - 14 * s, y - 40 * s, 28 * s, 40 * s, 3 * s); fs(ctx, '#7a5a3a', 3);
    ctx.beginPath(); ctx.moveTo(x - 80 * s, y - 50 * s); ctx.lineTo(x, y - 115 * s); ctx.lineTo(x + 80 * s, y - 50 * s); ctx.closePath(); fs(ctx, '#e8c860');
    ctx.strokeStyle = '#b8983a'; ctx.lineWidth = 2;
    for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(x, y - 112 * s); ctx.lineTo(x + i * 22 * s, y - 52 * s); ctx.stroke(); }
  },
  starfish(ctx, x, y, s, c) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = (i % 2 ? 6 : 15) * s; i ? ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r) : ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    ctx.closePath(); fs(ctx, c || '#ff8a5a', 2.5);
  },
  shell(ctx, x, y, s) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, 12 * s, Math.PI * 1.1, Math.PI * 1.9); ctx.closePath(); fs(ctx, '#ffd8e0', 2.5);
  },
  crystal(ctx, x, y, s, c) {
    c = c || '#8a6aff'; shadow(ctx, x, y + 2, 30 * s, 9 * s);
    [[-16, 0.75, -0.25], [0, 1, 0], [16, 0.65, 0.3]].forEach(([dx, h, rot]) => {
      ctx.save(); ctx.translate(x + dx * s, y); ctx.rotate(rot);
      ctx.beginPath(); ctx.moveTo(-10 * s, 0); ctx.lineTo(-10 * s, -50 * h * s); ctx.lineTo(0, -66 * h * s); ctx.lineTo(10 * s, -50 * h * s); ctx.lineTo(10 * s, 0); ctx.closePath();
      ctx.shadowColor = c; ctx.shadowBlur = 18; fs(ctx, c); ctx.shadowBlur = 0;
      ctx.beginPath(); ctx.moveTo(-4 * s, -6 * s); ctx.lineTo(-4 * s, -50 * h * s); ctx.lineTo(0, -60 * h * s); ctx.lineTo(0, -6 * s); ctx.closePath(); ctx.fillStyle = shade(c, 0.45); ctx.fill();
      ctx.restore();
    });
  },
  glowshroom(ctx, x, y, s) {
    ctx.save(); ctx.shadowColor = '#5affe0'; ctx.shadowBlur = 16; Props.mushroom(ctx, x, y, s * 1.2, '#3ad8c8'); ctx.restore();
  },
  pillar(ctx, x, y, s) {
    shadow(ctx, x, y + 2, 24 * s, 8 * s);
    ctx.beginPath(); rrect(ctx, x - 18 * s, y - 86 * s, 36 * s, 86 * s, 6 * s); fs(ctx, '#6a6a98');
    ctx.save(); ctx.shadowColor = '#a8f0ff'; ctx.shadowBlur = 12; ctx.strokeStyle = '#a8f0ff'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x - 6 * s, y - 70 * s); ctx.lineTo(x + 6 * s, y - 58 * s); ctx.lineTo(x - 6 * s, y - 46 * s); ctx.moveTo(x, y - 34 * s); ctx.lineTo(x, y - 22 * s); ctx.stroke(); ctx.restore();
  },
  deadtree(ctx, x, y, s) {
    shadow(ctx, x, y + 2, 36 * s, 10 * s);
    ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 16 * s + 3;
    const br = () => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 70 * s); ctx.lineTo(x - 30 * s, y - 110 * s); ctx.moveTo(x, y - 70 * s); ctx.lineTo(x + 24 * s, y - 120 * s); ctx.moveTo(x - 1, y - 40 * s); ctx.lineTo(x + 26 * s, y - 60 * s); ctx.stroke(); };
    br(); ctx.strokeStyle = '#5a4a7a'; ctx.lineWidth = 16 * s; br(); ctx.lineCap = 'butt';
  },
  volcano(ctx, x, y, s) {
    shadow(ctx, x, y + 4, 170 * s, 26 * s);
    ctx.beginPath(); ctx.moveTo(x - 170 * s, y); ctx.lineTo(x - 46 * s, y - 150 * s); ctx.lineTo(x + 46 * s, y - 150 * s); ctx.lineTo(x + 170 * s, y); ctx.closePath(); fs(ctx, '#4a3434');
    ctx.beginPath(); ctx.moveTo(x - 46 * s, y - 150 * s); ctx.lineTo(x - 10 * s, y - 150 * s); ctx.lineTo(x - 60 * s, y); ctx.lineTo(x - 170 * s, y); ctx.closePath(); ctx.fillStyle = '#5e4444'; ctx.fill();
    ctx.save(); ctx.shadowColor = '#ff6a1a'; ctx.shadowBlur = 24;
    ctx.beginPath(); ell(ctx, x, y - 150 * s, 46 * s, 10 * s); fs(ctx, '#ff7a1a', 3);
    ctx.beginPath(); ctx.moveTo(x - 14 * s, y - 146 * s); ctx.quadraticCurveTo(x - 22 * s, y - 100 * s, x - 6 * s, y - 70 * s); ctx.quadraticCurveTo(x + 4 * s, y - 50 * s, x - 2 * s, y - 20 * s);
    ctx.lineTo(x + 10 * s, y - 24 * s); ctx.quadraticCurveTo(x + 14 * s, y - 60 * s, x + 6 * s, y - 80 * s); ctx.quadraticCurveTo(x - 2 * s, y - 110 * s, x + 12 * s, y - 146 * s); ctx.closePath(); fs(ctx, '#ff8a2a', 2.5);
    ctx.beginPath(); ctx.moveTo(x + 24 * s, y - 146 * s); ctx.quadraticCurveTo(x + 40 * s, y - 110 * s, x + 56 * s, y - 92 * s); ctx.lineTo(x + 64 * s, y - 98 * s); ctx.quadraticCurveTo(x + 46 * s, y - 120 * s, x + 36 * s, y - 148 * s); ctx.closePath(); fs(ctx, '#ffb03a', 2);
    ctx.restore();
    ctx.globalAlpha = 0.55; ctx.fillStyle = '#6a6060';
    [[0, -180, 26], [-18, -205, 20], [16, -222, 24], [-4, -250, 18]].forEach(([dx, dy, r]) => { circ(ctx, x + dx * s, y + dy * s, r * s); ctx.fill(); });
    ctx.globalAlpha = 1;
  },
  lavarock(ctx, x, y, s) {
    Props.rock(ctx, x, y, s, '#3a3030');
    ctx.save(); ctx.shadowColor = '#ff6a1a'; ctx.shadowBlur = 10; ctx.strokeStyle = '#ff8a2a'; ctx.lineWidth = 2.5 * s + 1; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 14 * s, y - 22 * s); ctx.lineTo(x - 4 * s, y - 14 * s); ctx.lineTo(x - 8 * s, y - 4 * s); ctx.moveTo(x - 4 * s, y - 14 * s); ctx.lineTo(x + 10 * s, y - 18 * s); ctx.lineTo(x + 16 * s, y - 8 * s); ctx.stroke(); ctx.restore();
  },
  vent(ctx, x, y, s) {
    ctx.beginPath(); ell(ctx, x, y, 26 * s, 10 * s); fs(ctx, '#2a2020', 2.5);
    ctx.save(); ctx.shadowColor = '#ff6a1a'; ctx.shadowBlur = 14; ctx.beginPath(); ell(ctx, x, y - 1, 13 * s, 4.5 * s); ctx.fillStyle = '#ff9a3a'; ctx.fill(); ctx.restore();
    ctx.globalAlpha = 0.45; ctx.fillStyle = '#8a8080';
    [[0, -16, 10], [-8, -32, 12], [6, -50, 14], [-2, -70, 12]].forEach(([dx, dy, r], i) => { ctx.globalAlpha = 0.45 - i * 0.08; circ(ctx, x + dx * s, y + dy * s, r * s); ctx.fill(); });
    ctx.globalAlpha = 1;
  },
  obsidian(ctx, x, y, s) {
    shadow(ctx, x, y + 2, 30 * s, 9 * s);
    [[-15, 0.7, -0.3], [0, 1, 0.05], [14, 0.6, 0.35]].forEach(([dx, h, rot]) => {
      ctx.save(); ctx.translate(x + dx * s, y); ctx.rotate(rot);
      ctx.beginPath(); ctx.moveTo(-11 * s, 0); ctx.lineTo(-8 * s, -46 * h * s); ctx.lineTo(0, -64 * h * s); ctx.lineTo(9 * s, -44 * h * s); ctx.lineTo(11 * s, 0); ctx.closePath(); fs(ctx, '#1e1626');
      ctx.beginPath(); ctx.moveTo(-3 * s, -6 * s); ctx.lineTo(-3 * s, -46 * h * s); ctx.lineTo(1 * s, -58 * h * s); ctx.lineTo(2 * s, -6 * s); ctx.closePath(); ctx.fillStyle = '#5a3a7a'; ctx.fill();
      ctx.save(); ctx.shadowColor = '#ff5a1a'; ctx.shadowBlur = 10; ctx.strokeStyle = '#ff7a2a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-10 * s, -2 * s); ctx.lineTo(10 * s, -2 * s); ctx.stroke(); ctx.restore();
      ctx.restore();
    });
  },
  charred(ctx, x, y, s) {
    shadow(ctx, x, y + 2, 36 * s, 10 * s);
    ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 16 * s + 3;
    const br = () => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 2 * s, y - 76 * s); ctx.lineTo(x - 26 * s, y - 112 * s); ctx.moveTo(x + 2 * s, y - 76 * s); ctx.lineTo(x + 28 * s, y - 116 * s); ctx.moveTo(x, y - 44 * s); ctx.lineTo(x - 24 * s, y - 62 * s); ctx.stroke(); };
    br(); ctx.strokeStyle = '#2e2422'; ctx.lineWidth = 16 * s; br(); ctx.lineCap = 'butt';
    ctx.save(); ctx.shadowColor = '#ff6a1a'; ctx.shadowBlur = 8; ctx.fillStyle = '#ff8a2a';
    [[-3, -30], [4, -58], [-14, -88], [18, -100]].forEach(([dx, dy]) => { circ(ctx, x + dx * s, y + dy * s, 2.4 * s); ctx.fill(); }); ctx.restore();
  },
  // ---- v3.8: Die Tiefe ----
  kelp(ctx, x, y, s) {
    ctx.lineCap = 'round';
    [[-12, 110, '#1a6a4a'], [0, 150, '#2a8a5a'], [12, 96, '#1a5a3a']].forEach(([dx, h, c], k) => {
      ctx.beginPath(); ctx.moveTo(x + dx * s, y);
      for (let q = 1; q <= 6; q++) ctx.quadraticCurveTo(x + (dx + (q % 2 ? 14 : -14)) * s, y - (q - 0.5) * h / 6 * s, x + dx * s, y - q * h / 6 * s);
      ctx.strokeStyle = OL; ctx.lineWidth = 10 * s; ctx.stroke(); ctx.strokeStyle = c; ctx.lineWidth = 6 * s; ctx.stroke();
    });
  },
  wreck(ctx, x, y, s) {
    shadow(ctx, x, y + 4, 110 * s, 18 * s);
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.12);
    ctx.beginPath(); ctx.moveTo(-110 * s, -20 * s); ctx.quadraticCurveTo(-90 * s, 14 * s, -20 * s, 16 * s); ctx.lineTo(80 * s, 10 * s); ctx.lineTo(112 * s, -36 * s); ctx.lineTo(60 * s, -26 * s); ctx.lineTo(40 * s, -40 * s); ctx.lineTo(10 * s, -24 * s); ctx.lineTo(-60 * s, -30 * s); ctx.closePath(); fs(ctx, '#3a2a22');
    ctx.strokeStyle = '#5a4434'; ctx.lineWidth = 3; for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * 26 * s, -26 * s); ctx.lineTo(k * 26 * s + 6 * s, 12 * s); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-10 * s, -24 * s); ctx.lineTo(-24 * s, -120 * s); ctx.lineWidth = 9 * s; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 5 * s; ctx.strokeStyle = '#5a4434'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-22 * s, -110 * s); ctx.lineTo(16 * s, -96 * s); ctx.lineTo(-18 * s, -70 * s); ctx.closePath(); ctx.fillStyle = 'rgba(200,190,160,0.5)'; ctx.fill();
    ctx.fillStyle = '#ffd23a'; ctx.globalAlpha = 0.8; circ(ctx, 30 * s, -6 * s, 4 * s); ctx.fill(); circ(ctx, 44 * s, -2 * s, 3 * s); ctx.fill();
    ctx.restore();
  },
  coral(ctx, x, y, s, c) {
    c = c || '#ff6a9a'; shadow(ctx, x, y + 2, 30 * s, 8 * s); ctx.lineCap = 'round';
    const br = (x0, y0, a, l, d) => { if (d > 3) return; const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = OL; ctx.lineWidth = (12 - d * 2.5) * s + 3; ctx.stroke(); ctx.strokeStyle = c; ctx.lineWidth = (12 - d * 2.5) * s; ctx.stroke(); br(x1, y1, a - 0.5, l * 0.72, d + 1); br(x1, y1, a + 0.45, l * 0.7, d + 1); };
    br(x, y, -Math.PI / 2, 34 * s, 0);
  },
  // ---- v3.6: Kristallgrotte ----
  stalagmite(ctx, x, y, s, c) {
    c = c || '#5a5680'; shadow(ctx, x, y + 2, 30 * s, 9 * s);
    [[-14, 0.6], [0, 1], [13, 0.75]].forEach(([dx, h]) => {
      ctx.beginPath(); ctx.moveTo(x + (dx - 12) * s, y); ctx.quadraticCurveTo(x + (dx - 6) * s, y - 50 * h * s, x + dx * s, y - 92 * h * s); ctx.quadraticCurveTo(x + (dx + 6) * s, y - 50 * h * s, x + (dx + 12) * s, y); ctx.closePath(); fs(ctx, c);
      ctx.beginPath(); ctx.moveTo(x + (dx - 5) * s, y - 6 * s); ctx.quadraticCurveTo(x + (dx - 3) * s, y - 46 * h * s, x + dx * s, y - 82 * h * s); ctx.lineTo(x + (dx - 1) * s, y - 6 * s); ctx.closePath(); ctx.fillStyle = shade(c, 0.25); ctx.fill();
    });
    ctx.save(); ctx.shadowColor = '#7affe8'; ctx.shadowBlur = 10; ctx.fillStyle = '#a8fff0'; circ(ctx, x + 1 * s, y - 70 * s, 2.2 * s); ctx.fill(); ctx.restore();
  },
  geode(ctx, x, y, s, c) {
    c = c || '#c87aff'; shadow(ctx, x, y + 2, 34 * s, 10 * s);
    ctx.beginPath(); ell(ctx, x, y - 18 * s, 34 * s, 22 * s); fs(ctx, '#5a5470');
    ctx.save(); ctx.shadowColor = c; ctx.shadowBlur = 20; ctx.beginPath(); ell(ctx, x, y - 20 * s, 23 * s, 14 * s); ctx.fillStyle = shade(c, -0.35); ctx.fill(); ctx.restore();
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, px = x + Math.cos(a) * 15 * s, py = y - 20 * s + Math.sin(a) * 8 * s;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a + 2.4) * 9 * s, py + Math.sin(a + 2.4) * 6 * s - 6 * s); ctx.lineTo(px + Math.cos(a - 2.4) * 9 * s, py + Math.sin(a - 2.4) * 6 * s - 6 * s); ctx.closePath(); ctx.fillStyle = i % 2 ? shade(c, 0.4) : c; ctx.fill(); }
    ctx.lineWidth = 2.5; ctx.strokeStyle = OL; ctx.beginPath(); ell(ctx, x, y - 20 * s, 23 * s, 14 * s); ctx.stroke();
  },
  // ---- v3.6: Himmelssee ----
  cloud(ctx, x, y, s) {
    ctx.save(); ctx.globalAlpha = 0.95;
    ctx.fillStyle = 'rgba(120,150,200,0.25)'; ell(ctx, x, y + 6 * s, 70 * s, 14 * s); ctx.fill();
    ctx.beginPath(); ctx.arc(x - 40 * s, y - 10 * s, 24 * s, Math.PI * 0.5, Math.PI * 1.5); ctx.arc(x - 14 * s, y - 30 * s, 28 * s, Math.PI, Math.PI * 1.9); ctx.arc(x + 22 * s, y - 24 * s, 26 * s, Math.PI * 1.2, Math.PI * 0.1); ctx.arc(x + 44 * s, y - 6 * s, 18 * s, Math.PI * 1.5, Math.PI * 0.5); ctx.closePath();
    ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#b8cce8'; ctx.stroke();
    ctx.fillStyle = '#eaf2ff'; ell(ctx, x, y - 4 * s, 50 * s, 8 * s); ctx.fill(); ctx.restore();
  },
  marble(ctx, x, y, s, broken) {
    shadow(ctx, x, y + 2, 26 * s, 8 * s);
    const h = (broken ? 62 : 104) * s;
    ctx.beginPath(); rrect(ctx, x - 22 * s, y - 12 * s, 44 * s, 12 * s, 3 * s); fs(ctx, '#f4f0e8');
    ctx.beginPath(); rrect(ctx, x - 15 * s, y - h, 30 * s, h - 10 * s, 2 * s); fs(ctx, '#ffffff');
    ctx.strokeStyle = '#d8d4cc'; ctx.lineWidth = 2; for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(x + k * 7 * s, y - h + 6 * s); ctx.lineTo(x + k * 7 * s, y - 16 * s); ctx.stroke(); }
    if (!broken) { ctx.beginPath(); rrect(ctx, x - 22 * s, y - h - 12 * s, 44 * s, 12 * s, 3 * s); fs(ctx, '#f4f0e8'); ctx.save(); ctx.shadowColor = '#ffd23a'; ctx.shadowBlur = 10; ctx.fillStyle = '#ffd23a'; ctx.fillRect(x - 20 * s, y - h - 3 * s, 40 * s, 3 * s); ctx.restore(); }
    else { ctx.beginPath(); ctx.moveTo(x - 15 * s, y - h); ctx.lineTo(x - 4 * s, y - h - 10 * s); ctx.lineTo(x + 5 * s, y - h - 3 * s); ctx.lineTo(x + 15 * s, y - h - 12 * s); ctx.lineTo(x + 15 * s, y - h); ctx.closePath(); fs(ctx, '#ffffff'); }
  },
  floatrock(ctx, x, y, s) {
    const t = (typeof gameTime !== 'undefined' ? 0 : 0), fy = y - 70 * s;
    ctx.fillStyle = 'rgba(80,110,170,0.2)'; ell(ctx, x, y, 34 * s, 9 * s); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 36 * s, fy); ctx.lineTo(x + 36 * s, fy); ctx.lineTo(x + 20 * s, fy + 22 * s); ctx.lineTo(x + 4 * s, fy + 40 * s); ctx.lineTo(x - 14 * s, fy + 24 * s); ctx.closePath(); fs(ctx, '#a8957a');
    ctx.beginPath(); ell(ctx, x, fy, 37 * s, 9 * s); fs(ctx, '#9ae07a');
    Props.flower(ctx, x - 12 * s, fy - 2 * s, 0.8 * s, '#ff9ac8'); Props.flower(ctx, x + 14 * s, fy + 1 * s, 0.7 * s, '#ffd23a');
    ctx.save(); ctx.shadowColor = '#fff3a0'; ctx.shadowBlur = 12; ctx.fillStyle = '#fff3a0'; circ(ctx, x + 4 * s, fy + 42 * s, 2.4 * s); ctx.fill(); ctx.restore();
  },
  goldtree(ctx, x, y, s) { Props.tree(ctx, x, y, s, '#ffd86a'); ctx.save(); ctx.shadowColor = '#fff3a0'; ctx.shadowBlur = 14; ctx.fillStyle = '#fffbe0'; [[-14, -86], [12, -96], [2, -70]].forEach(([dx, dy]) => { circ(ctx, x + dx * s, y + dy * s, 2.6 * s); ctx.fill(); }); ctx.restore(); },
  // ---- v3.7: Wüstenoase ----
  cactus(ctx, x, y, s) {
    shadow(ctx, x, y + 2, 26 * s, 8 * s);
    const arm = (dx, h, top) => { ctx.beginPath(); rrect(ctx, x + dx * s - 8 * s, y - top * s, 16 * s, h * s, 8 * s); fs(ctx, '#4a9a4a'); };
    ctx.beginPath(); rrect(ctx, x - 12 * s, y - 92 * s, 24 * s, 92 * s, 12 * s); fs(ctx, '#58aa52');
    ctx.beginPath(); ctx.moveTo(x - 12 * s, y - 46 * s); ctx.lineTo(x - 26 * s, y - 46 * s); ctx.stroke(); arm(-26, 40, 76);
    ctx.beginPath(); ctx.moveTo(x + 12 * s, y - 34 * s); ctx.lineTo(x + 26 * s, y - 34 * s); ctx.stroke(); arm(26, 34, 62);
    ctx.strokeStyle = 'rgba(30,70,30,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - 86 * s); ctx.lineTo(x, y - 6 * s); ctx.stroke();
    ctx.fillStyle = '#ff7a9a'; circ(ctx, x, y - 94 * s, 5 * s); ctx.fill();
  },
  pyramid(ctx, x, y, s) {
    ctx.fillStyle = 'rgba(120,80,30,0.25)'; ctx.beginPath(); ctx.moveTo(x - 90 * s, y); ctx.lineTo(x + 130 * s, y + 6 * s); ctx.lineTo(x + 10 * s, y - 20 * s); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 90 * s, y); ctx.lineTo(x, y - 110 * s); ctx.lineTo(x + 10 * s, y + 4 * s); ctx.closePath(); fs(ctx, '#f0cc80');
    ctx.beginPath(); ctx.moveTo(x + 10 * s, y + 4 * s); ctx.lineTo(x, y - 110 * s); ctx.lineTo(x + 90 * s, y); ctx.closePath(); fs(ctx, '#c89a4a');
    ctx.strokeStyle = 'rgba(120,80,30,0.45)'; ctx.lineWidth = 2;
    for (let k = 1; k < 6; k++) { const yy = y - k * 18 * s, w = 90 * (1 - k / 6.1) * s; ctx.beginPath(); ctx.moveTo(x - w, yy); ctx.lineTo(x + 6 * s, yy + 3 * s); ctx.lineTo(x + w, yy); ctx.stroke(); }
    ctx.save(); ctx.shadowColor = '#ffd23a'; ctx.shadowBlur = 14; ctx.fillStyle = '#ffe07a'; ctx.beginPath(); ctx.moveTo(x - 10 * s, y - 92 * s); ctx.lineTo(x, y - 110 * s); ctx.lineTo(x + 10 * s, y - 92 * s); ctx.closePath(); ctx.fill(); ctx.restore();
  },
  sandruin(ctx, x, y, s) {
    shadow(ctx, x, y + 2, 34 * s, 9 * s);
    ctx.beginPath(); rrect(ctx, x - 30 * s, y - 14 * s, 60 * s, 14 * s, 3 * s); fs(ctx, '#d8b070');
    ctx.beginPath(); ctx.moveTo(x - 18 * s, y - 14 * s); ctx.lineTo(x - 18 * s, y - 70 * s); ctx.lineTo(x - 6 * s, y - 78 * s); ctx.lineTo(x + 2 * s, y - 64 * s); ctx.lineTo(x + 18 * s, y - 72 * s); ctx.lineTo(x + 18 * s, y - 14 * s); ctx.closePath(); fs(ctx, '#e8c482');
    ctx.strokeStyle = '#b08a4a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 8 * s, y - 60 * s); ctx.lineTo(x - 2 * s, y - 40 * s); ctx.lineTo(x - 10 * s, y - 24 * s); ctx.stroke();
    ctx.fillStyle = '#8a5a2a'; ctx.font = 'bold ' + Math.round(14 * s) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('☥', x + 6 * s, y - 30 * s);
  },
  // ---- v3.7: Nebelmoor ----
  cypress(ctx, x, y, s) {
    shadow(ctx, x, y + 2, 40 * s, 12 * s);
    ctx.beginPath(); ctx.moveTo(x - 18 * s, y); ctx.quadraticCurveTo(x - 8 * s, y - 20 * s, x - 6 * s, y - 70 * s); ctx.lineTo(x + 6 * s, y - 70 * s); ctx.quadraticCurveTo(x + 8 * s, y - 20 * s, x + 18 * s, y); ctx.closePath(); fs(ctx, '#4a3a2a');
    [[0, -130, 34], [-20, -100, 26], [20, -96, 28], [0, -78, 30]].forEach(([dx, dy, r]) => { ctx.beginPath(); ell(ctx, x + dx * s, y + dy * s, r * s, r * 0.75 * s); fs(ctx, '#3a5a2e'); });
    ctx.strokeStyle = '#8aa86a'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    [[-24, -96, 30], [-6, -84, 40], [14, -90, 34], [26, -88, 26]].forEach(([dx, dy, l]) => { ctx.beginPath(); ctx.moveTo(x + dx * s, y + dy * s); ctx.quadraticCurveTo(x + (dx + 3) * s, y + (dy + l / 2) * s, x + (dx - 1) * s, y + (dy + l) * s); ctx.stroke(); });
  },
  reeds(ctx, x, y, s) {
    ctx.lineCap = 'round';
    [[-14, 62, -0.15], [-5, 80, -0.05], [4, 70, 0.08], [13, 56, 0.2]].forEach(([dx, h, lean]) => {
      const tx = x + dx * s + lean * h * s, ty = y - h * s;
      ctx.strokeStyle = OL; ctx.lineWidth = 6 * s; ctx.beginPath(); ctx.moveTo(x + dx * s, y); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.strokeStyle = '#6a8a4a'; ctx.lineWidth = 3.5 * s; ctx.stroke();
      ctx.beginPath(); rrect(ctx, tx - 4 * s, ty - 4 * s, 8 * s, 18 * s, 4 * s); fs(ctx, '#7a4a2a', 2);
    });
  },
  wisp(ctx, x, y, s) {
    ctx.save(); const g = ctx.createRadialGradient(x, y - 40 * s, 1, x, y - 40 * s, 22 * s); g.addColorStop(0, 'rgba(220,255,180,0.95)'); g.addColorStop(0.4, 'rgba(160,255,120,0.5)'); g.addColorStop(1, 'rgba(120,255,100,0)');
    ctx.fillStyle = g; circ(ctx, x, y - 40 * s, 22 * s); ctx.fill(); ctx.fillStyle = '#f4ffe0'; circ(ctx, x, y - 40 * s, 4 * s); ctx.fill(); ctx.restore();
  },
  // ---- v3.7: Weltenrand ----
  shard(ctx, x, y, s, c) {
    c = c || '#8a5aff'; ctx.fillStyle = 'rgba(140,90,255,0.18)'; ell(ctx, x, y, 30 * s, 8 * s); ctx.fill();
    const fy = y - 60 * s;
    ctx.beginPath(); ctx.moveTo(x - 28 * s, fy); ctx.lineTo(x + 30 * s, fy - 4 * s); ctx.lineTo(x + 14 * s, fy + 26 * s); ctx.lineTo(x - 2 * s, fy + 46 * s); ctx.lineTo(x - 16 * s, fy + 24 * s); ctx.closePath(); fs(ctx, '#2a2048');
    ctx.beginPath(); ell(ctx, x + 1 * s, fy - 2 * s, 29 * s, 7 * s); fs(ctx, '#3a2c66');
    ctx.save(); ctx.shadowColor = c; ctx.shadowBlur = 14; ctx.strokeStyle = c; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 10 * s, fy + 6 * s); ctx.lineTo(x + 2 * s, fy + 20 * s); ctx.lineTo(x - 2 * s, fy + 36 * s); ctx.stroke();
    ctx.fillStyle = c; circ(ctx, x - 2 * s, fy + 48 * s, 2.6 * s); ctx.fill(); ctx.restore();
  },
  portal(ctx, x, y, s) {
    shadow(ctx, x, y + 2, 40 * s, 10 * s);
    ctx.beginPath(); rrect(ctx, x - 40 * s, y - 10 * s, 80 * s, 10 * s, 3 * s); fs(ctx, '#2a2048');
    ctx.save(); const g = ctx.createRadialGradient(x, y - 60 * s, 4, x, y - 60 * s, 40 * s); g.addColorStop(0, '#ffffff'); g.addColorStop(0.3, '#ff7af0'); g.addColorStop(0.7, '#5a3aff'); g.addColorStop(1, '#14082a');
    ctx.beginPath(); ell(ctx, x, y - 60 * s, 28 * s, 44 * s); ctx.fillStyle = g; ctx.shadowColor = '#c87aff'; ctx.shadowBlur = 30; ctx.fill(); ctx.restore();
    ctx.lineWidth = 7 * s; ctx.strokeStyle = '#3a2c66'; ctx.beginPath(); ell(ctx, x, y - 60 * s, 31 * s, 47 * s); ctx.stroke();
    ctx.lineWidth = 2.5; ctx.strokeStyle = OL; ctx.beginPath(); ell(ctx, x, y - 60 * s, 34 * s, 50 * s); ctx.stroke();
    ctx.save(); ctx.shadowColor = '#7ae8ff'; ctx.shadowBlur = 8; ctx.fillStyle = '#7ae8ff'; [[-34, -60], [34, -60], [0, -110]].forEach(([dx, dy]) => { star5(ctx, x + dx * s, y + dy * s, 4 * s, 0); ctx.fill(); }); ctx.restore();
  },
  obelisk(ctx, x, y, s) {
    shadow(ctx, x, y + 2, 24 * s, 8 * s);
    ctx.beginPath(); ctx.moveTo(x - 14 * s, y); ctx.lineTo(x - 10 * s, y - 96 * s); ctx.lineTo(x, y - 112 * s); ctx.lineTo(x + 10 * s, y - 96 * s); ctx.lineTo(x + 14 * s, y); ctx.closePath(); fs(ctx, '#1e1838');
    ctx.save(); ctx.shadowColor = '#ff7af0'; ctx.shadowBlur = 10; ctx.strokeStyle = '#ff9af8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 4 * s, y - 86 * s); ctx.lineTo(x + 4 * s, y - 78 * s); ctx.lineTo(x - 4 * s, y - 70 * s); ctx.moveTo(x, y - 58 * s); ctx.lineTo(x, y - 44 * s); ctx.moveTo(x - 5 * s, y - 30 * s); ctx.lineTo(x + 5 * s, y - 30 * s); ctx.stroke(); ctx.restore();
  },
};

// Platzierung der Deko je Thema (virtuelle Koordinaten)
const LAYOUTS = {
  forest: [
    ['tent', 300, 250, 1], ['tree', 110, 170, 1.1], ['tree', 1500, 190, 1], ['campfire', 1290, 210, 1], ['barrel', 1440, 330, 1], ['barrel', 1490, 345, 0.9],
    ['bush', 640, 110, 1], ['bush', 980, 95, 0.9], ['bush', 160, 640, 1.1], ['bush', 1460, 640, 1], ['bush', 330, 860, 1], ['bush', 1250, 880, 1.1],
    ['rock', 200, 420, 1], ['rock', 1400, 470, 0.9], ['rock', 470, 120, 0.7], ['log', 1160, 110, 1], ['lantern', 430, 280, 1], ['fence', 1090, 760, 1],
    ['mushroom', 520, 760, 1], ['mushroom', 545, 772, 0.7], ['mushroom', 1100, 180, 0.8], ['tree', 70, 820, 1], ['tree', 1560, 840, 0.9],
  ],
  mountain: [
    ['mountain', 260, 150, 1], ['mountain', 1330, 160, 1.1], ['mountain', 820, 90, 0.7],
    ['pine', 100, 300, 1, true], ['pine', 180, 380, 0.85, true], ['pine', 1480, 330, 1, true], ['pine', 1540, 430, 0.8, true], ['pine', 560, 150, 0.8, true], ['pine', 1080, 145, 0.75, true],
    ['cabin', 1360, 720, 1], ['rock', 260, 560, 1, '#9aa0b0', true], ['rock', 1470, 560, 0.8, '#9aa0b0', true], ['rock', 420, 820, 0.9, '#9aa0b0', true],
    ['snow', 230, 470, 1], ['snow', 1300, 860, 1], ['snow', 560, 860, 0.8], ['campfire', 260, 760, 0.9], ['log', 340, 790, 0.8],
    ['pine', 70, 830, 1, true], ['pine', 1560, 860, 0.9, true],
  ],
  lagoon: [
    ['palm', 150, 330, 1.1], ['palm', 1450, 300, 1.2], ['palm', 250, 820, 1], ['palm', 1520, 820, 0.9], ['palm', 620, 130, 0.8],
    ['hut', 300, 190, 1], ['umbrella', 1270, 230, 1], ['umbrella', 1300, 800, 0.8],
    ['starfish', 470, 760, 1], ['starfish', 1130, 790, 0.8, '#ff5a9a'], ['shell', 520, 790, 1], ['shell', 1210, 140, 1], ['shell', 380, 470, 0.8],
    ['rock', 1420, 520, 0.8, '#b8a890'], ['rock', 200, 560, 0.9, '#b8a890'], ['barrel', 1030, 120, 0.9], ['starfish', 1000, 860, 0.7, '#ffd84a'],
  ],
  moon: [
    ['crystal', 180, 300, 1.1, '#8a6aff'], ['crystal', 1450, 280, 1, '#5ad8ff'], ['crystal', 1430, 760, 0.9, '#ff6ad8'], ['crystal', 640, 120, 0.7, '#5ad8ff'],
    ['pillar', 360, 200, 1], ['pillar', 1230, 190, 1], ['deadtree', 120, 740, 1], ['deadtree', 1540, 520, 0.9],
    ['glowshroom', 480, 780, 1], ['glowshroom', 505, 795, 0.7], ['glowshroom', 1120, 820, 1], ['glowshroom', 1000, 120, 0.8],
    ['rock', 260, 520, 0.9, '#5a5a8a'], ['rock', 1350, 470, 0.8, '#5a5a8a'], ['lantern', 1080, 760, 1], ['lantern', 560, 250, 0.9],
    ['crystal', 260, 860, 0.8, '#ff6ad8'],
  ],
  volcano: [
    ['volcano', 1300, 200, 0.9], ['volcano', 260, 180, 0.7], ['obsidian', 640, 120, 0.8], ['obsidian', 1460, 520, 0.9], ['obsidian', 200, 560, 0.8],
    ['charred', 110, 360, 1], ['charred', 1530, 360, 0.9], ['charred', 120, 800, 1], ['charred', 1540, 820, 0.9],
    ['vent', 480, 780, 1], ['vent', 1120, 800, 0.9], ['vent', 1000, 120, 0.8], ['vent', 1400, 700, 0.7],
    ['lavarock', 300, 470, 1], ['lavarock', 1330, 470, 0.9], ['lavarock', 560, 860, 0.8], ['lavarock', 1250, 880, 0.9],
    ['lantern', 1080, 760, 1], ['lantern', 560, 250, 0.9], ['obsidian', 300, 860, 0.7],
  ],
};
LAYOUTS.crystal = [
  ['stalagmite', 230, 230, 1.2], ['stalagmite', 1400, 250, 1.1], ['stalagmite', 640, 115, 0.8], ['stalagmite', 1080, 110, 0.75], ['stalagmite', 110, 600, 1], ['stalagmite', 1530, 620, 1],
  ['crystal', 110, 330, 1.2, '#c87aff'], ['crystal', 1500, 360, 1.1, '#5ae8ff'], ['crystal', 1440, 780, 1, '#ff7af0'], ['crystal', 300, 860, 0.9, '#5ae8ff'], ['crystal', 470, 160, 0.7, '#7affb8'],
  ['geode', 1270, 210, 1, '#c87aff'], ['geode', 330, 470, 0.9, '#5ae8ff'], ['geode', 1340, 470, 0.85, '#ff7af0'], ['geode', 1180, 860, 0.9, '#7affb8'],
  ['glowshroom', 500, 780, 1], ['glowshroom', 525, 795, 0.7], ['glowshroom', 1110, 810, 1], ['glowshroom', 990, 130, 0.8],
  ['lantern', 1080, 760, 1], ['lantern', 560, 250, 0.9], ['rock', 210, 470, 0.9, '#4a4668'], ['crystal', 70, 830, 0.9, '#c87aff'], ['stalagmite', 1570, 860, 0.9],
];
LAYOUTS.sky = [
  ['cloud', 160, 230, 1.2], ['cloud', 1450, 210, 1.1], ['cloud', 120, 700, 1], ['cloud', 1500, 720, 1.1], ['cloud', 640, 100, 0.8], ['cloud', 1060, 95, 0.75],
  ['marble', 330, 250, 1], ['marble', 1250, 240, 1], ['marble', 1380, 790, 0.9, true], ['marble', 250, 820, 0.9, true],
  ['goldtree', 110, 400, 1], ['goldtree', 1520, 430, 0.95], ['floatrock', 470, 140, 0.8], ['floatrock', 1180, 130, 0.7],
  ['flower', 500, 770, 1.2, '#ff9ac8'], ['flower', 1110, 800, 1.2, '#ffd23a'], ['flower', 1000, 860, 1, '#8ad4ff'],
  ['lantern', 1080, 760, 1], ['lantern', 560, 250, 0.9], ['cloud', 300, 470, 0.7], ['cloud', 1330, 480, 0.7],
];
LAYOUTS.desert = [
  ['pyramid', 1320, 210, 1.1], ['pyramid', 230, 190, 0.8], ['pyramid', 1060, 110, 0.55],
  ['cactus', 120, 360, 1.1], ['cactus', 1500, 380, 1], ['cactus', 470, 140, 0.75], ['cactus', 1450, 800, 1], ['cactus', 230, 840, 0.9],
  ['palm', 360, 300, 1], ['palm', 1230, 300, 0.95], ['palm', 1530, 600, 0.9], ['palm', 90, 620, 1],
  ['sandruin', 330, 480, 1], ['sandruin', 1350, 480, 0.9], ['sandruin', 1180, 850, 0.9],
  ['rock', 560, 860, 0.8, '#c8a060'], ['rock', 1050, 860, 0.7, '#c8a060'], ['lantern', 1080, 760, 1], ['lantern', 560, 250, 0.9], ['barrel', 640, 120, 0.8],
];
LAYOUTS.swamp = [
  ['cypress', 140, 300, 1.15], ['cypress', 1470, 300, 1.1], ['cypress', 100, 760, 1], ['cypress', 1540, 780, 1], ['cypress', 600, 140, 0.8], ['cypress', 1040, 130, 0.75],
  ['deadtree', 330, 220, 0.9], ['deadtree', 1290, 220, 0.9], ['reeds', 470, 760, 1], ['reeds', 1120, 790, 1], ['reeds', 310, 470, 0.9], ['reeds', 1320, 480, 0.9], ['reeds', 980, 860, 0.8],
  ['glowshroom', 520, 800, 0.9], ['glowshroom', 1180, 850, 0.8], ['wisp', 250, 560, 1], ['wisp', 1380, 620, 1], ['wisp', 760, 120, 0.8],
  ['lantern', 1080, 760, 1], ['lantern', 560, 250, 0.9], ['log', 1180, 200, 1], ['rock', 230, 860, 0.9, '#4a4a3a'],
];
LAYOUTS.void = [
  ['portal', 1300, 220, 1.1], ['obelisk', 260, 230, 1], ['obelisk', 1450, 540, 0.9], ['obelisk', 160, 600, 0.85],
  ['shard', 120, 330, 1.1, '#8a5aff'], ['shard', 1500, 330, 1, '#ff7af0'], ['shard', 470, 140, 0.8, '#7ae8ff'], ['shard', 1100, 130, 0.75, '#c8a8ff'], ['shard', 1450, 820, 1, '#7ae8ff'], ['shard', 260, 850, 0.9, '#ff7af0'],
  ['crystal', 340, 470, 0.8, '#8a5aff'], ['crystal', 1340, 470, 0.8, '#ff7af0'], ['crystal', 1170, 850, 0.7, '#7ae8ff'],
  ['lantern', 1080, 760, 1], ['lantern', 560, 250, 0.9], ['glowshroom', 500, 790, 0.9],
];
LAYOUTS.deep = [
  ['wreck', 1290, 230, 1], ['kelp', 140, 330, 1.2], ['kelp', 1500, 350, 1.1], ['kelp', 100, 760, 1], ['kelp', 1540, 780, 1], ['kelp', 620, 130, 0.8], ['kelp', 1050, 125, 0.75],
  ['coral', 300, 230, 1.1, '#ff6a9a'], ['coral', 330, 480, 0.9, '#7affe8'], ['coral', 1350, 480, 0.9, '#c87aff'], ['coral', 1200, 860, 0.9, '#ffb84a'], ['coral', 460, 860, 0.8, '#ff6a9a'],
  ['glowshroom', 520, 790, 1], ['glowshroom', 1110, 810, 1], ['crystal', 240, 860, 0.8, '#5ac8ff'], ['crystal', 1450, 620, 0.8, '#7affe8'],
  ['shell', 560, 250, 1], ['starfish', 1080, 760, 1, '#ffb84a'], ['rock', 200, 560, 0.9, '#1e3a5a'], ['rock', 1420, 540, 0.8, '#1e3a5a'],
];
const MARGIN_PROPS = { deep: ['kelp', 'coral', 'kelp'], desert: ['cactus', 'palm', 'sandruin'], swamp: ['cypress', 'reeds', 'deadtree'], void: ['shard', 'obelisk', 'shard'], forest: ['bush', 'tree', 'rock'], mountain: ['pine', 'rock', 'pine'], lagoon: ['palm', 'shell', 'starfish'], moon: ['crystal', 'glowshroom', 'deadtree'], volcano: ['charred', 'lavarock', 'obsidian'], crystal: ['stalagmite', 'crystal', 'geode'], sky: ['cloud', 'goldtree', 'cloud'] };

// ---------------- Hintergrund rendern ----------------
function renderBackground(ctx, theme, view) {
  const T = THEMES[theme]; OL = theme === 'moon' ? '#120e2a' : theme === 'volcano' ? '#1a0a08' : theme === 'crystal' ? '#100c26' : theme === 'sky' ? '#2a3050' : theme === 'swamp' ? '#141c10' : theme === 'void' ? '#06040e' : theme === 'desert' ? '#3a2410' : theme === 'deep' ? '#020814' : '#2b1d12';
  const r = rng(theme.length * 999 + 7);
  const x0 = view.vx0 - 20, x1 = view.vx1 + 20, y0 = view.vy0 - 20, y1 = view.vy1 + 20;
  ctx.fillStyle = T.grass; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  // Flecken
  const rb = rng(42);
  for (let i = 0; i < 70; i++) { ctx.fillStyle = rb() < 0.5 ? T.grass2 : shade(T.grass, 0.06); ell(ctx, x0 + rb() * (x1 - x0), y0 + rb() * (y1 - y0), 40 + rb() * 90, 18 + rb() * 40); ctx.fill(); }
  // Grasbüschel
  ctx.strokeStyle = T.grassDark; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 260; i++) {
    const x = x0 + rb() * (x1 - x0), y = y0 + rb() * (y1 - y0), s = 0.7 + rb() * 0.6;
    ctx.beginPath(); ctx.moveTo(x - 6 * s, y - 8 * s); ctx.lineTo(x - 2 * s, y); ctx.lineTo(x, y - 11 * s); ctx.lineTo(x + 2 * s, y); ctx.lineTo(x + 6 * s, y - 8 * s); ctx.stroke();
  }
  if (theme === 'moon') {
    for (let i = 0; i < 120; i++) { ctx.fillStyle = rb() < 0.5 ? '#ffffff' : '#a8d8ff'; ctx.globalAlpha = 0.3 + rb() * 0.5; circ(ctx, x0 + rb() * (x1 - x0), y0 + rb() * (y1 - y0), 1 + rb() * 1.8); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  if (theme === 'volcano') {   // glühende Risse im Boden
    ctx.save(); ctx.shadowColor = '#ff5a1a'; ctx.shadowBlur = 12; ctx.strokeStyle = '#ff7a2a'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let i = 0; i < 26; i++) {
      let x = x0 + rb() * (x1 - x0), y = y0 + rb() * (y1 - y0);
      ctx.beginPath(); ctx.moveTo(x, y);
      for (let k = 0; k < 4; k++) { x += (rb() - 0.5) * 50; y += 8 + rb() * 18; ctx.lineTo(x, y); }
      ctx.stroke();
    }
    ctx.restore();
    for (let i = 0; i < 60; i++) { ctx.fillStyle = '#ffb03a'; ctx.globalAlpha = 0.25 + rb() * 0.4; circ(ctx, x0 + rb() * (x1 - x0), y0 + rb() * (y1 - y0), 1 + rb() * 1.6); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  if (theme === 'crystal') {   // funkelnde Kristallsplitter im Höhlenboden
    for (let i = 0; i < 90; i++) { const c = ['#c87aff', '#5ae8ff', '#ff7af0', '#7affb8'][i % 4]; ctx.save(); ctx.globalAlpha = 0.35 + rb() * 0.5; ctx.shadowColor = c; ctx.shadowBlur = 8; ctx.fillStyle = c;
      const x = x0 + rb() * (x1 - x0), y = y0 + rb() * (y1 - y0), r2 = 2 + rb() * 3; ctx.beginPath(); ctx.moveTo(x, y - r2 * 1.6); ctx.lineTo(x + r2, y); ctx.lineTo(x, y + r2 * 0.6); ctx.lineTo(x - r2, y); ctx.closePath(); ctx.fill(); ctx.restore(); }
  }
  if (theme === 'desert') {   // Dünenwellen im Sand
    ctx.strokeStyle = 'rgba(180,130,60,0.35)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let i = 0; i < 60; i++) { const x = x0 + rb() * (x1 - x0), y = y0 + rb() * (y1 - y0), w = 40 + rb() * 70; ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x, y - 10 - rb() * 8, x + w, y); ctx.stroke(); }
  }
  if (theme === 'swamp') {   // Pfützen und Moos
    for (let i = 0; i < 40; i++) { ctx.globalAlpha = 0.5; ctx.fillStyle = rb() < 0.5 ? '#2a3e2a' : '#4a6a3a'; ell(ctx, x0 + rb() * (x1 - x0), y0 + rb() * (y1 - y0), 26 + rb() * 50, 10 + rb() * 16); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  if (theme === 'void') {   // Sternenfeld und Risse im Nichts
    for (let i = 0; i < 160; i++) { ctx.fillStyle = ['#ffffff', '#c8a8ff', '#7ae8ff', '#ff9af8'][i % 4]; ctx.globalAlpha = 0.25 + rb() * 0.6; circ(ctx, x0 + rb() * (x1 - x0), y0 + rb() * (y1 - y0), 0.8 + rb() * 1.8); ctx.fill(); }
    ctx.globalAlpha = 1; ctx.save(); ctx.shadowColor = '#c87aff'; ctx.shadowBlur = 12; ctx.strokeStyle = '#a87aff'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    for (let i = 0; i < 18; i++) { let x = x0 + rb() * (x1 - x0), y = y0 + rb() * (y1 - y0); ctx.beginPath(); ctx.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (rb() - 0.5) * 60; y += (rb() - 0.5) * 30; ctx.lineTo(x, y); } ctx.stroke(); }
    ctx.restore();
  }
  if (theme === 'sky') {   // weiche Wolkenwirbel und Goldstaub im Wolkenboden
    for (let i = 0; i < 50; i++) { ctx.globalAlpha = 0.5; ctx.fillStyle = '#ffffff'; ell(ctx, x0 + rb() * (x1 - x0), y0 + rb() * (y1 - y0), 50 + rb() * 80, 14 + rb() * 18); ctx.fill(); }
    for (let i = 0; i < 70; i++) { ctx.globalAlpha = 0.4 + rb() * 0.4; ctx.fillStyle = '#ffd86a'; circ(ctx, x0 + rb() * (x1 - x0), y0 + rb() * (y1 - y0), 1 + rb() * 1.6); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  // Lichtung
  ctx.fillStyle = T.dirt; ctx.fill(PATH_CLEARING); ctx.lineWidth = 5; ctx.strokeStyle = T.dirtDark; ctx.stroke(PATH_CLEARING);
  for (let i = 0; i < 70; i++) {
    const a = rb() * Math.PI * 2, d = 0.3 + rb() * 0.65;
    const x = POND.x + Math.cos(a) * (POND.rx + 190) * d * 1.05, y = POND.y + 25 + Math.sin(a) * (POND.ry + 150) * d * 1.05;
    if (ctx.isPointInPath(PATH_RIM, x, y)) continue;
    ctx.fillStyle = T.dirtDark; ell(ctx, x, y, 3 + rb() * 5, 2 + rb() * 3); ctx.fill();
  }
  // Blumen
  const fl = theme === 'deep' ? ['#7affe8', '#c87aff'] : theme === 'desert' ? ['#ff7a9a', '#ffd23a'] : theme === 'swamp' ? ['#d8c8ff', '#a8ff7a'] : theme === 'void' ? ['#ff7af0', '#7ae8ff'] : theme === 'moon' ? ['#a8f0ff', '#ff9ae8'] : theme === 'volcano' ? ['#ff6a1a', '#ffd23a'] : theme === 'lagoon' ? ['#ff6aa8', '#fff'] : theme === 'crystal' ? ['#c87aff', '#5ae8ff', '#ff7af0'] : theme === 'sky' ? ['#ffd23a', '#ff9ac8', '#8ad4ff'] : ['#ffffff', '#ffd84a', '#ff8ac8'];
  for (let i = 0; i < 40; i++) {
    const x = x0 + rb() * (x1 - x0), y = y0 + rb() * (y1 - y0);
    if (ctx.isPointInPath(PATH_CLEARING, x, y)) continue;
    Props.flower(ctx, x, y, 0.9, fl[i % fl.length]);
  }
  // Ufer-Rand (Steine)
  ctx.fillStyle = shade(T.dirtDark, -0.05); ctx.fill(PATH_RIM);
  const stoneC = theme === 'deep' ? '#1e3a5a' : theme === 'desert' ? '#d8b070' : theme === 'swamp' ? '#5a5a4a' : theme === 'void' ? '#3a2c66' : theme === 'moon' ? '#6a6aa8' : theme === 'volcano' ? '#3e3434' : theme === 'lagoon' ? '#e8d8b0' : theme === 'crystal' ? '#6a5aa8' : theme === 'sky' ? '#f4f0e4' : '#9a9a9a';
  for (let i = 0; i < 46; i++) {
    const t = i / 46 * Math.PI * 2, k = 1 + 0.045 * Math.sin(3 * t + 1) + 0.03 * Math.sin(5 * t + 2) + 0.02 * Math.sin(8 * t);
    const x = POND.x + Math.cos(t) * POND.rx * k * 1.035, y = POND.y + Math.sin(t) * POND.ry * k * 1.035;
    ctx.beginPath(); ell(ctx, x, y, 13 + r() * 6, 8 + r() * 4, t); fs(ctx, shade(stoneC, (r() - 0.5) * 0.2), 2.5);
  }
  // Deko sortiert nach y
  const items = LAYOUTS[theme].slice();
  // Ränder bei breiten/hohen Bildschirmen füllen
  const mp = MARGIN_PROPS[theme], rm = rng(1234);
  const addMargin = (ax0, ax1, ay0, ay1, n) => { for (let i = 0; i < n; i++) items.push([mp[i % mp.length], ax0 + rm() * (ax1 - ax0), ay0 + rm() * (ay1 - ay0), 0.8 + rm() * 0.4]); };
  if (view.vx0 < -40) { const n = Math.ceil(-view.vx0 / 120) * 4; addMargin(view.vx0, -10, view.vy0 + 80, view.vy1, n); addMargin(W + 10, view.vx1, view.vy0 + 80, view.vy1, n); }
  if (view.vy0 < -40) { addMargin(view.vx0, view.vx1, view.vy0 + 60, -10, 10); addMargin(view.vx0, view.vx1, H + 40, view.vy1 + 60, 10); }
  items.sort((a, b) => a[2] - b[2]).forEach(([type, x, y, s, a, b]) => Props[type](ctx, x, y, s, a, b));
}

// ---------------- Wasser (animiert) ----------------
function renderWater(ctx, theme, t) {
  const T = THEMES[theme];
  const g = ctx.createRadialGradient(POND.x - 60, POND.y - 50, 20, POND.x, POND.y, POND.rx * 1.1);
  g.addColorStop(0, shade(T.water1, 0.12)); g.addColorStop(0.6, T.water1); g.addColorStop(1, T.water2);
  ctx.fillStyle = g; ctx.fill(PATH_POND);
  ctx.save(); ctx.clip(PATH_POND);
  // Uferlinie hell
  ctx.lineWidth = 16; ctx.strokeStyle = T.waterEdge; ctx.globalAlpha = 0.55; ctx.stroke(PATH_POND); ctx.globalAlpha = 1;
  // Tiefe innen
  ctx.fillStyle = shade(T.water2, -0.1); ctx.globalAlpha = 0.25; ell(ctx, POND.x + 20, POND.y + 20, POND.rx * 0.55, POND.ry * 0.5); ctx.fill(); ctx.globalAlpha = 1;
  // Wellen
  ctx.strokeStyle = T.wave || '#ffffff'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 14; i++) {
    const r = rng(i * 77 + 3);
    const bx = POND.x + (r() - 0.5) * POND.rx * 1.5, by = POND.y + (r() - 0.5) * POND.ry * 1.4;
    const ph = t * (0.6 + r() * 0.5) + r() * 6;
    const x = bx + Math.sin(ph * 0.5) * 14, y = by;
    ctx.globalAlpha = 0.25 + 0.25 * Math.sin(ph);
    ctx.beginPath(); ctx.moveTo(x - 14, y); ctx.quadraticCurveTo(x - 7, y - 5, x, y); ctx.quadraticCurveTo(x + 7, y + 5, x + 14, y); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Funkeln
  for (let i = 0; i < 10; i++) {
    const r = rng(i * 31 + 9); const ph = (t * 0.8 + r() * 5) % 3;
    if (ph > 1) continue;
    const x = POND.x + (r() - 0.5) * POND.rx * 1.6, y = POND.y + (r() - 0.5) * POND.ry * 1.5, a = Math.sin(ph * Math.PI);
    ctx.globalAlpha = a; ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.moveTo(x, y - 7 * a); ctx.lineTo(x + 2, y); ctx.lineTo(x, y + 7 * a); ctx.lineTo(x - 2, y); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 7 * a, y); ctx.lineTo(x, y + 2); ctx.lineTo(x + 7 * a, y); ctx.lineTo(x, y - 2); ctx.closePath(); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Themen-Extras
  if (theme === 'forest') {
    [[600, 330, 1], [990, 470, 0.85], [700, 500, 0.7], [1050, 320, 0.75]].forEach(([x, y, s], i) => {
      const bob = Math.sin(t + i) * 2;
      ctx.beginPath(); ctx.moveTo(x, y + bob); ctx.arc(x, y + bob, 22 * s, 0.4, Math.PI * 2 - 0.1); ctx.closePath(); fs(ctx, '#4fae3a', 2.5);
      if (i === 0) { Props.flower(ctx, x + 6, y - 4 + bob, 1.4, '#ff9ac8'); }
    });
  } else if (theme === 'mountain') {
    [[620, 320, 1], [1000, 460, 0.8], [960, 300, 0.6]].forEach(([x, y, s], i) => {
      const bob = Math.sin(t * 0.7 + i) * 2;
      ctx.beginPath(); ctx.moveTo(x - 30 * s, y + bob); ctx.lineTo(x - 18 * s, y - 14 * s + bob); ctx.lineTo(x + 22 * s, y - 12 * s + bob); ctx.lineTo(x + 32 * s, y + 4 * s + bob); ctx.lineTo(x, y + 12 * s + bob); ctx.closePath(); fs(ctx, '#f0faff', 2.5);
    });
  } else if (theme === 'lagoon') {
    ctx.globalAlpha = 0.55;
    [[620, 470, '#ff7a9a'], [1010, 330, '#ffb84a'], [680, 300, '#c87aff']].forEach(([x, y, c]) => {
      ctx.fillStyle = c; for (let i = 0; i < 5; i++) { circ(ctx, x + Math.cos(i * 1.3) * 14, y + Math.sin(i * 1.3) * 8, 9); ctx.fill(); }
    });
    ctx.globalAlpha = 1;
  } else if (theme === 'moon') {
    ctx.save(); ctx.globalAlpha = 0.5 + 0.1 * Math.sin(t); ctx.shadowColor = '#fff'; ctx.shadowBlur = 30; ctx.fillStyle = '#f4f0ff';
    circ(ctx, POND.x + 90, POND.y - 40, 46); ctx.fill(); ctx.fillStyle = shade(T.water1, 0); ctx.shadowBlur = 0; circ(ctx, POND.x + 110, POND.y - 52, 40); ctx.fill(); ctx.restore();
    for (let i = 0; i < 18; i++) { const r = rng(i * 13 + 5); ctx.globalAlpha = 0.4 + 0.4 * Math.sin(t * 2 + i); ctx.fillStyle = '#fff';
      circ(ctx, POND.x + (r() - 0.5) * POND.rx * 1.6, POND.y + (r() - 0.5) * POND.ry * 1.5, 1.5 + r() * 1.5); ctx.fill(); }
    ctx.globalAlpha = 1;
  } else if (theme === 'crystal') {
    // Lichtstrahlen aus der Tiefe und schwebende Kristalle
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 4; i++) { const x = POND.x - 200 + i * 130 + Math.sin(t * 0.4 + i) * 20; ctx.globalAlpha = 0.07 + 0.04 * Math.sin(t + i); ctx.fillStyle = ['#c87aff', '#5ae8ff', '#ff7af0', '#7affb8'][i];
      ctx.beginPath(); ctx.moveTo(x - 20, POND.y - POND.ry); ctx.lineTo(x + 20, POND.y - POND.ry); ctx.lineTo(x + 70, POND.y + POND.ry); ctx.lineTo(x - 30, POND.y + POND.ry); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    [[620, 330, '#c87aff'], [1000, 460, '#5ae8ff'], [960, 300, '#ff7af0'], [700, 500, '#7affb8']].forEach(([x, y, c], i) => {
      const bob = Math.sin(t * 0.9 + i) * 3; ctx.save(); ctx.shadowColor = c; ctx.shadowBlur = 16; ctx.fillStyle = c; ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.moveTo(x, y - 16 + bob); ctx.lineTo(x + 9, y + bob); ctx.lineTo(x, y + 8 + bob); ctx.lineTo(x - 9, y + bob); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.globalAlpha = 0.3; ctx.strokeStyle = c; ctx.lineWidth = 2; ell(ctx, x, y + 10, 14 + Math.sin(t * 2 + i) * 3, 4); ctx.stroke(); ctx.globalAlpha = 1;
    });
  } else if (theme === 'deep') {
    // Lichtkegel von oben, Plankton und aufsteigende Blasen
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 4; i++) { const x = POND.x - 240 + i * 160 + Math.sin(t * 0.3 + i) * 30; ctx.globalAlpha = 0.06 + 0.03 * Math.sin(t * 0.7 + i * 2); ctx.fillStyle = '#7ad8ff';
      ctx.beginPath(); ctx.moveTo(x - 16, POND.y - POND.ry); ctx.lineTo(x + 16, POND.y - POND.ry); ctx.lineTo(x + 80, POND.y + POND.ry); ctx.lineTo(x - 40, POND.y + POND.ry); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    for (let i = 0; i < 30; i++) { const r = rng(i * 41 + 7); ctx.globalAlpha = 0.3 + 0.4 * Math.sin(t * 1.5 + i); ctx.fillStyle = i % 3 ? '#7affe8' : '#c8a8ff';
      circ(ctx, POND.x + (r() - 0.5) * POND.rx * 1.7 + Math.sin(t * 0.5 + i) * 6, POND.y + (r() - 0.5) * POND.ry * 1.6, 1 + r() * 1.6); ctx.fill(); }
    for (let i = 0; i < 12; i++) { const r = rng(i * 13 + 99), per = 2.5 + r() * 2, ph = ((t + r() * per) % per) / per;
      ctx.globalAlpha = 0.6 * (1 - ph); ctx.strokeStyle = '#c8f0ff'; ctx.lineWidth = 2; circ(ctx, POND.x + (r() - 0.5) * POND.rx * 1.4, POND.y + POND.ry * 0.6 - ph * POND.ry * 1.4, 2 + r() * 4); ctx.stroke(); }
    ctx.globalAlpha = 1;
  } else if (theme === 'desert') {
    // Oase: Seerosen mit Lotusblüten und Sonnenglitzern
    [[610, 330, 1], [1000, 460, 0.85], [960, 300, 0.7], [690, 500, 0.75]].forEach(([x, y, s], i) => {
      const bob = Math.sin(t + i) * 2; ctx.beginPath(); ctx.moveTo(x, y + bob); ctx.arc(x, y + bob, 20 * s, 0.4, Math.PI * 2 - 0.1); ctx.closePath(); fs(ctx, '#3aa858', 2.5);
      if (i % 2 === 0) Props.flower(ctx, x + 4, y - 4 + bob, 1.5, '#ff9ac8');
    });
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.12 + 0.05 * Math.sin(t * 0.8); ctx.fillStyle = '#fff3a0'; ell(ctx, POND.x + 60, POND.y - 30, POND.rx * 0.45, POND.ry * 0.3); ctx.fill(); ctx.restore();
  } else if (theme === 'swamp') {
    // trübes Wasser: Entengrütze, aufsteigende Blasen, Nebelschwaden
    ctx.fillStyle = 'rgba(140,190,90,0.35)'; for (let i = 0; i < 40; i++) { const r = rng(i * 17 + 3); circ(ctx, POND.x + (r() - 0.5) * POND.rx * 1.7, POND.y + (r() - 0.5) * POND.ry * 1.6, 3 + r() * 4); ctx.fill(); }
    for (let i = 0; i < 10; i++) { const r = rng(i * 29 + 5), per = 3 + r() * 2, ph = ((t + r() * per) % per) / per; if (ph > 0.85) continue;
      ctx.globalAlpha = 0.7 * (1 - ph); ctx.strokeStyle = '#c8f0a8'; ctx.lineWidth = 2; circ(ctx, POND.x + (r() - 0.5) * POND.rx * 1.4, POND.y + (r() - 0.5) * POND.ry * 1.3, 2 + ph * 6); ctx.stroke(); }
    ctx.globalAlpha = 1;
    for (let i = 0; i < 3; i++) { const x = POND.x - POND.rx + ((t * 10 + i * 260) % (POND.rx * 2 + 200)) - 100; const g = ctx.createRadialGradient(x, POND.y - 20 + i * 40, 10, x, POND.y - 20 + i * 40, 140); g.addColorStop(0, 'rgba(220,240,210,0.3)'); g.addColorStop(1, 'rgba(220,240,210,0)'); ctx.fillStyle = g; ctx.fillRect(x - 140, POND.y - 160 + i * 40, 280, 280); }
  } else if (theme === 'void') {
    // Galaxie im Wasser: drehender Spiralnebel und Sterne
    ctx.save(); ctx.translate(POND.x, POND.y); ctx.scale(1, 0.5); ctx.rotate(t * 0.08); ctx.globalCompositeOperation = 'lighter';
    for (let arm = 0; arm < 3; arm++) for (let k = 0; k < 40; k++) { const a = k * 0.16 + arm * Math.PI * 2 / 3, r = k * 6.5; ctx.globalAlpha = 0.18 * (1 - k / 40); ctx.fillStyle = arm === 0 ? '#ff7af0' : arm === 1 ? '#7ae8ff' : '#c8a8ff'; circ(ctx, Math.cos(a) * r, Math.sin(a) * r, 14 - k * 0.25); ctx.fill(); }
    ctx.globalAlpha = 0.5; ctx.fillStyle = '#ffffff'; circ(ctx, 0, 0, 12); ctx.fill(); ctx.restore();
    for (let i = 0; i < 24; i++) { const r = rng(i * 11 + 13); ctx.globalAlpha = 0.4 + 0.5 * Math.sin(t * 2 + i); ctx.fillStyle = '#fff'; circ(ctx, POND.x + (r() - 0.5) * POND.rx * 1.7, POND.y + (r() - 0.5) * POND.ry * 1.6, 1 + r() * 1.6); ctx.fill(); }
    ctx.globalAlpha = 1;
  } else if (theme === 'sky') {
    // Spiegelung des Himmels: Wolken ziehen über das Wasser, goldene Funken
    ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 4; i++) { const x = POND.x - POND.rx + ((t * 14 + i * 190) % (POND.rx * 2 + 160)) - 80, y = POND.y - 80 + i * 50; ell(ctx, x, y, 60, 14); ctx.fill(); ell(ctx, x + 30, y - 8, 36, 12); ctx.fill(); }
    ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.25 + 0.1 * Math.sin(t); ctx.fillStyle = '#fff3b0'; ctx.shadowColor = '#fff3b0'; ctx.shadowBlur = 30; circ(ctx, POND.x - 120, POND.y - 50, 38); ctx.fill(); ctx.restore();
    for (let i = 0; i < 16; i++) { const r = rng(i * 23 + 7); ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2.4 + i); ctx.fillStyle = '#ffe07a';
      circ(ctx, POND.x + (r() - 0.5) * POND.rx * 1.6, POND.y + (r() - 0.5) * POND.ry * 1.5, 1.4 + r() * 1.6); ctx.fill(); }
    ctx.globalAlpha = 1;
  } else if (theme === 'volcano') {
    // pulsierendes Glühen
    ctx.globalAlpha = 0.18 + 0.08 * Math.sin(t * 1.3); ctx.fillStyle = '#ffe86a'; ell(ctx, POND.x - 40, POND.y - 30, POND.rx * 0.5, POND.ry * 0.4); ctx.fill(); ctx.globalAlpha = 1;
    // treibende Krusten
    [[610, 330, 1], [1000, 470, 0.8], [960, 300, 0.6], [700, 510, 0.7]].forEach(([x, y, s], i) => {
      const dx = Math.sin(t * 0.25 + i) * 10, bob = Math.sin(t * 0.7 + i) * 1.5;
      ctx.beginPath(); ctx.moveTo(x - 30 * s + dx, y + bob); ctx.lineTo(x - 14 * s + dx, y - 12 * s + bob); ctx.lineTo(x + 20 * s + dx, y - 10 * s + bob); ctx.lineTo(x + 30 * s + dx, y + 4 * s + bob); ctx.lineTo(x + dx, y + 12 * s + bob); ctx.closePath(); fs(ctx, '#3a2a28', 2.5);
      ctx.strokeStyle = '#ff9a3a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 10 * s + dx, y - 4 * s + bob); ctx.lineTo(x + 8 * s + dx, y + 2 * s + bob); ctx.stroke();
    });
    // Blasen, die aufsteigen und platzen
    for (let i = 0; i < 14; i++) {
      const r = rng(i * 19 + 11), per = 2 + r() * 2, ph = ((t + r() * per) % per) / per;
      const x = POND.x + (r() - 0.5) * POND.rx * 1.5, y = POND.y + (r() - 0.5) * POND.ry * 1.4;
      if (ph < 0.8) { const rr = 3 + ph * 9 * (0.6 + r() * 0.6); ctx.globalAlpha = 0.9; circ(ctx, x, y, rr); ctx.fillStyle = '#ffb03a'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#c8301a'; ctx.stroke();
        ctx.fillStyle = '#fff2a8'; circ(ctx, x - rr * 0.35, y - rr * 0.35, rr * 0.3); ctx.fill(); }
      else { const k = (ph - 0.8) / 0.2; ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#ffe06a'; ctx.lineWidth = 2; ctx.beginPath(); ell(ctx, x, y, 8 + k * 16, 3 + k * 6); ctx.stroke();
        ctx.fillStyle = '#ffd03a'; for (let j = 0; j < 4; j++) { const a = -Math.PI * (0.15 + j * 0.23); circ(ctx, x + Math.cos(a) * (6 + k * 20), y + Math.sin(a) * (4 + k * 18) + k * k * 10, 2); ctx.fill(); } }
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  ctx.lineWidth = 4; ctx.strokeStyle = OL; ctx.stroke(PATH_POND);
}

// ---------------- Figuren ----------------
function drawChar(ctx, x, y, look, o) {
  o = o || {}; const s = o.scale || 1, f = o.facing || 0, t = o.t || 0;
  const bob = Math.sin(t * 3 + (o.seed || 0)) * 1.5;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shadow(ctx, 0, 2, 26, 8);
  if (o.rod && o.rodBehind) drawRodArm();
  if (look.outfit) drawOutfitBody(ctx, look, bob, t);
  else if (look.app) drawAppBody(ctx, look, bob, t);
  else {
  // Beine
  ctx.beginPath(); rrect(ctx, -12, -10, 9, 12, 4); fs(ctx, o.pantsC || '#4a3a2a', 3);
  ctx.beginPath(); rrect(ctx, 3, -10, 9, 12, 4); fs(ctx, o.pantsC || '#4a3a2a', 3);
  if (o.shoeC) { ctx.beginPath(); ell(ctx, -8, 1, 7, 4); fs(ctx, o.shoeC, 2.5); ctx.beginPath(); ell(ctx, 8, 1, 7, 4); fs(ctx, o.shoeC, 2.5); }
  // Körper
  ctx.beginPath(); rrect(ctx, -17, -36 + bob, 34, 30, 11); fs(ctx, look.shirt);
  ctx.fillStyle = shade(look.shirt, -0.15); ctx.fillRect(-15, -14 + bob, 30, 4);
  }
  // Kopf
  const hy = -58 + bob;
  const hoodLike = look.hat === 'hood' || look.hat === 'bear' || look.hat === 'fox';
  if (hoodLike) {
    if (look.hat === 'bear') { ctx.beginPath(); circ(ctx, -19, hy - 20, 9); fs(ctx, look.hatC); ctx.beginPath(); circ(ctx, 19, hy - 20, 9); fs(ctx, look.hatC); }
    if (look.hat === 'fox') {
      [-1, 1].forEach(d => { ctx.beginPath(); ctx.moveTo(d * 8, hy - 22); ctx.lineTo(d * 24, hy - 38); ctx.lineTo(d * 24, hy - 12); ctx.closePath(); fs(ctx, look.hatC);
        ctx.beginPath(); ctx.moveTo(d * 14, hy - 22); ctx.lineTo(d * 21, hy - 31); ctx.lineTo(d * 21, hy - 18); ctx.closePath(); ctx.fillStyle = '#fff4e8'; ctx.fill(); });
    }
    ctx.beginPath(); circ(ctx, 0, hy, 28); fs(ctx, look.hatC);
    if (look.hat === 'hood') { ctx.beginPath(); ctx.moveTo(-10, hy - 26); ctx.quadraticCurveTo(0, hy - 42, 12, hy - 27); fs(ctx, look.hatC, 3); }
    ctx.beginPath(); ell(ctx, f * 2, hy + 4, 20, 19); fs(ctx, look.skin, 3);
    ctx.fillStyle = look.hair; ctx.beginPath(); ctx.ellipse(f * 2, hy - 9, 18, 8, 0, Math.PI, 0); ctx.fill();
  } else {
    ctx.beginPath(); circ(ctx, 0, hy, 23); fs(ctx, look.skin);
    ctx.beginPath(); ctx.arc(0, hy - 2, 24, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(10, hy - 12, 0, hy - 10); ctx.quadraticCurveTo(-12, hy - 14, -23, hy - 6); ctx.closePath(); fs(ctx, look.hair, 3);
  }
  // Gesicht
  const ex = f * 5;
  ctx.fillStyle = '#1a1010';
  ell(ctx, ex - 8, hy + 3, 3.4, 4.6); ctx.fill(); ell(ctx, ex + 8, hy + 3, 3.4, 4.6); ctx.fill();
  ctx.fillStyle = '#fff'; circ(ctx, ex - 7, hy + 1.5, 1.4); ctx.fill(); circ(ctx, ex + 9, hy + 1.5, 1.4); ctx.fill();
  ctx.fillStyle = 'rgba(255,110,110,0.35)'; circ(ctx, ex - 13, hy + 10, 4); ctx.fill(); circ(ctx, ex + 13, hy + 10, 4); ctx.fill();
  ctx.strokeStyle = '#3a1a10'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ex, hy + 9, 4, 0.2, Math.PI - 0.2); ctx.stroke();
  // Hüte
  const hc = look.hatC;
  if (look.hat === 'capback') {   // Cap verkehrt herum
    ctx.beginPath(); ell(ctx, -(f || 0.6) * 17, hy - 9, 14, 4.5); fs(ctx, shade(hc, -0.2), 3);
    ctx.beginPath(); ctx.arc(0, hy - 6, 23, Math.PI, 0); ctx.closePath(); fs(ctx, hc);
    ctx.beginPath(); ctx.arc(f * 4, hy - 7, 6, Math.PI, 0); ctx.closePath(); ctx.fillStyle = look.hair; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = OL; ctx.stroke();
    ctx.fillStyle = shade(hc, -0.3); ctx.fillRect(f * 4 - 5, hy - 8, 10, 2);
    ctx.fillStyle = '#fff'; circ(ctx, 0, hy - 28, 2.4); ctx.fill();
  } else if (look.hat === 'cap') {
    ctx.beginPath(); ctx.arc(0, hy - 6, 23, Math.PI, 0); ctx.closePath(); fs(ctx, hc);
    ctx.beginPath(); ell(ctx, (f || 0.6) * 18, hy - 6, 16, 5); fs(ctx, shade(hc, -0.15), 3);
  } else if (look.hat === 'beanie') {
    ctx.beginPath(); ctx.arc(0, hy - 6, 24, Math.PI, 0); ctx.closePath(); fs(ctx, hc);
    ctx.beginPath(); rrect(ctx, -25, hy - 10, 50, 9, 4); fs(ctx, shade(hc, -0.2), 3);
    ctx.beginPath(); circ(ctx, 0, hy - 31, 7); fs(ctx, '#fff', 3);
  } else if (look.hat === 'fur') {
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); circ(ctx, i * 10, hy - 18 - (2 - Math.abs(i)) * 3, 12); fs(ctx, hc, 3); }
  } else if (look.hat === 'straw') {
    ctx.beginPath(); ell(ctx, 0, hy - 10, 38, 10); fs(ctx, hc);
    ctx.beginPath(); ctx.arc(0, hy - 12, 18, Math.PI, 0); ctx.closePath(); fs(ctx, hc);
    ctx.fillStyle = '#d83a3a'; ctx.fillRect(-17, hy - 18, 34, 5);
  } else if (look.hat === 'flower') {
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; ctx.beginPath(); circ(ctx, 16 + Math.cos(a) * 6, hy - 14 + Math.sin(a) * 6, 5); fs(ctx, hc, 2); }
    ctx.fillStyle = '#ffd03a'; circ(ctx, 16, hy - 14, 4); ctx.fill();
  } else if (look.hat === 'bandana') {
    ctx.beginPath(); ctx.arc(0, hy - 4, 24, Math.PI, 0); ctx.closePath(); fs(ctx, hc);
    ctx.fillStyle = '#fff'; circ(ctx, -8, hy - 14, 2.5); ctx.fill(); circ(ctx, 6, hy - 18, 2.5); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-f * 22 || -22, hy - 6); ctx.lineTo((-f || -1) * 34, hy + 4); ctx.lineTo((-f || -1) * 28, hy - 10); ctx.closePath(); fs(ctx, hc, 2.5);
  } else if (look.hat === 'bucket') {   // Anglerhut
    ctx.beginPath(); ctx.moveTo(-34, hy - 6); ctx.quadraticCurveTo(0, hy - 2, 34, hy - 6); ctx.lineTo(26, hy - 14); ctx.lineTo(-26, hy - 14); ctx.closePath(); fs(ctx, shade(hc, -0.1));
    ctx.beginPath(); ctx.moveTo(-21, hy - 12); ctx.quadraticCurveTo(-22, hy - 36, 0, hy - 36); ctx.quadraticCurveTo(22, hy - 36, 21, hy - 12); ctx.closePath(); fs(ctx, hc);
    ctx.fillStyle = shade(hc, -0.3); ctx.fillRect(-20, hy - 19, 40, 5);
    // Fliegen/Köder am Hut
    ctx.fillStyle = '#ff5a3a'; circ(ctx, -11, hy - 25, 3); ctx.fill(); ctx.fillStyle = '#ffd23a'; circ(ctx, 9, hy - 28, 2.6); ctx.fill();
    ctx.strokeStyle = '#ccc'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(-11, hy - 21, 3, 0, Math.PI); ctx.stroke();
  } else if (look.hat === 'captain') {  // Kapitänsmütze
    ctx.beginPath(); ctx.moveTo(-25, hy - 16); ctx.quadraticCurveTo(-30, hy - 34, 0, hy - 36); ctx.quadraticCurveTo(30, hy - 34, 25, hy - 16); ctx.closePath(); fs(ctx, '#ffffff');
    ctx.beginPath(); rrect(ctx, -23, hy - 20, 46, 9, 3); fs(ctx, '#1e2a50', 3);
    ctx.beginPath(); ctx.ellipse((f || 0.3) * 6, hy - 9, 22, 6, 0, 0, Math.PI); ctx.closePath(); fs(ctx, '#141a30', 3);
    ctx.fillStyle = '#ffc92e'; ctx.strokeStyle = OL; ctx.lineWidth = 2; star5(ctx, 0, hy - 24, 6); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffc92e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-18, hy - 12); ctx.lineTo(18, hy - 12); ctx.stroke();
  } else if (look.hat === 'wizard') {
    ctx.beginPath(); ell(ctx, 0, hy - 14, 34, 9); fs(ctx, hc);
    ctx.beginPath(); ctx.moveTo(-20, hy - 16); ctx.quadraticCurveTo(-6, hy - 50, 14, hy - 68); ctx.quadraticCurveTo(6, hy - 40, 20, hy - 16); ctx.closePath(); fs(ctx, hc);
    ctx.fillStyle = '#ffe04a'; circ(ctx, -4, hy - 30, 3); ctx.fill(); circ(ctx, 6, hy - 44, 2.2); ctx.fill();
  }
  // Arm + Angel
  if (o.rod && !o.rodBehind) drawRodArm();
  ctx.restore();
  function drawRodArm() {
    const hx = look.app ? 19 : (f || 0.4) * 18, hy2 = look.app ? -18 + bob : -22 + bob;
    const tip = { x: (o.rod.x - x) / s, y: (o.rod.y - y) / s };
    const rt = look.outfit ? look.rodT : -1;
    ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = rt >= 1 ? 8 : 7; ctx.beginPath(); ctx.moveTo(hx, hy2); ctx.lineTo(tip.x, tip.y); ctx.stroke();
    ctx.strokeStyle = o.rodColor || '#8a5a2e'; ctx.lineWidth = rt >= 1 ? 5 : 4; ctx.beginPath(); ctx.moveTo(hx, hy2); ctx.lineTo(tip.x, tip.y); ctx.stroke();
    if (rt >= 1) {
      // Griff (Kork) + Rolle
      const dx = tip.x - hx, dy = tip.y - hy2;
      ctx.strokeStyle = rt === 2 ? '#2a2a3a' : '#c8a070'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(hx - dx * 0.08, hy2 - dy * 0.08); ctx.lineTo(hx + dx * 0.22, hy2 + dy * 0.22); ctx.stroke();
      const rx = hx + dx * 0.16 + 5, ry = hy2 + dy * 0.16 + 5;
      ctx.beginPath(); circ(ctx, rx, ry, rt === 2 ? 6 : 5); fs(ctx, rt === 2 ? '#ffc92e' : '#8a94a8', 2.5);
      // Ringe
      ctx.fillStyle = rt === 2 ? '#ffc92e' : '#e8e8f0';
      [0.45, 0.65, 0.85].forEach(k => { circ(ctx, hx + dx * k, hy2 + dy * k, 1.8); ctx.fill(); });
      if (rt === 2) { ctx.save(); ctx.shadowColor = '#fff6a0'; ctx.shadowBlur = 10; ctx.fillStyle = '#fffbe0'; circ(ctx, tip.x, tip.y, 3); ctx.fill(); ctx.restore(); }
    }
    ctx.lineCap = 'butt';
    ctx.beginPath(); circ(ctx, hx, hy2, 6); fs(ctx, look.outfit ? GLOVE_COLORS[look.gloveT] : (o.gloveC || look.skin), 2.5);
    if (look.outfit && look.gloveT === 2) { ctx.fillStyle = '#fff6c0'; circ(ctx, hx - 2, hy2 - 2, 1.6); ctx.fill(); }
  }
}

// Rutenspitze berechnen
function rodTip(p, target, s) {
  s = s || 1;
  const dx = target.x - p.x, dy = target.y - p.y, d = Math.hypot(dx, dy) || 1;
  return { x: p.x + dx / d * 62 * s, y: p.y - 40 * s + dy / d * 34 * s - 26 * s };
}
const ROD_COLORS = [
  ['#8a5a2e', '#c8a04a', '#e8e8f0'],
  ['#8a94a8', '#2a2a3a', '#7ad8ff'],
  ['#ff7a9a', '#f0e8ff', '#ffd03a'],
  ['#c8c8ff', '#ffe04a', '#ff5ae0'],
  ['#3a2a3a', '#ff6a1a', '#ffd23a'],
  ['#c8b8ff', '#8a4ad8', '#e8f8ff'],   // Kristallgrotte
  ['#ffffff', '#5ab8ff', '#ffd23a'],   // Himmelssee
  ['#c8a060', '#3ad8c8', '#ffd23a'],   // Wüstenoase
  ['#5a4a2a', '#2a3a2a', '#a8ff7a'],   // Nebelmoor
  ['#2a1a4a', '#ff7af0', '#ffffff'],   // Weltenrand
];

function drawLine(ctx, tip, bob, t) {
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(tip.x, tip.y);
  ctx.quadraticCurveTo((tip.x + bob.x) / 2, Math.max(tip.y, bob.y) + 14 + Math.sin(t * 2) * 2, bob.x, bob.y); ctx.stroke();
}
function drawBobber(ctx, x, y, t, bite) {
  const dip = bite ? Math.abs(Math.sin(t * 14)) * 5 : Math.sin(t * 2.5) * 1.5;
  ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
  const rr = 10 + ((t * 0.8) % 1) * 12; ctx.globalAlpha = 0.5 * (1 - ((t * 0.8) % 1)); ell(ctx, x, y + 3, rr, rr * 0.4); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.arc(x, y + dip, 7, 0, Math.PI * 2); fs(ctx, '#ffffff', 2.5);
  ctx.beginPath(); ctx.arc(x, y + dip, 7, Math.PI, 0); ctx.closePath(); fs(ctx, '#e8302a', 2.5);
  if (bite) {
    ctx.font = '700 30px ' + FONT; ctx.textAlign = 'center'; ctx.lineWidth = 6; ctx.strokeStyle = OL;
    const sc = 1 + Math.sin(t * 12) * 0.1;
    ctx.save(); ctx.translate(x, y - 22); ctx.scale(sc, sc); ctx.strokeText('!', 0, 0); ctx.fillStyle = '#ffdf3a'; ctx.fillText('!', 0, 0); ctx.restore();
  }
}
function drawStars(ctx, x, y, n, c) {
  for (let i = 0; i < n; i++) {
    const sx = x + (i - (n - 1) / 2) * 18;
    ctx.beginPath();
    for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 3.8 : 8.5; k ? ctx.lineTo(sx + Math.cos(a) * r, y + Math.sin(a) * r) : ctx.moveTo(sx + Math.cos(a) * r, y + Math.sin(a) * r); }
    ctx.closePath(); fs(ctx, c || '#ffd23a', 2.2);
  }
}
function textOutlined(ctx, txt, x, y, size, fill, weight, stroke) {
  ctx.font = (weight || 700) + ' ' + size + 'px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(3, size / 5); ctx.strokeStyle = stroke || OL; ctx.strokeText(txt, x, y);
  ctx.fillStyle = fill; ctx.fillText(txt, x, y);
}
function drawSign(ctx, x, y, label, sub, canBuy, t) {
  shadow(ctx, x, y + 2, 26, 8);
  ctx.beginPath(); ctx.rect(x - 4, y - 40, 8, 42); fs(ctx, '#8a5a2e', 3);
  const w = 104, h = 50, by = y - 72 + (canBuy ? Math.sin(t * 4) * 2 : 0);
  ctx.beginPath(); rrect(ctx, x - w / 2, by - h / 2, w, h, 8); fs(ctx, canBuy ? '#f0c060' : '#c89a5a');
  textOutlined(ctx, label, x, by - 8, 15, '#fff', 700);
  if (sub) textOutlined(ctx, sub, x, by + 12, 15, canBuy ? '#a8ff7a' : '#ffd0a0', 700);
  else { // Schloss
    ctx.beginPath(); ctx.arc(x, by + 9, 5, Math.PI, 0); ctx.lineWidth = 3; ctx.strokeStyle = OL; ctx.stroke();
    ctx.beginPath(); rrect(ctx, x - 8, by + 8, 16, 12, 3); fs(ctx, '#ffc92e', 2.5);
  }
}

// ---------------- Fische zeichnen ----------------
function bodyPath(ctx, f, L) {
  const sh = f.shape; ctx.beginPath();
  if (sh === 'round' || sh === 'puffer') ell(ctx, 0, 0, L * 0.3, L * (sh === 'puffer' ? 0.28 : 0.24));
  else if (sh === 'long') ell(ctx, 0, 0, L * 0.42, L * 0.12);
  else if (sh === 'shark') { ctx.moveTo(L * 0.44, 0); ctx.quadraticCurveTo(L * 0.25, -L * 0.17, -L * 0.3, -L * 0.06); ctx.lineTo(-L * 0.3, L * 0.05); ctx.quadraticCurveTo(L * 0.2, L * 0.16, L * 0.44, 0); ctx.closePath(); }
  else if (sh === 'sword') ell(ctx, -L * 0.04, 0, L * 0.32, L * 0.14);
  else if (sh === 'eel') { ctx.moveTo(L * 0.45, 0); ctx.bezierCurveTo(L * 0.3, -L * 0.13, -L * 0.1, L * 0.02, -L * 0.42, -L * 0.03); ctx.lineTo(-L * 0.42, L * 0.03); ctx.bezierCurveTo(-L * 0.1, L * 0.12, L * 0.3, L * 0.1, L * 0.45, 0); ctx.closePath(); }
  else if (sh === 'ray') { ctx.moveTo(L * 0.32, 0); ctx.quadraticCurveTo(L * 0.05, -L * 0.42, -L * 0.12, -L * 0.36); ctx.quadraticCurveTo(-L * 0.08, 0, -L * 0.12, L * 0.36); ctx.quadraticCurveTo(L * 0.05, L * 0.42, L * 0.32, 0); ctx.closePath(); }
  else ell(ctx, 0, 0, L * 0.36, L * (sh === 'koi' ? 0.16 : 0.18));
}
function drawFish(ctx, f, x, y, L, t, opt) {
  opt = opt || {}; t = t || 0;
  const R = f.r;
  ctx.save(); ctx.translate(x, y); if (opt.flip) ctx.scale(-1, 1);
  ctx.rotate(Math.sin(t * 3) * 0.05);
  if ((R === 7 || f.vr === 2) && !opt.noFilter) ctx.filter = 'hue-rotate(' + Math.round(t * 120) % 360 + 'deg)';
  const sw = Math.sin(t * 8) * 0.08;
  const lw = Math.max(2, L / 40);
  // Aura für Mythic+
  if (R >= 5 && !opt.noGlow) { ctx.shadowColor = R === 6 ? '#b06aff' : RARITIES[R].color; ctx.shadowBlur = L * 0.25; }
  // Schwanz
  const tx = f.shape === 'ray' ? -L * 0.1 : f.shape === 'long' ? -L * 0.4 : f.shape === 'eel' ? -L * 0.42 : f.shape === 'shark' ? -L * 0.28 : -L * 0.32;
  ctx.beginPath();
  if (f.shape === 'ray') { ctx.moveTo(tx, -L * 0.03); ctx.quadraticCurveTo(-L * 0.35, L * sw, -L * 0.55, L * sw * 2); ctx.lineTo(tx, L * 0.03); ctx.closePath(); }
  else if (f.shape === 'eel') { ctx.moveTo(tx, 0); ctx.lineTo(tx - L * 0.1, -L * 0.06); ctx.lineTo(tx - L * 0.1, L * 0.06); ctx.closePath(); }
  else if (f.shape === 'koi') { ctx.moveTo(tx + L * 0.04, 0); ctx.quadraticCurveTo(tx - L * 0.15, -L * 0.3 + L * sw, tx - L * 0.22, -L * 0.18); ctx.quadraticCurveTo(tx - L * 0.12, 0, tx - L * 0.22, L * 0.18); ctx.quadraticCurveTo(tx - L * 0.15, L * 0.3 + L * sw, tx + L * 0.04, 0); }
  else { const tl = f.shape === 'shark' ? 0.2 : 0.17; ctx.moveTo(tx + L * 0.04, 0); ctx.lineTo(tx - L * tl, -L * 0.17 + L * sw); ctx.quadraticCurveTo(tx - L * 0.08, 0, tx - L * tl, L * 0.17 + L * sw); ctx.closePath(); }
  ctx.fillStyle = f.c3; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = OL; ctx.stroke();
  // Rückenflosse
  if (f.shape !== 'ray' && f.shape !== 'eel') {
    ctx.beginPath();
    if (f.shape === 'shark') { ctx.moveTo(L * 0.05, -L * 0.11); ctx.lineTo(-L * 0.06, -L * 0.3); ctx.lineTo(-L * 0.1, -L * 0.08); }
    else { const by = f.shape === 'round' || f.shape === 'puffer' ? -L * 0.22 : f.shape === 'long' ? -L * 0.1 : -L * 0.15;
      ctx.moveTo(L * 0.12, by); ctx.quadraticCurveTo(-L * 0.02, by - L * 0.16, -L * 0.18, by + L * 0.03); }
    ctx.closePath(); ctx.fillStyle = f.c3; ctx.fill(); ctx.stroke();
  }
  if (f.shape === 'sword') { ctx.beginPath(); ctx.moveTo(L * 0.26, -L * 0.03); ctx.lineTo(L * 0.62, -L * 0.005); ctx.lineTo(L * 0.26, L * 0.03); ctx.closePath(); ctx.fillStyle = f.c3; ctx.fill(); ctx.stroke(); }
  // Körper
  bodyPath(ctx, f, L);
  const g = ctx.createLinearGradient(0, -L * 0.25, 0, L * 0.25);
  g.addColorStop(0, shade(f.c1, -0.08)); g.addColorStop(0.55, f.c1); g.addColorStop(1, f.c2);
  ctx.fillStyle = g; ctx.fill();
  ctx.shadowBlur = 0;
  // Muster
  ctx.save(); bodyPath(ctx, f, L); ctx.clip();
  if (f.pattern === 'gradient') { const hg = ctx.createLinearGradient(-L * 0.4, 0, L * 0.4, 0); hg.addColorStop(0, f.c3); hg.addColorStop(0.5, 'rgba(255,255,255,0)'); hg.addColorStop(1, f.c2); ctx.globalAlpha = 0.75; ctx.fillStyle = hg; ctx.fillRect(-L, -L, L * 2, L * 2); }
  else if (f.pattern === 'stripes') { ctx.fillStyle = f.c3; ctx.globalAlpha = 0.85; for (let i = -2; i <= 2; i++) { ctx.beginPath(); rrect(ctx, i * L * 0.13 - L * 0.025, -L * 0.4, L * 0.05, L * 0.8, L * 0.02); ctx.fill(); } }
  else if (f.pattern === 'spots') { ctx.fillStyle = f.c3; ctx.globalAlpha = 0.8; const r = rng(f.id.length * 31 + f.idx); for (let i = 0; i < 9; i++) { circ(ctx, (r() - 0.5) * L * 0.6, (r() - 0.6) * L * 0.3, L * (0.018 + r() * 0.025)); ctx.fill(); } }
  else if (f.pattern === 'scales') { ctx.strokeStyle = shade(f.c1, -0.25); ctx.lineWidth = Math.max(1, L / 90); ctx.globalAlpha = 0.6; for (let i = -3; i <= 2; i++) for (let j = -1; j <= 1; j++) { ctx.beginPath(); ctx.arc(i * L * 0.08, j * L * 0.07, L * 0.04, -1.2, 1.2); ctx.stroke(); } }
  ctx.globalAlpha = 0.35; ctx.fillStyle = '#fff'; ell(ctx, L * 0.06, -L * 0.07, L * 0.16, L * 0.035, -0.1); ctx.fill();
  ctx.restore();
  if (f.shape === 'puffer') { ctx.fillStyle = f.c3; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * L * 0.27, Math.sin(a) * L * 0.25); ctx.lineTo(Math.cos(a) * L * 0.36, Math.sin(a) * L * 0.33); ctx.lineTo(Math.cos(a + 0.12) * L * 0.27, Math.sin(a + 0.12) * L * 0.25); ctx.fill(); } }
  bodyPath(ctx, f, L); ctx.lineWidth = lw; ctx.strokeStyle = OL; ctx.stroke();
  // Brustflosse
  if (f.shape !== 'ray' && f.shape !== 'eel') {
    ctx.beginPath(); ctx.moveTo(L * 0.08, L * 0.03); ctx.quadraticCurveTo(-L * 0.02, L * 0.14 + L * sw, -L * 0.08, L * 0.1); ctx.quadraticCurveTo(0, L * 0.06, L * 0.08, L * 0.03); ctx.fillStyle = f.c3; ctx.fill(); ctx.stroke();
  }
  // Auge
  const exy = f.shape === 'ray' ? [L * 0.14, -L * 0.06] : f.shape === 'round' || f.shape === 'puffer' ? [L * 0.15, -L * 0.04] : f.shape === 'long' ? [L * 0.3, -L * 0.03] : f.shape === 'eel' ? [L * 0.36, -L * 0.03] : f.shape === 'shark' ? [L * 0.3, -L * 0.03] : [L * 0.22, -L * 0.04];
  const er = L * (f.shape === 'long' || f.shape === 'eel' ? 0.035 : 0.05);
  circ(ctx, exy[0], exy[1], er); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = lw * 0.7; ctx.stroke();
  circ(ctx, exy[0] + er * 0.25, exy[1], er * 0.55); ctx.fillStyle = '#111'; ctx.fill();
  circ(ctx, exy[0] + er * 0.4, exy[1] - er * 0.3, er * 0.2); ctx.fillStyle = '#fff'; ctx.fill();
  if (f.vr) { // Glanzpunkte für Golden/Regenbogen
    ctx.filter = 'none'; ctx.fillStyle = '#ffffff';
    const tw = 0.6 + 0.4 * Math.sin(t * 6);
    star5(ctx, -L * 0.08, -L * 0.1, L * 0.06 * tw, t); ctx.fill();
    star5(ctx, L * 0.12, L * 0.08, L * 0.04 * (1.4 - tw), -t); ctx.fill();
  }
  ctx.restore();
}
// Varianten-Fisch (Golden / Regenbogen) als abgeleitetes Objekt
const VARIANT_CACHE = {};
function variantFish(f, v) {
  if (!v) return f;
  const k = f.id + v; if (VARIANT_CACHE[k]) return VARIANT_CACHE[k];
  const o = Object.assign({}, f, { vr: v });
  if (v === 1) { o.c1 = '#ffc92e'; o.c2 = '#fff3b0'; o.c3 = '#e8901a'; }
  else { o.c1 = '#ff5a9a'; o.c2 = '#7ae8ff'; o.c3 = '#ffe03a'; o.pattern = 'gradient'; }
  return VARIANT_CACHE[k] = o;
}

// Icon-Cache (DataURLs für die UI)
const ICON_CACHE = {};
function fishIcon(f, size, sil, v) {
  if (v) f = variantFish(f, v);
  const key = f.id + size + (sil ? 's' : '') + (v || '');
  if (ICON_CACHE[key]) return ICON_CACHE[key];
  const c = document.createElement('canvas'); c.width = size * 2; c.height = size * 2;
  const x = c.getContext('2d'); x.scale(2, 2);
  const L = size * (f.shape === 'sword' ? 0.68 : f.shape === 'ray' ? 0.95 : 0.82);
  const ox = f.shape === 'sword' ? size * 0.44 : f.shape === 'ray' ? size * 0.56 : size * 0.53;
  const old = OL; OL = '#2b1d12';
  drawFish(x, f, ox, size / 2, L, 0.6, { noFilter: true, noGlow: sil });
  if (f.vr === 2 && !sil) { // Regenbogen-Icon: Farbverlauf über den Fisch
    x.globalCompositeOperation = 'source-atop'; const g = x.createLinearGradient(0, 0, size, size);
    ['#ff5a5a', '#ffd23a', '#5aff8a', '#5ac8ff', '#c85aff'].forEach((c, i) => g.addColorStop(i / 4, c));
    x.globalAlpha = 0.45; x.fillStyle = g; x.fillRect(0, 0, size, size); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  }
  OL = old;
  if (sil) { x.globalCompositeOperation = 'source-in'; x.fillStyle = '#2a2a3e'; x.fillRect(0, 0, size, size); }
  return ICON_CACHE[key] = c.toDataURL();
}
function charIcon(look, size, withRod) {
  const key = JSON.stringify(look) + size + (withRod ? 'r' : '');
  if (ICON_CACHE[key]) return ICON_CACHE[key];
  const c = document.createElement('canvas'); c.width = size * 2; c.height = size * 2;
  const x = c.getContext('2d'); x.scale(2, 2);
  const old = OL; OL = '#2b1d12';
  drawChar(x, size / 2 - (withRod ? size * 0.08 : 0), size * 0.95, look, withRod ? { scale: size / 120, facing: 0.6, rod: { x: size * 0.9, y: size * 0.12 }, rodColor: look.rodC || '#8a5a2e' } : { scale: size / 105 });
  OL = old;
  return ICON_CACHE[key] = c.toDataURL();
}

// ---------------- Items & Ausrüstung (Icons) ----------------
const SHOE_COLORS = ['#7a4a2a', '#5a7ab0', '#e8b020'];
const GLOVE_COLORS = ['#e8dcc0', '#9a6a3a', '#ffc92e'];
const PANTS_COLORS = ['#4a3a2a', '#3a5a7a', '#6a3a8a'];
function star5(ctx, x, y, r, rot) {
  ctx.beginPath();
  for (let k = 0; k < 10; k++) { const a = (rot || -Math.PI / 2) + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r; k ? ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : ctx.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  ctx.closePath();
}
const DICE_GRAD = {
  dice_ruby: ['#ff8aa8', '#ff2a5a', '#8a0a2a'], dice_diamond: ['#ffffff', '#c8f0ff', '#7ab8e8'], dice_prism: ['#7affe8', '#c87aff', '#ff7af0', '#fff07a'],
  dice_sky: ['#ffffff', '#ffe07a', '#5ab8ff'], dice_infinity: ['#ff5a5a', '#ffd23a', '#5aff8a', '#5ac8ff', '#c85aff'],
};
function drawItem(ctx, id, x, y, S) {
  const it = ITEMS[id]; const k = S / 100;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineJoin = 'round';
  const lw = 5;
  if (it.kind === 'dice') {
    const d = DICE.find(x => x.id === id), c = d.color;
    ctx.lineWidth = lw; ctx.strokeStyle = '#2b1d12';
    if (d.luck >= 10) { ctx.shadowColor = c; ctx.shadowBlur = 25; }
    // Würfel (leicht schräg von oben)
    ctx.beginPath(); ctx.moveTo(-30, -18); ctx.lineTo(-6, -36); ctx.lineTo(34, -26); ctx.lineTo(10, -8); ctx.closePath(); ctx.fillStyle = shade(c, 0.35); ctx.fill(); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.moveTo(10, -8); ctx.lineTo(34, -26); ctx.lineTo(32, 18); ctx.lineTo(8, 38); ctx.closePath(); ctx.fillStyle = shade(c, -0.25); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-30, -18); ctx.lineTo(10, -8); ctx.lineTo(8, 38); ctx.lineTo(-30, 28); ctx.closePath();
    if (id === 'dice_cosmic') { const g = ctx.createLinearGradient(-30, -18, 8, 38); g.addColorStop(0, '#ff5ae0'); g.addColorStop(0.5, '#7a3aff'); g.addColorStop(1, '#2a1a8a'); ctx.fillStyle = g; }
    else if (DICE_GRAD[id]) { const g = ctx.createLinearGradient(-30, -18, 8, 38); DICE_GRAD[id].forEach((c, k, a) => g.addColorStop(k / (a.length - 1), c)); ctx.fillStyle = g; }
    else if (id === 'dice_void') { const g = ctx.createLinearGradient(-30, -18, 8, 38); g.addColorStop(0, '#3a1a2a'); g.addColorStop(0.6, '#0a0408'); g.addColorStop(1, '#5a1a0a'); ctx.fillStyle = g; } else ctx.fillStyle = c;
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = d.pip;
    [[-20, -6], [-1, 3], [-20, 24], [-1, 30], [-10, 12]].forEach(([x, y], k) => { if (k < 4 || true) { ctx.beginPath(); ctx.ellipse(x, y, 4.5, 4, 0, 0, Math.PI * 2); ctx.fill(); } });
    ctx.beginPath(); ctx.ellipse(2, -22, 4.5, 2.6, 0.2, 0, Math.PI * 2); ctx.fill();
    [[16, -6], [26, 4], [21, -1]].forEach(([x, y]) => { ctx.beginPath(); ctx.ellipse(x, y + 8, 2.8, 4, 0, 0, Math.PI * 2); ctx.fill(); });
    if (id === 'dice_void') { ctx.save(); ctx.shadowColor = '#ff6a1a'; ctx.shadowBlur = 12; ctx.strokeStyle = '#ff7a2a'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-28, -4); ctx.lineTo(-14, 6); ctx.lineTo(-18, 18); ctx.lineTo(-4, 26); ctx.moveTo(14, -18); ctx.lineTo(22, -8); ctx.lineTo(18, 6); ctx.stroke(); ctx.restore(); }
    if (id === 'dice_cosmic') { ctx.fillStyle = '#fff'; [[-24, 0], [-6, 20], [-16, 32]].forEach(([x, y]) => { star5(ctx, x, y, 3); ctx.fill(); }); }
    if (id === 'dice_crystal') { ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.moveTo(-26, -12); ctx.lineTo(-14, -10); ctx.lineTo(-26, 6); ctx.closePath(); ctx.fill(); }
  } else if (it.kind === 'artifact') {
    const c = it.color, O = '#2b1d12';
    ctx.lineWidth = lw; ctx.strokeStyle = O;
    const glow = (col, b) => { ctx.shadowColor = col; ctx.shadowBlur = b; };
    if (id === 'art_rune') {          // Runenstein
      ctx.beginPath(); ctx.moveTo(-26, 36); ctx.lineTo(-32, -10); ctx.quadraticCurveTo(-26, -38, 0, -40); ctx.quadraticCurveTo(28, -38, 32, -8); ctx.lineTo(26, 36); ctx.closePath();
      const g = ctx.createLinearGradient(-30, -40, 30, 36); g.addColorStop(0, '#a8b4c4'); g.addColorStop(1, '#5a6474'); ctx.fillStyle = g; ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.moveTo(-22, 30); ctx.lineTo(-26, -8); ctx.quadraticCurveTo(-20, -30, -4, -33); ctx.lineTo(-10, 30); ctx.closePath(); ctx.fill();
      glow('#7ad8ff', 14); ctx.strokeStyle = '#8ae8ff'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, 22); ctx.moveTo(0, -12); ctx.lineTo(12, -22); ctx.moveTo(0, 0); ctx.lineTo(-12, -10); ctx.moveTo(0, 8); ctx.lineTo(12, 18); ctx.stroke();
    } else if (id === 'art_shell') {  // Muschelamulett
      ctx.strokeStyle = '#c8a070'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-30, -44); ctx.quadraticCurveTo(0, -20, 30, -44); ctx.stroke();
      ctx.strokeStyle = O; ctx.lineWidth = lw;
      ctx.fillStyle = '#ffd23a'; circ(ctx, 0, -28, 6); ctx.fill(); ctx.stroke();
      glow(c, 18);
      ctx.beginPath(); ctx.moveTo(0, -20); ctx.bezierCurveTo(-46, -18, -40, 36, 0, 38); ctx.bezierCurveTo(40, 36, 46, -18, 0, -20); ctx.closePath();
      const g = ctx.createRadialGradient(0, 0, 4, 0, 6, 42); g.addColorStop(0, '#e8fffc'); g.addColorStop(0.6, c); g.addColorStop(1, '#2a8a9a'); ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(20,70,80,0.7)';
      [-24, -12, 0, 12, 24].forEach(x => { ctx.beginPath(); ctx.moveTo(0, -16); ctx.quadraticCurveTo(x * 1.1, 6, x, 34 - Math.abs(x) * 0.3); ctx.stroke(); });
      ctx.fillStyle = '#fff'; circ(ctx, 0, 10, 6); ctx.fill(); ctx.strokeStyle = O; ctx.lineWidth = 2.5; ctx.stroke();
    } else if (id === 'art_idol') {   // Goldenes Idol
      glow(c, 22);
      const g = ctx.createLinearGradient(-30, -40, 30, 40); g.addColorStop(0, '#fff2a8'); g.addColorStop(0.5, c); g.addColorStop(1, '#a86a00'); ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(-26, 42); ctx.lineTo(26, 42); ctx.lineTo(22, 30); ctx.lineTo(-22, 30); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-18, 30); ctx.lineTo(-22, 0); ctx.quadraticCurveTo(-24, -14, -14, -16); ctx.lineTo(14, -16); ctx.quadraticCurveTo(24, -14, 22, 0); ctx.lineTo(18, 30); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -28, 16, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-14, -40); ctx.lineTo(-8, -54); ctx.lineTo(0, -44); ctx.lineTo(8, -54); ctx.lineTo(14, -40); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ff3a5a'; circ(ctx, -6, -29, 3.5); ctx.fill(); circ(ctx, 6, -29, 3.5); ctx.fill();
      ctx.strokeStyle = 'rgba(120,70,0,0.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-14, 4); ctx.lineTo(14, 4); ctx.moveTo(-12, 16); ctx.lineTo(12, 16); ctx.stroke();
    } else if (id === 'art_orb') {    // Sternenkugel
      ctx.fillStyle = '#5a3a8a'; ctx.beginPath(); ctx.moveTo(-24, 44); ctx.lineTo(24, 44); ctx.lineTo(16, 28); ctx.lineTo(-16, 28); ctx.closePath(); ctx.fill(); ctx.stroke();
      glow(c, 30);
      const g = ctx.createRadialGradient(-10, -16, 3, 0, -4, 36); g.addColorStop(0, '#ffffff'); g.addColorStop(0.3, '#e0b8ff'); g.addColorStop(0.75, c); g.addColorStop(1, '#3a1a7a'); ctx.fillStyle = g;
      circ(ctx, 0, -4, 33); ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
      ctx.fillStyle = '#fff'; glow('#fff', 10); star5(ctx, 4, -2, 11, 0.2); ctx.fill();
      [[-16, -18, 3], [16, -20, 2.4], [-12, 14, 2.2], [18, 10, 2.8]].forEach(([x, y, r]) => { circ(ctx, x, y, r); ctx.fill(); });
    } else {                          // Abgrundherz
      glow('#ff3a6a', 34);
      const g = ctx.createRadialGradient(-8, -14, 3, 0, 0, 44); g.addColorStop(0, '#ffb0c0'); g.addColorStop(0.35, '#ff3a6a'); g.addColorStop(0.8, '#6a0a2a'); g.addColorStop(1, '#1a0410'); ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(0, 40); ctx.bezierCurveTo(-52, 6, -40, -42, -14, -38); ctx.quadraticCurveTo(-4, -36, 0, -24); ctx.quadraticCurveTo(4, -36, 14, -38); ctx.bezierCurveTo(40, -42, 52, 6, 0, 40); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
      ctx.strokeStyle = 'rgba(255,190,210,0.7)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(-6, -2); ctx.lineTo(4, 8); ctx.lineTo(-2, 28); ctx.moveTo(-6, -2); ctx.lineTo(-22, -6); ctx.moveTo(4, 8); ctx.lineTo(20, 2); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.ellipse(-18, -20, 7, 4, -0.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.shadowBlur = 0;
  } else if (it.kind === 'potion') {
    // Flasche
    ctx.beginPath(); ctx.moveTo(-12, -30); ctx.lineTo(-12, -14); ctx.arc(0, 14, 32, -Math.PI / 2 - 0.38, Math.PI * 1.5 + 0.38, false); ctx.lineTo(12, -30); ctx.closePath();
    ctx.fillStyle = 'rgba(230,245,255,0.9)'; ctx.fill();
    ctx.save(); ctx.clip();
    let liquid = it.color;
    if (id === 'pot_mega') { const g = ctx.createLinearGradient(-32, 0, 32, 0); ['#ff5a5a', '#ffd23a', '#5aff8a', '#5ac8ff', '#c85aff'].forEach((c, i) => g.addColorStop(i / 4, c)); liquid = g; }
    ctx.fillStyle = liquid; ctx.fillRect(-40, 2 + Math.sin(0) * 2, 80, 60);
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(0, 4, 32, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.7)'; circ(ctx, -8, 20, 4); ctx.fill(); circ(ctx, 6, 30, 2.5); ctx.fill();
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-12, -30); ctx.lineTo(-12, -14); ctx.arc(0, 14, 32, -Math.PI / 2 - 0.38, Math.PI * 1.5 + 0.38, false); ctx.lineTo(12, -30); ctx.closePath();
    ctx.lineWidth = lw; ctx.strokeStyle = '#2b1d12'; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.ellipse(-16, 6, 5, 11, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); rrect(ctx, -15, -44, 30, 16, 4); ctx.fillStyle = '#a8703a'; ctx.fill(); ctx.stroke();
    // Symbol
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#2b1d12'; ctx.lineWidth = 3;
    if (id === 'pot_coin') { circ(ctx, 0, 24, 10); ctx.fillStyle = '#fff3b0'; ctx.fill(); ctx.stroke(); }
    else if (id === 'pot_luck') { [[-5, 19], [5, 19], [-5, 29], [5, 29]].forEach(([a, b]) => { circ(ctx, a, b, 5.5); ctx.fillStyle = '#c8ffb0'; ctx.fill(); ctx.stroke(); }); }
    else if (id === 'pot_speed') { ctx.beginPath(); ctx.moveTo(3, 10); ctx.lineTo(-8, 26); ctx.lineTo(0, 26); ctx.lineTo(-4, 38); ctx.lineTo(9, 21); ctx.lineTo(1, 21); ctx.closePath(); ctx.fillStyle = '#fff6a0'; ctx.fill(); ctx.stroke(); }
    else { star5(ctx, 0, 24, 12); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke(); }
  } else {
    const a = it.area, tier = it.kind === 'tmat';
    ctx.lineWidth = lw; ctx.strokeStyle = '#2b1d12';
    if (tier) { ctx.save(); ctx.shadowColor = ['#ffb030', '#7ad8ff', '#c87aff', '#fff07a', '#ff5a1a', '#ff7af0', '#ffd86a', '#ffd23a', '#a8ff7a', '#c87aff'][a]; ctx.shadowBlur = 25; }
    if (id === 'mat_0') { // Haken
      ctx.lineCap = 'round'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(6, -40); ctx.lineTo(6, 14); ctx.arc(-12, 14, 18, 0, Math.PI * 0.95); ctx.stroke();
      ctx.lineWidth = 8; ctx.strokeStyle = '#c87a4a'; ctx.stroke();
      ctx.beginPath(); circ(ctx, 6, -40, 9); ctx.fillStyle = '#a85a3a'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#2b1d12'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-30, 14); ctx.lineTo(-24, 0); ctx.lineTo(-22, 16); ctx.closePath(); ctx.fillStyle = '#c87a4a'; ctx.fill(); ctx.lineWidth = 3; ctx.stroke();
    } else if (id === 'tmat_0') { // Bernstein
      ctx.beginPath(); ctx.moveTo(0, -38); ctx.quadraticCurveTo(34, -4, 26, 18); ctx.quadraticCurveTo(14, 40, -6, 36); ctx.quadraticCurveTo(-32, 28, -28, 2); ctx.quadraticCurveTo(-22, -22, 0, -38); ctx.closePath();
      const g = ctx.createRadialGradient(-6, -6, 4, 0, 0, 40); g.addColorStop(0, '#ffe08a'); g.addColorStop(1, '#d87a10'); ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.ellipse(-10, -10, 6, 11, 0.5, 0, Math.PI * 2); ctx.fill();
    } else if (id === 'mat_1') { // Eisensplitter
      [[-14, 10, -0.3], [10, 0, 0.25], [0, -10, 0]].forEach(([dx, dy, r]) => { ctx.save(); ctx.translate(dx, dy); ctx.rotate(r);
        ctx.beginPath(); ctx.moveTo(-9, 26); ctx.lineTo(-12, -6); ctx.lineTo(0, -30); ctx.lineTo(11, -4); ctx.lineTo(8, 26); ctx.closePath(); ctx.fillStyle = '#9aa4b0'; ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-3, 20); ctx.lineTo(-5, -4); ctx.lineTo(0, -20); ctx.closePath(); ctx.fillStyle = '#dce4ec'; ctx.fill(); ctx.restore(); });
    } else if (id === 'tmat_1') { // Gletscherkristall
      ctx.beginPath(); ctx.moveTo(0, -42); ctx.lineTo(24, -12); ctx.lineTo(16, 34); ctx.lineTo(-16, 34); ctx.lineTo(-24, -12); ctx.closePath();
      const g = ctx.createLinearGradient(-24, -40, 24, 34); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#3aa8f0'); ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
      ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, -42); ctx.lineTo(0, 34); ctx.moveTo(-24, -12); ctx.lineTo(0, 0); ctx.lineTo(24, -12); ctx.stroke();
    } else if (id === 'mat_2') { // Koralle
      ctx.lineCap = 'round';
      const br = () => { ctx.beginPath(); ctx.moveTo(0, 36); ctx.lineTo(0, -4); ctx.lineTo(-18, -30); ctx.moveTo(0, -4); ctx.lineTo(16, -34); ctx.moveTo(0, 14); ctx.lineTo(-24, 2); ctx.moveTo(2, 10); ctx.lineTo(24, -6); ctx.stroke(); };
      ctx.lineWidth = 17; br(); ctx.lineWidth = 10; ctx.strokeStyle = '#ff7a8a'; br();
    } else if (id === 'tmat_2') { // Schwarze Perle in Muschel
      ctx.beginPath(); ctx.moveTo(-38, 10); ctx.quadraticCurveTo(0, 50, 38, 10); ctx.closePath(); ctx.fillStyle = '#ffd8e0'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); circ(ctx, 0, 0, 20); const g = ctx.createRadialGradient(-7, -7, 2, 0, 0, 22); g.addColorStop(0, '#8a7aa8'); g.addColorStop(1, '#14101e'); ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.8)'; circ(ctx, -7, -7, 4); ctx.fill();
    } else if (id === 'mat_3') { // Mondstaub-Beutel
      ctx.beginPath(); ctx.moveTo(-10, -24); ctx.quadraticCurveTo(-36, 0, -28, 24); ctx.quadraticCurveTo(0, 42, 28, 24); ctx.quadraticCurveTo(36, 0, 10, -24); ctx.closePath(); ctx.fillStyle = '#6a5ab8'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-14, -26); ctx.lineTo(14, -26); ctx.lineWidth = 7; ctx.strokeStyle = '#ffd23a'; ctx.stroke();
      ctx.fillStyle = '#e8e0ff'; [[-10, 6], [8, 14], [2, -6], [14, -2]].forEach(([a, b]) => { star5(ctx, a, b, 5); ctx.fill(); });
    } else if (id === 'tmat_3') { // Sternenfragment
      star5(ctx, 0, 0, 40, -Math.PI / 2 + 0.2); const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 40); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#ffd23a'); ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
    } else if (id === 'mat_4') { // Obsidiansplitter
      [[-14, 8, -0.35], [12, 4, 0.3], [0, -8, 0.02]].forEach(([dx, dy, r]) => { ctx.save(); ctx.translate(dx, dy); ctx.rotate(r);
        ctx.beginPath(); ctx.moveTo(-10, 28); ctx.lineTo(-13, -4); ctx.lineTo(-2, -32); ctx.lineTo(12, -6); ctx.lineTo(9, 28); ctx.closePath(); ctx.fillStyle = '#221a2e'; ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-4, 22); ctx.lineTo(-6, -4); ctx.lineTo(-1, -22); ctx.closePath(); ctx.fillStyle = '#6a4a8a'; ctx.fill(); ctx.restore(); });
      ctx.save(); ctx.shadowColor = '#ff5a1a'; ctx.shadowBlur = 10; ctx.strokeStyle = '#ff8a2a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-26, 34); ctx.lineTo(24, 34); ctx.stroke(); ctx.restore();
    } else if (id === 'tmat_4') { // Feuerherz
      ctx.beginPath(); ctx.moveTo(0, 38); ctx.bezierCurveTo(-46, 6, -34, -40, 0, -18); ctx.bezierCurveTo(34, -40, 46, 6, 0, 38); ctx.closePath();
      const g = ctx.createRadialGradient(-6, -8, 3, 0, 0, 44); g.addColorStop(0, '#fff2a8'); g.addColorStop(0.45, '#ff8a1a'); g.addColorStop(1, '#a8180a'); ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 22); ctx.quadraticCurveTo(-14, 6, -4, -6); ctx.quadraticCurveTo(-2, 4, 4, 0); ctx.quadraticCurveTo(12, 10, 0, 22); ctx.closePath(); ctx.fillStyle = '#fff6c0'; ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.ellipse(-16, -10, 5, 9, 0.6, 0, Math.PI * 2); ctx.fill();
    } else if (id === 'mat_5') { // Quarzsplitter
      [[-16, 14, -0.4, 0.7], [12, 18, 0.35, 0.6], [0, 30, 0, 1]].forEach(([dx, by, rot, h]) => { ctx.save(); ctx.translate(dx, by); ctx.rotate(rot);
        ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(-9, -44 * h); ctx.lineTo(0, -60 * h); ctx.lineTo(9, -44 * h); ctx.lineTo(9, 0); ctx.closePath(); ctx.fillStyle = '#d8d0ff'; ctx.fill(); ctx.lineWidth = 4; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-3, -4); ctx.lineTo(-3, -44 * h); ctx.lineTo(1, -54 * h); ctx.lineTo(1, -4); ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.restore(); });
    } else if (id === 'tmat_5') { // Prismaherz
      ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(32, -10); ctx.lineTo(20, 32); ctx.lineTo(-20, 32); ctx.lineTo(-32, -10); ctx.closePath();
      const g = ctx.createLinearGradient(-30, -40, 30, 34); g.addColorStop(0, '#7affe8'); g.addColorStop(0.35, '#c87aff'); g.addColorStop(0.7, '#ff7af0'); g.addColorStop(1, '#fff07a'); ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
      ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, 32); ctx.moveTo(-32, -10); ctx.lineTo(0, 4); ctx.lineTo(32, -10); ctx.moveTo(-20, 32); ctx.lineTo(0, 4); ctx.lineTo(20, 32); ctx.stroke();
    } else if (id === 'mat_6') { // Wolkenfeder
      ctx.save(); ctx.rotate(-0.5);
      ctx.beginPath(); ctx.moveTo(0, 44); ctx.quadraticCurveTo(-26, 4, -6, -42); ctx.quadraticCurveTo(22, -10, 0, 44); ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 4; ctx.stroke();
      ctx.strokeStyle = '#a8c8f0'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, 44); ctx.quadraticCurveTo(-4, 0, -6, -38); ctx.stroke();
      for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(-3, 26 - k * 13); ctx.lineTo(-14, 18 - k * 13); ctx.moveTo(-3, 26 - k * 13); ctx.lineTo(8, 16 - k * 13); ctx.stroke(); }
      ctx.restore();
    } else if (id === 'tmat_6') { // Sonnenstaub
      ctx.beginPath(); ctx.moveTo(-26, -10); ctx.lineTo(26, -10); ctx.lineTo(22, 34); ctx.quadraticCurveTo(0, 42, -22, 34); ctx.closePath(); ctx.fillStyle = 'rgba(200,230,255,0.55)'; ctx.fill(); ctx.lineWidth = 4; ctx.stroke();
      const g = ctx.createRadialGradient(0, 14, 2, 0, 14, 24); g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#ffe07a'); g.addColorStop(1, '#ffa82a'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-21, 6); ctx.lineTo(21, 6); ctx.lineTo(19, 32); ctx.quadraticCurveTo(0, 39, -19, 32); ctx.closePath(); ctx.fill();
      ctx.shadowBlur = 0; ctx.fillStyle = '#c8a070'; ctx.fillRect(-14, -24, 28, 14); ctx.strokeRect(-14, -24, 28, 14);
      ctx.fillStyle = '#fff'; [[-8, 14], [6, 22], [10, 10], [-4, 26]].forEach(([x, y]) => { star5(ctx, x, y, 3.5, 0.3); ctx.fill(); });
    } else if (id === 'mat_7') { // Sandglas-Scherbe
      ctx.fillStyle = '#c89a4a'; ctx.fillRect(-26, -40, 52, 10); ctx.strokeRect(-26, -40, 52, 10); ctx.fillRect(-26, 30, 52, 10); ctx.strokeRect(-26, 30, 52, 10);
      ctx.beginPath(); ctx.moveTo(-20, -30); ctx.lineTo(20, -30); ctx.lineTo(4, 0); ctx.lineTo(20, 30); ctx.lineTo(-20, 30); ctx.lineTo(-4, 0); ctx.closePath(); ctx.fillStyle = 'rgba(210,240,255,0.6)'; ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f0c870'; ctx.beginPath(); ctx.moveTo(-12, -22); ctx.lineTo(12, -22); ctx.lineTo(2, -4); ctx.lineTo(-2, -4); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-17, 28); ctx.lineTo(17, 28); ctx.lineTo(0, 14); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(10, 8); ctx.lineTo(16, 20); ctx.lineTo(8, 16); ctx.stroke();
    } else if (id === 'tmat_7') { // Skarabäus-Amulett
      const g = ctx.createLinearGradient(-20, -30, 20, 30); g.addColorStop(0, '#fff2a8'); g.addColorStop(0.5, '#ffc83a'); g.addColorStop(1, '#a86a10');
      ctx.beginPath(); ell(ctx, 0, 8, 22, 28); ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
      ctx.beginPath(); ell(ctx, 0, -24, 12, 9); ctx.fillStyle = g; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 34); ctx.stroke();
      ctx.fillStyle = '#3ad8c8'; circ(ctx, -9, 6, 5); ctx.fill(); ctx.stroke(); circ(ctx, 9, 6, 5); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 3.5; [[-20, -6, -34, -16], [20, -6, 34, -16], [-20, 20, -36, 26], [20, 20, 36, 26]].forEach(([a1, b1, a2, b2]) => { ctx.beginPath(); ctx.moveTo(a1, b1); ctx.lineTo(a2, b2); ctx.stroke(); });
    } else if (id === 'mat_8') { // Moorwurzel
      ctx.lineCap = 'round'; ctx.lineWidth = 14; ctx.strokeStyle = '#2b1d12';
      const root = () => { ctx.beginPath(); ctx.moveTo(-6, -40); ctx.quadraticCurveTo(14, -16, -4, 4); ctx.quadraticCurveTo(-20, 20, 4, 40); ctx.moveTo(-4, 4); ctx.quadraticCurveTo(18, 14, 28, 30); ctx.moveTo(4, -18); ctx.lineTo(24, -26); ctx.stroke(); };
      root(); ctx.lineWidth = 8; ctx.strokeStyle = '#6a4a2a'; root();
      ctx.fillStyle = '#7aa84a'; [[16, -28], [-12, 22], [26, 30]].forEach(([x, y]) => { ell(ctx, x, y, 6, 3.5, 0.6); ctx.fill(); });
    } else if (id === 'tmat_8') { // Irrlicht-Essenz
      ctx.beginPath(); ctx.moveTo(-8, -40); ctx.lineTo(8, -40); ctx.lineTo(8, -24); ctx.quadraticCurveTo(30, -12, 28, 12); ctx.quadraticCurveTo(26, 38, 0, 38); ctx.quadraticCurveTo(-26, 38, -28, 12); ctx.quadraticCurveTo(-30, -12, -8, -24); ctx.closePath();
      ctx.fillStyle = 'rgba(200,240,190,0.4)'; ctx.fill(); ctx.stroke();
      const g = ctx.createRadialGradient(0, 10, 2, 0, 10, 22); g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, '#d8ff9a'); g.addColorStop(1, 'rgba(120,255,90,0)'); ctx.fillStyle = g; circ(ctx, 0, 10, 22); ctx.fill();
      ctx.shadowBlur = 0; ctx.fillStyle = '#8a5a2a'; ctx.fillRect(-9, -48, 18, 10); ctx.strokeRect(-9, -48, 18, 10);
    } else if (id === 'mat_9') { // Leerensplitter
      ctx.beginPath(); ctx.moveTo(-6, -42); ctx.lineTo(22, -10); ctx.lineTo(12, 38); ctx.lineTo(-18, 22); ctx.lineTo(-24, -12); ctx.closePath(); ctx.fillStyle = '#1e1838'; ctx.fill(); ctx.lineWidth = 4; ctx.stroke();
      ctx.save(); ctx.shadowColor = '#ff7af0'; ctx.shadowBlur = 14; ctx.strokeStyle = '#ff9af8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-6, -42); ctx.lineTo(22, -10); ctx.lineTo(12, 38); ctx.stroke(); ctx.restore();
      ctx.fillStyle = '#fff'; [[-8, -6], [4, 12], [-10, 16]].forEach(([x, y]) => { circ(ctx, x, y, 1.8); ctx.fill(); });
    } else if (id === 'tmat_9') { // Weltenkern
      const g = ctx.createRadialGradient(-8, -8, 2, 0, 0, 30); g.addColorStop(0, '#ffffff'); g.addColorStop(0.3, '#ff7af0'); g.addColorStop(0.7, '#5a3aff'); g.addColorStop(1, '#0a0420');
      ctx.fillStyle = g; circ(ctx, 0, 0, 28); ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
      ctx.save(); ctx.rotate(-0.35); ctx.strokeStyle = '#7ae8ff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, 0, 46, 12, 0, Math.PI * 0.05, Math.PI * 0.95, true); ctx.stroke(); ctx.restore();
    }
    if (tier) ctx.restore();
  }
  ctx.restore();
}
const GEAR_ICON_COLORS = {
  rod: TIER_COLORS, hat: ['#ecd08a', '#7a6a3a', '#ffffff'], shirt: ['#d8c8a8', '#7a8a4a', '#24305a'],
  pants: ['#7a5a3a', '#3a5a3a', '#22305a'], shoes: ['#c8935a', '#f0c030', '#1a1a24'], gloves: ['#e8dcc0', '#9a6a3a', '#ffc92e'],
};
function drawGearIcon(ctx, slot, t, x, y, S) {
  const k = S / 100, c = (GEAR_ICON_COLORS[slot] || TIER_COLORS)[t], d = shade(c, -0.25), L = shade(c, 0.35);
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = '#2b1d12'; ctx.lineWidth = 5;
  const F = (fill) => { ctx.fillStyle = fill; ctx.fill(); ctx.stroke(); };
  if (slot === 'rod') {
    ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-34, 38); ctx.lineTo(32, -38); ctx.stroke();
    ctx.lineWidth = 6; ctx.strokeStyle = c; ctx.stroke(); ctx.strokeStyle = '#2b1d12';
    ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(32, -38); ctx.quadraticCurveTo(42, -6, 36, 16); ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.strokeStyle = '#2b1d12';
    ctx.lineWidth = 4; ctx.beginPath(); circ(ctx, -22, 26, 10); F(d); ctx.beginPath(); circ(ctx, 36, 20, 7); F('#e8302a');
  } else if (slot === 'hat' && t === 2) {
    ctx.beginPath(); ctx.moveTo(-32, 4); ctx.quadraticCurveTo(-40, -30, 0, -32); ctx.quadraticCurveTo(40, -30, 32, 4); ctx.closePath(); F('#ffffff');
    ctx.beginPath(); ctx.rect(-30, 0, 60, 14); F('#1e2a50');
    ctx.beginPath(); ctx.ellipse(4, 16, 34, 10, 0, 0, Math.PI); ctx.closePath(); F('#141a30');
    ctx.fillStyle = '#ffc92e'; star5(ctx, 0, -12, 9); F('#ffc92e');
  } else if (slot === 'hat') {
    ctx.beginPath(); ctx.ellipse(0, 18, t === 1 ? 40 : 46, t === 1 ? 10 : 12, 0, 0, Math.PI * 2); F(d);
    ctx.beginPath(); ctx.moveTo(-26, 16); ctx.quadraticCurveTo(-28, -30, 0, -30); ctx.quadraticCurveTo(28, -30, 26, 16); ctx.closePath(); F(c);
    ctx.beginPath(); ctx.rect(-27, 2, 54, 10); F(t === 0 ? '#d83a3a' : shade(c, -0.35));
    if (t === 1) { ctx.beginPath(); circ(ctx, -12, -10, 5); F('#ff5a3a'); ctx.beginPath(); circ(ctx, 10, -16, 4); F('#ffd23a'); }
  } else if (slot === 'shirt') {
    ctx.beginPath(); ctx.moveTo(-14, -34); ctx.quadraticCurveTo(0, -24, 14, -34); ctx.lineTo(40, -20); ctx.lineTo(30, 0); ctx.lineTo(22, -6); ctx.lineTo(22, 38); ctx.lineTo(-22, 38); ctx.lineTo(-22, -6); ctx.lineTo(-30, 0); ctx.lineTo(-40, -20); ctx.closePath(); F(c);
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(0, 36); ctx.stroke();
    if (t === 2) { ctx.fillStyle = '#ffc92e'; [6, 20].forEach(yy => { circ(ctx, -6, yy, 3); ctx.fill(); circ(ctx, 6, yy, 3); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(-12, -32); ctx.lineTo(0, -16); ctx.lineTo(12, -32); ctx.closePath(); F('#fff'); }
    else { ctx.beginPath(); ctx.rect(-16, 6, 11, 10); F(t === 1 ? d : L); ctx.beginPath(); ctx.rect(5, 6, 11, 10); F(t === 1 ? d : L); }
  } else if (slot === 'pants') {
    ctx.beginPath(); ctx.moveTo(-26, -36); ctx.lineTo(26, -36); ctx.lineTo(30, 38); ctx.lineTo(6, 38); ctx.lineTo(0, -6); ctx.lineTo(-6, 38); ctx.lineTo(-30, 38); ctx.closePath(); F(c);
    ctx.beginPath(); ctx.rect(-26, -36, 52, 9); F(t === 2 ? '#ffc92e' : d);
    if (t >= 1) { ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-18, -36); ctx.lineTo(-22, -48); ctx.moveTo(18, -36); ctx.lineTo(22, -48); ctx.stroke(); }
  } else if (slot === 'shoes') {
    ctx.beginPath(); ctx.moveTo(-24, -36); ctx.lineTo(6, -36); ctx.lineTo(8, 4); ctx.quadraticCurveTo(38, 8, 40, 26); ctx.lineTo(40, 34); ctx.lineTo(-26, 34); ctx.closePath(); F(c);
    ctx.beginPath(); ctx.rect(-28, 26, 70, 10); F(d);
    if (t === 2) { ctx.beginPath(); ctx.rect(-24, -30, 30, 7); F('#ffc92e'); }
    if (t === 0) { ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-14, -20); ctx.lineTo(2, -20); ctx.moveTo(-14, -8); ctx.lineTo(2, -8); ctx.stroke(); }
  } else if (slot === 'gloves') {
    ctx.beginPath(); ctx.moveTo(-20, 38); ctx.lineTo(-22, 0); ctx.lineTo(-36, -14); ctx.quadraticCurveTo(-36, -24, -26, -20); ctx.lineTo(-18, -12);
    ctx.lineTo(-18, -34); ctx.quadraticCurveTo(-12, -42, -6, -34); ctx.lineTo(-4, -16); ctx.lineTo(-2, -38); ctx.quadraticCurveTo(4, -44, 10, -38); ctx.lineTo(10, -16);
    ctx.lineTo(14, -32); ctx.quadraticCurveTo(20, -38, 25, -30); ctx.lineTo(22, 0); ctx.lineTo(20, 38); ctx.closePath(); F(c);
    ctx.beginPath(); ctx.rect(-22, 26, 44, 12); F(d);
  }
  ctx.restore();
}
function itemIcon(id, size) {
  const key = 'it_' + id + size; if (ICON_CACHE[key]) return ICON_CACHE[key];
  const c = document.createElement('canvas'); c.width = size * 2; c.height = size * 2;
  const x = c.getContext('2d'); x.scale(2, 2); drawItem(x, id, size / 2, size / 2, size * 0.92);
  return ICON_CACHE[key] = c.toDataURL();
}
function gearIcon(slot, t, size) {
  const key = 'g_' + slot + t + size; if (ICON_CACHE[key]) return ICON_CACHE[key];
  const c = document.createElement('canvas'); c.width = size * 2; c.height = size * 2;
  const x = c.getContext('2d'); x.scale(2, 2); drawGearIcon(x, slot, t, size / 2, size / 2, size * 0.9);
  return ICON_CACHE[key] = c.toDataURL();
}

// ---------------- Verzauberungs-Auren ----------------
function enchantColor(rank, t, k) {
  const R = ENCHANT_RARITIES[rank];
  if (R.aura.rainbow) return 'hsl(' + Math.round((t * 120 + (k || 0) * 40) % 360) + ',100%,' + (rank === 19 ? 70 : 78) + '%)';
  return R.color;
}
// Boden-Effekte (hinter der Figur)
function drawAuraBack(ctx, p, rank, t) {
  const A = ENCHANT_RARITIES[rank].aura; if (!A.ring) return;
  const c = enchantColor(rank, t);
  ctx.save();
  // pulsierender Bodenkreis
  const pulse = 0.5 + 0.5 * Math.sin(t * 3);
  ctx.globalAlpha = 0.35 + 0.25 * pulse;
  ctx.strokeStyle = c; ctx.lineWidth = 3 + A.ring * 2; ctx.shadowColor = c; ctx.shadowBlur = 20 * A.ring;
  ell(ctx, p.x, p.y + 2, 30 + A.ring * 12 + pulse * 4, 10 + A.ring * 4 + pulse * 1.5); ctx.stroke();
  if (A.ring >= 1) { ctx.globalAlpha = 0.25; ctx.lineWidth = 2; ell(ctx, p.x, p.y + 2, 46 + A.ring * 14 - pulse * 4, 15 + A.ring * 4); ctx.stroke(); }
  if (A.nebula) {
    const g = ctx.createRadialGradient(p.x, p.y - 50, 5, p.x, p.y - 50, 95);
    g.addColorStop(0, 'rgba(255,90,224,0.35)'); g.addColorStop(0.5, 'rgba(90,106,255,0.18)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.8 + 0.2 * pulse; ctx.fillStyle = g; ctx.shadowBlur = 0; circ(ctx, p.x, p.y - 50, 95); ctx.fill();
  }
  // Lichtsäule
  if (A.pillar) {
    const h = 150 + A.pillar * 70, w = 26 + A.pillar * 10;
    const g = ctx.createLinearGradient(0, p.y - h, 0, p.y);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, c);
    ctx.globalAlpha = (0.16 + 0.1 * pulse) * Math.min(1, A.pillar); ctx.fillStyle = g; ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.moveTo(p.x - w, p.y); ctx.lineTo(p.x - w * 0.6, p.y - h); ctx.lineTo(p.x + w * 0.6, p.y - h); ctx.lineTo(p.x + w, p.y); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
// Leuchtende Rute + Umlaufbahnen (vor der Figur)
function drawAuraFront(ctx, p, tip, facing, rank, t) {
  const A = ENCHANT_RARITIES[rank].aura; if (!A.glow) return;
  const c = enchantColor(rank, t);
  const hand = { x: p.x + (facing || 0.4) * 18, y: p.y - 22 };
  ctx.save(); ctx.lineCap = 'round';
  ctx.shadowColor = c; ctx.shadowBlur = 10 + A.glow * 14;
  ctx.globalAlpha = 0.55 + 0.25 * Math.sin(t * 4);
  ctx.strokeStyle = c; ctx.lineWidth = 3 + A.glow * 2.5;
  ctx.beginPath(); ctx.moveTo(hand.x, hand.y); ctx.lineTo(tip.x, tip.y); ctx.stroke();
  ctx.globalAlpha = 1; ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke();
  // Spitze glimmt
  ctx.fillStyle = c; circ(ctx, tip.x, tip.y, 3 + A.glow * 2); ctx.fill();
  // umkreisende Lichter
  if (A.orbit) {
    for (let k = 0; k < A.orbit; k++) {
      const ang = t * 2.2 + k / A.orbit * Math.PI * 2;
      const x = p.x + Math.cos(ang) * 40, y = p.y - 52 + Math.sin(ang) * 14, front = Math.sin(ang) > 0;
      ctx.globalAlpha = front ? 1 : 0.45; ctx.fillStyle = A.rainbow ? enchantColor(rank, t, k) : c;
      ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 14;
      star5(ctx, x, y, front ? 6 : 4, t * 3 + k); ctx.fill();
    }
  }
  // Blitze
  if (A.bolt && Math.sin(t * 1.7) > 0.93) {
    ctx.globalAlpha = 0.9; ctx.strokeStyle = rank === 19 ? enchantColor(rank, t, 3) : '#fffbe0'; ctx.lineWidth = 3; ctx.shadowBlur = 20; ctx.shadowColor = '#fff';
    ctx.beginPath(); let x = tip.x, y = tip.y; ctx.moveTo(x, y);
    for (let k = 0; k < 5; k++) { x += (Math.random() - 0.5) * 30; y -= 14 + Math.random() * 10; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  ctx.restore();
}
// Partikel ausstoßen (pro Frame)
function emitAura(list, p, tip, rank, t, dt) {
  const A = ENCHANT_RARITIES[rank].aura; if (!A.part) return;
  let n = A.rate * dt; const whole = Math.floor(n); n = whole + (Math.random() < n - whole ? 1 : 0);
  for (let k = 0; k < n; k++) {
    const along = Math.random();
    const hand = { x: p.x, y: p.y - 22 };
    const onRod = Math.random() < 0.6;
    const x = onRod ? hand.x + (tip.x - hand.x) * along : p.x + (Math.random() - 0.5) * 60;
    const y = onRod ? hand.y + (tip.y - hand.y) * along : p.y - Math.random() * 20;
    const col = A.rainbow ? enchantColor(rank, t, k * 2 + Math.random() * 6) : (A.dark && Math.random() < 0.4 ? '#1a2a1a' : ENCHANT_RARITIES[rank].color);
    const up = A.part === 'flame' || A.part === 'bubble' || A.part === 'feather' || A.part === 'rune' || A.part === 'dust';
    list.push({ x, y, vx: (Math.random() - 0.5) * 30, vy: up ? -30 - Math.random() * 40 : (Math.random() - 0.5) * 40 - 20,
      life: 0.8 + Math.random() * 0.8, max: 1.6, color: col, size: A.part === 'flame' ? 4 + Math.random() * 4 : 2 + Math.random() * 3,
      type: A.part === 'star' || A.part === 'shard' || A.part === 'rune' ? 'star' : A.part === 'bubble' ? 'ring' : 'dot', rot: Math.random() * 6, grav: up ? -10 : 20, glow: true });
  }
}

// ---------------- Ausrüstung am Körper ----------------
// look.outfit: Kleidung kommt aus der Ausrüstung (Stufe 1-3 sieht jeweils anders aus)
function fisherLook(a, i, gear) {
  const def = AREAS[a].fishers[i].look, G = gear || S.fishers[a][i].gear;
  return { outfit: true, skin: def.skin, hair: def.hair, accent: def.shirt,
    rodC: ROD_COLORS[a][G.rod.t], hat: ['straw', 'bucket', 'captain'][G.hat.t], hatC: G.hat.t === 0 ? '#ecd08a' : def.hatC, shirtT: G.shirt.t, pantsT: G.pants.t, shoeT: G.shoes.t, gloveT: G.gloves.t, rodT: G.rod.t,
    shine: GEAR.every(g => G[g.id].l >= 9) };
}
function drawOutfitBody(ctx, L, bob, t) {
  // Beine / Hose
  const pc = L.pantsT === 0 ? '#7a5a3a' : L.pantsT === 1 ? '#3a5a3a' : '#22305a';
  ctx.beginPath(); rrect(ctx, -12, -12, 9, 14, 4); fs(ctx, pc, 3);
  ctx.beginPath(); rrect(ctx, 3, -12, 9, 14, 4); fs(ctx, pc, 3);
  if (L.pantsT === 0) { ctx.fillStyle = '#c89a5a'; ctx.fillRect(-11, -6, 7, 2); ctx.fillRect(4, -4, 7, 2); } // Flicken
  // Schuhe
  if (L.shoeT === 0) { // Sandalen
    [-8, 8].forEach(x => { ctx.beginPath(); ell(ctx, x, 1, 7, 3.5); fs(ctx, L.skin, 2.5); ctx.fillStyle = '#8a5a2e'; ctx.fillRect(x - 6, -1, 12, 2.5); });
  } else if (L.shoeT === 1) { // Gummistiefel
    [-8, 8].forEach(x => { ctx.beginPath(); rrect(ctx, x - 6, -9, 12, 12, 3); fs(ctx, '#f0c030', 2.5); ctx.beginPath(); ell(ctx, x + 1, 2, 8, 3.5); fs(ctx, '#d8a020', 2.5); });
  } else { // Meisterstiefel
    [-8, 8].forEach(x => { ctx.beginPath(); rrect(ctx, x - 6, -10, 12, 13, 3); fs(ctx, '#1a1a24', 2.5); ctx.beginPath(); ell(ctx, x + 1, 2, 8, 3.5); fs(ctx, '#101018', 2.5); ctx.fillStyle = '#ffc92e'; ctx.fillRect(x - 6, -8, 12, 2.5); });
  }
  // Oberkörper
  const by = -36 + bob;
  if (L.shirtT === 0) { // Leinenhemd in Fischerfarbe
    ctx.beginPath(); rrect(ctx, -17, by, 34, 30, 11); fs(ctx, L.accent);
    ctx.fillStyle = shade(L.accent, 0.35); ctx.beginPath(); ctx.moveTo(-6, by + 1); ctx.lineTo(0, by + 9); ctx.lineTo(6, by + 1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = shade(L.accent, -0.15); ctx.fillRect(-15, by + 22, 30, 4);
  } else if (L.shirtT === 1) { // Anglerweste über Hemd
    ctx.beginPath(); rrect(ctx, -17, by, 34, 30, 11); fs(ctx, shade(L.accent, 0.45));
    ctx.save(); ctx.beginPath(); rrect(ctx, -17, by, 34, 30, 11); ctx.clip();
    ctx.fillStyle = '#7a8a4a'; ctx.fillRect(-18, by, 13, 32); ctx.fillRect(5, by, 13, 32);
    ctx.fillStyle = '#5a6a3a'; ctx.fillRect(-15, by + 13, 8, 7); ctx.fillRect(7, by + 13, 8, 7); ctx.fillRect(-15, by + 4, 7, 5);
    ctx.restore();
    ctx.beginPath(); rrect(ctx, -17, by, 34, 30, 11); ctx.lineWidth = 3.5; ctx.strokeStyle = OL; ctx.stroke();
    ctx.strokeStyle = '#3a4a2a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-5, by + 1); ctx.lineTo(-5, by + 29); ctx.moveTo(5, by + 1); ctx.lineTo(5, by + 29); ctx.stroke();
  } else { // Meisterjacke
    ctx.beginPath(); rrect(ctx, -18, by - 1, 36, 32, 11); fs(ctx, '#24305a');
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(-8, by); ctx.lineTo(0, by + 10); ctx.lineTo(8, by); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffc92e'; [by + 13, by + 21].forEach(yy => { circ(ctx, -4, yy, 2); ctx.fill(); circ(ctx, 4, yy, 2); ctx.fill(); });
    ctx.fillRect(-16, by + 26, 32, 2.5);
    ctx.fillStyle = '#ffc92e'; ctx.fillRect(-18, by + 2, 6, 2); ctx.fillRect(12, by + 2, 6, 2); // Schulterstücke
  }
  // Wathose: Latz über dem Oberkörper
  if (L.pantsT >= 1) {
    ctx.beginPath(); rrect(ctx, -12, by + 14, 24, 18, 4); fs(ctx, pc, 3);
    ctx.strokeStyle = pc; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-9, by + 15); ctx.lineTo(-11, by + 2); ctx.moveTo(9, by + 15); ctx.lineTo(11, by + 2); ctx.stroke();
    ctx.fillStyle = L.pantsT === 2 ? '#ffc92e' : '#c8c8c8'; circ(ctx, -9, by + 16, 2); ctx.fill(); circ(ctx, 9, by + 16, 2); ctx.fill();
  }
  // Alle Teile auf +9: kleiner Glanz
  if (L.shine) { ctx.save(); ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 5); ctx.fillStyle = '#fff'; star5(ctx, 13, by + 6, 3.5, t * 2); ctx.fill(); ctx.restore(); }
}

// ---------------- Titel über dem Angler ----------------
function titleFill(c, st, t, w) {
  if (st.rainbow) { const g = c.createLinearGradient(-w / 2, 0, w / 2, 0); for (let k = 0; k <= 6; k++) g.addColorStop(k / 6, 'hsl(' + ((k * 60 + t * 140) % 360) + ',100%,65%)'); return g; }
  if (st.grad) {
    const g = c.createLinearGradient(-w / 2, -10, w / 2, 10);
    if (st.shine) { const p = ((t * 0.5) % 1.6) - 0.3; g.addColorStop(0, st.grad[1]); g.addColorStop(Math.max(0, Math.min(1, p - 0.12)), st.grad[1]); g.addColorStop(Math.max(0, Math.min(1, p)), st.grad[0]); g.addColorStop(Math.max(0, Math.min(1, p + 0.12)), st.grad[2]); g.addColorStop(1, st.grad[2]); }
    else st.grad.forEach((cl, k) => g.addColorStop(k / (st.grad.length - 1), cl));
    return g;
  }
  if (st.shine) { const g = c.createLinearGradient(-w / 2, 0, w / 2, 0), p = Math.max(0.01, Math.min(0.99, ((t * 0.5) % 1.6) - 0.3)); g.addColorStop(0, st.color); g.addColorStop(Math.max(0, p - 0.1), st.color); g.addColorStop(p, '#ffffff'); g.addColorStop(Math.min(1, p + 0.1), st.color); g.addColorStop(1, st.color); return g; }
  return st.color;
}
function drawTitle(c, T, x, y, t, emit) {
  const st = T.style, size = 17;
  c.save(); c.translate(x, y + (st.float ? Math.sin(t * 1.8) * 2 : 0));
  if (st.pulse) { const s = 1 + Math.sin(t * 2.6) * 0.03; c.scale(s, s); }
  c.font = '700 ' + size + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const w = c.measureText(T.name).width;
  const main = st.grad ? st.grad[1] : st.color || '#fff';
  if (st.halo) {   // weicher Lichtschein, nur so groß wie der Titel
    c.save(); c.scale(1, 0.38);
    const r = w * 0.62 + 10, g = c.createRadialGradient(0, 0, 0, 0, 0, r), col = st.rainbow ? 'hsla(' + (t * 60) % 360 + ',100%,65%,' : null;
    const a = 0.32 + Math.sin(t * 2) * 0.08;
    g.addColorStop(0, col ? col + a + ')' : hexA(main, a)); g.addColorStop(0.55, col ? col + (a * 0.4) + ')' : hexA(main, a * 0.4)); g.addColorStop(1, col ? col + '0)' : hexA(main, 0));
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill(); c.restore();
  }
  if (st.crown) {   // kleine Krone über dem Titel
    const cy = -size * 1.05 + Math.sin(t * 2) * 1;
    c.save(); c.translate(0, cy); c.beginPath(); c.moveTo(-9, 4); c.lineTo(-10, -4); c.lineTo(-5, 0); c.lineTo(0, -7); c.lineTo(5, 0); c.lineTo(10, -4); c.lineTo(9, 4); c.closePath();
    c.fillStyle = '#ffd23a'; c.shadowColor = '#ffc92e'; c.shadowBlur = 6; c.fill(); c.shadowBlur = 0; c.lineWidth = 2; c.strokeStyle = '#1a1020'; c.stroke(); c.restore();
  }
  let alpha = 1; if (st.flicker) { const f = Math.sin(t * 9) * Math.sin(t * 2.3); if (f > 0.92) alpha = 0.65; }
  c.globalAlpha = alpha;
  if (st.glow) { c.shadowColor = st.rainbow ? 'hsl(' + (t * 90) % 360 + ',100%,60%)' : main; c.shadowBlur = 7 + Math.sin(t * 2.5) * 2; }
  const fill = titleFill(c, st, t, w);
  if (st.wave) {
    let px = -w / 2;
    for (const ch of T.name) {
      const cw = c.measureText(ch).width, oy = Math.sin(t * 3.5 - px * 0.07) * 2;
      c.lineWidth = 4.5; c.strokeStyle = '#1a1020'; c.shadowBlur = 0; c.strokeText(ch, px + cw / 2, oy);
      if (st.glow) c.shadowBlur = 7;
      c.fillStyle = st.rainbow ? 'hsl(' + ((px * 1.5 + t * 90) % 360 + 360) % 360 + ',100%,65%)' : fill;
      c.fillText(ch, px + cw / 2, oy); px += cw;
    }
  } else {
    c.lineWidth = 4.5; c.strokeStyle = '#1a1020'; const sb = c.shadowBlur; c.shadowBlur = 0; c.strokeText(T.name, 0, 0); c.shadowBlur = sb;
    c.fillStyle = fill; c.fillText(T.name, 0, 0);
  }
  c.restore();
  // Partikel – wenige, kleine, passend zum Titel
  if (emit && st.part && Math.random() < 0.12) {
    const P = st.part, px = x + (Math.random() - 0.5) * w * 0.9, py = y + (Math.random() - 0.5) * 8;
    const q = { x: px, y: py, vx: (Math.random() - 0.5) * 14, vy: -14 - Math.random() * 10, life: 1.1, max: 1.1, color: main, size: 1.6 + Math.random() * 1.2, type: 'dot', rot: Math.random() * 6, grav: -6, glow: true };
    if (P === 'snow') Object.assign(q, { color: '#ffffff', vy: 10, grav: 4, life: 1.4, max: 1.4 });
    else if (P === 'leaf') Object.assign(q, { color: Math.random() < 0.5 ? '#6ad84a' : '#a8e86a', type: 'leaf', vy: 8, grav: 6, vx: (Math.random() - 0.5) * 24, glow: false, size: 3 });
    else if (P === 'bubble') Object.assign(q, { color: '#bff0ff', type: 'ring', vy: -18, grav: -4, size: 1.5 + Math.random() * 1.5, glow: false });
    else if (P === 'coin') Object.assign(q, { color: '#ffd23a', type: 'coin', vy: -12, grav: 20, size: 2.6 });
    else if (P === 'spark') Object.assign(q, { color: Math.random() < 0.5 ? '#ffd23a' : '#ff8a2a', vx: (Math.random() - 0.5) * 60, vy: -22 - Math.random() * 15, grav: 70, life: 0.6, max: 0.6, size: 1.4 });
    else if (P === 'flame') Object.assign(q, { color: Math.random() < 0.5 ? '#ff7a1a' : '#ffd23a', vy: -20, grav: -10, life: 0.8, max: 0.8, size: 2 + Math.random() });
    else if (P === 'dark') Object.assign(q, { color: Math.random() < 0.5 ? '#3a2a5a' : '#b08aff', vy: -8, grav: -4, life: 1.3, max: 1.3 });
    else if (P === 'crystal') Object.assign(q, { color: Math.random() < 0.5 ? '#bff8ff' : main, type: 'diamond', vy: -12, grav: -3, size: 2.6 });
    else if (P === 'dust') Object.assign(q, { color: main, vy: -5, grav: -2, life: 1.6, max: 1.6, size: 1.2 });
    else if (P === 'star') Object.assign(q, { color: st.rainbow ? 'hsl(' + Math.random() * 360 + ',100%,72%)' : main, type: 'star', size: 1.8 + Math.random() });
    emit.push(q);
  }
}
function hexA(hex, a) { let c = hex.replace('#', ''); if (c.length === 3) c = c.split('').map(x => x + x).join(''); const n = parseInt(c, 16); return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + Math.max(0, a).toFixed(3) + ')'; }
function gearFromSnap(g) { const o = {}; GEAR.forEach((x, k) => o[x.id] = { t: (g && g[k] ? g[k][0] : 0), l: (g && g[k] ? g[k][1] : 0) }); return o; }

// ---------------- Eigener Angler: Kleidung aus dem Charakter-Editor ----------------
function lookFromApp(a) {
  a = Object.assign({}, DEFAULT_APPEARANCE, a || {});
  return { app: true, skin: a.skin, hair: a.hair, hat: a.hat === 'none' ? 'nohat' : a.hat, hatC: a.hatC, top: a.top, topC: a.topC, print: a.print, printC: a.printC,
    pants: a.pants, pantsC: a.pantsC, shoes: a.shoes, shoesC: a.shoesC };
}
function drawPrint(ctx, p, c, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = c; ctx.strokeStyle = c; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (p === 'bolt') { ctx.beginPath(); ctx.moveTo(2, -7); ctx.lineTo(-4, 1); ctx.lineTo(0, 1); ctx.lineTo(-2, 7); ctx.lineTo(4, -1); ctx.lineTo(0, -1); ctx.closePath(); ctx.fill(); }
  else if (p === 'wave') { ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-8, 1); ctx.quadraticCurveTo(-4, -5, 0, 0); ctx.quadraticCurveTo(4, 5, 8, -1); ctx.stroke(); }
  else if (p === 'star') { star5(ctx, 0, 0, 6); ctx.fill(); }
  else if (p === 'flame') { ctx.beginPath(); ctx.moveTo(0, -8); ctx.quadraticCurveTo(6, -1, 4, 5); ctx.quadraticCurveTo(0, 8, -4, 5); ctx.quadraticCurveTo(-6, -1, 0, -8); ctx.fill(); }
  else if (p === 'fish') { ell(ctx, 1, 0, 5.5, 3.2); ctx.fill(); ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(-8, -3.5); ctx.lineTo(-8, 3.5); ctx.closePath(); ctx.fill(); }
  else if (p === 'num') { ctx.font = '700 13px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('7', 0, 1); }
  else if (p === 'fisk' || p === 'hookr') { ctx.font = '700 7px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(p.toUpperCase(), 0, 0);
    ctx.lineWidth = 1.2; ctx.beginPath(); if (p === 'fisk') { ctx.moveTo(-9, 5); ctx.quadraticCurveTo(0, 8, 9, 3); } else { ctx.arc(9, -3, 2, 0, Math.PI * 1.5); } ctx.stroke(); }
  ctx.restore();
}
function drawAppBody(ctx, L, bob, t) {
  const by = -36 + bob, pc = L.pantsC, sc = L.shoesC;
  // Beine / Hose
  if (L.pants === 'shorts') {
    [-12, 3].forEach(x => { ctx.beginPath(); rrect(ctx, x, -12, 9, 14, 4); fs(ctx, L.skin, 3); });
    [-12.5, 2.5].forEach(x => { ctx.beginPath(); rrect(ctx, x, -14, 10, 8, 3); fs(ctx, pc, 3); });
  } else {
    [-12, 3].forEach(x => { ctx.beginPath(); rrect(ctx, x, -12, 9, 14, 4); fs(ctx, pc, 3); });
    if (L.pants === 'jeans') { ctx.strokeStyle = shade(pc, 0.35); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-7.5, -11); ctx.lineTo(-7.5, 0); ctx.moveTo(7.5, -11); ctx.lineTo(7.5, 0); ctx.stroke(); }
    if (L.pants === 'jogger') { ctx.fillStyle = shade(pc, -0.25); ctx.fillRect(-11, -3, 7, 2.5); ctx.fillRect(4, -3, 7, 2.5); ctx.fillStyle = '#fff'; ctx.fillRect(-11.5, -11, 1.6, 8); ctx.fillRect(9.9, -11, 1.6, 8); }
    if (L.pants === 'cargo') { ctx.fillStyle = shade(pc, -0.2); ctx.fillRect(-12, -9, 4, 5); ctx.fillRect(8, -9, 4, 5); }
  }
  // Schuhe
  [-8, 8].forEach(x => {
    if (L.shoes === 'slides') { ctx.beginPath(); ell(ctx, x, 1.5, 7, 3.2); fs(ctx, L.skin, 2.5); ctx.fillStyle = sc; ctx.fillRect(x - 6, -1.5, 12, 3.5); ctx.fillStyle = '#fff'; ctx.fillRect(x - 2, -1, 4, 1.2); }
    else if (L.shoes === 'boots') { ctx.beginPath(); rrect(ctx, x - 6, -8, 12, 11, 3); fs(ctx, sc, 2.5); ctx.beginPath(); ell(ctx, x + 1, 2, 8, 3.5); fs(ctx, shade(sc, -0.25), 2.5); }
    else {
      const top = L.shoes === 'hightop' ? -8 : -3;
      ctx.beginPath(); rrect(ctx, x - 6, top, 12, 5 - top, 3); fs(ctx, sc, 2.5);
      ctx.beginPath(); ell(ctx, x + 1, 2.2, 8, 3); fs(ctx, '#ffffff', 2.2);
      ctx.strokeStyle = sc === '#f4f4f4' || sc === '#ffffff' ? '#e8402a' : '#ffffff'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - 4, top + 3); ctx.quadraticCurveTo(x, top + 6, x + 5, top + 2); ctx.stroke();
      if (L.shoes === 'hightop') { ctx.fillStyle = '#fff'; [-5, -2].forEach(yy => { circ(ctx, x, yy, 0.9); ctx.fill(); }); }
    }
  });
  // Oberteil
  const c = L.topC;
  if (L.top === 'hoodie') { ctx.beginPath(); ell(ctx, 0, by + 2, 15, 7); fs(ctx, shade(c, -0.18), 3); }
  ctx.beginPath(); rrect(ctx, -17, by, 34, 30, 11); fs(ctx, c);
  if (L.top === 'tshirt') { ctx.fillStyle = shade(c, 0.3); ctx.beginPath(); ctx.arc(0, by + 1, 6, 0, Math.PI); ctx.fill(); }
  else if (L.top === 'hoodie') {
    ctx.fillStyle = shade(c, -0.15); ctx.beginPath(); rrect(ctx, -9, by + 18, 18, 9, 3); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-3, by + 3); ctx.lineTo(-3, by + 11); ctx.moveTo(3, by + 3); ctx.lineTo(3, by + 11); ctx.stroke();
  } else if (L.top === 'jersey') {
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(-6, by); ctx.lineTo(0, by + 8); ctx.lineTo(6, by); ctx.closePath(); ctx.fill();
    ctx.fillStyle = shade(c, -0.3); ctx.fillRect(-16, by + 25, 32, 3);
  } else if (L.top === 'jacket') {
    ctx.strokeStyle = shade(c, -0.4); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(0, by + 2); ctx.lineTo(0, by + 29); ctx.stroke();
    ctx.fillStyle = shade(c, 0.25); ctx.beginPath(); ctx.moveTo(-7, by); ctx.lineTo(0, by + 7); ctx.lineTo(-2, by); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(7, by); ctx.lineTo(0, by + 7); ctx.lineTo(2, by); ctx.closePath(); ctx.fill();
    ctx.fillStyle = shade(c, -0.2); ctx.fillRect(-14, by + 18, 6, 4); ctx.fillRect(8, by + 18, 6, 4);
  }
  // Aufdruck
  if (L.print === 'stripes') { ctx.fillStyle = L.printC; [-15, -11.5, 9.5, 13].forEach(x => ctx.fillRect(x, by + 4, 2, 22)); }
  else if (L.print && L.print !== 'none') drawPrint(ctx, L.print, L.printC, L.top === 'jacket' ? -8 : 0, by + (L.top === 'hoodie' ? 13 : 15), L.top === 'jacket' ? 0.7 : 1);
  ctx.beginPath(); rrect(ctx, -17, by, 34, 30, 11); ctx.lineWidth = 3.5; ctx.strokeStyle = OL; ctx.stroke();
}
