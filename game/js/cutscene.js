// ============================================================
//  ANGEL TYCOON – Willkommens-Cutscene nach der Anmeldung
//  Schwarzblende -> Scheinwerfer von oben -> Spieler im Outfit -> "Welcome!"
// ============================================================
const Cutscene = {
  play(onDone) {
    const wrap = document.createElement('div'); wrap.id = 'cutscene';
    wrap.innerHTML = '<canvas></canvas>';
    document.body.appendChild(wrap);
    const cv = wrap.querySelector('canvas'), c = cv.getContext('2d');
    const size = () => { const d = Math.min(2, window.devicePixelRatio || 1); cv.width = innerWidth * d; cv.height = innerHeight * d; cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px'; };
    size(); window.addEventListener('resize', size);
    requestAnimationFrame(() => wrap.classList.add('in'));
    const look = getPlayerLook(), name = S.playerName || 'Angler';
    const dust = Array.from({ length: 60 }, () => ({ x: Math.random() - 0.5, y: Math.random(), s: 0.5 + Math.random() * 1.5, sp: 0.02 + Math.random() * 0.05, ph: Math.random() * 6 }));
    let t0 = null, spotOn = false, chime = false, done = false, sparkles = [];
    Music.duck && Music.duck(6);
    const frame = (now) => {
      if (done) return;
      if (t0 === null) t0 = now;
      const t = (now - t0) / 1000, W = cv.width, H = cv.height, k = Math.min(W / 1600, H / 900);
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
      c.setTransform(k, 0, 0, k, (W - 1600 * k) / 2, (H - 900 * k) / 2);
      const cx = 800, floorY = 640;
      // Scheinwerfer: geht nach 0.8s mit kurzem Flackern an
      let light = 0;
      if (t > 0.8) { if (!spotOn) { spotOn = true; Sfx.noise(0.35, 0.18, 300); Sfx.tone(70, 0.5, 'sine', 0.25, 0.6); } light = Math.min(1, (t - 0.8) / 0.25); if (t < 1.25 && Math.sin(t * 90) > 0.3) light *= 0.35; }
      if (light > 0) {
        // Lichtkegel
        const g = c.createLinearGradient(0, -40, 0, floorY);
        g.addColorStop(0, 'rgba(255,250,220,' + 0.55 * light + ')'); g.addColorStop(1, 'rgba(255,240,200,' + 0.12 * light + ')');
        c.fillStyle = g; c.beginPath(); c.moveTo(cx - 40, -40); c.lineTo(cx + 40, -40); c.lineTo(cx + 230, floorY); c.lineTo(cx - 230, floorY); c.closePath(); c.fill();
        // Lampe oben
        c.fillStyle = 'rgba(255,255,240,' + light + ')'; c.beginPath(); c.ellipse(cx, -30, 60, 24, 0, 0, Math.PI * 2); c.fill();
        // Boden-Lichtfleck
        const fg = c.createRadialGradient(cx, floorY, 10, cx, floorY, 260);
        fg.addColorStop(0, 'rgba(255,245,210,' + 0.55 * light + ')'); fg.addColorStop(1, 'rgba(255,245,210,0)');
        c.fillStyle = fg; c.beginPath(); c.ellipse(cx, floorY, 260, 60, 0, 0, Math.PI * 2); c.fill();
        // Staub im Licht
        dust.forEach(p => {
          const yy = ((p.y + t * p.sp) % 1), w = 40 + yy * 190, x = cx + p.x * 2 * w, y = -40 + yy * (floorY + 40);
          c.globalAlpha = light * (0.3 + 0.3 * Math.sin(t * 2 + p.ph)); c.fillStyle = '#fffbe8'; c.beginPath(); c.arc(x, y, p.s * 1.6, 0, Math.PI * 2); c.fill();
        });
        c.globalAlpha = 1;
        // Spieler (größer, im Licht)
        c.save(); c.globalAlpha = Math.min(1, light * 1.2);
        const old = OL; OL = '#2b1d12';
        const bounce = t > 1.3 && t < 1.7 ? -Math.sin((t - 1.3) / 0.4 * Math.PI) * 18 : 0;
        drawChar(c, cx, floorY + bounce, look, { scale: 3.3, t, facing: 0, rod: { x: cx + 270, y: floorY - 300 + bounce }, rodColor: look.hatC || '#e8402a' });
        OL = old; c.restore();
        // Vignette
        const vg = c.createRadialGradient(cx, floorY - 160, 150, cx, floorY - 160, 900);
        vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.85)');
        c.fillStyle = vg; c.fillRect(-2000, -2000, 5600, 5000);
      }
      // "Welcome!"
      if (t > 1.6) {
        if (!chime) { chime = true; [523, 659, 784, 1047].forEach((f, i) => Sfx.tone(f, 0.5, 'triangle', 0.1, 1, i * 0.1)); for (let i = 0; i < 40; i++) sparkles.push({ x: cx + (Math.random() - 0.5) * 600, y: 150 + (Math.random() - 0.5) * 80, vx: (Math.random() - 0.5) * 120, vy: -40 - Math.random() * 80, life: 1.5 + Math.random() }); }
        const p = Math.min(1, (t - 1.6) / 0.5), e = 1 + 2.7 * Math.pow(p - 1, 3) + 1.7 * Math.pow(p - 1, 2);
        c.save(); c.translate(cx, 160); c.scale(e, e);
        c.font = '700 120px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
        c.shadowColor = '#ffd23a'; c.shadowBlur = 40; c.lineWidth = 14; c.strokeStyle = '#1a1020'; c.strokeText('Welcome!', 0, 0);
        const tg = c.createLinearGradient(0, -60, 0, 60); tg.addColorStop(0, '#fff6c0'); tg.addColorStop(0.5, '#ffd23a'); tg.addColorStop(1, '#ff9a1a');
        c.fillStyle = tg; c.fillText('Welcome!', 0, 0); c.restore();
        if (t > 2.0) {
          c.globalAlpha = Math.min(1, (t - 2.0) / 0.4);
          c.font = '700 44px ' + FONT; c.textAlign = 'center'; c.lineWidth = 8; c.strokeStyle = '#1a1020'; c.strokeText(name, cx, 260); c.fillStyle = '#ffffff'; c.fillText(name, cx, 260);
          c.globalAlpha = 1;
        }
        if (t > 2.6) { c.globalAlpha = 0.55 + 0.45 * Math.sin(t * 4); c.font = '600 28px ' + FONT; c.fillStyle = '#ffffff'; c.fillText('Klicke, um zu starten', cx, 830); c.globalAlpha = 1; }
      }
      // Funken
      sparkles.forEach(s => { s.life -= 1 / 60; s.x += s.vx / 60; s.y += s.vy / 60; s.vy += 60 / 60; c.globalAlpha = Math.max(0, Math.min(1, s.life)); c.fillStyle = '#ffe680'; star5(c, s.x, s.y, 6, t * 3); c.fill(); });
      sparkles = sparkles.filter(s => s.life > 0); c.globalAlpha = 1;
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    const finish = (e) => {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      if (t0 === null || (performance.now() - t0) < 1300 || done) return;
      done = true; wrap.classList.add('out'); Sfx.play('unlock');
      setTimeout(() => { wrap.remove(); window.removeEventListener('resize', size); onDone && onDone(); }, 700);
    };
    wrap.addEventListener('pointerdown', finish);
    const key = e => { if (e.code === 'Space' || e.code === 'Enter') { finish(e); if (done) window.removeEventListener('keydown', key, true); } };
    window.addEventListener('keydown', key, true);
  },
};
