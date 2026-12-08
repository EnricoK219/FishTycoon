// ============================================================
//  ANGEL TYCOON – Hauptschleife, Eingabe, Effekte, Sound
// ============================================================

let S = loadGame();
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
// Potato-Modus: weniger Effekte für schwache PCs (Einstellungen)
function potato() { return typeof S !== 'undefined' && S && S.settings && S.settings.potato === true; }
(() => { const D = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'shadowBlur'); if (D && D.set) Object.defineProperty(ctx, 'shadowBlur', { get() { return D.get.call(this); }, set(v) { D.set.call(this, potato() ? 0 : v); } }); })();
const bgCanvas = document.createElement('canvas');
const bctx = bgCanvas.getContext('2d');
const view = { s: 1, offX: 0, offY: 0, cw: 0, ch: 0, dpr: 1, vx0: 0, vx1: W, vy0: 0, vy1: H };
let bgKey = '';
const fx = { particles: [], texts: [], flights: [], shake: 0, flash: 0, flashColor: '#fff', rareQueue: [], rare: null };
const fisherAcc = AREAS.map(() => [0, 0, 0, 0, 0, 0].map(() => Math.random() * 3));
const fisherSwing = AREAS.map(() => [0, 0, 0, 0, 0, 0]);
const SWING_TIME = 0.6, CAST_TIME = 0.6;
const player = { state: 'idle', t: 0, wait: 0, recast: false };
let gameTime = 0, lastTick = Date.now(), frameDt = 0.016;
function getPlayerLook() { return lookFromApp(S.appearance); }
let VISIT = null;   // { p: Spieler-Daten, area } beim Besuch einer fremden Welt
function viewArea() { return VISIT ? VISIT.area : S.currentArea; }

// ---------------- Speichern / Laden ----------------
function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) return migrateState(JSON.parse(raw));
  } catch (e) { console.warn('Spielstand konnte nicht geladen werden', e); }
  return newState();
}
function saveGame() {
  S.lastSave = Date.now();
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { console.warn(e); }
}
setInterval(saveGame, 10000);
window.addEventListener('beforeunload', saveGame);

// ---------------- Größe / Skalierung ----------------
function resize() {
  view.cw = window.innerWidth; view.ch = window.innerHeight; view.dpr = potato() ? Math.min(1, Math.sqrt(2073600 / (view.cw * view.ch))) : Math.min(2, window.devicePixelRatio || 1);   // Potato: höchstens ~Full-HD-Pixel, wird hochskaliert
  document.body.classList.toggle('potato', potato());
  canvas.width = Math.round(view.cw * view.dpr); canvas.height = Math.round(view.ch * view.dpr);
  bgCanvas.width = canvas.width; bgCanvas.height = canvas.height;
  view.s = Math.min(view.cw / W, view.ch / H);
  view.offX = (view.cw - W * view.s) / 2; view.offY = (view.ch - H * view.s) / 2;
  view.vx0 = -view.offX / view.s; view.vx1 = W + view.offX / view.s;
  view.vy0 = -view.offY / view.s; view.vy1 = H + view.offY / view.s;
  const fsz = Math.max(8, Math.min(30, 16 * view.s));
  document.documentElement.style.fontSize = fsz + 'px';
  bgKey = '';
}
window.addEventListener('resize', resize);
resize();

function worldTransform(c) { c.setTransform(view.dpr * view.s, 0, 0, view.dpr * view.s, (view.offX) * view.dpr, (view.offY) * view.dpr); }
function toWorld(mx, my) { return { x: (mx - view.offX) / view.s, y: (my - view.offY) / view.s }; }

function ensureBackground() {
  const theme = Dungeon.run ? 'deep' : AREAS[viewArea()].theme;
  const key = theme + canvas.width + 'x' + canvas.height;
  if (key === bgKey) return;
  bctx.setTransform(1, 0, 0, 1, 0, 0); bctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  worldTransform(bctx); renderBackground(bctx, theme, view);
  bgKey = key;
}

// ---------------- Sound (WebAudio-Synth, keine Dateien nötig) ----------------
const Sfx = {
  ac: null,
  init() { if (!this.ac) { try { this.ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } },
  tone(freq, dur, type, vol, slide, delay) {
    if (!this.ac || !S.settings.sound) return;
    const t0 = this.ac.currentTime + (delay || 0);
    const o = this.ac.createOscillator(), g = this.ac.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * slide), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, (vol || 0.15) * (S.settings.sfxVol ?? 0.8)), t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(this.ac.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  },
  noise(dur, vol, filt, delay) {
    if (!this.ac || !S.settings.sound) return;
    const t0 = this.ac.currentTime + (delay || 0);
    const b = this.ac.createBuffer(1, Math.floor(this.ac.sampleRate * dur), this.ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = this.ac.createBufferSource(); src.buffer = b;
    const f = this.ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = filt || 1200;
    const g = this.ac.createGain(); g.gain.value = (vol || 0.15) * (S.settings.sfxVol ?? 0.8);
    src.connect(f); f.connect(g); g.connect(this.ac.destination); src.start(t0);
  },
  play(n) {
    switch (n) {
      case 'cast': this.noise(0.25, 0.08, 2500); this.tone(500, 0.2, 'sine', 0.05, 2); break;
      case 'splash': this.noise(0.3, 0.12, 900); break;
      case 'bite': this.tone(880, 0.08, 'square', 0.06); this.tone(880, 0.08, 'square', 0.06, 1, 0.12); break;
      case 'catch': [523, 659, 784].forEach((f, i) => this.tone(f, 0.12, 'triangle', 0.1, 1, i * 0.06)); break;
      case 'perfect': [659, 784, 988, 1319].forEach((f, i) => this.tone(f, 0.12, 'triangle', 0.1, 1, i * 0.05)); break;
      case 'coin': this.tone(1318, 0.08, 'square', 0.05); this.tone(1760, 0.14, 'square', 0.05, 1, 0.07); break;
      case 'buy': this.tone(660, 0.1, 'triangle', 0.1); this.tone(990, 0.15, 'triangle', 0.1, 1, 0.08); break;
      case 'error': this.tone(160, 0.18, 'sawtooth', 0.06, 0.8); break;
      case 'epic': [523, 784, 1047].forEach((f, i) => this.tone(f, 0.2, 'triangle', 0.1, 1, i * 0.08)); break;
      case 'legendary': [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, 0.25, 'triangle', 0.12, 1, i * 0.08)); break;
      case 'rare':
        [392, 523, 659, 784, 1047, 1319, 1568].forEach((f, i) => this.tone(f, 0.35, 'triangle', 0.12, 1, i * 0.09));
        this.tone(130, 1.2, 'sine', 0.15, 1, 0.6); this.tone(1047, 0.9, 'sine', 0.08, 1, 0.65); break;
      case 'unlock': [392, 494, 587, 784].forEach(f => this.tone(f, 0.8, 'triangle', 0.07)); break;
      case 'click': this.tone(700, 0.04, 'square', 0.03); break;
      case 'boom': this.noise(0.7, 0.3, 380); this.tone(110, 0.5, 'sawtooth', 0.12, 0.3); this.tone(70, 0.6, 'sine', 0.18, 0.5, 0.02); break;
      case 'zap': this.noise(0.25, 0.18, 3200); [1400, 900, 1800].forEach((f, i) => this.tone(f, 0.08, 'square', 0.05, 0.5, i * 0.04)); break;
      case 'whoosh': this.noise(0.45, 0.1, 1500); break;
      case 'power': [392, 523, 659].forEach((f, i) => this.tone(f, 0.3, 'sine', 0.1, 1.5, i * 0.06)); break;
    }
  },
};

// Fang-Sound der Fischer (eigene Lautstärke, gedrosselt damit es nicht rattert)
let lastFisherSound = 0;
function fisherSound(R, force) {
  const v = S.settings.fisherVol ?? 0.4;
  if (!Sfx.ac || !S.settings.sound || v <= 0) return;
  const now = performance.now(); if (!force && now - lastFisherSound < 140) return; lastFisherSound = now;
  const base = 520 + Math.min(R, 7) * 70 + Math.random() * 40;
  Sfx.noise(0.12, 0.05 * v, 1500);                       // kleines Platschen
  Sfx.tone(base, 0.09, 'triangle', 0.09 * v, 1.25, 0.03);  // "Plopp" nach oben
  if (R >= 2) Sfx.tone(base * 1.5, 0.12, 'triangle', 0.07 * v, 1, 0.1);
  if (R >= 4) Sfx.tone(base * 2, 0.18, 'sine', 0.06 * v, 1, 0.18);
}

// ---------------- Effekte ----------------
function addText(x, y, text, color, size, life) { if (potato() && fx.texts.length >= 8) return; fx.texts.push({ x, y, text, color, size: size || 26, life: life || 1.4, max: life || 1.4 }); }
function burst(x, y, n, colors, speed, type) {
  if (potato()) return;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = (speed || 150) * (0.4 + Math.random() * 0.8);
    fx.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, life: 0.6 + Math.random() * 0.6, max: 1.2,
      color: colors[i % colors.length], size: 3 + Math.random() * 5, type: type || 'dot', rot: Math.random() * 6 });
  }
}
function splash(x, y) {
  if (potato()) return;
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2, v = 80 + Math.random() * 120;
    fx.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.5 + Math.random() * 0.3, max: 0.8, color: '#e8f8ff', size: 3 + Math.random() * 3, type: 'dot', grav: 500 });
  }
}
function flyFish(f, from, to, extra) {
  if (potato()) return;
  fx.flights.push({ f, x0: from.x, y0: from.y, x1: to.x, y1: to.y - 70, t: 0, dur: 0.55, ...extra });
}

function onCatch(f0, n, res, pos, bob, manual, perfect, extra) {
  extra = extra || {};
  const vr = extra.vr || 0, f = variantFish(f0, vr);
  const vname = vr ? VARIANTS[vr].name + ' ' : '';
  const R = f.r, rc = RARITIES[R];
  if (!VISIT) { Boss.onCatch(f0, n, vr, manual, perfect); gainXP(S, f0, manual, perfect); }
  if (!VISIT && (R >= FEED_MIN_RARITY || (vr === 2 && R >= 3))) Online.postFeed(f0, vr);
  UI.recentAdd('f:' + invKey(f0.id, vr), vname + f0.name, fishIcon(f0, 40, false, vr), vr === 1 ? '#ffd23a' : vr === 2 ? '#ff9ae8' : R === 6 ? '#c9a8ff' : RARITIES[R].color, n, R * 10 + vr * 40);
  const visible = !VISIT && !Dungeon.run && f.area === S.currentArea;
  if (visible) {
    splash(bob.x, bob.y);
    flyFish(f, bob, pos);
    if (R >= 2 || manual || vr) addText(pos.x, pos.y - 110, vname + f.name + (n > 1 ? ' ×' + n : ''), vr === 1 ? '#ffd23a' : vr === 2 ? '#ff9ae8' : R === 6 ? '#c9a8ff' : rc.color, manual || vr ? 28 : 22, 1.6);
    if (vr) burst(pos.x, pos.y - 80, vr === 2 ? 40 : 18, vr === 2 ? ['#ff5a5a', '#ffd23a', '#5aff8a', '#5ac8ff', '#c85aff'] : ['#ffd23a', '#fff3b0', '#fff'], 200, 'star');
    if (perfect) addText(pos.x, pos.y - 145, 'PERFEKT!', '#ffef5a', 30, 1.4);
    if (manual) Extras.catchFx(pos.x, pos.y, S.cos && S.cos.fx);
    if (res.sold) addText(pos.x + 40, pos.y - 80, '+' + fmt(res.value), '#ffd23a', 20, 1.2);
    if (extra.cloned) addText(pos.x - 45, pos.y - 85, 'Klon!', '#7affe0', 18, 1.1);
    if (extra.bonus && (manual || R >= 2)) addText(pos.x + 45, pos.y - 60, '+' + fmt(extra.bonus), '#ffd23a', 16, 1.0);
    if (R >= 3) burst(pos.x, pos.y - 80, 10 + R * 4, [rc.color, '#fff'], 180, 'star');
  }
  if (manual) Sfx.play(perfect ? 'perfect' : 'catch');
  (extra.drops || []).forEach((id, k) => {
    const it = ITEMS[id];
    if (visible) { addText(pos.x, pos.y - 175 - k * 26, '+ ' + it.name, (it.kind === 'potion' || it.kind === 'dice' || it.kind === 'artifact') ? it.color : it.kind === 'tmat' ? '#ffb92e' : '#e8f0ff', 20, 1.8); burst(pos.x, pos.y - 90, 8, ['#fff', '#ffe08a'], 120, 'star'); }
    UI.recentAdd('i:' + id, it.name, itemIcon(id, 40), it.kind === 'potion' || it.kind === 'dice' || it.kind === 'artifact' ? it.color : it.kind === 'tmat' ? '#ffb92e' : '#e8f0ff', 1, it.kind === 'tmat' ? 30 : it.kind === 'dice' ? 20 + (it.luck || 0) : it.kind === 'potion' ? 25 : 5);
    if (id === 'pot_mega' || id === 'dice_crystal' || id === 'dice_cosmic' || (it.kind === 'artifact' && it.luck >= 6)) { UI.toast(itemIcon(id, 48), 'Seltener Fund!', it.name, it.color); Sfx.play('legendary'); } else if (manual) Sfx.play('coin');
  });
  // Ab welcher Rarität die große Fang-Animation kommt (Einstellung, 99 = aus).
  // Unter Legendary nur bei eigenen Fängen, Legendary nur im sichtbaren Gebiet – sonst würde der Bildschirm ständig blockiert.
  const from = potato() ? 99 : S.settings.animFrom === undefined ? 5 : S.settings.animFrom;
  const anim = R >= from && (R >= 5 || manual || (R === 4 && visible));
  if (vr === 2) { UI.toast(fishIcon(f0, 48, false, 2), 'REGENBOGEN!', f.name + ' (×' + VARIANTS[2].mult + ' Wert)' + (visible ? '' : ' – ' + AREAS[f.area].name), '#ff66d9'); Sfx.play('legendary'); fx.flash = 0.3; fx.flashColor = '#ff9ae8'; }
  else if (vr === 1 && manual) Sfx.play('coin');
  // Unter der eingestellten Rarität: keine Animation UND keine Meldung/Blitz.
  // Nur wenn Animationen ganz aus sind, gibt es ab Secret noch eine kurze Meldung.
  const off = from >= 99;
  if (anim) { fx.rareQueue.push({ f, n, v: vr, t: 0, dur: R >= 6 ? 4.4 : R >= 4 ? 2.8 : 2.0, big: R >= 6 }); }
  else if (off && R >= 6) { UI.toast(fishIcon(f0, 48, false, vr), RARITIES[R].name.toUpperCase() + '!', vname + f.name + ' gefangen', R === 6 ? '#b06aff' : rc.color); Sfx.play('legendary'); }
  else if (R === 4 && R >= from && (manual || visible)) { Sfx.play('legendary'); fx.flash = 0.25; fx.flashColor = rc.color; }
  else if (R === 3 && manual) Sfx.play('epic');
}

// ---------------- Fischer-Simulation ----------------
function stepFishers(dt) {
  for (let a = 0; a < S.unlockedAreas; a++) {
    for (let i = 0; i < 6; i++) {
      const fsr = S.fishers[a][i]; if (!fsr.hired || fisherAway(S, a, i)) continue;
      const iv = fisherInterval(S, a, i);
      fisherAcc[a][i] += dt;
      let guard = 0;
      while (fisherAcc[a][i] >= iv && guard++ < 200) {
        fisherAcc[a][i] -= iv;
        const f = rollFish(a, fisherLuck(S, a, i));
        const cl = fisherClone(S, a, i), clones = Math.floor(cl) + (Math.random() < cl % 1 ? 1 : 0);
        const cloned = clones > 0, dbl = Math.random() < doubleChance(S), tri = Math.random() < tripleChance(S);
        const n = 1 + (dbl ? 1 : 0) + (tri ? 2 : 0) + clones;
        if (clones) questEvent(S, 'clone', clones);
        if (dbl) questEvent(S, 'double', 1);
        const vr = rollVariant();
        const res = addFish(S, f, n, vr);
        X2.fisherXp(a, i, f);
        const bonus = Math.round(fishValue(S, f, vr) * n * fisherCoinBonus(S, a, i));
        if (bonus > 0) { earn(S, bonus); questEvent(S, 'bonus', bonus); }
        const drops = rollItems(S, a, 1 + fisherStat(S, a, i, 'items'));
        const p = fisherPos(i);
        if (!VISIT && a === S.currentArea) fisherSwing[a][i] = SWING_TIME;
        if (!VISIT && a === S.currentArea) fisherSound(f.r);
        onCatch(f, n, res, p, bobberPos(p), false, false, { cloned, bonus, drops, vr });
      }
    }
  }
}
function simTick() {
  const now = Date.now(); let dt = (now - lastTick) / 1000; lastTick = now;
  if (dt <= 0) return;
  if (dt > 30) { // z.B. PC war im Standby
    const r = simulateOffline(S, Math.min(dt, offlineCap()));
    if (r.total > 0) UI.offlineReport(r, dt);
    return;
  }
  S.stats.playTime += dt;
  tickPotions(S, dt);
  ensureQuests(S);
  questEvent(S, 'playtime', dt / 60);
  stepFishers(dt);
}
function offlineCap() { return (2 + S.upgrades.offline * 2) * 3600; }
setInterval(simTick, 100);

// ---------------- Eigenes Angeln ----------------
function playerAction() {
  Sfx.init();
  if (VISIT || (UI.modal && UI.modal.locked) || document.getElementById('cutscene')) return;
  if (fx.rare) { if (fx.rare.t > 0.8) fx.rare = null; return; }
  const p = player;
  if (p.state === 'idle') { p.state = 'cast'; p.t = 0; Sfx.play('cast'); }
  else if (p.state === 'wait') { addText(PLAYER_POS.x, PLAYER_POS.y - 120, 'Noch nicht…', '#ffffff', 20, 0.8); }
  else if (p.state === 'bite') { manualCatch(p.t < perfectWindow(S) + Dungeon.perfectBonus()); }
  else if (p.state === 'reel' || p.state === 'cast') { p.recast = true; }
}
let DUEL = null;   // { id, role, opp, oppName, start, end, score, catches, perfect, best, done }
function duelLive() { const t = Date.now(); return DUEL && !DUEL.done && t >= DUEL.start && t < DUEL.end; }
function manualCatch(perfect) {
  if (Dungeon.run) { Dungeon.manualCatch(perfect); return; }
  const a = S.currentArea, dl = duelLive();
  const luck = dl ? MANUAL_LUCK * (perfect ? PERFECT_LUCK : 1) : areaLuck(S, a) * MANUAL_LUCK * (1 + upl('manual') * 0.1) * (1 + xb(S, 'mluck')) * (perfect ? PERFECT_LUCK : 1);
  const f = rollFish(a, luck);
  const n = (Math.random() < doubleChance(S) + (dl ? 0 : xb(S, 'mdouble')) ? 2 : 1) + (Math.random() < tripleChance(S) ? 2 : 0);
  if (n > 1) questEvent(S, 'double', 1);
  player.streak = perfect ? (player.streak || 0) + 1 : 0;
  if (perfect) questSet(S, 'streak', player.streak);
  let vr = rollVariant();
  if (dl) {   // faire Grundchancen im Duell
    const r = Math.random(); vr = r < VARIANTS[2].chance ? 2 : r < VARIANTS[2].chance + VARIANTS[1].chance ? 1 : 0;
    const pts = Math.round(DUEL_POINTS[f.r] * (perfect ? DUEL_PERFECT : 1) * DUEL_VAR[vr]);
    DUEL.score += pts; DUEL.catches++; if (perfect) DUEL.perfect++;
    const sc = fishScore(f, vr); if (!DUEL.best || sc > DUEL.best.s) DUEL.best = { f: f.id, v: vr, s: sc };
    addText(PLAYER_POS.x, PLAYER_POS.y - 200, '+' + pts + (pts === 1 ? ' Punkt' : ' Punkte'), '#ff6a8a', 30, 1.4);
  }
  const res = addFish(S, f, n, vr);
  S.stats.manualCatches += n; questEvent(S, 'manual', n); socialManual(S, n);
  if (perfect) { S.stats.perfect++; questEvent(S, 'perfect', 1); }
  const drops = rollItems(S, a, DROP.manualMult * (perfect ? 1.5 : 1));
  onCatch(f, n, res, PLAYER_POS, bobberPos(PLAYER_POS), true, perfect, { drops, vr });
  player.state = 'reel'; player.t = 0;
}
function updatePlayer(dt) {
  const p = player; p.t += dt;
  if (p.state === 'cast' && p.t > CAST_TIME) { p.state = 'wait'; p.t = 0; p.wait = (1.6 + Math.random() * 2.2) / (duelLive() ? 1 : Math.sqrt(speedMult(S)) / (1 - Math.min(0.5, xb(S, 'mwait')))) * (Dungeon.run ? Dungeon.waitMult() : Boss.waitMult()); Sfx.play('splash'); splash(bobberPos(PLAYER_POS).x, bobberPos(PLAYER_POS).y); }
  else if (p.state === 'wait' && p.t > p.wait) { p.state = 'bite'; p.t = 0; Sfx.play('bite'); }
  else if (p.state === 'bite' && p.t > 1.8) { if (Dungeon.run) Dungeon.missed(); else manualCatch(false); }
  else if (p.state === 'reel' && p.t > 0.5) { p.state = 'idle'; p.t = 0; if (p.recast) { p.recast = false; p.state = 'cast'; Sfx.play('cast'); } }
}

// ---------------- Eingabe ----------------
canvas.addEventListener('pointerdown', e => {
  Sfx.init();
  if (fx.rare) { if (fx.rare.t > 0.8) fx.rare = null; return; }
  const w = toWorld(e.clientX, e.clientY);
  // Händler-Wagen anklicken
  if (!VISIT && !Dungeon.run && merchantAt(Date.now()) && Math.abs(w.x - X2.WX) < 70 && w.y > X2.WY - 100 && w.y < X2.WY + 45) { UI.open('merchant'); return; }
  // Fischer/Schilder anklicken -> Fischer-Menü
  for (let i = 0; i < 6 && !Dungeon.run; i++) {
    const p = fisherPos(i);
    if (Math.abs(w.x - p.x) < 50 && w.y < p.y + 10 && w.y > p.y - 110) {
      if (VISIT) return;
      if (S.fishers[S.currentArea][i].hired) UI.openGear(S.currentArea, i); else UI.open('fishers', S.currentArea);
      return;
    }
  }
  playerAction();
});
window.addEventListener('keydown', e => {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
  if (e.code === 'Space') { e.preventDefault(); playerAction(); }
  if (e.code === 'Escape') { if (UI.modal) UI.close(); else if (VISIT) UI.endVisit(); }
  if (e.code === 'F11') { e.preventDefault(); UI.toggleFullscreen(); }
  const dk = /^Digit([1-4])$/.exec(e.code); if (dk && !e.repeat) Abil.use(+dk[1] - 1);
});

function switchArea(a) {
  if (a < 0 || a >= S.unlockedAreas || a === S.currentArea || Dungeon.run) return;
  S.currentArea = a; player.state = 'idle'; player.t = 0;
  fx.flights = []; fx.texts = []; fx.particles = [];
  bgKey = ''; UI.refreshAll();
}

// ---------------- Rendering ----------------
function drawRare(r) {
  const c = ctx; const p = r.t, f = r.f, rc = RARITIES[f.r];
  c.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
  const fadeOut = Math.min(1, (r.dur - p) / 0.4);
  const alpha = Math.min(1, p * 3) * fadeOut;
  c.globalAlpha = alpha * (r.big ? 0.82 : 0.6); c.fillStyle = f.r === 6 ? '#05030c' : '#000'; c.fillRect(0, 0, view.cw, view.ch);
  c.globalAlpha = alpha;
  const s = Math.min(view.cw / W, view.ch / H);
  c.setTransform(view.dpr * s, 0, 0, view.dpr * s, view.dpr * (view.cw - W * s) / 2, view.dpr * (view.ch - H * s) / 2);
  const cx = 800, cy = 320;
  const col = f.r === 7 ? 'hsl(' + Math.round(p * 220) % 360 + ',100%,62%)' : f.r === 6 ? '#9a5aff' : rc.color;
  // Strahlen
  c.save(); c.translate(cx, cy); c.rotate(p * 0.7);
  const rays = r.big ? 20 : 14, len = 900 * Math.min(1, p * 1.5);
  for (let i = 0; i < rays; i++) {
    c.rotate(Math.PI * 2 / rays);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(len, -len * 0.09); c.lineTo(len, len * 0.09); c.closePath();
    c.fillStyle = f.r === 7 ? 'hsla(' + (i * 360 / rays + p * 200) % 360 + ',100%,65%,0.32)' : col; c.globalAlpha = alpha * (f.r === 7 ? 1 : 0.22);
    c.fill();
  }
  c.restore(); c.globalAlpha = alpha;
  const g = c.createRadialGradient(cx, cy, 10, cx, cy, 260);
  g.addColorStop(0, f.r === 6 ? 'rgba(170,110,255,0.55)' : 'rgba(255,255,255,0.6)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g; c.beginPath(); c.arc(cx, cy, 260, 0, Math.PI * 2); c.fill();
  // Fisch
  const e = easeOutBack(Math.min(1, Math.max(0, (p - 0.15) / 0.5)));
  const L = (r.big ? 360 : 260) * e;
  if (L > 5) { const oldOL = OL; OL = '#1a1010'; drawFish(c, f, cx, cy + Math.sin(p * 3) * 8, L, p, {}); OL = oldOL; }
  // Text
  const te = easeOutBack(Math.min(1, Math.max(0, (p - 0.35) / 0.45)));
  if (te > 0) {
    c.save(); c.translate(cx + (r.big && p < 1.4 ? (Math.random() - 0.5) * 6 : 0), 530); c.scale(te, te);
    const label = rc.name.toUpperCase() + '!';
    c.font = '700 ' + (r.big ? 92 : 70) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    c.lineWidth = 16; c.strokeStyle = '#120a20'; c.strokeText(label, 0, 0);
    if (f.r === 7) { const tg = c.createLinearGradient(-260, 0, 260, 0); for (let k = 0; k <= 6; k++) tg.addColorStop(k / 6, 'hsl(' + ((k * 60 + p * 200) % 360) + ',100%,62%)'); c.fillStyle = tg; }
    else if (f.r === 6) { const tg = c.createLinearGradient(0, -40, 0, 40); tg.addColorStop(0, '#ffffff'); tg.addColorStop(1, '#9a6aff'); c.fillStyle = tg; }
    else c.fillStyle = col;
    c.fillText(label, 0, 0);
    c.restore();
    textOutlined(c, (r.v ? VARIANTS[r.v].name + ' ' : '') + f.name + (r.n > 1 ? ' ×' + r.n : ''), cx, 605, 40, r.v === 1 ? '#ffd23a' : '#ffffff', 700, '#120a20');
    textOutlined(c, 'Wert: ' + fmt(fishValue(S, f, r.v || 0)) + ' Coins', cx, 650, 26, '#ffd23a', 600, '#120a20');
    if (p > 1.2) { c.globalAlpha = alpha * (0.6 + 0.4 * Math.sin(p * 5)); textOutlined(c, 'Klicken zum Fortfahren', cx, 700, 20, '#ffffff', 500, '#120a20'); }
  }
  c.globalAlpha = 1;
  // Partikel im Overlay
  if (r.big && p < 2 && Math.random() < 0.6) {
    r.parts = r.parts || [];
    const a = Math.random() * Math.PI * 2;
    r.parts.push({ x: cx, y: cy, vx: Math.cos(a) * (200 + Math.random() * 300), vy: Math.sin(a) * (200 + Math.random() * 300), life: 1.4, hue: Math.random() * 360 });
  }
  if (r.parts) {
    r.parts.forEach(q => {
      q.life -= 1 / 60; q.x += q.vx / 60; q.y += q.vy / 60; q.vx *= 0.98; q.vy *= 0.98;
      c.globalAlpha = Math.max(0, q.life / 1.4) * alpha; c.fillStyle = f.r === 7 ? 'hsl(' + q.hue + ',100%,65%)' : f.r === 6 ? '#c8a8ff' : col;
      drawStarShape(c, q.x, q.y, 7, q.life * 4);
    });
    r.parts = r.parts.filter(q => q.life > 0); c.globalAlpha = 1;
  }
}
function drawStarShape(c, x, y, r, rot) {
  c.beginPath();
  for (let k = 0; k < 10; k++) { const a = rot + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r; k ? c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : c.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  c.closePath(); c.fill();
}
function easeOutBack(x) { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }

// Rutenspitze des Spielers: Ausholen nach hinten, Schwung nach vorne
function playerTip(ps, pt, t) {
  const R = { x: PLAYER_POS.x + 52, y: PLAYER_POS.y - 112 };
  const B = { x: PLAYER_POS.x - 50, y: PLAYER_POS.y - 108 };
  const F = { x: PLAYER_POS.x + 30, y: PLAYER_POS.y - 138 };
  const lerp = (a, b, k) => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k });
  const ease = k => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  if (ps === 'cast') {
    const k = pt / CAST_TIME;
    if (k < 0.4) return lerp(R, B, ease(k / 0.4));                 // ausholen
    if (k < 0.7) { const q = (k - 0.4) / 0.3; const m = lerp(B, F, ease(q)); m.y -= Math.sin(q * Math.PI) * 30; return m; } // schwingen
    return lerp(F, R, ease((k - 0.7) / 0.3));                       // ausschwingen
  }
  if (ps === 'bite') return { x: R.x + 6, y: R.y + 10 + Math.abs(Math.sin(t * 14)) * 10 };
  if (ps === 'reel') { const k = Math.min(1, pt / 0.5); const l = Math.sin(k * Math.PI); return { x: R.x - 20 * l, y: R.y - 40 * l }; }
  return { x: R.x, y: R.y + Math.sin(t * 2) * 2 };
}

function render() {
  ensureBackground();
  const a = viewArea(), A = AREAS[a], DG = Dungeon.run, theme = DG ? 'deep' : A.theme;
  const V = VISIT;
  const FL = V ? ((V.p.world && V.p.world.fishers && V.p.world.fishers[a]) || []).map(f => f ? { hired: true, gear: gearFromSnap(f.g), enchant: f.e >= 0 ? { r: f.e } : null } : { hired: false }) : S.fishers[a];
  OL = theme === 'moon' ? '#120e2a' : theme === 'volcano' ? '#1a0a08' : theme === 'crystal' ? '#100c26' : theme === 'sky' ? '#2a3050' : theme === 'swamp' ? '#141c10' : theme === 'void' ? '#06040e' : theme === 'desert' ? '#3a2410' : theme === 'deep' ? '#020814' : '#2b1d12';
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  let sx = 0, sy = 0;
  if (fx.shake > 0) { sx = (Math.random() - 0.5) * fx.shake * view.dpr; sy = (Math.random() - 0.5) * fx.shake * view.dpr; }
  ctx.drawImage(bgCanvas, sx, sy);
  ctx.setTransform(view.dpr * view.s, 0, 0, view.dpr * view.s, view.offX * view.dpr + sx, view.offY * view.dpr + sy);
  renderWater(ctx, theme, gameTime);
  if (!DG) Boss.draw(ctx, gameTime);

  const t = gameTime;
  const ents = [];
  // Fischer
  for (let i = 0; i < 6 && !DG; i++) { const fsr = FL[i] || { hired: false };
    const p = fisherPos(i);
    if (fsr.hired && !V && fisherAway(S, a, i)) { const X = S.exped.find(e => e.a === a && e.i === i); ents.push({ y: p.y, draw: () => drawSign(ctx, p.x, p.y, 'Expedition', X.end > Date.now() ? fmtDur((X.end - Date.now()) / 1000) : 'Zurück!', X.end <= Date.now(), t) }); continue; }
    if (fsr.hired) {
      const bob = bobberPos(p);
      const iv = V ? 4 : fisherInterval(S, a, i);
      const prog = V ? ((gameTime * 0.25 + i * 0.37) % 1) : fisherAcc[a][i] / iv;
      const facing = Math.abs(bob.x - p.x) < 60 ? 0 : Math.sign(bob.x - p.x);
      const base = rodTip(p, bob);
      const sw = V ? 0 : fisherSwing[a][i];
      let tip = base;
      if (sw > 0) {
        // kleiner Schwung: Rute hoch & zurück, dann Bobber neu auswerfen
        const k = 1 - sw / SWING_TIME, lift = Math.sin(Math.min(1, k * 1.6) * Math.PI);
        tip = { x: base.x - facing * 18 * lift, y: base.y - 34 * lift };
        if (k > 0.55) { const q = (k - 0.55) / 0.45; const bx = tip.x + (bob.x - tip.x) * q, by = tip.y + (bob.y - tip.y) * q - Math.sin(q * Math.PI) * 50; drawLine(ctx, tip, { x: bx, y: by }, t + i); drawBobber(ctx, bx, by, t + i, false); }
      } else {
        drawLine(ctx, tip, bob, t + i);
        drawBobber(ctx, bob.x, bob.y, t + i, prog > 0.82 && iv > 1.2);
      }
      const G = fsr.gear;
      let avgL = 0, minT = 9; GEAR.forEach(g => { avgL += G[g.id].l; minT = Math.min(minT, G[g.id].t); }); avgL = Math.round(avgL / 6);
      const er = fsr.enchant ? fsr.enchant.r : -1;
      if (er >= 0 && !potato()) emitAura(fx.particles, p, tip, er, t, frameDt);
      const flv = fisherLvl(fsr), master = flv >= FISHER_MAX_LVL;
      ents.push({ y: p.y, draw: () => {
        if (master) X2.drawMasterBack(ctx, p, t + i);
        if (er >= 0 && !potato()) drawAuraBack(ctx, p, er, t + i);
        drawChar(ctx, p.x, p.y, fisherLook(a, i, fsr.gear), { facing, t, seed: i, rod: tip, rodColor: ROD_COLORS[a][G.rod.t] });
        if (er >= 0 && !potato()) drawAuraFront(ctx, p, tip, facing, er, t + i);
        drawStars(ctx, p.x, p.y - 128, minT + 1, TIER_COLORS[minT]);
        textOutlined(ctx, '+' + avgL, p.x, p.y + 16, 14, '#ffffff', 700);
        textOutlined(ctx, master ? 'MEISTER' : 'Lv ' + flv, p.x, p.y + 31, master ? 13 : 12, master ? '#ffd23a' : '#9adcff', 800);
        if (master) X2.drawMasterFront(ctx, p, t + i);
      } });
    } else if (!V) {
      const next = i === 0 || S.fishers[a][i - 1].hired;
      const cost = fisherCost(a, i);
      ents.push({ y: p.y, draw: () => drawSign(ctx, p.x, p.y, next ? 'Fischer' : 'Gesperrt', next ? fmt(cost) : '', next && S.coins >= cost, t) });
    }
  }
  // Spieler
  const pb = bobberPos(PLAYER_POS);
  const ps = V ? 'idle' : player.state;
  const ptip = playerTip(ps, player.t, t);
  const COS = Extras.cosOf(V);
  if (ps === 'wait' || ps === 'bite') { drawLine(ctx, ptip, pb, t); Extras.drawBobber(ctx, pb.x, pb.y, t, ps === 'bite', COS.bobber); }
  else if (ps === 'cast') {
    const k = player.t / CAST_TIME;
    if (k > 0.45) { const q = Math.min(1, (k - 0.45) / 0.55); const bx = ptip.x + (pb.x - ptip.x) * q, by = ptip.y + (pb.y - ptip.y) * q - Math.sin(q * Math.PI) * 90; drawLine(ctx, ptip, { x: bx, y: by }, t); Extras.drawBobber(ctx, bx, by, t, false, COS.bobber); }
    else { Extras.drawBobber(ctx, ptip.x, ptip.y + 22, t, false, COS.bobber); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(ptip.x, ptip.y); ctx.lineTo(ptip.x, ptip.y + 16); ctx.stroke(); }
  }
  ents.push({ y: PLAYER_POS.y, draw: () => {
    drawChar(ctx, PLAYER_POS.x, PLAYER_POS.y, V ? lookFromApp(V.p.look) : getPlayerLook(), { facing: 0, t, scale: 1.08, rod: ptip, rodColor: Extras.rodColor(COS.rod) || (V ? lookFromApp(V.p.look) : getPlayerLook()).hatC || '#e8402a', rodBehind: ptip.x < PLAYER_POS.x + 5 });
    Extras.drawRod(ctx, { x: PLAYER_POS.x + 7, y: PLAYER_POS.y - 24 }, ptip, COS.rod, t);
    textOutlined(ctx, V ? (V.p.name || 'Angler') : (S.playerName || 'Du'), PLAYER_POS.x, PLAYER_POS.y + 18, 16, '#ffef5a', 700);
    drawTitle(ctx, titleById(V ? V.p.title : S.title), PLAYER_POS.x, PLAYER_POS.y - 108, t, fx.particles);
    if (!V && ps === 'idle' && S.stats.manualCatches < 30) { ctx.globalAlpha = 0.65 + 0.35 * Math.sin(t * 4); textOutlined(ctx, 'Klick auf den Teich zum Angeln!', PLAYER_POS.x, PLAYER_POS.y - 150 + Math.sin(t * 3) * 4, 18, '#ffffff', 700); ctx.globalAlpha = 1; }
    if (ps === 'bite') { const sc = 1 + Math.sin(t * 14) * 0.08; ctx.save(); ctx.translate(PLAYER_POS.x, PLAYER_POS.y - 150); ctx.scale(sc, sc); textOutlined(ctx, 'JETZT KLICKEN!', 0, 0, 24, '#ffdf3a', 700); ctx.restore(); }
  } });
  if (!V) (S.petsOn || []).forEach((id, k) => { const P = PET_POS[k] || PET_POS[0]; ents.push({ y: PLAYER_POS.y + P[1], draw: () => Features.drawPet(ctx, PLAYER_POS.x + P[0], PLAYER_POS.y + P[1], t + k * 1.3, id, P[2]) }); });
  Extras.dekoEnts(ctx, COS.deko, t, ents);
  if (!DG) ents.push({ y: X2.WY, draw: () => X2.drawWagon(ctx, t) });
  ents.sort((x, y) => x.y - y.y).forEach(e => e.draw());
  if (DG) Dungeon.draw(ctx, t);
  if (!V) Abil.draw(ctx, t);
  if (!DG) Features.drawSky(ctx, t);
  if (!DG) X2.drawSky(ctx, t);

  // fliegende Fische
  fx.flights.forEach(fl => {
    const k = Math.min(1, fl.t / fl.dur);
    const x = fl.x0 + (fl.x1 - fl.x0) * k, y = fl.y0 + (fl.y1 - fl.y0) * k - Math.sin(k * Math.PI) * 90;
    drawFish(ctx, fl.f, x, y, 46 + k * 10, t, { flip: fl.x1 < fl.x0, noGlow: fl.f.r < 5 });
  });
  // Partikel
  fx.particles.forEach(q => {
    ctx.globalAlpha = Math.max(0, q.life / q.max); ctx.fillStyle = q.color;
    if (q.glow) { ctx.shadowColor = q.color; ctx.shadowBlur = 10; }
    if (q.type === 'star') drawStarShape(ctx, q.x, q.y, q.size * 1.4, q.rot);
    else if (q.type === 'ring') { ctx.strokeStyle = q.color; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(q.x, q.y, q.size + 1, 0, Math.PI * 2); ctx.stroke(); }
    else if (q.type === 'leaf') { ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.rot + q.life * 3); ctx.beginPath(); ctx.ellipse(0, 0, q.size, q.size * 0.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    else if (q.type === 'diamond') { ctx.beginPath(); ctx.moveTo(q.x, q.y - q.size * 1.4); ctx.lineTo(q.x + q.size * 0.8, q.y); ctx.lineTo(q.x, q.y + q.size * 1.4); ctx.lineTo(q.x - q.size * 0.8, q.y); ctx.closePath(); ctx.fill(); }
    else if (q.type === 'coin') { const sx = Math.abs(Math.cos(q.life * 8)); ctx.beginPath(); ctx.ellipse(q.x, q.y, q.size * Math.max(0.25, sx), q.size, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#a86a00'; ctx.lineWidth = 0.8; ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(q.x, q.y, q.size, 0, Math.PI * 2); ctx.fill(); }
    if (q.glow) ctx.shadowBlur = 0;
  });
  ctx.globalAlpha = 1;
  // Texte
  fx.texts.forEach(tx => {
    const k = 1 - tx.life / tx.max;
    ctx.globalAlpha = Math.min(1, tx.life * 2.5);
    const sc = k < 0.15 ? 0.6 + k / 0.15 * 0.4 : 1;
    ctx.save(); ctx.translate(tx.x, tx.y - k * 40); ctx.scale(sc, sc);
    textOutlined(ctx, tx.text, 0, 0, tx.size, tx.color, 700); ctx.restore();
  });
  ctx.globalAlpha = 1;
  // Blitz
  if (fx.flash > 0 && !potato() && S.settings.flash !== false) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = Math.min(0.28, fx.flash * 0.45); ctx.fillStyle = fx.flashColor; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.globalAlpha = 1; }
  if (fx.rare) drawRare(fx.rare);
}

function update(dt) {
  gameTime += dt;
  updatePlayer(dt);
  fx.flights.forEach(f => f.t += dt); fx.flights = fx.flights.filter(f => f.t < f.dur);
  fisherSwing.forEach(L => L.forEach((v, i) => L[i] = Math.max(0, v - dt)));
  fx.particles.forEach(q => { q.life -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += (q.grav !== undefined ? q.grav : 200) * dt; q.vx *= 0.98; q.rot += dt * 4; });
  fx.particles = fx.particles.filter(q => q.life > 0);
  const pCap = potato() ? 40 : 700; if (fx.particles.length > pCap) fx.particles.splice(0, fx.particles.length - pCap);
  fx.texts.forEach(t => t.life -= dt); fx.texts = fx.texts.filter(t => t.life > 0);
  if (fx.texts.length > 30) fx.texts.splice(0, fx.texts.length - 30);
  if (potato()) fx.shake = 0;
  fx.shake = Math.max(0, fx.shake - dt * 30); fx.flash = Math.max(0, fx.flash - dt * 1.5);
  if (fx.rare) { fx.rare.t += dt; if (fx.rare.t >= fx.rare.dur) fx.rare = null; }
  if (!fx.rare && fx.rareQueue.length) {
    fx.rare = fx.rareQueue.shift();
    Sfx.play('rare'); Music.duck(fx.rare.dur); if (S.settings.shake) fx.shake = fx.rare.big ? 14 : 8;
    if (fx.rareQueue.length > 3) fx.rareQueue.length = 3;
  }
}

let lastFrame = performance.now();
function maxFps() { return potato() ? 30 : (S && S.settings && S.settings.fps) || 60; }
function frame(now) {
  const lim = maxFps();
  if (lim < 999 && now - lastFrame < 1000 / lim - 2) { requestAnimationFrame(frame); return; }
  const dt = Math.min(0.1, (now - lastFrame) / 1000); lastFrame = now;
  frameDt = dt; update(dt); render(); UI.frame();
  requestAnimationFrame(frame);
}

// ---------------- Start ----------------
(function start() {
  const now = Date.now();
  const away = (now - (S.lastSave || now)) / 1000;
  ensureQuests(S);
  UI.init();
  let report = null;
  if (away > 60 && S.stats.hired > 0) {
    const r = simulateOffline(S, Math.min(away, offlineCap()));
    if (r.total > 0) report = [r, away];
  }
  Loader.run(() => {
    try { const rn = localStorage.getItem('angeltycoon_reset_notice'); if (rn) { localStorage.removeItem('angeltycoon_reset_notice'); setTimeout(() => UI.toast(ICONS.globe, rn === 'admin' ? 'Globaler Reset durchgeführt' : 'Das Spiel wurde zurückgesetzt', rn === 'admin' ? 'Alle Online-Daten wurden gelöscht – neuer Start!' : 'Der Admin hat alle Spielstände zurückgesetzt – viel Spaß beim Neustart!', '#ff9ae8'), 1500); } } catch (e) {}
    Music.start();
    const after = () => { if (report) UI.offlineReport(report[0], report[1]); };
    const creator = () => { if (!S.appearanceSet) UI.openCreator(true, () => Cutscene.play(after)); else after(); };
    if (!S.playerName) UI.askName(creator); else creator();
  });
  lastTick = Date.now();
  document.fonts && document.fonts.ready.then(() => { bgKey = ''; });
  requestAnimationFrame(frame);
  Online.init();
  Social.init();
  Boss.init();
  Features.init();
  Abil.init();
  Upd.init();
  Dungeon.init();
  Extras.init();
  X2.init();
})();
