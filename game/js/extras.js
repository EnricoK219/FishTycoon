// ============================================================
//  ANGEL TYCOON – v3.9: Begleiter-Evolution, Persönlichkeiten,
//  Kosmetik und Automatik
// ============================================================
const PET_ANCHOR = {   // Kopf (Krone) und Hals (Schal) je Begleiter
  otter:   { head: [0, -36, 13], neck: [0, -20], wing: [0, -20] },
  cat:     { head: [0, -34, 13], neck: [0, -19], wing: [0, -18] },
  pelican: { head: [-4, -50, 9], neck: [-4, -37], wing: [4, -26] },
  gull:    { head: [-12, -26, 8], neck: [-4, -15], wing: [3, -20] },
  turtle:  { head: [-22, -8, 7], neck: [-14, -3], wing: [0, -18] },
};

ICONS.brush = _I('#ff7af0', '<path d="M30 6l12 12-16 16-12-12z" ' + _D + '/><path d="M14 22l12 12"/><path d="M14 34c-4 0-7 3-7 6 0 2-1 3-3 3 3 2 9 2 12-1 2-2 2-5 1-7z" ' + _D + '/>');

const Extras = {
  petIcons: {}, prev: {}, lastAuto: 0, lastGear: 0,

  init() {
    // Begleiter-Zeichnung mit Entwicklungsstufen übernimmt die alte
    Features.drawPet = (ctx, x, y, t, id, sc, st) => this.drawPet(ctx, x, y, t, id, sc, st);
    Features.petIcon = (id, size, st) => this.petIcon(id, size, st);
    for (const k in this.panels) UI.panels[k] = function (tab) { return Extras.panels[k].call(UI, tab); };
    setInterval(() => this.autoTick(), 1000);
  },

  // ==================== Begleiter mit 5 Entwicklungsstufen ====================
  drawPet(ctx, x, y, t, id, sc, stOverride) {
    if (!id) return;
    const P = PETS.find(p => p.id === id); if (!P) return;
    const st = stOverride !== undefined ? stOverride : petStage(S, id), E = PET_EVO[id], c = E.pal[st], g = E.glow[st], A = PET_ANCHOR[id];
    sc = (sc || 1) * (1 + st * 0.05);
    const float = st >= 3 ? 6 + st * 2 : 0, bob = Math.sin(t * 3) * (2 + (st >= 3 ? 3 : 0));
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    // --- Hintergrund-Effekte ---
    if (st >= 4) {   // epische Aura + Runenkreis + Lichtsäule
      const pl = 0.5 + 0.5 * Math.sin(t * 2.4);
      const gr = ctx.createRadialGradient(0, -28 - float, 4, 0, -28 - float, 62);
      gr.addColorStop(0, this.rgba(g, 0.55)); gr.addColorStop(0.5, this.rgba(g, 0.18)); gr.addColorStop(1, this.rgba(g, 0));
      ctx.fillStyle = gr; circ(ctx, 0, -28 - float, 62 + pl * 6); ctx.fill();
      ctx.save(); ctx.translate(0, 4); ctx.scale(1, 0.32); ctx.rotate(t * 0.8);
      ctx.strokeStyle = this.rgba(g, 0.8); ctx.lineWidth = 3; ctx.shadowColor = g; ctx.shadowBlur = 14; circ(ctx, 0, 0, 40); ctx.stroke(); circ(ctx, 0, 0, 30); ctx.stroke();
      for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; ctx.save(); ctx.translate(Math.cos(a) * 35, Math.sin(a) * 35); ctx.rotate(a); ctx.fillStyle = g; ctx.fillRect(-2, -5, 4, 10); ctx.restore(); }
      ctx.restore();
      const lg = ctx.createLinearGradient(0, -150, 0, 0); lg.addColorStop(0, this.rgba(g, 0)); lg.addColorStop(1, this.rgba(g, 0.22 + 0.1 * pl));
      ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(-10, -150); ctx.lineTo(10, -150); ctx.lineTo(22, 0); ctx.closePath(); ctx.fill();
    } else if (st >= 2) {   // leuchtender Bodenring
      ctx.save(); ctx.globalAlpha = 0.45 + 0.25 * Math.sin(t * 3); ctx.strokeStyle = g; ctx.lineWidth = 3; ctx.shadowColor = g; ctx.shadowBlur = 12; ell(ctx, 0, 4, 30 + st * 3, 8 + st); ctx.stroke(); ctx.restore();
    }
    shadow(ctx, 0, 4, 26, 7);
    ctx.translate(0, bob - float);
    if (st >= 3) this.wings(ctx, id, st, c, g, t);
    // --- Körper ---
    if (st >= 3) { ctx.shadowColor = g; ctx.shadowBlur = st >= 4 ? 22 : 12; }
    this.body(ctx, id, c, t, st);
    ctx.shadowBlur = 0;
    // --- Vordergrund: Schal, Muster, Krone, Funken ---
    if (st >= 1) this.scarf(ctx, A, st, c, g, t);
    if (st >= 2) this.marks(ctx, id, g, t);
    if (st >= 3) this.crown(ctx, A, st, g, t);
    if (st >= 3) { const n = st >= 4 ? 6 : 3; for (let k = 0; k < n; k++) { const a = t * (st >= 4 ? 2 : 1.4) + k / n * Math.PI * 2, px = Math.cos(a) * 34, py = -28 + Math.sin(a) * 12, front = Math.sin(a) > 0;
      ctx.globalAlpha = front ? 1 : 0.5; ctx.fillStyle = st >= 4 ? `hsl(${(t * 90 + k * 60) % 360},100%,75%)` : g; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 10; star5(ctx, px, py, front ? 4 : 3, t * 3 + k); ctx.fill(); } ctx.globalAlpha = 1; ctx.shadowBlur = 0; }
    ctx.restore();
  },
  rgba(hex, a) { const n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; },
  body(ctx, id, c, t, st) {
    const [B, L, D] = c, eye = st >= 4 ? '#ffffff' : '#1a1010';
    const eyes = (pts, r) => { pts.forEach(([ex, ey]) => { if (st >= 4) { ctx.save(); ctx.shadowColor = PET_EVO[id].glow[st]; ctx.shadowBlur = 10; } ctx.fillStyle = eye; circ(ctx, ex, ey, r); ctx.fill(); if (st >= 4) ctx.restore(); }); };
    if (id === 'otter') {
      ctx.beginPath(); ctx.moveTo(14, -6); ctx.quadraticCurveTo(36, -2, 34, 10); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = D; ctx.stroke();
      ell(ctx, 0, -14, 16, 18); fs(ctx, B, 3); ell(ctx, 0, -8, 10, 11); ctx.fillStyle = L; ctx.fill();
      circ(ctx, 0, -36, 13); fs(ctx, B, 3); circ(ctx, -10, -46, 4); fs(ctx, D, 2); circ(ctx, 10, -46, 4); fs(ctx, D, 2);
      ell(ctx, 0, -31, 8, 6); ctx.fillStyle = L; ctx.fill();
      eyes([[-5, -38], [5, -38]], 2.2); ctx.fillStyle = '#1a1010'; circ(ctx, 0, -32, 2.4); ctx.fill();
      ctx.strokeStyle = '#1a1010'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-4, -31); ctx.lineTo(-14, -33); ctx.moveTo(4, -31); ctx.lineTo(14, -33); ctx.stroke();
    } else if (id === 'cat') {
      ctx.beginPath(); ctx.moveTo(12, -2); ctx.quadraticCurveTo(34, -6 + Math.sin(t * 2) * 6, 26, -28); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = B; ctx.stroke();
      if (st >= 4) { ctx.save(); ctx.fillStyle = '#ffd23a'; ctx.shadowColor = '#ffd23a'; ctx.shadowBlur = 12; for (let k = 0; k < 9; k++) { const a = -Math.PI * 0.95 + k / 8 * Math.PI * 0.9 - Math.PI * 0.025; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 12, -34 + Math.sin(a) * 12); ctx.lineTo(Math.cos(a) * 22, -34 + Math.sin(a) * 22); ctx.lineTo(Math.cos(a + 0.18) * 12, -34 + Math.sin(a + 0.18) * 12); ctx.fill(); } ctx.restore(); }   // Löwenmähne
      ell(ctx, 0, -12, 15, 16); fs(ctx, B, 3); circ(ctx, 0, -34, 13); fs(ctx, B, 3);
      [-1, 1].forEach(d => { ctx.beginPath(); ctx.moveTo(d * 4, -45); ctx.lineTo(d * 12, -54); ctx.lineTo(d * 13, -40); ctx.closePath(); fs(ctx, B, 2.5); });
      ctx.fillStyle = L; ell(ctx, 0, -9, 8, 10); ctx.fill();
      ctx.fillStyle = st >= 4 ? '#ffffff' : st === 3 ? '#ffd23a' : '#2a6a2a'; if (st >= 3) { ctx.save(); ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 8; } ell(ctx, -5, -36, 2.2, 3); ctx.fill(); ell(ctx, 5, -36, 2.2, 3); ctx.fill(); if (st >= 3) ctx.restore();
      ctx.fillStyle = '#ff7a9a'; circ(ctx, 0, -30, 1.8); ctx.fill();
    } else if (id === 'pelican') {
      ell(ctx, 0, -18, 16, 20); fs(ctx, B, 3);
      ctx.beginPath(); ctx.moveTo(-4, -30); ctx.lineTo(-4, -44); ctx.lineWidth = 9; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = B; ctx.stroke();
      circ(ctx, -4, -50, 9); fs(ctx, B, 3);
      ctx.beginPath(); ctx.moveTo(-10, -50); ctx.lineTo(-40, -46); ctx.quadraticCurveTo(-30, -34, -10, -42); ctx.closePath(); fs(ctx, D, 2.5);
      eyes([[-6, -52]], 1.8);
      ell(ctx, 8, -18, 8, 13, 0.3); ctx.fillStyle = L; ctx.fill();
      ctx.strokeStyle = D; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(-4, 4); ctx.moveTo(4, 0); ctx.lineTo(4, 4); ctx.stroke();
      if (st >= 4) { ctx.save(); ctx.shadowColor = '#ff8a3a'; ctx.shadowBlur = 16; for (let k = 0; k < 5; k++) { const ph = (t * 2 + k * 0.4) % 1; ctx.globalAlpha = 1 - ph; ctx.fillStyle = k % 2 ? '#ffd23a' : '#ff5a1a'; ctx.beginPath(); ell(ctx, 10 + k * 2, -34 - ph * 26, 4 - ph * 3, 7 - ph * 4); ctx.fill(); } ctx.restore(); }   // Phönixflammen
    } else if (id === 'gull') {
      const fl = Math.sin(t * 6) * 6;
      ell(ctx, 0, -16, 15, 11); fs(ctx, B, 3);
      ctx.beginPath(); ctx.moveTo(-2, -20); ctx.quadraticCurveTo(14, -34 - fl, 24, -22); ctx.quadraticCurveTo(12, -18, -2, -14); ctx.closePath(); fs(ctx, L, 2.5);
      circ(ctx, -12, -26, 8); fs(ctx, B, 3);
      ctx.beginPath(); ctx.moveTo(-19, -26); ctx.lineTo(-28, -24); ctx.lineTo(-19, -22); ctx.closePath(); fs(ctx, D, 2);
      eyes([[-14, -28]], 1.6);
      ctx.strokeStyle = '#ff9a4a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-3, -6); ctx.lineTo(-3, 2); ctx.moveTo(3, -6); ctx.lineTo(3, 2); ctx.stroke();
    } else if (id === 'turtle') {
      ell(ctx, -22, -8, 8, 6); fs(ctx, L, 2.5);
      eyes([[-25, -10]], 1.6);
      ctx.beginPath(); ctx.ellipse(0, -6, 22, 18, 0, Math.PI, 0); ctx.closePath(); fs(ctx, B, 3);
      ctx.strokeStyle = D; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-8, -6); ctx.lineTo(-4, -20); ctx.lineTo(6, -20); ctx.lineTo(9, -6); ctx.moveTo(-4, -20); ctx.lineTo(-14, -14); ctx.moveTo(6, -20); ctx.lineTo(16, -14); ctx.stroke();
      [-14, 12].forEach(dx => { ell(ctx, dx, -2, 6, 4); fs(ctx, L, 2); });
      if (st >= 4) { ctx.save(); ctx.globalAlpha = 0.9; [[-6, -22, '#7affe8'], [4, -26, '#ffd23a'], [12, -20, '#ff7af0']].forEach(([px, py, cc]) => { ctx.fillStyle = cc; ctx.shadowColor = cc; ctx.shadowBlur = 10; ctx.beginPath(); ctx.moveTo(px, py - 8); ctx.lineTo(px + 3, py); ctx.lineTo(px - 3, py); ctx.closePath(); ctx.fill(); }); ctx.restore(); }   // Kristalle auf dem Panzer
    }
  },
  wings(ctx, id, st, c, g, t) {
    const flap = Math.sin(t * (st >= 4 ? 5 : 7)) * 0.3, big = st >= 4 ? 1.05 : 0.72, A = PET_ANCHOR[id], wx = A.wing[0], wy = A.wing[1];
    [-1, 1].forEach(d => {
      ctx.save(); ctx.translate(wx + d * 6, wy); ctx.rotate(d * (0.5 + flap)); ctx.scale(d * big, big);
      const gr = ctx.createLinearGradient(0, 0, 34, -30); gr.addColorStop(0, this.rgba(g, 0.9)); gr.addColorStop(1, st >= 4 ? 'rgba(255,255,255,0.75)' : this.rgba(g, 0.3));
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(18, -36, 40, -26); ctx.quadraticCurveTo(30, -16, 34, -8); ctx.quadraticCurveTo(22, -6, 26, 2); ctx.quadraticCurveTo(12, 2, 0, 0); ctx.closePath();
      ctx.fillStyle = gr; ctx.shadowColor = g; ctx.shadowBlur = 16; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = this.rgba(g, 0.9); ctx.stroke();
      if (st >= 4) { ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(4, -2); ctx.lineTo(34, -22); ctx.moveTo(6, -1); ctx.lineTo(28, -8); ctx.stroke(); }
      ctx.restore();
    });
  },
  scarf(ctx, A, st, c, g, t) {
    const [nx, ny] = A.neck, col = st >= 4 ? '#ffd23a' : st >= 3 ? g : st >= 2 ? '#c83a5a' : '#e84a3a';
    ctx.beginPath(); ctx.ellipse(nx, ny, 10, 3.5, 0, 0, Math.PI * 2); fs(ctx, col, 2);
    const w = Math.sin(t * 5) * 3;
    ctx.beginPath(); ctx.moveTo(nx + 6, ny + 1); ctx.quadraticCurveTo(nx + 14, ny + 6 + w, nx + 20, ny + 10 + w); ctx.lineTo(nx + 14, ny + 12); ctx.quadraticCurveTo(nx + 10, ny + 6, nx + 3, ny + 3); ctx.closePath(); fs(ctx, col, 2);
    if (st >= 2) { ctx.fillStyle = '#ffffff'; circ(ctx, nx, ny + 2, 2.4); ctx.fill(); }
  },
  marks(ctx, id, g, t) {
    ctx.save(); ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 3); ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.shadowColor = g; ctx.shadowBlur = 8; ctx.lineCap = 'round';
    const L = { otter: [[-8, -18, -4, -10], [8, -18, 4, -10]], cat: [[-9, -16, -5, -8], [9, -16, 5, -8], [0, -44, 0, -40]], pelican: [[4, -24, 10, -14]], gull: [[2, -16, 10, -14]], turtle: [[-12, -10, -6, -16], [10, -10, 4, -16]] }[id] || [];
    L.forEach(([a, b, c2, d]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c2, d); ctx.stroke(); });
    ctx.restore();
  },
  crown(ctx, A, st, g, t) {
    const [hx, hy, hr] = A.head, top = hy - hr - 2;
    if (st === 3) {   // Diadem
      ctx.beginPath(); ctx.moveTo(hx - 9, top + 3); ctx.lineTo(hx - 6, top - 4); ctx.lineTo(hx, top + 1); ctx.lineTo(hx + 6, top - 4); ctx.lineTo(hx + 9, top + 3); ctx.closePath(); fs(ctx, '#e8e8f0', 2);
      ctx.fillStyle = g; circ(ctx, hx, top, 2); ctx.fill(); return;
    }
    ctx.save(); ctx.translate(hx, top - 2 + Math.sin(t * 2) * 1.5); ctx.shadowColor = '#ffd23a'; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.moveTo(-12, 4); ctx.lineTo(-13, -8); ctx.lineTo(-7, -2); ctx.lineTo(0, -12); ctx.lineTo(7, -2); ctx.lineTo(13, -8); ctx.lineTo(12, 4); ctx.closePath();
    const gr = ctx.createLinearGradient(0, -12, 0, 4); gr.addColorStop(0, '#fff6a0'); gr.addColorStop(1, '#e8a01a'); ctx.fillStyle = gr; ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 2; ctx.strokeStyle = OL; ctx.stroke();
    ctx.fillStyle = g; circ(ctx, 0, -2, 2.6); ctx.fill(); ctx.fillStyle = '#ff5a7a'; circ(ctx, -8, 0, 1.6); ctx.fill(); circ(ctx, 8, 0, 1.6); ctx.fill();
    ctx.restore();
  },
  petIcon(id, size, st) {
    st = st !== undefined ? st : petStage(S, id);
    const k = id + size + '_' + st; if (this.petIcons[k]) return this.petIcons[k];
    const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d');
    const sc = size / 80; this.drawPet(x, size / 2, size * (st >= 3 ? 0.92 : 0.86), 0.6, id, sc * (st >= 4 ? 0.85 : 1.05), st);
    return (this.petIcons[k] = c.toDataURL());
  },
  petEffText(P, l, st) {
    const m = PET_EVO_MULT[st];
    if (P.id === 'otter') return 'Fang alle ' + (petOtterTime(l) / (1 + 0.35 * st)).toFixed(1).replace('.', ',') + ' Sek.' + (st >= 3 ? ' (2 Fische)' : '');
    return '+' + Math.round((P.base + P.per * l) * m * 100) + '% ' + { value: 'Fischwert', speed: 'Tempo', items: 'Item-Fund', luck: 'Glück' }[P.stat];
  },

  // ==================== Kosmetik zeichnen ====================
  cosOf(V) { return (V ? (V.p.cos || {}) : (S.cos || {})); },
  rodColor(id) { return { std: null, bambus: '#c8b060', zucker: '#ffffff', gold: '#ffc83a', neon: '#3affe8', natur: '#4aa83a', eis: '#c8f0ff', koralle: '#ff7a9a', feuer: '#ff5a1a', blitz: '#fff07a', knochen: '#f0e8d8', galaxie: '#5a3aff', regenbogen: '#ff5a5a', laser: '#ff3a5a', leere: '#2a1a4a' }[id] || null; },
  drawRod(ctx, hand, tip, id, t) {
    if (!id || id === 'std') return;
    ctx.save(); ctx.lineCap = 'round';
    const seg = (cols, w, glow) => { ctx.lineWidth = w; if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = 14; } const g = ctx.createLinearGradient(hand.x, hand.y, tip.x, tip.y); cols.forEach((c, k) => g.addColorStop(k / (cols.length - 1), c)); ctx.strokeStyle = g; ctx.beginPath(); ctx.moveTo(hand.x, hand.y); ctx.lineTo(tip.x, tip.y); ctx.stroke(); ctx.shadowBlur = 0; };
    const along = (n, fn) => { for (let k = 0; k < n; k++) { const q = (k + 0.5) / n; fn(hand.x + (tip.x - hand.x) * q, hand.y + (tip.y - hand.y) * q, q, k); } };
    switch (id) {
      case 'bambus': seg(['#a89040', '#e0d080'], 4); ctx.strokeStyle = '#6a5a20'; ctx.lineWidth = 2; along(4, (x, y) => { ctx.beginPath(); ctx.moveTo(x - 3, y - 1); ctx.lineTo(x + 3, y + 1); ctx.stroke(); }); break;
      case 'zucker': seg(['#ffffff', '#ffffff'], 4.5); ctx.strokeStyle = '#ff3a5a'; ctx.lineWidth = 3; along(7, (x, y) => { ctx.beginPath(); ctx.moveTo(x - 3, y + 2); ctx.lineTo(x + 3, y - 2); ctx.stroke(); }); break;
      case 'gold': seg(['#a86a10', '#fff2a0', '#ffc83a'], 4.5, '#ffd23a'); break;
      case 'neon': seg(['#ff3af0', '#3affe8'], 4, '#3affe8'); break;
      case 'natur': seg(['#3a6a2a', '#7ac85a'], 4); ctx.fillStyle = '#6ad84a'; along(4, (x, y, q, k) => { ell(ctx, x + (k % 2 ? 5 : -5), y, 4, 2.2, k % 2 ? 0.6 : -0.6); ctx.fill(); }); break;
      case 'eis': seg(['#a8e8ff', '#ffffff'], 4, '#a8e8ff'); ctx.fillStyle = '#e8faff'; along(3, (x, y) => { ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.lineTo(x + 3, y); ctx.lineTo(x, y + 5); ctx.lineTo(x - 3, y); ctx.closePath(); ctx.fill(); }); break;
      case 'koralle': seg(['#ff5a8a', '#ffb0c8'], 4.5); ctx.fillStyle = '#ff9ac0'; along(3, (x, y) => { circ(ctx, x + 4, y - 3, 2.2); ctx.fill(); }); break;
      case 'feuer': seg(['#c82a0a', '#ffd23a'], 4, '#ff5a1a'); along(4, (x, y, q, k) => { const ph = (t * 3 + k * 0.3) % 1; ctx.globalAlpha = 1 - ph; ctx.fillStyle = k % 2 ? '#ffd23a' : '#ff5a1a'; ell(ctx, x, y - 4 - ph * 14, 3 - ph * 2, 5 - ph * 3); ctx.fill(); }); ctx.globalAlpha = 1; break;
      case 'blitz': seg(['#5a6aff', '#fff07a'], 3.5, '#fff07a'); if (Math.sin(t * 9) > 0.3) { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.shadowColor = '#fff07a'; ctx.shadowBlur = 14; ctx.beginPath(); let x = hand.x, y = hand.y; ctx.moveTo(x, y); for (let k = 1; k <= 6; k++) { x = hand.x + (tip.x - hand.x) * k / 6 + (Math.random() - 0.5) * 10; y = hand.y + (tip.y - hand.y) * k / 6 + (Math.random() - 0.5) * 10; ctx.lineTo(x, y); } ctx.stroke(); } break;
      case 'knochen': seg(['#d8d0c0', '#ffffff'], 5); ctx.fillStyle = '#f0e8d8'; along(3, (x, y) => { circ(ctx, x - 3, y, 3); ctx.fill(); circ(ctx, x + 3, y, 3); ctx.fill(); }); break;
      case 'galaxie': seg(['#1a0a4a', '#5a3aff', '#ff7af0'], 4.5, '#8a5aff'); ctx.fillStyle = '#fff'; along(6, (x, y, q, k) => { ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 4 + k); circ(ctx, x + Math.sin(k * 3) * 3, y, 1.2); ctx.fill(); }); ctx.globalAlpha = 1; break;
      case 'regenbogen': { const h = (t * 120) % 360; seg([`hsl(${h},100%,60%)`, `hsl(${(h + 120) % 360},100%,60%)`, `hsl(${(h + 240) % 360},100%,60%)`], 4.5, `hsl(${h},100%,70%)`); break; }
      case 'laser': ctx.globalAlpha = 0.9; seg(['#ff3a5a', '#ff3a5a'], 7, '#ff3a5a'); ctx.globalAlpha = 1; seg(['#ffffff', '#ffd0d8'], 2.5); break;
      case 'leere': seg(['#05050a', '#2a1a4a', '#05050a'], 5, '#ff7af0'); ctx.strokeStyle = '#ff9af8'; ctx.lineWidth = 1.5; ctx.shadowColor = '#ff7af0'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.moveTo(hand.x, hand.y); ctx.lineTo(tip.x, tip.y); ctx.stroke(); along(4, (x, y, q, k) => { const a = t * 3 + k; ctx.fillStyle = '#ff9af8'; circ(ctx, x + Math.cos(a) * 6, y + Math.sin(a) * 6, 1.6); ctx.fill(); }); break;
    }
    ctx.restore();
  },
  drawBobber(ctx, x, y, t, bite, id) {
    if (!id || id === 'std') { drawBobber(ctx, x, y, t, bite); return; }
    const bob = bite ? Math.sin(t * 22) * 4 : Math.sin(t * 2.5) * 2;
    ctx.save(); ctx.translate(x, y + bob);
    ctx.globalAlpha = 0.4; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ell(ctx, 0, 6, 14 + Math.sin(t * 3) * 2, 4); ctx.stroke(); ctx.globalAlpha = 1;
    ctx.lineWidth = 2.5; ctx.strokeStyle = OL;
    const P = (fn) => { ctx.beginPath(); fn(); ctx.fill(); ctx.stroke(); };
    switch (id) {
      case 'ente': ctx.fillStyle = '#ffd23a'; P(() => ell(ctx, 0, 0, 11, 8)); P(() => circ(ctx, -6, -9, 6)); ctx.fillStyle = '#ff8a2a'; P(() => { ctx.moveTo(-11, -9); ctx.lineTo(-17, -7); ctx.lineTo(-11, -6); ctx.closePath(); }); ctx.fillStyle = '#1a1010'; circ(ctx, -7, -10, 1.3); ctx.fill(); break;
      case 'herz': ctx.fillStyle = '#ff4a6a'; P(() => { ctx.moveTo(0, 8); ctx.bezierCurveTo(-14, -2, -8, -14, 0, -6); ctx.bezierCurveTo(8, -14, 14, -2, 0, 8); }); break;
      case 'stern': ctx.fillStyle = '#ffd23a'; ctx.beginPath(); star5(ctx, 0, -2, 11, t); ctx.fill(); ctx.stroke(); break;
      case 'pilz': ctx.fillStyle = '#f0e8d8'; P(() => rrect(ctx, -4, -4, 8, 10, 3)); ctx.fillStyle = '#e83a3a'; P(() => { ctx.arc(0, -4, 11, Math.PI, 0); ctx.closePath(); }); ctx.fillStyle = '#fff'; circ(ctx, -4, -9, 2); ctx.fill(); circ(ctx, 4, -7, 1.6); ctx.fill(); break;
      case 'donut': ctx.fillStyle = '#e8b878'; P(() => circ(ctx, 0, 0, 10)); ctx.fillStyle = '#ff7ab8'; ctx.beginPath(); circ(ctx, 0, -1, 8); ctx.fill(); ctx.fillStyle = '#3a8ad8'; circ(ctx, 0, 0, 3.5); ctx.fill(); [['#fff07a', -4, -5], ['#7affe8', 4, -4], ['#fff', 5, 2]].forEach(([c, a, b]) => { ctx.fillStyle = c; ctx.fillRect(a, b, 2.5, 1.2); }); break;
      case 'kuerbis': ctx.fillStyle = '#ff8a1a'; P(() => ell(ctx, 0, 0, 12, 9)); ctx.fillStyle = '#3a8a2a'; ctx.fillRect(-1.5, -13, 3, 5); ctx.fillStyle = '#ffe07a'; [[-5, -2], [5, -2]].forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(a - 2.5, b + 1.5); ctx.lineTo(a, b - 2.5); ctx.lineTo(a + 2.5, b + 1.5); ctx.closePath(); ctx.fill(); }); ctx.fillRect(-5, 3, 10, 2); break;
      case 'muenze': ctx.fillStyle = '#ffc83a'; ctx.save(); ctx.scale(Math.cos(t * 3), 1); P(() => circ(ctx, 0, 0, 10)); ctx.strokeStyle = '#a86a10'; ctx.beginPath(); circ(ctx, 0, 0, 6); ctx.stroke(); ctx.restore(); break;
      case 'totenkopf': ctx.fillStyle = '#f0ece0'; P(() => { ctx.arc(0, -2, 10, Math.PI * 0.85, Math.PI * 0.15); ctx.lineTo(5, 9); ctx.lineTo(-5, 9); ctx.closePath(); }); ctx.fillStyle = '#1a1010'; circ(ctx, -4, -2, 2.8); ctx.fill(); circ(ctx, 4, -2, 2.8); ctx.fill(); break;
      case 'diamant': ctx.fillStyle = '#c8f4ff'; ctx.shadowColor = '#7ae8ff'; ctx.shadowBlur = 10; P(() => { ctx.moveTo(-11, -4); ctx.lineTo(-6, -10); ctx.lineTo(6, -10); ctx.lineTo(11, -4); ctx.lineTo(0, 10); ctx.closePath(); }); ctx.shadowBlur = 0; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-11, -4); ctx.lineTo(11, -4); ctx.moveTo(-3, -10); ctx.lineTo(0, 10); ctx.lineTo(3, -10); ctx.stroke(); break;
      case 'auge': ctx.fillStyle = '#ffffff'; P(() => ell(ctx, 0, 0, 12, 8)); ctx.fillStyle = '#c83aff'; circ(ctx, Math.sin(t) * 3, 0, 5); ctx.fill(); ctx.fillStyle = '#000'; circ(ctx, Math.sin(t) * 3, 0, 2.4); ctx.fill(); break;
      case 'krone': ctx.fillStyle = '#ffd23a'; ctx.shadowColor = '#ffd23a'; ctx.shadowBlur = 10; P(() => { ctx.moveTo(-11, 6); ctx.lineTo(-12, -7); ctx.lineTo(-6, -1); ctx.lineTo(0, -11); ctx.lineTo(6, -1); ctx.lineTo(12, -7); ctx.lineTo(11, 6); ctx.closePath(); }); ctx.shadowBlur = 0; ctx.fillStyle = '#ff3a5a'; circ(ctx, 0, 1, 2.4); ctx.fill(); break;
      case 'planet': ctx.fillStyle = '#ff9a5a'; P(() => circ(ctx, 0, 0, 8)); ctx.strokeStyle = '#ffe07a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(0, 0, 15, 4, -0.3, 0, Math.PI * 2); ctx.stroke(); break;
      case 'ufo': ctx.fillStyle = '#a8f0ff'; P(() => { ctx.arc(0, -3, 6, Math.PI, 0); ctx.closePath(); }); ctx.fillStyle = '#8a9ab8'; P(() => ell(ctx, 0, 0, 14, 4.5)); ctx.fillStyle = ['#ff5a5a', '#5aff8a', '#ffd23a'][Math.floor(t * 4) % 3]; [-8, 0, 8].forEach(a => { circ(ctx, a, 0.5, 1.4); ctx.fill(); }); break;
      case 'kristall': ctx.fillStyle = '#ff7af0'; ctx.shadowColor = '#ff7af0'; ctx.shadowBlur = 14; P(() => { ctx.moveTo(0, -13); ctx.lineTo(7, -2); ctx.lineTo(0, 10); ctx.lineTo(-7, -2); ctx.closePath(); }); ctx.shadowBlur = 0; break;
    }
    if (bite) { ctx.fillStyle = '#ffdf3a'; ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', 0, -18); }
    ctx.restore();
  },
  catchFx(x, y, id) {
    if (potato()) return;
    if (!id || id === 'std') return;
    const B = (n, cols, sp, type) => burst(x, y - 70, n, cols, sp, type);
    switch (id) {
      case 'herzen': for (let k = 0; k < 8; k++) addText(x + (Math.random() - 0.5) * 120, y - 80 - Math.random() * 60, '♥', ['#ff4a6a', '#ff9ac0'][k % 2], 18 + Math.random() * 14, 1 + Math.random() * 0.6); break;
      case 'muenzen': B(18, ['#ffd23a', '#ffe88a', '#c89a1a'], 220, 'dot'); for (let k = 0; k < 4; k++) addText(x + (Math.random() - 0.5) * 100, y - 90 - Math.random() * 40, '●', '#ffd23a', 16, 1.1); break;
      case 'blasen': B(16, ['#ffffff', '#bfe8ff'], 140, 'ring'); break;
      case 'blueten': for (let k = 0; k < 10; k++) addText(x + (Math.random() - 0.5) * 140, y - 60 - Math.random() * 80, '✿', ['#ffb0d0', '#ffd8e8', '#ff7ab0'][k % 3], 16 + Math.random() * 10, 1.4); break;
      case 'schnee': for (let k = 0; k < 10; k++) addText(x + (Math.random() - 0.5) * 140, y - 60 - Math.random() * 80, '❄', ['#ffffff', '#bfe8ff'][k % 2], 16 + Math.random() * 10, 1.4); break;
      case 'noten': for (let k = 0; k < 7; k++) addText(x + (Math.random() - 0.5) * 130, y - 70 - Math.random() * 70, ['♪', '♫', '♬'][k % 3], ['#ffd23a', '#7ae8ff', '#ff7af0'][k % 3], 20 + Math.random() * 10, 1.4); break;
      case 'konfetti': B(34, ['#ff5a5a', '#ffd23a', '#5aff8a', '#5ac8ff', '#c85aff'], 260, 'dot'); break;
      case 'flammen': B(24, ['#ff5a1a', '#ffd23a', '#ff8a3a'], 180, 'star'); fx.flash = Math.max(fx.flash, 0.08); fx.flashColor = '#ff8a3a'; break;
      case 'blitze': B(20, ['#fff07a', '#ffffff', '#7ad8ff'], 280, 'star'); fx.flash = Math.max(fx.flash, 0.15); fx.flashColor = '#fffbe0'; addText(x, y - 120, '⚡', '#fff07a', 34, 0.8); break;
      case 'feuerwerk': [0, 120, 240].forEach((d, k) => setTimeout(() => burst(x + (k - 1) * 70, y - 140 - k * 20, 26, [['#ff5a5a', '#ffd23a'], ['#5ac8ff', '#ffffff'], ['#c85aff', '#5aff8a']][k], 240, 'star'), d)); break;
      case 'runen': for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; addText(x + Math.cos(a) * 70, y - 80 + Math.sin(a) * 30, 'ᚠᚢᚦᚨᚱᚲᚷᚹ'[k], '#c8a8ff', 20, 1.3); } break;
      case 'galaxie': B(30, ['#5a3aff', '#ff7af0', '#7ae8ff', '#ffffff'], 200, 'star'); B(10, ['#ffffff'], 90, 'ring'); break;
      case 'krone': addText(x, y - 150, '👑', '#ffd23a', 40, 1.6); B(24, ['#ffd23a', '#fff6a0', '#ffffff'], 200, 'star'); break;
    }
  },
  // Teich-Deko neben dem Angler (Einträge für die Tiefen-Sortierung)
  dekoEnts(ctx, id, t, ents) {
    if (!id || id === 'std') return;
    const px = PLAYER_POS.x, py = PLAYER_POS.y, O = () => OL;
    const at = (x, y, fn) => ents.push({ y, draw: () => { ctx.save(); fn(x, y); ctx.restore(); } });
    const pair = (fn, dx, dy) => { at(px - dx, py + dy, fn); at(px + dx, py + dy, fn); };
    switch (id) {
      case 'steg': ents.push({ y: py - 30, draw: () => { ctx.save(); ctx.fillStyle = '#a8784a'; ctx.strokeStyle = O(); ctx.lineWidth = 3; for (let k = 0; k < 5; k++) { ctx.beginPath(); rrect(ctx, px - 56, py - 6 - k * 22, 112, 18, 3); ctx.fill(); ctx.stroke(); } ctx.fillStyle = '#6a4a2a'; [[-50, 0], [44, 0]].forEach(([dx]) => { ctx.fillRect(px + dx, py - 110, 7, 120); }); ctx.restore(); } }); break;
      case 'zwerg': at(px - 210, py + 26, (x, y) => { shadow(ctx, x, y + 2, 14, 4); ctx.fillStyle = '#3a6ad8'; ctx.beginPath(); rrect(ctx, x - 9, y - 22, 18, 22, 4); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#ffd8b8'; circ(ctx, x, y - 28, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(x - 7, y - 26); ctx.quadraticCurveTo(x, y - 12, x + 7, y - 26); ctx.fill(); ctx.fillStyle = '#e83a3a'; ctx.beginPath(); ctx.moveTo(x - 8, y - 32); ctx.lineTo(x + 2, y - 54); ctx.lineTo(x + 8, y - 32); ctx.closePath(); ctx.fill(); ctx.stroke(); }); break;
      case 'laternen': ents.push({ y: py + 40, draw: () => { ctx.save(); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px - 240, py - 60); ctx.quadraticCurveTo(px, py + 10, px + 240, py - 60); ctx.stroke(); for (let k = 0; k <= 10; k++) { const q = k / 10, x = px - 240 + 480 * q, y = py - 60 + Math.sin(q * Math.PI) * 50; const c = ['#ffd23a', '#ff5a7a', '#5ae8ff', '#6aff7a'][k % 4]; ctx.fillStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 12 + 6 * Math.sin(t * 3 + k); circ(ctx, x, y + 6, 5); ctx.fill(); } ctx.restore(); } }); break;
      case 'fackeln': pair((x, y) => { ctx.fillStyle = '#5a3a1a'; ctx.fillRect(x - 3, y - 60, 6, 60); ctx.strokeStyle = OL; ctx.lineWidth = 2; ctx.strokeRect(x - 3, y - 60, 6, 60); for (let k = 0; k < 3; k++) { const ph = (t * 2.5 + k * 0.33) % 1; ctx.globalAlpha = 1 - ph; ctx.fillStyle = k % 2 ? '#ffd23a' : '#ff5a1a'; ctx.shadowColor = '#ff8a2a'; ctx.shadowBlur = 16; ell(ctx, x + Math.sin(t * 8 + k) * 2, y - 66 - ph * 18, 6 - ph * 4, 10 - ph * 6); ctx.fill(); } }, 215, 30); break;
      case 'flaggen': pair((x, y) => { ctx.fillStyle = '#e8e0d0'; ctx.fillRect(x - 2, y - 90, 4, 90); ['#ff5a5a', '#ffd23a', '#5ac8ff'].forEach((c, k) => { const w = Math.sin(t * 4 + k) * 3; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x + 2, y - 88 + k * 14); ctx.lineTo(x + 26, y - 82 + k * 14 + w); ctx.lineTo(x + 2, y - 76 + k * 14); ctx.closePath(); ctx.fill(); }); }, 220, 30); break;
      case 'kiste': at(px - 215, py + 30, (x, y) => { shadow(ctx, x, y + 2, 26, 6); ctx.fillStyle = '#8a5a2a'; ctx.strokeStyle = OL; ctx.lineWidth = 2.5; ctx.beginPath(); rrect(ctx, x - 22, y - 22, 44, 22, 3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 22, y - 22); ctx.quadraticCurveTo(x, y - 40, x + 22, y - 22); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ffd23a'; ctx.fillRect(x - 4, y - 26, 8, 10); ctx.shadowColor = '#ffd23a'; ctx.shadowBlur = 14; ctx.fillStyle = '#fff6a0'; circ(ctx, x + 10 + Math.sin(t * 3) * 4, y - 34, 2); ctx.fill(); }); break;
      case 'bogen': ents.push({ y: py - 20, draw: () => { ctx.save(); ctx.lineWidth = 10; ctx.strokeStyle = '#4a8a3a'; ctx.beginPath(); ctx.arc(px, py - 10, 120, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); for (let k = 0; k < 14; k++) { const a = Math.PI * 1.05 + k / 13 * Math.PI * 0.9; Props.flower(ctx, px + Math.cos(a) * 120, py - 10 + Math.sin(a) * 120 + 4, 1.1, ['#ff9ac8', '#ffd23a', '#ffffff', '#c87aff'][k % 4]); } ctx.restore(); } }); break;
      case 'totem': at(px - 215, py + 30, (x, y) => { shadow(ctx, x, y + 2, 18, 5); ['#c86a2a', '#3a8ad8', '#e8c03a'].forEach((c, k) => { ctx.fillStyle = c; ctx.strokeStyle = OL; ctx.lineWidth = 2.5; ctx.beginPath(); rrect(ctx, x - 14, y - 26 - k * 26, 28, 26, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; circ(ctx, x - 6, y - 16 - k * 26, 3); ctx.fill(); circ(ctx, x + 6, y - 16 - k * 26, 3); ctx.fill(); }); ctx.fillStyle = '#ff5a5a'; ctx.beginPath(); ctx.moveTo(x - 30, y - 70); ctx.lineTo(x - 14, y - 64); ctx.lineTo(x - 14, y - 56); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + 30, y - 70); ctx.lineTo(x + 14, y - 64); ctx.lineTo(x + 14, y - 56); ctx.closePath(); ctx.fill(); }); break;
      case 'kristalle': pair((x, y) => Props.crystal(ctx, x, y, 0.7, x < px ? '#c87aff' : '#5ae8ff'), 215, 30); break;
      case 'neon': at(px + 220, py + 30, (x, y) => { ctx.fillStyle = '#2a2a3a'; ctx.fillRect(x - 3, y - 50, 6, 50); ctx.fillStyle = '#14101e'; ctx.strokeStyle = OL; ctx.lineWidth = 2.5; ctx.beginPath(); rrect(ctx, x - 44, y - 92, 88, 44, 6); ctx.fill(); ctx.stroke(); const on = Math.sin(t * 7) > -0.85; ctx.font = 'bold 22px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = on ? '#ff5af0' : '#5a2a5a'; ctx.shadowColor = '#ff5af0'; ctx.shadowBlur = on ? 18 : 0; ctx.fillText('FISH', x, y - 70); }); break;
      case 'leuchtturm': at(px - 220, py + 30, (x, y) => { shadow(ctx, x, y + 2, 20, 6); ctx.strokeStyle = OL; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 14, y); ctx.lineTo(x - 9, y - 70); ctx.lineTo(x + 9, y - 70); ctx.lineTo(x + 14, y); ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e83a3a'; ctx.fillRect(x - 12, y - 24, 24, 10); ctx.fillRect(x - 10, y - 52, 20, 10); ctx.fillStyle = '#3a3a4a'; ctx.beginPath(); rrect(ctx, x - 11, y - 86, 22, 16, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff07a'; ctx.shadowColor = '#fff07a'; ctx.shadowBlur = 16; circ(ctx, x, y - 78, 5); ctx.fill(); const a = t * 1.4; ctx.globalAlpha = 0.18; ctx.beginPath(); ctx.moveTo(x, y - 78); ctx.lineTo(x + Math.cos(a) * 160, y - 78 + Math.sin(a) * 30 - 10); ctx.lineTo(x + Math.cos(a) * 160, y - 78 + Math.sin(a) * 30 + 10); ctx.closePath(); ctx.fill(); }); break;
      case 'statue': at(px + 220, py + 30, (x, y) => { shadow(ctx, x, y + 2, 26, 7); ctx.fillStyle = '#d8d0c0'; ctx.strokeStyle = OL; ctx.lineWidth = 2.5; ctx.beginPath(); rrect(ctx, x - 22, y - 26, 44, 26, 3); ctx.fill(); ctx.stroke(); ctx.save(); ctx.translate(x, y - 58); ctx.rotate(-0.6 + Math.sin(t) * 0.05); ctx.shadowColor = '#ffd23a'; ctx.shadowBlur = 20; const g = ctx.createLinearGradient(-30, -20, 30, 20); g.addColorStop(0, '#fff6a0'); g.addColorStop(0.5, '#ffc83a'); g.addColorStop(1, '#a86a10'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.quadraticCurveTo(-4, -22, 22, -4); ctx.lineTo(34, -14); ctx.lineTo(30, 4); ctx.lineTo(34, 18); ctx.lineTo(22, 6); ctx.quadraticCurveTo(-4, 22, -30, 0); ctx.fill(); ctx.shadowBlur = 0; ctx.stroke(); ctx.fillStyle = '#1a1010'; circ(ctx, -18, -3, 2.5); ctx.fill(); ctx.restore(); }); break;
      case 'regenbogen': ents.push({ y: py - 200, draw: () => { ctx.save(); ['#ff5a5a', '#ffa03a', '#ffe03a', '#5aff8a', '#5ac8ff', '#a86aff'].forEach((c, k) => { ctx.globalAlpha = 0.55; ctx.strokeStyle = c; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(px, py + 30, 230 - k * 9, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke(); }); ctx.restore(); } }); break;
    }
  },
  // Vorschau-Bilder für den Kosmetik-Shop
  preview(cat, id) {
    const k = cat + ':' + id; if (this.prev[k]) return this.prev[k];
    const c = document.createElement('canvas'); c.width = c.height = 120; const x = c.getContext('2d');
    const g = x.createRadialGradient(60, 60, 10, 60, 60, 70); g.addColorStop(0, '#2a3a5a'); g.addColorStop(1, '#141c2c'); x.fillStyle = g; x.fillRect(0, 0, 120, 120);
    const oldOL = OL; OL = '#2b1d12';
    if (cat === 'rod') { x.lineCap = 'round'; x.lineWidth = 5; x.strokeStyle = this.rodColor(id) || '#e8402a'; x.beginPath(); x.moveTo(28, 100); x.lineTo(96, 22); x.stroke(); this.drawRod(x, { x: 28, y: 100 }, { x: 96, y: 22 }, id, 0.7); }
    else if (cat === 'bobber') { x.save(); x.translate(60, 66); x.scale(2.6, 2.6); this.drawBobber(x, 0, 0, 0.3, false, id); x.restore(); }
    else if (cat === 'fx') { this.fxPreview(x, id); }
    else if (cat === 'deko') { x.save(); x.translate(60, 98); x.scale(0.55, 0.55); x.translate(-PLAYER_POS.x, -PLAYER_POS.y); const ents = []; this.dekoEnts(x, id, 0.8, ents); ents.forEach(e => e.draw()); if (!ents.length) { x.restore(); x.fillStyle = 'rgba(255,255,255,0.3)'; x.font = 'bold 40px sans-serif'; x.textAlign = 'center'; x.fillText('–', 60, 72); } else x.restore();
      if (['zwerg', 'kiste', 'totem', 'leuchtturm'].includes(id)) { x.clearRect(0, 0, 120, 120); x.fillStyle = g; x.fillRect(0, 0, 120, 120); x.save(); x.translate(60 + 215 * 0.9, 98); x.scale(0.9, 0.9); x.translate(-PLAYER_POS.x, -PLAYER_POS.y - 30); const e2 = []; this.dekoEnts(x, id, 0.8, e2); e2.forEach(e => e.draw()); x.restore(); }
      if (['neon', 'statue'].includes(id)) { x.clearRect(0, 0, 120, 120); x.fillStyle = g; x.fillRect(0, 0, 120, 120); x.save(); x.translate(60 - 220 * 0.9, 104); x.scale(0.9, 0.9); x.translate(-PLAYER_POS.x, -PLAYER_POS.y - 30); const e2 = []; this.dekoEnts(x, id, 0.8, e2); e2.forEach(e => e.draw()); x.restore(); }
      if (['fackeln', 'flaggen', 'kristalle'].includes(id)) { x.clearRect(0, 0, 120, 120); x.fillStyle = g; x.fillRect(0, 0, 120, 120); x.save(); x.translate(60 + 215, 104); x.translate(-PLAYER_POS.x, -PLAYER_POS.y - 30); const e2 = []; this.dekoEnts(x, id, 0.8, e2); e2[0] && e2[0].draw(); x.restore(); }
    }
    OL = oldOL;
    return (this.prev[k] = c.toDataURL());
  },
  fxPreview(x, id) {
    const sym = { herzen: ['♥', '#ff4a6a'], blueten: ['✿', '#ffb0d0'], schnee: ['❄', '#ffffff'], noten: ['♫', '#ffd23a'], runen: ['ᚱ', '#c8a8ff'], krone: ['👑', '#ffd23a'], blitze: ['⚡', '#fff07a'] }[id];
    const dots = { muenzen: ['#ffd23a', '#ffe88a'], blasen: ['#ffffff'], konfetti: ['#ff5a5a', '#ffd23a', '#5aff8a', '#5ac8ff', '#c85aff'], flammen: ['#ff5a1a', '#ffd23a'], feuerwerk: ['#ff5a5a', '#ffd23a', '#5ac8ff'], galaxie: ['#5a3aff', '#ff7af0', '#7ae8ff', '#ffffff'], blitze: ['#fff07a', '#ffffff'] }[id];
    x.textAlign = 'center'; x.textBaseline = 'middle';
    if (dots) for (let k = 0; k < 26; k++) { const a = k * 2.4, r = 10 + (k * 7) % 44; x.fillStyle = dots[k % dots.length]; x.shadowColor = x.fillStyle; x.shadowBlur = 8; if (id === 'blasen') { x.strokeStyle = '#e8f8ff'; x.lineWidth = 2; x.beginPath(); x.arc(60 + Math.cos(a) * r, 60 + Math.sin(a) * r, 3 + k % 4, 0, Math.PI * 2); x.stroke(); } else { x.beginPath(); star5(x, 60 + Math.cos(a) * r, 60 + Math.sin(a) * r, 3 + k % 3, a); x.fill(); } }
    if (sym) { x.shadowBlur = 10; for (let k = 0; k < (id === 'krone' ? 1 : 5); k++) { const a = k / 5 * Math.PI * 2; x.fillStyle = sym[1]; x.shadowColor = sym[1]; x.font = 'bold ' + (id === 'krone' ? 52 : 26) + 'px sans-serif'; x.fillText(sym[0], id === 'krone' ? 60 : 60 + Math.cos(a) * 30, id === 'krone' ? 60 : 60 + Math.sin(a) * 30); } }
    if (id === 'std') { x.fillStyle = 'rgba(255,255,255,0.3)'; x.font = 'bold 40px sans-serif'; x.fillText('–', 60, 60); }
    x.shadowBlur = 0;
  },
  cosPrice(o) {
    if (o.cur === 'free') return 'Gratis';
    if (o.ach) return o.achText;
    return (o.cur === 'coins' ? ICONS.coin : o.cur === 'crystals' ? ICONS.crystal : ICONS.gem) + ' ' + fmt(o.p);
  },
  cosCanBuy(o) {
    if (o.ach) return o.ach(S);
    if (o.cur === 'free') return true;
    return (o.cur === 'coins' ? S.coins : o.cur === 'crystals' ? (S.crystals || 0) : S.dg.pearls) >= o.p;
  },
  cosOwned(cat, id) { return id === 'std' || !!(S.cos.own[cat + ':' + id]); },

  // ==================== Automatik ====================
  autoTick() {
    if (!S || !S.auto) return;
    const A = S.auto, on = id => A.own[id] && A.on[id];
    if (on('potions')) Object.keys(POTION_EFFECTS).forEach(e => { if (A.pots[e] && S.potions[e] < 10) { const it = POTION_EFFECTS[e].item; if ((S.items[it] || 0) > 0) usePotion(S, it, 1); } });
    if (on('cook')) DISHES.forEach(D => { if (A.dishes[D.id] && dishLeft(S, D.id) < 300000 && !dishFull(S, D.id)) cook(S, D.id); });
    if (on('exped')) { for (let k = S.exped.length - 1; k >= 0; k--) { const X = S.exped[k]; if (X.end <= Date.now()) { const a = X.a, i = X.i, e = X.e; const r = claimExped(S, k); if (r) startExped(S, a, i, e); } } }
    if (on('orders')) S.orders.forEach((o, k) => { if (o && !o.wait && (S.inventory[o.fish] || 0) >= o.n) deliverOrder(S, k); });
    if (on('claim')) {
      ACHIEVEMENTS.forEach(x => claimAch(S, x.id));
      for (let a = 0; a < S.unlockedAreas; a++) { INDEX_MILESTONES.forEach((m, mi) => claimIndex(S, a, mi)); claimDiscovery(S, a); claimSet(S, a, 1); claimSet(S, a, 2); }
      ['daily', 'weekly'].forEach(k => { const Q = S.quests[k]; if (Q && Q.list) Q.list.forEach((q, idx) => claimQuest(S, k, idx)); });
    }
    const now = Date.now();
    if (on('gear') && now - this.lastGear > 20000) { this.lastGear = now; for (let a = 0; a < S.unlockedAreas; a++) S.fishers[a].forEach((f, i) => { if (!f.hired) return; GEAR.forEach((g, si) => { let guard = 0; while (guard++ < 12 && gearNextCost(S, a, i, si) && upgradeGear(S, a, i, si)); }); }); }
    if (on('hire')) for (let a = 0; a < S.unlockedAreas; a++) for (let i = 0; i < 6; i++) { if (!S.fishers[a][i].hired) { hireFisher(S, a, i); break; } }
  },

  // ==================== Fenster ====================
  panels: {
    pets() {
      const slots = petSlots(S), nx = petSlotNext(S), on = S.petsOn.length;
      let body = '<div class="inv-head"><div>Begleiter sitzen neben dir am Teich. Auf Stufe ' + PET_MAX + ' können sie sich <b>weiterentwickeln</b> – 5 Entwicklungsstufen mit neuem Aussehen, mehr Kraft und ab Stufe 3 einer zweiten Fähigkeit. Alles bleibt auch nach Prestige.</div><div class="sub">Aktiv: <b>' + on + '/' + slots + '</b></div></div>';
      body += '<div class="pslot-box"><div class="pslot-left"><div class="pslot-title">' + ICONS.paw + ' Begleiter-Plätze</div><div class="pslot-pips">' + [0, 1, 2, 3, 4].map(k => '<i class="' + (k < slots ? (k < on ? 'on' : 'free') : 'lock') + '">' + (k < slots ? (k < on ? ICONS.paw : '') : ICONS.lock) + '</i>').join('') + '</div></div>';
      if (nx) {
        const lockA = S.unlockedAreas <= nx.needArea, ok = canBuyPetSlot(S);
        body += '<div class="pslot-cost"><div class="sub">Platz ' + (slots + 1) + ' freischalten:</div><div class="pslot-req"><span class="' + (S.coins >= nx.coins ? 'ok' : 'bad') + '"><i class="ic">' + ICONS.coin + '</i>' + fmt(nx.coins) + '</span>' +
          Object.keys(nx.items).map(id => '<span class="' + ((S.items[id] || 0) >= nx.items[id] ? 'ok' : 'bad') + '"><img src="' + itemIcon(id, 28) + '">' + fmt(nx.items[id]) + '× ' + ITEMS[id].name + ' <small>(' + fmt(S.items[id] || 0) + ')</small></span>').join('') + '</div>' + (lockA ? '<div class="sub warn">' + ICONS.lock + ' ab ' + AREAS[nx.needArea].name + '</div>' : '') + '</div>' +
          '<button class="btn gold ' + (ok ? '' : 'disabled') + '" data-act="f_petSlot">Freischalten</button>';
      } else body += '<div class="pslot-cost"><b class="ok">Alle 5 Plätze freigeschaltet!</b></div>';
      body += '</div><div class="evo-list">';
      PETS.forEach(P => {
        const own = S.pets[P.id] !== undefined, l = own ? S.pets[P.id] : 0, st = petStage(S, P.id), E = PET_EVO[P.id], active = petOn(S, P.id), locked = S.unlockedAreas <= P.needArea;
        const pips = '<div class="evo-pips">' + [0, 1, 2, 3, 4].map(k => '<i class="' + (k <= st && own ? 'on s' + k : '') + '"></i>').join('') + '</div>';
        let right = '';
        if (locked) right = '<div class="sub">' + ICONS.lock + ' ab ' + AREAS[P.needArea].name + '</div>';
        else if (!own) right = '<button class="btn green ' + (S.coins >= P.cost ? '' : 'disabled') + '" data-act="f_petBuy" data-id="' + P.id + '">Kaufen · ' + fmt(P.cost) + '</button>';
        else {
          right = '<div class="btnrow">' + (active ? '<button class="btn grey small pet-on-btn" data-act="f_petSet" data-id="' + P.id + '">✔ Aktiv</button>' : '<button class="btn blue small" data-act="f_petSet" data-id="' + P.id + '">' + (on >= slots ? 'Tauschen' : 'Aktivieren') + '</button>') +
            (l < PET_MAX ? '<button class="btn green small ' + (S.coins >= petLevelCost(P, l) ? '' : 'disabled') + '" data-act="f_petLvl" data-id="' + P.id + '">Stufe ↑ · ' + fmt(petLevelCost(P, l)) + '</button>' : '') + '</div>';
          if (st < PET_EVO_MAX) {
            const C = petEvoCost(P, st), ready = l >= PET_MAX, can = canEvolvePet(S, P.id);
            right += '<div class="evo-next' + (ready ? ' ready' : '') + '"><div class="evo-nt">' + (ready ? 'Bereit zur Entwicklung → <b>' + E.names[st + 1] + '</b>' : 'Entwicklung zu <b>' + E.names[st + 1] + '</b> ab Stufe ' + PET_MAX) + '</div>' +
              '<div class="pslot-req"><span class="' + (S.coins >= C.coins ? 'ok' : 'bad') + '"><i class="ic">' + ICONS.coin + '</i>' + fmt(C.coins) + '</span>' + Object.keys(C.items).map(id => '<span class="' + ((S.items[id] || 0) >= C.items[id] ? 'ok' : 'bad') + '"><img src="' + itemIcon(id, 24) + '">' + C.items[id] + '× ' + ITEMS[id].name + '</span>').join('') + '</div>' +
              (S.unlockedAreas <= C.area ? '<div class="sub warn">' + ICONS.lock + ' Material aus ' + AREAS[C.area].name + '</div>' : '') +
              '<button class="btn gold small ' + (can ? '' : 'disabled') + '" data-act="x_evo" data-id="' + P.id + '">' + ICONS.star + ' Entwickeln</button></div>';
          } else right += '<div class="evo-next max"><b>✦ Höchste Entwicklungsstufe ✦</b></div>';
        }
        const ev2 = E.evo2, e2 = ev2.v[Math.max(2, st)];
        body += '<div class="evo-card s' + st + (active ? ' active' : '') + (locked ? ' locked' : '') + '"><div class="evo-pic"><img src="' + Extras.petIcon(P.id, 120, own ? st : 0) + '"></div>' +
          '<div class="evo-info"><div class="name">' + E.names[own ? st : 0] + (own ? ' <span class="lvl">Lv ' + l + '/' + PET_MAX + '</span>' : '') + '</div>' + pips +
          '<div class="sub">' + P.desc + '</div><div class="eff">' + Extras.petEffText(P, l, st) + (own && l < PET_MAX ? ' <span class="next">→ ' + Extras.petEffText(P, l + 1, st) + '</span>' : '') + '</div>' +
          '<div class="evo2' + (st >= 2 ? ' on' : '') + '">' + (st >= 2 ? '✦ ' : ICONS.lock + ' ab Entwicklungsstufe 3: ') + '+' + (ev2.stat === 'clone' ? (e2 * 100).toFixed(0) : Math.round(e2 * 100)) + '% ' + ev2.text + '</div>' +
          '<div class="evo-stages">' + E.names.map((n, k) => '<img title="' + n + '" class="' + (own && k <= st ? 'got' : '') + '" src="' + Extras.petIcon(P.id, 48, k) + '">').join('') + '</div></div>' +
          '<div class="evo-act">' + right + '</div></div>';
      });
      return { title: 'Begleiter', body: body + '</div>' };
    },
    cosmetics(tab) {
      tab = tab >= 0 && tab < COS_CATS.length ? tab : 0;
      const [cat, cname] = COS_CATS[tab], L = COSMETICS[cat], cur = S.cos[cat];
      const tabs = COS_CATS.map(([c, n], k) => '<button class="tab ' + (tab === k ? 'active' : '') + '" data-act="tab" data-t="' + k + '">' + n + '</button>').join('');
      const own = L.filter(o => Extras.cosOwned(cat, o.id)).length;
      let body = '<div class="inv-head"><div>Kosmetik ändert nur das Aussehen – deine Freunde sehen sie, wenn sie deinen Teich besuchen. Bezahlt wird mit Coins, Abgrundkristallen oder Tiefseeperlen, manche gibt es nur für besondere Leistungen.</div><div class="sub">' + own + '/' + L.length + ' freigeschaltet</div></div><div class="cos-grid">';
      L.forEach(o => {
        const has = Extras.cosOwned(cat, o.id), eq = cur === o.id, can = Extras.cosCanBuy(o);
        body += '<div class="cos-card' + (eq ? ' eq' : '') + (has ? ' own' : '') + '"><img src="' + Extras.preview(cat, o.id) + '"><div class="name">' + o.name + '</div>' +
          (eq ? '<div class="cos-eq">✔ Ausgerüstet</div>' : has ? '<button class="btn blue small" data-act="x_cosEq" data-c="' + cat + '" data-id="' + o.id + '">Ausrüsten</button>'
            : o.ach ? '<button class="btn ' + (can ? 'gold' : 'grey disabled') + ' small" data-act="x_cosBuy" data-c="' + cat + '" data-id="' + o.id + '">' + (can ? 'Freischalten' : ICONS.lock + ' ' + o.achText) + '</button>'
            : '<button class="btn gold small ' + (can ? '' : 'disabled') + '" data-act="x_cosBuy" data-c="' + cat + '" data-id="' + o.id + '">' + Extras.cosPrice(o) + '</button>') + '</div>';
      });
      return { title: 'Kosmetik', tabs, body: body + '</div>' };
    },
    automation() {
      const p = S.prestige || 0, A = S.auto;
      let body = '<div class="inv-head"><div>Automatiken übernehmen lästige Klickarbeit. Sie werden ab <b>Prestige 1</b> (manche ab Prestige 2) mit Abgrundkristallen freigeschaltet und bleiben für immer. Jede lässt sich jederzeit an- und ausschalten.</div><div class="sub">' + ICONS.crystal + ' ' + fmt(S.crystals || 0) + ' Kristalle</div></div><div class="list auto-list">';
      AUTOMATIONS.forEach(X => {
        const owned = A.own[X.id], onn = A.on[X.id], lockP = p < X.needP;
        let extra = '';
        if (owned && X.id === 'potions') extra = '<div class="auto-opts">' + Object.keys(POTION_EFFECTS).map(e => '<button class="chip ' + (A.pots[e] ? 'on' : '') + '" data-act="x_pot" data-e="' + e + '"><img src="' + itemIcon(POTION_EFFECTS[e].item, 24) + '">' + POTION_EFFECTS[e].name + '</button>').join('') + '</div>';
        if (owned && X.id === 'cook') extra = '<div class="auto-opts">' + DISHES.map(D => '<button class="chip ' + (A.dishes[D.id] ? 'on' : '') + '" data-act="x_dish" data-id="' + D.id + '"><i class="dish-ic">' + dishIcon(D.id) + '</i>' + D.name + '</button>').join('') + '</div>';
        body += '<div class="row auto-row' + (owned ? ' own' : '') + (onn ? ' on' : '') + '"><i class="ic big">' + ICONS[X.icon] + '</i><div class="grow"><div class="name">' + X.name + '</div><div class="sub">' + X.desc + '</div>' + extra + '</div>' +
          (owned ? '<button class="btn small ' + (onn ? 'green' : 'grey') + '" data-act="x_autoTog" data-id="' + X.id + '">' + (onn ? 'An' : 'Aus') + '</button>'
            : lockP ? '<div class="sub warn">' + ICONS.lock + ' ab Prestige ' + X.needP + '</div>'
            : '<button class="btn gold small ' + ((S.crystals || 0) >= X.cost ? '' : 'disabled') + '" data-act="x_autoBuy" data-id="' + X.id + '">' + ICONS.crystal + ' ' + X.cost + '</button>') + '</div>';
      });
      return { title: 'Automatik', body: body + '</div>' };
    },
  },
  action(act, d) {
    switch (act) {
      case 'evo': if (evolvePet(S, d.id)) { const st = petStage(S, d.id); Sfx.play('legendary'); fx.flash = 0.45; fx.flashColor = PET_EVO[d.id].glow[st]; UI.toast(Extras.petIcon(d.id, 48, st), 'Entwicklung!', 'Dein Begleiter ist jetzt ein ' + PET_EVO[d.id].names[st], PET_EVO[d.id].glow[st]); } else Sfx.play('error'); break;
      case 'trait': { const f = S.fishers[+d.a] && S.fishers[+d.a][+d.i]; if (f && f.hired && (S.crystals || 0) >= TRAIT_REROLL) { S.crystals -= TRAIT_REROLL; let n; do n = randomTrait(); while (n === f.trait); f.trait = n; Sfx.play('buy'); UI.toast(ICONS[TRAIT[n].icon], 'Neue Persönlichkeit', AREAS[+d.a].fishers[+d.i].name + ' ist jetzt „' + TRAIT[n].name + '“', '#ffd23a'); } else Sfx.play('error'); break; }
      case 'cosBuy': { const o = COSMETICS[d.c].find(x => x.id === d.id); if (!o || Extras.cosOwned(d.c, o.id) || !Extras.cosCanBuy(o)) { Sfx.play('error'); break; }
        if (!o.ach && o.cur !== 'free') { if (o.cur === 'coins') S.coins -= o.p; else if (o.cur === 'crystals') S.crystals -= o.p; else S.dg.pearls -= o.p; }
        S.cos.own[d.c + ':' + o.id] = 1; S.cos[d.c] = o.id; Sfx.play('unlock'); break; }
      case 'cosEq': if (Extras.cosOwned(d.c, d.id)) { S.cos[d.c] = d.id; Sfx.play('click'); } break;
      case 'autoBuy': { const X = AUTOMATIONS.find(x => x.id === d.id); if (X && !S.auto.own[X.id] && (S.prestige || 0) >= X.needP && (S.crystals || 0) >= X.cost) { S.crystals -= X.cost; S.auto.own[X.id] = 1; S.auto.on[X.id] = 1; Sfx.play('unlock'); } else Sfx.play('error'); break; }
      case 'autoTog': S.auto.on[d.id] = !S.auto.on[d.id]; Sfx.play('click'); break;
      case 'pot': S.auto.pots[d.e] = !S.auto.pots[d.e]; Sfx.play('click'); break;
      case 'dish': S.auto.dishes[d.id] = !S.auto.dishes[d.id]; Sfx.play('click'); break;
    }
    if (UI.modal) UI.renderModal(true);
  },
};
