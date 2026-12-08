// ============================================================
//  ANGEL TYCOON v3.3 – Wetter & Tageszeit, Expeditionen, Begleiter,
//  Login-Bonus, Aquarium, Fähigkeiten, Fischmarkt & Aufträge, Küche
// ============================================================
// ---------- Gericht-Icons (gleicher Linienstil wie ICONS) ----------
const DISH_ICONS = {
  broetchen: _I('#ffb03a', '<path d="M7 21c0-7 8-11 17-11s17 4 17 11z" ' + _D + '/><path d="M15 15.5l2 1.5M23 13.5v2M31 15l-1.5 2" stroke-width="2.4"/><path d="M9 25c4-3 10-4.5 15-4.5 6 0 11 1.6 15 4.5-4 3-9 4.5-15 4.5-5 0-11-1.5-15-4.5z" style="color:#5ac8ff" fill="#5ac8ff" fill-opacity=".35" stroke="#5ac8ff"/><path d="M39 25l4-3v6z" fill="#5ac8ff" fill-opacity=".35" stroke="#5ac8ff"/><path d="M7 31h34c0 4.5-7 7.5-17 7.5S7 35.5 7 31z" ' + _D + '/><path d="M10 28.5c3 1 5-.5 7 .5s4 1 6 0 4 .5 6 0 5 1 8-.5" stroke="#6aff7a" stroke-width="2.6"/>'),
  suppe: _I('#ffd23a', '<path d="M17 6c-2 3 2 4 0 7M24 4c-2 3 2 4 0 7M31 6c-2 3 2 4 0 7" stroke-width="2.4" opacity=".75"/><path d="M5 20h38c0 11-8 19-19 19S5 31 5 20z" ' + _D + '/><path d="M9 20c5 2.5 25 2.5 30 0" stroke="#ff9a4a"/><path d="M17 24.5c2-1.6 5-1.6 7 0-2 1.6-5 1.6-7 0zM24 24.5l2.5-2v4z" fill="#5ac8ff" fill-opacity=".5" stroke="#5ac8ff" stroke-width="2"/><circle cx="31" cy="26" r="1.6" fill="#6aff7a" stroke="#6aff7a"/><path d="M16 39h16v4H16z" ' + _D + '/>'),
  grill: _I('#ff6a3a', '<path d="M4 30L44 12" stroke="#c8a070" stroke-width="3"/><path d="M14 25c5-8 14-10 21-7 1.6.7 3 1.8 4 3.2-1 2-2.6 3.8-4.6 5-7.4 4.3-15.4 3-20.4-1.2z" ' + _D + '/><path d="M14 25l-6-3.5.6 9z" ' + _D + '/><path d="M21 21.5l3 4.6M26 19.6l3 4.6M31 18.4l2.6 4" stroke-width="2.2"/><circle cx="35" cy="20.6" r="1.1" fill="currentColor"/><path d="M14 44c-3-3-1-6 1-8 0 2 1.5 3 2.5 3 0-3 2-5 4-6.5-.5 3 3 4.5 3 8 0 2-1.5 3.5-3 3.5M28 44c-2-2-1-4.5.5-6 .3 1.6 1.3 2 2 2 .3-1.7 1.6-3 3-4-.2 2.2 2 3.2 2 5.6 0 1.4-1 2.4-2.2 2.4" stroke="#ffb03a" stroke-width="2.4"/>'),
  sushi: _I('#ff7a9a', '<ellipse cx="24" cy="36" rx="20" ry="6" stroke="#c8cee0" fill="#c8cee0" fill-opacity=".15"/><circle cx="14" cy="22" r="7.5" stroke="#3a4a3a" fill="#ffffff" fill-opacity=".85" style="stroke:#e8f0f8"/><circle cx="14" cy="22" r="7.5" stroke="#6aff7a" stroke-width="2.6"/><circle cx="14" cy="22" r="3" fill="currentColor" fill-opacity=".9"/><path d="M24 31c0-5 4-7.5 9-7.5s10 2.5 10 7.5z" fill="#fff" fill-opacity=".8" stroke="#e8f0f8" stroke-width="2.4"/><path d="M24 26c3-4.5 8-6 13-5 3 .6 5 2.2 6 4.4-6 2-13 2.2-19 .6z" ' + _D + '/><path d="M30 22.5l2 3.2M35 21.6l1.6 3.2" stroke-width="2"/><path d="M33 8L22 17M38 9L26 18" stroke="#c8a070" stroke-width="2.4"/>'),
  festmahl: _I('#c87aff', '<path d="M4 38h40" stroke-width="3.4"/><path d="M8 38a16 16 0 0 1 32 0z" ' + _D + '/><circle cx="24" cy="18.5" r="2.8" ' + _D + '/><path d="M14 31a10 10 0 0 1 6-7" stroke-width="2.4" opacity=".8"/><path d="M8 9l1 2.4L11.5 12 9 13l-1 2.4L7 13l-2.5-1L7 11.4zM40 6l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="#ffd23a" stroke="#ffd23a" stroke-width="1.4"/>'),
  goetter: _I('#ffe066', '<path d="M24 3v4M10 8l2.6 3M38 8l-2.6 3M4 19h4M40 19h4" stroke-width="2.4" opacity=".8"/><path d="M15 22l2-9 4.5 5L24 10l2.5 8 4.5-5 2 9z" ' + _D + '/><path d="M3 30h42c-1.5 7.5-10 12-21 12S4.5 37.5 3 30z" ' + _D + '/><path d="M15 33c3-3 8-4 12-2.4 1.4.6 2.6 1.4 3.4 2.6-.9 1.3-2 2.3-3.4 2.9-4 1.6-9 .6-12-3.1z" fill="#ff66d9" fill-opacity=".45" stroke="#ff66d9" stroke-width="2.2"/><path d="M15 33l-4-2.4v4.8z" fill="#ff66d9" fill-opacity=".45" stroke="#ff66d9" stroke-width="2.2"/><circle cx="27.5" cy="32.6" r=".9" fill="#ff66d9" stroke="none"/>'),
};
function dishIcon(id) { return DISH_ICONS[id] || ICONS.pot; }

const Features = {
  otterT: 0, petIcons: {}, aqFish: [], lastFlash: 0, exSel: {},

  init() {
    setInterval(() => this.tick(0.25), 250);
    setTimeout(() => { if (loginReady(S) && !UI.modal && !VISIT) UI.open('login'); }, 4500);
    // Auswahl-Felder nach der Wahl freigeben, damit sich das Fenster weiter live aktualisiert
    document.addEventListener('change', e => {
      const t = e.target; if (!t || !t.id || !t.id.startsWith('ex-sel-')) return;
      this.exSel[t.id.slice(7)] = t.value; t.blur(); if (UI.modal) UI.renderModal(true);
    });
  },
  tick(dt) {
    if (!S) return;
    ensureMarket(S); ensureOrders(S);
    // Otter fängt selbst Fische
    if (!VISIT && petOn(S, 'otter') && S.pets.otter !== undefined) {
      this.otterT += dt;
      if (this.otterT >= petOtterTime(S.pets.otter) / (1 + 0.35 * petStage(S, 'otter'))) { this.otterT = 0; this.otterCatch(); }
    }
    // fertige Expeditionen melden
    S.exped.forEach(X => { if (X.end <= Date.now() && !X.told) { X.told = true; UI.toast(ICONS.compass, 'Expedition zurück!', AREAS[X.a].fishers[X.i].name + ' ist von „' + EXPEDITIONS.find(e => e.id === X.e).name + '“ zurück – Beute abholen!', '#ffb03a'); } });
    // Gericht abgelaufen
    if (S.dishes) for (const id in S.dishes) if (S.dishes[id] <= Date.now()) { delete S.dishes[id]; xbInvalidate(); const D = DISHES.find(x => x.id === id); if (D) UI.toast(dishIcon(id), D.name + ' ist aufgegessen', 'Die Wirkung ist vorbei – in der Küche nachkochen', '#ffb03a'); }
    this.renderChip();
  },
  otterCatch() {
    const a = S.currentArea, n = petStage(S, 'otter') >= 3 ? 2 : 1, f = rollFish(a, areaLuck(S, a)), vr = rollVariant(), res = addFish(S, f, n, vr), drops = rollItems(S, a, 1);
    const P = PET_POS[Math.max(0, S.petsOn.indexOf('otter'))] || PET_POS[0], p = { x: PLAYER_POS.x + P[0], y: PLAYER_POS.y + P[1] };
    onCatch(f, n, res, p, { x: p.x + 40, y: p.y - 60 }, false, false, { drops, vr });
  },
  badges() {
    const now = Date.now();
    return {
      expedition: S.exped.filter(X => X.end <= now).length,
      login: loginReady(S) ? 1 : 0,
      orders: S.orders.filter(o => o && !o.wait && (S.inventory[o.fish] || 0) >= o.n).length,
      skills: Math.max(0, skillPoints(S) - skillSpent(S)) > 0 ? 1 : 0,
    };
  },

  // ---------------- Wetter-Anzeige oben links ----------------
  renderChip() {
    let el = document.getElementById('weather-chip');
    if (!el) { el = document.createElement('div'); el.id = 'weather-chip'; el.dataset.act = 'f_weatherInfo'; document.getElementById('ui').insertBefore(el, document.getElementById('modal-root')); }
    const now = Date.now(), w = weatherAt(now), D = daytimeNow(now), a = viewArea();
    const night = D.id === 'night';
    const h = '<i class="wc-ic">' + ICONS['w_' + w.W.icon] + '</i><div><div class="wc-top"><b>' + weatherName(w.W, a) + '</b> · <span class="wc-day ' + D.id + '">' + (night ? ICONS.moon : '') + D.name + '</span></div>' +
      '<div class="wc-sub">' + w.W.text + (D.eff && Object.keys(D.eff).length ? ' · ' + D.text : '') + '</div><div class="wc-time">Wetterwechsel in ' + fmtClock((w.end - now) / 1000) + '</div></div>' +
      (this.chipOpen ? '<div class="wc-fc">' + this.forecastHtml() + '</div>' : '');
    if (h !== this._chip) { el.innerHTML = h; this._chip = h; }
    el.style.display = VISIT ? 'none' : '';
  },
  forecastHtml() {
    let h = '<div class="wc-fc-t">Vorhersage</div>';
    for (let k = 1; k <= 5; k++) { const w = weatherAt(Date.now() + k * WEATHER_SLOT); h += '<div class="wc-fc-r"><span>' + new Date(w.start).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + '</span><i>' + ICONS['w_' + w.W.icon] + '</i><b>' + weatherName(w.W, viewArea()) + '</b></div>'; }
    h += X2.forecastHtml();
    return h + '<div class="wc-fc-t">Tageszeiten (1 Tag = 24 Min.)</div>' + DAYTIME.map(d => '<div class="wc-fc-r"><b>' + d.name + '</b><span>' + d.text + '</span></div>').join('');
  },

  // ---------------- Himmel / Wetter auf dem Canvas ----------------
  drawSky(ctx, t) {
    if (S.settings.weatherFx === false || potato()) return;   // nur die Optik – die Boni gelten weiter
    const now = Date.now(), p = dayPhase(now), W = weatherAt(now).W, theme = AREAS[viewArea()].theme;
    // ganzer sichtbarer Bereich (auch Ultrawide 32:9, z. B. 5120×1440) statt nur der 1600×900-Spielfläche
    const X0 = Math.min(0, view.vx0 || 0) - 4, X1 = Math.max(1600, view.vx1 || 1600) + 4, Y0 = Math.min(0, view.vy0 || 0) - 4, Y1 = Math.max(900, view.vy1 || 900) + 4;
    const VW = X1 - X0, VH = Y1 - Y0, wk = VW / 1600, full = () => ctx.fillRect(X0, Y0, VW, VH);
    const ramp = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a)));
    const night = Math.max(ramp(p, 0.66, 0.72) * (1 - ramp(p, 0.96, 1)), 1 - ramp(p, 0, 0.05)) * 0.85;
    const dusk = ramp(p, 0.5, 0.6) * (1 - ramp(p, 0.68, 0.74));
    const dawn = (1 - ramp(p, 0.04, 0.18)) * (1 - night);
    ctx.save();
    // Wolkenschatten
    if (W.id === 'cloud' || W.id === 'rain' || W.id === 'storm') {
      ctx.fillStyle = 'rgba(0,10,30,' + (W.id === 'cloud' ? 0.07 : 0.12) + ')'; full();
      ctx.globalAlpha = 0.08; ctx.fillStyle = '#001';
      const nc = Math.ceil(4 * wk), span = VW + 600;
      for (let i = 0; i < nc; i++) { const x = X0 - 300 + ((t * 18 + i * 470 + hash01(i) * 300) % span), y = Y0 + 140 + (i % 4) * (VH - 160) / 4; ell(ctx, x, y, 260, 90); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
    // Sonnenstrahlen (fächern von oben links über die ganze Breite)
    if (W.id === 'sun' && night < 0.3) {
      ctx.globalCompositeOperation = 'lighter';
      const ox = X0 - 40, oy = Y0 - 40, L = Math.hypot(VW, VH) * 1.3;
      const amin = Math.atan2(VH, VW) * 0.45, amax = 0.85, nr = Math.max(5, Math.round(5 * Math.sqrt(wk)));
      for (let i = 0; i < nr; i++) { const a = amin + (amax - amin) * (i + 0.5) / nr + Math.sin(t * 0.3 + i) * 0.02; ctx.fillStyle = 'rgba(255,240,180,' + (0.05 * (1 - night)) + ')';
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + Math.cos(a) * L, oy + Math.sin(a) * L); ctx.lineTo(ox + Math.cos(a + 0.05) * L, oy + Math.sin(a + 0.05) * L); ctx.closePath(); ctx.fill(); }
      ctx.globalCompositeOperation = 'source-over';
    }
    // Tageszeit-Tönung
    if (dawn > 0.01) { ctx.fillStyle = 'rgba(255,170,150,' + (0.1 * dawn) + ')'; full(); }
    if (dusk > 0.01) { const g = ctx.createLinearGradient(0, Y0, 0, Y1); g.addColorStop(0, 'rgba(255,120,60,' + (0.22 * dusk) + ')'); g.addColorStop(1, 'rgba(140,60,160,' + (0.14 * dusk) + ')'); ctx.fillStyle = g; full(); }
    if (night > 0.01) {
      const g = ctx.createRadialGradient(PLAYER_POS.x, PLAYER_POS.y - 60, 80, POND.x, POND.y, Math.max(950, Math.hypot(VW, VH) * 0.55));
      g.addColorStop(0, 'rgba(10,20,60,' + (0.18 * night) + ')'); g.addColorStop(1, 'rgba(5,10,40,' + (0.55 * night) + ')');
      ctx.fillStyle = g; full();
      // Sterne & Glühwürmchen
      const ns = Math.ceil(40 * wk), nf = Math.ceil(14 * wk);
      for (let i = 0; i < ns; i++) { const r = hash01(i * 7.3), r2 = hash01(i * 3.1 + 9), tw = 0.5 + 0.5 * Math.sin(t * 2 + i); ctx.globalAlpha = night * tw * 0.8; ctx.fillStyle = '#fff'; circ(ctx, X0 + r * VW, Y0 + r2 * 160 + 6, 1.4); ctx.fill(); }
      for (let i = 0; i < nf; i++) { const x = X0 + hash01(i) * VW + Math.sin(t * 0.4 + i) * 40, y = 300 + hash01(i + 50) * (Y1 - 380) + Math.cos(t * 0.6 + i) * 25; ctx.globalAlpha = night * (0.4 + 0.6 * Math.abs(Math.sin(t * 1.5 + i))); ctx.fillStyle = theme === 'volcano' ? '#ffb03a' : theme === 'crystal' ? '#c87aff' : theme === 'sky' ? '#fff3a0' : theme === 'void' ? '#ff9af8' : theme === 'desert' ? '#ffd23a' : '#d8ff7a'; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 8; circ(ctx, x, y, 2.4); ctx.fill(); }
      ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    }
    // Niederschlag
    if (W.id === 'rain' || W.id === 'storm') {
      const n = Math.ceil((W.id === 'storm' ? 220 : 130) * wk * (VH / 900)), snow = theme === 'mountain' || theme === 'sky', ash = theme === 'volcano' || theme === 'desert', star = theme === 'moon' || theme === 'crystal' || theme === 'void';
      ctx.strokeStyle = theme === 'desert' ? 'rgba(220,180,110,0.65)' : theme === 'void' ? 'rgba(230,180,255,0.8)' : ash ? 'rgba(90,80,80,0.6)' : star ? 'rgba(200,220,255,0.75)' : 'rgba(200,225,255,0.55)'; ctx.fillStyle = snow ? 'rgba(255,255,255,0.85)' : ctx.strokeStyle; ctx.lineWidth = star ? 2 : 1.6;
      const fall = VH + 100;
      for (let i = 0; i < n; i++) {
        const sp = snow || ash ? 70 : star ? 900 : 1100, sx = X0 - 100 + hash01(i * 1.7) * (VW + 300), ph = hash01(i * 4.3);
        const y = Y0 - 50 + ((t * sp + ph * fall) % fall), x = sx + (snow || ash ? Math.sin(t + i) * 20 : -(y - Y0) * 0.25);
        if (snow || ash) { circ(ctx, x, y, snow ? 2.6 : 2); ctx.fill(); }
        else { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - (star ? 22 : 6), y + (star ? 30 : 18)); ctx.stroke(); }
      }
      if (W.id === 'storm') {   // Blitze
        const sec = Math.floor(t * 2), r = hash01(sec * 13.7);
        if (r > 0.94) { const k = (t * 2) % 1; if (k < 0.25) { ctx.fillStyle = 'rgba(255,255,255,' + (0.35 * (1 - k * 4)) + ')'; full(); } }
      }
    }
    if (W.id === 'fog') {
      const nf = Math.ceil(7 * wk), span = VW + 600;
      for (let i = 0; i < nf; i++) { const x = X0 - 300 + ((t * (12 + (i % 7) * 3) + i * 300) % span), y = Y0 + 260 + (i % 7) * (VH - 300) / 7; const g = ctx.createRadialGradient(x, y, 10, x, y, 320); g.addColorStop(0, 'rgba(235,240,245,0.32)'); g.addColorStop(1, 'rgba(235,240,245,0)'); ctx.fillStyle = g; ctx.fillRect(x - 320, y - 320, 640, 640); }
      ctx.fillStyle = 'rgba(220,228,235,0.12)'; full();
    }
    ctx.restore();
  },

  // ---------------- Begleiter zeichnen ----------------
  drawPet(ctx, x, y, t, id, sc) {
    id = id || S.pet; if (!id) return;
    sc = sc || 1;
    const P = PETS.find(p => p.id === id); if (!P) return;
    const bob = Math.sin(t * 3) * 2;
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    shadow(ctx, 0, 4, 26, 7);
    ctx.translate(0, bob);
    if (id === 'otter') {
      ctx.beginPath(); ctx.moveTo(14, -6); ctx.quadraticCurveTo(36, -2, 34, 10); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = '#7a4a2a'; ctx.stroke();
      ell(ctx, 0, -14, 16, 18); fs(ctx, '#8a5a3a', 3);
      ell(ctx, 0, -8, 10, 11); ctx.fillStyle = '#d8b088'; ctx.fill();
      circ(ctx, 0, -36, 13); fs(ctx, '#8a5a3a', 3);
      circ(ctx, -10, -46, 4); fs(ctx, '#7a4a2a', 2); circ(ctx, 10, -46, 4); fs(ctx, '#7a4a2a', 2);
      ell(ctx, 0, -31, 8, 6); ctx.fillStyle = '#d8b088'; ctx.fill();
      ctx.fillStyle = '#1a1010'; circ(ctx, -5, -38, 2.2); ctx.fill(); circ(ctx, 5, -38, 2.2); ctx.fill(); circ(ctx, 0, -32, 2.4); ctx.fill();
      ctx.strokeStyle = '#1a1010'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-4, -31); ctx.lineTo(-14, -33); ctx.moveTo(4, -31); ctx.lineTo(14, -33); ctx.stroke();
    } else if (id === 'cat') {
      ctx.beginPath(); ctx.moveTo(12, -2); ctx.quadraticCurveTo(34, -6 + Math.sin(t * 2) * 6, 26, -28); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = P.color; ctx.stroke();
      ell(ctx, 0, -12, 15, 16); fs(ctx, P.color, 3);
      circ(ctx, 0, -34, 13); fs(ctx, P.color, 3);
      [[-1, 1], [1, 1]].forEach(([d]) => { ctx.beginPath(); ctx.moveTo(d * 4, -45); ctx.lineTo(d * 12, -54); ctx.lineTo(d * 13, -40); ctx.closePath(); fs(ctx, P.color, 2.5); });
      ctx.fillStyle = '#ffe0c0'; ell(ctx, 0, -9, 8, 10); ctx.fill();
      ctx.fillStyle = '#2a6a2a'; ell(ctx, -5, -36, 2.2, 3); ctx.fill(); ell(ctx, 5, -36, 2.2, 3); ctx.fill();
      ctx.fillStyle = '#ff7a9a'; circ(ctx, 0, -30, 1.8); ctx.fill();
    } else if (id === 'pelican') {
      ell(ctx, 0, -18, 16, 20); fs(ctx, '#f4f4f4', 3);
      ctx.beginPath(); ctx.moveTo(-4, -30); ctx.lineTo(-4, -44); ctx.lineWidth = 9; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#f4f4f4'; ctx.stroke();
      circ(ctx, -4, -50, 9); fs(ctx, '#f4f4f4', 3);
      ctx.beginPath(); ctx.moveTo(-10, -50); ctx.lineTo(-40, -46); ctx.quadraticCurveTo(-30, -34, -10, -42); ctx.closePath(); fs(ctx, '#ffb03a', 2.5);
      ctx.fillStyle = '#1a1010'; circ(ctx, -6, -52, 1.8); ctx.fill();
      ell(ctx, 8, -18, 8, 13, 0.3); ctx.fillStyle = '#d0d0d8'; ctx.fill();
      ctx.strokeStyle = '#ffb03a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(-4, 4); ctx.moveTo(4, 0); ctx.lineTo(4, 4); ctx.stroke();
    } else if (id === 'gull') {
      const fl = Math.sin(t * 6) * 6;
      ell(ctx, 0, -16, 15, 11); fs(ctx, '#ffffff', 3);
      ctx.beginPath(); ctx.moveTo(-2, -20); ctx.quadraticCurveTo(14, -34 - fl, 24, -22); ctx.quadraticCurveTo(12, -18, -2, -14); ctx.closePath(); fs(ctx, '#a8b0c0', 2.5);
      circ(ctx, -12, -26, 8); fs(ctx, '#ffffff', 3);
      ctx.beginPath(); ctx.moveTo(-19, -26); ctx.lineTo(-28, -24); ctx.lineTo(-19, -22); ctx.closePath(); fs(ctx, '#ffd23a', 2);
      ctx.fillStyle = '#1a1010'; circ(ctx, -14, -28, 1.6); ctx.fill();
      ctx.strokeStyle = '#ff9a4a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-3, -6); ctx.lineTo(-3, 2); ctx.moveTo(3, -6); ctx.lineTo(3, 2); ctx.stroke();
    } else if (id === 'turtle') {
      ell(ctx, -22, -8, 8, 6); fs(ctx, '#8ad88a', 2.5);
      ctx.fillStyle = '#1a1010'; circ(ctx, -25, -10, 1.6); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0, -6, 22, 18, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#3a8a4a', 3);
      ctx.strokeStyle = '#2a5a2a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-8, -6); ctx.lineTo(-4, -20); ctx.lineTo(6, -20); ctx.lineTo(9, -6); ctx.moveTo(-4, -20); ctx.lineTo(-14, -14); ctx.moveTo(6, -20); ctx.lineTo(16, -14); ctx.stroke();
      [[-14, 0], [12, 0]].forEach(([dx]) => { ell(ctx, dx, -2, 6, 4); fs(ctx, '#8ad88a', 2); });
    }
    ctx.restore();
  },
  petIcon(id, size) {
    const k = id + size; if (this.petIcons[k]) return this.petIcons[k];
    const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d');
    const sc = size / 80; x.save(); x.scale(1, 1); this.drawPet(x, size / 2, size * 0.86, 0, id, sc * 1.1); x.restore();
    return (this.petIcons[k] = c.toDataURL());
  },

  // ---------------- Fenster ----------------
  rewardHtml(r) { return '<span class="rw"><i class="ic">' + ICONS.coin + '</i>' + fmt(r.coins) + '</span>' + UI.itemRewardHtml(r.items || {}) + (r.crystals ? '<span class="rw cr-txt"><i class="ic">' + ICONS.crystal + '</i>' + r.crystals + '</span>' : ''); },
  panels: {
    expedition() {
      const slots = expedSlots(S), now = Date.now();
      let body = '<div class="inv-head"><div>Schicke Fischer auf Reisen – sie fischen in der Zeit nicht, bringen aber Coins, Items und seltene Fische mit. <b>' + S.exped.length + '/' + slots + '</b> Plätze belegt.</div></div>';
      if (S.exped.length) {
        body += '<div class="section-title">Unterwegs</div><div class="list">' + S.exped.map((X, k) => {
          const E = EXPEDITIONS.find(e => e.id === X.e), F = AREAS[X.a].fishers[X.i], pc = Math.min(1, (now - X.start) / (X.end - X.start)), done = X.end <= now;
          return '<div class="row ex-row' + (done ? ' done' : '') + '"><img class="lb-av" src="' + charIcon(fisherLook(X.a, X.i, S.fishers[X.a][X.i].gear), 60) + '"><div class="grow"><div class="name">' + F.name + ' <span class="sub">· ' + E.name + '</span></div>' +
            '<div class="bar"><div style="width:' + (pc * 100) + '%"></div><span>' + (done ? 'Zurück!' : fmtDur((X.end - now) / 1000)) + '</span></div></div>' +
            (done ? '<button class="btn gold" data-act="f_exClaim" data-k="' + k + '">Beute abholen</button>' : '') + '</div>';
        }).join('') + '</div>';
      }
      const avail = []; for (let a = 0; a < S.unlockedAreas; a++) S.fishers[a].forEach((fs, i) => { if (fs.hired && !fisherAway(S, a, i)) avail.push({ a, i, name: AREAS[a].fishers[i].name, rate: fisherCoinRate(S, a, i) }); });
      avail.sort((x, y) => y.rate - x.rate);
      body += '<div class="section-title">Ziele</div><div class="ex-grid">' + EXPEDITIONS.map(E => {
        const locked = S.unlockedAreas <= E.needArea;
        return '<div class="ex-card' + (locked ? ' locked' : '') + '"><div class="name">' + E.name + '</div><div class="sub">' + E.desc + '</div><div class="ex-meta">' + ICONS.clock + fmtDur(E.time) + ' · ~' + E.rolls + ' Item-Würfe · ' + E.fishRolls + ' Glücksfische' + (E.crystals ? ' · Kristalle' : '') + '</div>' +
          (locked ? '<div class="sub">' + ICONS.lock + ' ab ' + AREAS[E.needArea].name + '</div>' :
            '<select id="ex-sel-' + E.id + '" class="keepf">' + (avail.length ? avail.map(f => '<option value="' + f.a + ':' + f.i + '"' + (Features.exSel[E.id] === f.a + ':' + f.i ? ' selected' : '') + '>' + f.name + ' (' + AREAS[f.a].name + ') · ~' + fmt(f.rate * E.time * E.coins) + ' Coins</option>').join('') : '<option value="">Kein freier Fischer</option>') + '</select>' +
            '<button class="btn green ' + (avail.length && S.exped.length < slots ? '' : 'disabled') + '" data-act="f_exStart" data-e="' + E.id + '">Losschicken</button>') + '</div>';
      }).join('') + '</div>';
      return { title: 'Expeditionen', body };
    },
    pets() {
      const slots = petSlots(S), nx = petSlotNext(S), on = S.petsOn.length;
      let body = '<div class="inv-head"><div>Begleiter sitzen neben dir am Teich und helfen dir. Gekaufte Begleiter, ihre Stufen und deine Plätze bleiben auch nach Prestige.</div><div class="sub">Aktiv: <b>' + on + '/' + slots + '</b></div></div>';
      // Upgrade: weitere Begleiter-Plätze
      body += '<div class="pslot-box"><div class="pslot-left"><div class="pslot-title">' + ICONS.paw + ' Begleiter-Plätze</div><div class="pslot-pips">' + [0, 1, 2, 3, 4].map(k => '<i class="' + (k < slots ? (k < on ? 'on' : 'free') : 'lock') + '">' + (k < slots ? (k < on ? ICONS.paw : '') : ICONS.lock) + '</i>').join('') + '</div></div>';
      if (nx) {
        const lockA = S.unlockedAreas <= nx.needArea, ok = canBuyPetSlot(S);
        body += '<div class="pslot-cost"><div class="sub">Platz ' + (slots + 1) + ' freischalten:</div><div class="pslot-req">' +
          '<span class="' + (S.coins >= nx.coins ? 'ok' : 'bad') + '"><i class="ic">' + ICONS.coin + '</i>' + fmt(nx.coins) + '</span>' +
          Object.keys(nx.items).map(id => '<span class="' + ((S.items[id] || 0) >= nx.items[id] ? 'ok' : 'bad') + '"><img src="' + itemIcon(id, 28) + '">' + fmt(nx.items[id]) + '× ' + ITEMS[id].name + ' <small>(' + fmt(S.items[id] || 0) + ')</small></span>').join('') +
          '</div>' + (lockA ? '<div class="sub warn">' + ICONS.lock + ' ab ' + AREAS[nx.needArea].name + '</div>' : '') + '</div>' +
          '<button class="btn gold ' + (ok ? '' : 'disabled') + '" data-act="f_petSlot">Freischalten</button>';
      } else body += '<div class="pslot-cost"><b class="ok">Alle 5 Plätze freigeschaltet!</b></div>';
      body += '</div><div class="pet-grid">';
      PETS.forEach(P => {
        const own = S.pets[P.id] !== undefined, l = own ? S.pets[P.id] : 0, active = petOn(S, P.id), locked = S.unlockedAreas <= P.needArea;
        body += '<div class="pet-card' + (active ? ' active' : '') + (locked ? ' locked' : '') + '"><img src="' + Features.petIcon(P.id, 96) + '"><div class="name">' + P.name + (own ? ' <span class="lvl">Lv ' + l + '/' + PET_MAX + '</span>' : '') + '</div><div class="sub">' + P.desc + '</div>' +
          '<div class="eff">' + P.eff(l) + (own && l < PET_MAX ? ' <span class="next">→ ' + P.eff(l + 1) + '</span>' : '') + '</div>' +
          (locked ? '<div class="sub">' + ICONS.lock + ' ab ' + AREAS[P.needArea].name + '</div>' :
            !own ? '<button class="btn green ' + (S.coins >= P.cost ? '' : 'disabled') + '" data-act="f_petBuy" data-id="' + P.id + '">Kaufen · ' + fmt(P.cost) + '</button>' :
            '<div class="btnrow">' + (active ? '<button class="btn grey small pet-on-btn" data-act="f_petSet" data-id="' + P.id + '">✔ Aktiv</button>' : '<button class="btn blue small" data-act="f_petSet" data-id="' + P.id + '" title="' + (on >= slots ? 'Plätze voll – ersetzt den zuerst aktivierten Begleiter' : '') + '">' + (on >= slots ? 'Tauschen' : 'Aktivieren') + '</button>') +
            (l < PET_MAX ? '<button class="btn green small ' + (S.coins >= petLevelCost(P, l) ? '' : 'disabled') + '" data-act="f_petLvl" data-id="' + P.id + '">Stufe ↑ · ' + fmt(petLevelCost(P, l)) + '</button>' : '<span class="maxed">MAX</span>') + '</div>') + '</div>';
      });
      return { title: 'Begleiter', body: body + '</div>' };
    },
    login() {
      const ready = loginReady(S), cur = S.login.n % LOGIN_DAYS;
      let body = '<div class="inv-head"><div>Jeden Tag eine Belohnung abholen. Tag 7, 14, 21 und 28 sind besonders groß. Verpasste Tage setzen den Kalender nicht zurück.</div><div class="sub">Serie: <b>' + (S.login.streak || 0) + '</b> Tage in Folge · insgesamt ' + S.stats.loginClaims + '</div></div><div class="login-grid">';
      for (let d = 1; d <= LOGIN_DAYS; d++) {
        const r = loginReward(S, d), done = d <= cur, next = d === cur + 1;
        body += '<div class="lg-day' + (done ? ' done' : '') + (next ? (ready ? ' next ready' : ' next') : '') + (d % 7 === 0 ? ' big' : '') + '"><b>Tag ' + d + '</b><div class="lg-rw">' + Features.rewardHtml(r) + '</div>' + (done ? '<span class="lg-ok">✔</span>' : '') + '</div>';
      }
      body += '</div><div class="pr-go">' + (ready ? '<button class="btn gold big" data-act="f_login">Tag ' + (cur + 1) + ' abholen</button>' : '<button class="btn grey big disabled">Morgen wieder – bis dann!</button>') + '</div>';
      return { title: 'Login-Bonus', body };
    },
    trophy() {
      const n = trophySlots(S);
      let body = '<canvas id="aq-canvas" width="960" height="250"></canvas>';
      body += '<div class="inv-head"><div>Stelle deine besten Fische aus. Jeder ausgestellte Fisch gibt dauerhaft <b>Glück</b> (je seltener, desto mehr; Golden ×1,5, Regenbogen ×2,5). Ausstellen nimmt 1 Fisch aus dem Inventar, Entfernen gibt ihn zurück.</div><div class="aq-total">' + ICONS.clover + ' +' + (trophyLuck(S) * 100).toFixed(1).replace('.', ',') + '% Glück</div></div>';
      body += '<div class="aq-slots">';
      for (let k = 0; k < 9; k++) {
        const key = S.trophies[k], locked = k >= n;
        if (locked) { body += '<div class="aq-slot locked">' + ICONS.lock + '<span class="sub">' + (k < 8 ? 'Mehr Gebiete' : 'Prestige') + '</span></div>'; continue; }
        if (key) { const pk = parseKey(key); body += '<div class="aq-slot full ' + (pk.v ? 'v' + pk.v : '') + '" style="--rc:' + RARITIES[pk.f.r].color + '"><img src="' + fishIcon(pk.f, 64, false, pk.v) + '"><span class="name">' + (pk.v ? VARIANTS[pk.v].name + ' ' : '') + pk.f.name + '</span><span class="sub">+' + (trophyBonus(pk.f, pk.v) * 100).toFixed(1).replace('.', ',') + '% Glück</span><button class="btn tiny grey" data-act="f_aqRemove" data-k="' + k + '">Entfernen</button></div>'; }
        else body += '<div class="aq-slot empty ' + (Features.aqPick === k ? 'picking' : '') + '" data-act="f_aqPick" data-k="' + k + '">+<span class="sub">Fisch ausstellen</span></div>';
      }
      body += '</div>';
      if (Features.aqPick !== undefined && Features.aqPick !== null && !S.trophies[Features.aqPick]) {
        const keys = Object.keys(S.inventory).filter(k => S.inventory[k] > 0 && parseKey(k).f).sort((a, b) => { const A = parseKey(a), B = parseKey(b); return trophyBonus(B.f, B.v) - trophyBonus(A.f, A.v); }).slice(0, 80);
        body += '<div class="section-title">Welchen Fisch ausstellen? (Platz ' + (Features.aqPick + 1) + ')</div><div class="td-pick">' + (keys.length ? keys.map(k => { const pk = parseKey(k); return '<button class="td-item" data-act="f_aqPlace" data-key="' + k + '"><img src="' + fishIcon(pk.f, 40, false, pk.v) + '"><span class="ti-n">' + fmt(S.inventory[k]) + '</span><span class="ti-name" style="color:' + (pk.v === 1 ? '#ffd23a' : pk.v === 2 ? '#ff9ae8' : RARITIES[pk.f.r].color) + '">' + (pk.v ? VARIANTS[pk.v].name + ' ' : '') + pk.f.name + '</span><span class="ti-b">+' + (trophyBonus(pk.f, pk.v) * 100).toFixed(1).replace('.', ',') + '%</span></button>'; }).join('') : '<div class="empty">Keine Fische im Inventar</div>') + '</div>';
      }
      return { title: 'Aquarium', body };
    },
    skills() {
      const P = levelProgress(S), pts = skillPoints(S), free = pts - skillSpent(S);
      let body = '<div class="sk-head"><div class="sk-lvl"><b>' + P.l + '</b><span>Level</span></div><div class="grow"><div class="name">Angler-Level ' + P.l + (P.l >= SKILL_MAX_LEVEL ? ' (Max)' : '') + '</div><div class="bar"><div style="width:' + (P.l >= SKILL_MAX_LEVEL ? 100 : P.x / P.need * 100) + '%"></div><span>' + fmt(P.x) + ' / ' + fmt(P.need) + ' EP</span></div>' +
        '<div class="sub">EP gibt es vor allem fürs selbst Angeln (seltene & perfekte Fänge zählen mehr), ein bisschen auch durch Fischer. Jedes Level = 1 Punkt, Prestige = +5 Punkte.</div></div>' +
        '<div class="sk-pts"><b>' + free + '</b><span>freie Punkte</span><button class="btn tiny grey" data-act="f_skReset">Zurücksetzen</button></div></div><div class="sk-tree">';
      SKILL_BRANCHES.forEach(B => {
        body += '<div class="sk-branch" style="--bc:' + B.color + '"><div class="sk-bname">' + B.name + '</div>';
        B.skills.forEach(K => {
          const l = S.skills[K.id] || 0, un = skillUnlocked(S, K), can = un && l < K.max && free > 0;
          body += (K.idx ? '<div class="sk-link' + (un ? ' on' : '') + '"></div>' : '') + '<div class="sk-node' + (un ? '' : ' locked') + (l >= K.max ? ' max' : '') + '"><div class="name">' + K.name + '</div><div class="upg-pips">' + Array.from({ length: K.max }, (_, k) => '<i class="' + (k < l ? 'on' : '') + '"></i>').join('') + '</div>' +
            '<div class="sub">' + (l ? K.text(l) : K.text(1).replace(/^([+−])/, '$1') + ' pro Stufe') + '</div>' + (un ? (l < K.max ? '<button class="btn tiny ' + (can ? 'green' : 'grey disabled') + '" data-act="f_skBuy" data-id="' + K.id + '">+1</button>' : '<span class="maxed">MAX</span>') : '<span class="sub">' + ICONS.lock + ' Vorgänger Stufe 2</span>') + '</div>';
        });
        body += '</div>';
      });
      return { title: 'Fähigkeiten', body: body + '</div>' };
    },
    market() {
      const M = ensureMarket(S);
      const mid = new Date(); mid.setHours(24, 0, 0, 0);
      let body = '<div class="inv-head"><div>Heute besonders gefragt – diese Fische bringen beim Verkauf deutlich mehr (auch Golden/Regenbogen). Neue Nachfrage in <b>' + fmtDur((mid - Date.now()) / 1000) + '</b>.</div></div><div class="list">';
      M.demand.forEach(q => {
        const f = FISH[q.id], keys = Object.keys(S.inventory).filter(k => k.split('@')[0] === q.id && !S.locked[k]), have = keys.reduce((t, k) => t + S.inventory[k], 0), val = keys.reduce((t, k) => t + keyValue(S, k) * S.inventory[k], 0);
        body += '<div class="row mk-row"><img class="fi-big" src="' + fishIcon(f, 64, !S.caught[f.id]) + '"><div class="grow"><div class="name">' + (S.caught[f.id] ? f.name : '???') + ' <span class="mk-mult">×' + String(q.m).replace('.', ',') + '</span></div><div class="sub">' + RARITIES[f.r].name + ' · ' + AREAS[f.area].name + ' · Stück ' + fmt(fishValue(S, f, 0) * q.m) + ' Coins</div></div>' +
          '<div class="mk-have">' + fmt(have) + ' im Inventar</div><button class="btn gold ' + (have ? '' : 'disabled') + '" data-act="f_mkSell" data-id="' + q.id + '">Alle verkaufen' + (have ? ' · ' + fmt(val) : '') + '</button></div>';
      });
      return { title: 'Fischmarkt', body: body + '</div><div class="hint">Gesperrte Fische (Schloss im Inventar) werden nicht verkauft.</div>' };
    },
    orders() {
      ensureOrders(S);
      let body = '<div class="inv-head"><div>Kunden möchten bestimmte Fische und zahlen gut dafür – mehr als der Marktpreis, plus ein Item. Nach jeder Lieferung kommt nach ' + (ORDER_COOLDOWN / 60000) + ' Min. ein neuer Auftrag.</div><div class="sub">' + S.stats.ordersDone + ' Aufträge erfüllt</div></div><div class="ord-grid">';
      S.orders.forEach((o, k) => {
        if (!o || o.wait) { body += '<div class="ord-card wait">' + ICONS.clock + '<div class="name">Neuer Kunde in ' + fmtClock(Math.max(0, (o ? o.wait : 0) - Date.now()) / 1000) + '</div></div>'; return; }
        const f = FISH[o.fish], have = S.inventory[o.fish] || 0, ok = have >= o.n;
        body += '<div class="ord-card' + (ok ? ' ok' : '') + '"><div class="ord-npc">' + ICONS.person + esc(o.npc) + '</div><div class="ord-want"><img src="' + fishIcon(f, 56, !S.caught[f.id]) + '"><div><b>' + o.n + '× ' + (S.caught[f.id] ? f.name : '???') + '</b><div class="sub">' + RARITIES[f.r].name + ' · ' + AREAS[f.area].name + ' (normal)</div><div class="' + (ok ? 'ok' : 'warn') + '">Du hast ' + fmt(have) + '/' + o.n + '</div></div></div>' +
          '<div class="ord-rw">Belohnung: ' + Features.rewardHtml({ coins: o.coins, items: o.items }) + '</div><button class="btn ' + (ok ? 'green' : 'grey disabled') + '" data-act="f_ordGive" data-k="' + k + '">Liefern</button></div>';
      });
      return { title: 'Aufträge', body: body + '</div>' };
    },
    kitchen() {
      const now = Date.now(), act = DISHES.filter(D => dishLeft(S, D.id) > 0);
      const haveR = r => Object.keys(S.inventory).reduce((t, k) => { const pk = parseKey(k); return t + (pk.f && pk.f.r === r && !S.locked[k] ? S.inventory[k] : 0); }, 0);
      let body = '<div class="inv-head"><div>Koche Gerichte aus Fischen – sie wirken wie Tränke, aber zusätzlich. <b>Alle Gerichte können gleichzeitig wirken.</b> Nochmal kochen verlängert die Wirkung, jedes Gericht aber höchstens bis <b>3 Stunden</b>. Verbraucht werden automatisch die günstigsten passenden Fische (keine gesperrten).</div><div class="sub">' + act.length + '/' + DISHES.length + ' aktiv</div></div>';
      body += act.length ? '<div class="kit-actives">' + act.map(D => '<div class="kit-chip"><i class="dish-ic">' + dishIcon(D.id) + '</i><b>' + D.name + '</b> ' + fmtClock(dishLeft(S, D.id) / 1000) + '</div>').join('') + '</div>' : '<div class="kit-active">' + ICONS.pot + 'Gerade wirkt kein Gericht</div>';
      body += '<div class="kit-grid">';
      DISHES.forEach(D => {
        const left = dishLeft(S, D.id), full = dishFull(S, D.id), can = !full && !!dishPick(S, D.need);
        body += '<div class="kit-card' + (can ? ' ok' : '') + '"><div class="kit-head"><i class="dish-ic">' + dishIcon(D.id) + '</i><div><div class="name">' + D.name + (left > 0 ? '<span class="kit-on-tag">● ' + fmtClock(left / 1000) + '</span>' : '') + '</div><div class="kit-eff">' + D.text + '</div></div></div><div class="sub">+' + fmtDur(D.time * (1 + xb(S, 'dish'))) + ' Wirkung · max. 3h</div><div class="kit-need">' +
          D.need.map(([r, n]) => { const h = haveR(r); return '<span class="' + (h >= n ? 'ok' : 'bad') + '"><i class="rar-dot" style="background:' + RARITIES[r].color + '"></i>' + n + '× ' + RARITIES[r].name + ' <small>(' + fmt(h) + ')</small></span>'; }).join('') +
          '</div><button class="btn ' + (can ? 'green' : 'grey disabled') + '" data-act="f_cook" data-id="' + D.id + '">' + (full ? 'Voll (3h)' : left > 0 ? 'Verlängern' : 'Kochen') + '</button></div>';
      });
      return { title: 'Küche', body: body + '</div>' };
    },
  },
  action(act, d) {
    switch (act) {
      case 'weatherInfo': this.chipOpen = !this.chipOpen; this._chip = ''; Sfx.play('click'); return;
      case 'exStart': {
        const el = document.getElementById('ex-sel-' + d.e); if (!el || !el.value) return;
        el.blur(); delete this.exSel[d.e];
        const [a, i] = el.value.split(':').map(Number);
        if (startExped(S, a, i, d.e)) { Sfx.play('buy'); UI.toast(ICONS.compass, 'Expedition gestartet', AREAS[a].fishers[i].name + ' bricht auf', '#ffb03a'); } else Sfx.play('error');
        break; }
      case 'exClaim': { const r = claimExped(S, +d.k); if (r) { Sfx.play('legendary'); UI.toast(ICONS.compass, r.E.name + ': Beute!', '+' + fmt(r.coins) + ' Coins, ' + Object.values(r.items).reduce((t, x) => t + x, 0) + ' Items, ' + Object.values(r.fish).reduce((t, x) => t + x, 0) + ' Fische' + (r.cr ? ', ' + r.cr + ' Kristalle' : ''), '#ffb03a'); } break; }
      case 'petBuy': if (buyPet(S, d.id)) { Sfx.play('unlock'); UI.toast(ICONS.paw, 'Neuer Begleiter!', PETS.find(p => p.id === d.id).name, '#ffb03a'); } else Sfx.play('error'); break;
      case 'petLvl': if (levelPet(S, d.id)) Sfx.play('buy'); else Sfx.play('error'); break;
      case 'petSet': if (togglePet(S, d.id)) Sfx.play('click'); break;
      case 'petSlot': if (buyPetSlot(S)) { Sfx.play('unlock'); UI.toast(ICONS.paw, 'Neuer Begleiter-Platz!', 'Jetzt können ' + petSlots(S) + ' Begleiter gleichzeitig helfen', '#ffb03a'); } else Sfx.play('error'); break;
      case 'login': { const r = claimLogin(S); if (r) { Sfx.play('legendary'); UI.toast(ICONS.calendar, 'Login-Bonus Tag ' + r.day, '+' + fmt(r.coins) + ' Coins' + (Object.keys(r.items).length ? ' + Items' : '') + (r.crystals ? ' + ' + r.crystals + ' Kristalle' : ''), '#ffd23a'); } break; }
      case 'aqPick': this.aqPick = +d.k; Sfx.play('click'); break;
      case 'aqPlace': if (this.aqPick !== undefined && placeTrophy(S, this.aqPick, d.key)) { Sfx.play('buy'); this.aqPick = null; } break;
      case 'aqRemove': removeTrophy(S, +d.k); Sfx.play('click'); break;
      case 'skBuy': if (buySkill(S, d.id)) Sfx.play('buy'); else Sfx.play('error'); break;
      case 'skReset': S.skills = {}; xbInvalidate(); Sfx.play('click'); break;
      case 'mkSell': { let v = 0; Object.keys(S.inventory).filter(k => k.split('@')[0] === d.id && !S.locked[k]).forEach(k => v += sellFish(S, k, S.inventory[k])); if (v) { Sfx.play('coin'); UI.toast(ICONS.coin, 'Verkauft!', '+' + fmt(v) + ' Coins (Marktpreis)', '#ffd23a'); } break; }
      case 'ordGive': { const o = deliverOrder(S, +d.k); if (o) { Sfx.play('legendary'); UI.toast(ICONS.scroll, 'Auftrag erfüllt!', esc(o.npc) + ': +' + fmt(o.coins) + ' Coins + Item', '#6aff7a'); } else Sfx.play('error'); break; }
      case 'cook': if (cook(S, d.id)) { Sfx.play('buy'); UI.toast(dishIcon(d.id), 'Lecker!', DISHES.find(x => x.id === d.id).name + ' wirkt jetzt', '#ffb03a'); } else Sfx.play('error'); break;
    }
    if (UI.modal) UI.renderModal(true);
  },
  // Aquarium-Animation
  aqTick(t) {
    const c = document.getElementById('aq-canvas'); if (!c) { this.aqFish = []; return; }
    const ctx = c.getContext('2d'), W = c.width, H = c.height;
    const keys = (S.trophies || []).filter(Boolean);
    if (this.aqFish.length !== keys.length || this.aqFish.some((f, k) => f.key !== keys[k])) this.aqFish = keys.map((key, k) => { const pk = parseKey(key); const img = new Image(); img.src = fishIcon(pk.f, 96, false, pk.v); return { key, img, x: 80 + Math.random() * (W - 160), y: 50 + Math.random() * (H - 110), vx: (Math.random() < 0.5 ? -1 : 1) * (20 + Math.random() * 25), ph: Math.random() * 6, r: pk.f.r }; });
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a6aa8'); g.addColorStop(1, '#0a2a4a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 0.15; ctx.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(100 + i * 200 + Math.sin(t + i) * 20, 0); ctx.lineTo(160 + i * 200, 0); ctx.lineTo(60 + i * 200, H); ctx.lineTo(20 + i * 200, H); ctx.fill(); } ctx.globalAlpha = 1;
    ctx.fillStyle = '#c8a86a'; ctx.beginPath(); ctx.moveTo(0, H); ctx.quadraticCurveTo(W / 2, H - 50, W, H - 20); ctx.lineTo(W, H); ctx.fill();
    for (let i = 0; i < 7; i++) { const x = 60 + i * 140, h = 40 + (i % 3) * 25; ctx.strokeStyle = '#3a8a4a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, H - 20); ctx.quadraticCurveTo(x + Math.sin(t * 1.5 + i) * 15, H - 20 - h / 2, x + Math.sin(t + i) * 10, H - 20 - h); ctx.stroke(); }
    for (let i = 0; i < 12; i++) { const bx = (i * 83) % W, by = H - ((t * 40 + i * 47) % H); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(bx, by, 3 + (i % 3), 0, Math.PI * 2); ctx.stroke(); }
    const dt = 1 / 30;
    this.aqFish.forEach(F => {
      F.x += F.vx * dt; if (F.x < 50 || F.x > W - 50) F.vx *= -1;
      const y = F.y + Math.sin(t * 1.3 + F.ph) * 8, s = 78;
      ctx.save(); ctx.translate(F.x, y); if (F.vx < 0) ctx.scale(-1, 1);
      if (F.r >= 8) { ctx.shadowColor = RARITIES[F.r].color; ctx.shadowBlur = 16; }
      if (F.img.complete) ctx.drawImage(F.img, -s / 2, -s / 2, s, s);
      ctx.restore();
    });
    if (!keys.length) { ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.font = '700 22px ' + FONT; ctx.textAlign = 'center'; ctx.fillText('Noch leer – stelle unten Fische aus!', W / 2, H / 2); }
  },
};
for (const k in Features.panels) UI.panels[k] = function (tab) { return Features.panels[k].call(UI, tab); };
setInterval(() => { if (UI.modal && UI.modal.type === 'trophy') Features.aqTick(performance.now() / 1000); }, 33);
