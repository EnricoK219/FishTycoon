// ============================================================
//  ANGEL TYCOON – Dungeon „Die Tiefe“ (v3.8)
//  Tauchgang Etage für Etage: Fang-, Wächter-, Schatz- und Fluch-Etagen,
//  alle 5 Etagen ein Tiefen-Boss, alle 10 Etagen Rast (weiter oder auftauchen).
//  Relikte gelten nur für den Lauf, Tiefseeperlen kaufen dauerhafte Upgrades.
// ============================================================
function dgUp(id) { return (S.dg && S.dg.up && S.dg.up[id]) || 0; }
function dgRefreshKeys(s) {
  if (!s.dg) return;
  const d = dayKey();
  if (s.dg.keyDay !== d) { s.dg.keys = Math.max(s.dg.keys || 0, DG_DAILY_KEYS + ((s.dg.up && s.dg.up.bund) || 0)); s.dg.keyDay = d; }
}
function dgAddKeys(s, n) { if (!s.dg || !n) return; s.dg.keys = Math.min(99, (s.dg.keys || 0) + n); }

const Dungeon = {
  run: null, end: null, _hud: '', lastT: 0, hitT: 0, board: null, boardLoading: false,
  get active() { return !!this.run; },

  init() {
    dgRefreshKeys(S);
    setInterval(() => this.tick(), 100);
    window.addEventListener('beforeunload', () => { if (this.run) this.surface(false); });   // Spiel geschlossen: wie Notaufstieg
    for (const k in this.panels) UI.panels[k] = function (tab) { return Dungeon.panels[k].call(UI, tab); };
  },
  rel(id) { return (this.run && this.run.relics[id]) || 0; },
  curse(id) { return !!(this.run && this.run.curses[id]); },
  waitMult() { if (!this.run) return 1; return Math.max(0.3, 1 - 0.35 * this.rel('koeder')) * (this.curse('trueb') ? 1.4 : 1); },
  perfectBonus() { return this.run ? 0.2 * this.rel('hand') : 0; },
  cdMult() { return this.run && this.rel('flut') ? 0.5 : 1; },
  lootMult() { return 1 + Object.keys((this.run && this.run.curses) || {}).reduce((t, k) => t + (DG_CURSES.find(c => c.id === k) || { loot: 0 }).loot, 0); },
  pearlMult() { return (1 + 0.1 * dgUp('perle')) * (1 + 0.4 * this.rel('perlen')) * (1 + 0.01 * Object.keys(S.dg.caught).length); },
  dmgMult() { return (1 + 0.5 * this.rel('zahn')) * (1 + 0.15 * dgUp('harpo')); },
  maxHearts() { return DG_HEARTS + dgUp('herz') + this.rel('herz') - (this.curse('fragil') ? 1 : 0); },

  // ---------------- Lauf starten / beenden ----------------
  start() {
    dgRefreshKeys(S);
    if (this.run || VISIT || S.dg.keys < 1) { Sfx.play('error'); return; }
    S.dg.keys--; S.dg.runs++;
    this.end = null;
    this.run = { floor: 1, hearts: 0, relics: {}, curses: {}, loot: { pearls: 0, coins: 0, items: {} }, fish: {}, perfects: 0, choice: null, f: null, done: 0, bestBefore: S.dg.best, startedAt: Date.now() };
    for (let k = 0; k < dgUp('start'); k++) { const r = DG_RELICS.filter(x => !x.instant)[Math.floor(Math.random() * (DG_RELICS.length - 1))]; this.run.relics[r.id] = (this.run.relics[r.id] || 0) + 1; }
    this.run.hearts = this.maxHearts();
    UI.close(); bgKey = ''; player.state = 'idle'; player.t = 0; fx.flights = []; fx.texts = [];
    document.body.classList.add('in-dungeon');
    Sfx.play('legendary'); fx.flash = 0.4; fx.flashColor = '#1a5aa8';
    this.setupFloor();
    saveGame();
  },
  setupFloor() {
    const R = this.run, n = R.floor;
    let type;
    if (n % 5 === 0) type = 'boss';
    else {
      const x = Math.random();
      type = n <= 2 ? (x < 0.65 ? 'catch' : 'guardian') : x < 0.48 ? 'catch' : x < 0.76 ? 'guardian' : x < 0.88 ? 'treasure' : 'curse';
    }
    const base = { catch: 40, guardian: 45, boss: 60 }[type] || 0;
    const time = Math.max(15, base + 10 * this.rel('zeit') + 3 * dgUp('anzug') - (this.curse('druck') ? 8 : 0) - (type === 'catch' && this.rel('rausch') ? 5 * this.rel('rausch') : 0));
    const hpMult = this.curse('panzer') ? 1.4 : 1;
    const mon = type === 'boss' ? DEEP_FISH[Math.min(19, 8 + Math.floor(n / 5))] : DEEP_FISH[Math.min(17, 2 + Math.floor(n / 3) + Math.floor(Math.random() * 3))];
    R.f = { type, time, left: time, need: Math.round(5 + n * 0.35), prog: 0, max: Math.round((type === 'boss' ? 70 + n * 16 : 26 + n * 7.5) * hpMult), hp: 0, mon, t0: Date.now() };
    R.f.hp = R.f.max;
    if (type === 'treasure') this.offerTreasure();
    else if (type === 'curse') this.offerCurse();
    else { const L = { catch: 'Fang-Etage', guardian: 'Wächter-Etage', boss: 'TIEFEN-BOSS' }[type]; addText(PLAYER_POS.x, PLAYER_POS.y - 220, 'Etage ' + n + ' – ' + L, type === 'boss' ? '#ff5a7a' : '#7ae8ff', type === 'boss' ? 36 : 28, 2); if (type === 'boss') { Sfx.play('legendary'); fx.shake = Math.max(fx.shake, 8); } }
  },
  surface(full) {   // full = sicher aufgetaucht (100%), sonst 50%
    const R = this.run; if (!R) return;
    const k = full ? 1 : 0.5, L = R.loot;
    const got = { pearls: Math.floor(L.pearls * k), coins: Math.floor(L.coins * k), items: {} };
    for (const id in L.items) { const n = Math.floor(L.items[id] * k); if (n > 0) got.items[id] = n; }
    S.dg.pearls += got.pearls; if (got.coins) earn(S, got.coins);
    for (const id in got.items) addItem(S, id, got.items[id]);
    if (R.done > S.dg.best) S.dg.best = R.done;
    this.end = { full, reached: R.done, got, fish: R.fish, newBest: R.done > R.bestBefore };
    this.run = null; bgKey = ''; document.body.classList.remove('in-dungeon');
    player.state = 'idle'; player.t = 0; fx.flights = []; fx.texts = [];
    Sfx.play(full ? 'legendary' : 'click');
    saveGame(); Online.enabled && Online.submit && Online.submit();
    this.renderHud(true);
  },

  // ---------------- Ablauf pro Etage ----------------
  tick() {
    const now = performance.now(), dt = Math.min(0.5, (now - (this.lastT || now)) / 1000); this.lastT = now;
    if (!S || !S.dg) return;
    if (this.run) {
      const R = this.run, F = R.f;
      const paused = R.choice || (UI.modal && UI.modal.type) || fx.rare || document.getElementById('cutscene');
      if (F && !paused && (F.type === 'catch' || F.type === 'guardian' || F.type === 'boss')) {
        F.left -= dt;
        if (F.left <= 0) this.failFloor();
      }
    }
    this.renderHud();
  },
  shieldOn() { const F = this.run && this.run.f; return !!(F && F.type === 'boss' && ((F.time - F.left) % 14) > 9); },
  failFloor() {
    const R = this.run;
    if (R.relics.panzer > 0) { R.relics.panzer--; if (!R.relics.panzer) delete R.relics.panzer; addText(PLAYER_POS.x, PLAYER_POS.y - 200, 'Panzerschale schützt dich!', '#a8c8e8', 28, 1.8); }
    else { R.hearts--; Sfx.play('error'); fx.flash = 0.35; fx.flashColor = '#ff2a4a'; fx.shake = Math.max(fx.shake, 10); addText(PLAYER_POS.x, PLAYER_POS.y - 200, 'Zeit abgelaufen! −1 Leben', '#ff5a7a', 30, 2); }
    if (R.hearts <= 0) { this.surface(false); return; }
    R.f.left = R.f.time; R.f.prog = 0; R.f.hp = R.f.max;   // Etage neu versuchen
  },
  credit(perfect, r) {
    const R = this.run, F = R && R.f; if (!F || R.choice) return;
    if (F.type === 'catch') {
      let inc = 1 + (perfect ? 1 : 0) + this.rel('rausch'); if (this.rel('haken') && Math.random() < 0.3 * this.rel('haken')) inc++;
      F.prog = Math.min(F.need, F.prog + inc);
      if (F.prog >= F.need) this.clearFloor();
    } else if (F.type === 'guardian' || F.type === 'boss') {
      if (this.shieldOn() && !perfect) { addText(POND.x, POND.y - 140, 'Abgeprallt! Nur perfekte Fänge!', '#a8d8ff', 24, 1.2); Sfx.play('error'); return; }
      const d = Math.round((3 + r * 2) * (perfect ? 2 : 1) * this.dmgMult() * (F.type === 'boss' ? 1 : 1.2));
      F.hp = Math.max(0, F.hp - d); this.hitT = gameTime;
      addText(POND.x + (Math.random() - 0.5) * 120, POND.y - 110, '−' + d, '#ff5a6a', 30, 1.1);
      if (F.hp <= 0) this.clearFloor();
    }
  },
  abilityHit(A, n) {   // Spezialfähigkeiten wirken auch in der Tiefe
    const R = this.run, F = R && R.f; if (!F || R.choice) return;
    if (F.type === 'catch') { const inc = Math.max(1, Math.ceil(n / 3)); F.prog = Math.min(F.need, F.prog + inc); addText(POND.x, POND.y - 60, '+' + inc + ' Fang', abilColor(A.id), 26, 1.4); if (F.prog >= F.need) this.clearFloor(); }
    else if (F.type === 'guardian' || F.type === 'boss') { const d = Math.round(n * 4 * this.dmgMult()); F.hp = Math.max(0, F.hp - d); this.hitT = gameTime; addText(POND.x, POND.y - 140, '−' + d, abilColor(A.id), 34, 1.4); if (F.hp <= 0) this.clearFloor(); }
  },
  clearFloor() {
    const R = this.run, F = R.f, n = R.floor, boss = F.type === 'boss';
    const lm = this.lootMult();
    const pearls = Math.max(1, Math.round((1 + n * 0.3) * (boss ? 4 : 1) * this.pearlMult() * lm));
    const coins = Math.round(Math.max(500, incomePerSecond(S)) * (12 + n * 2) * (boss ? 3 : 1) * (1 + 0.6 * this.rel('gold')) * lm);
    R.loot.pearls += pearls; R.loot.coins += coins;
    const items = {};
    if (boss) {
      const ar = Math.min(AREAS.length - 1, S.unlockedAreas - 1);
      items[pickArtifact(ar, Math.random())] = 1;
      items[['pot_luck', 'pot_coin', 'pot_speed'][Math.floor(Math.random() * 3)]] = 2;
      if (n % 10 === 0) { items[eventDice(S)] = 1; items.pot_mega = 1; }
      if (n >= 25) items['tmat_' + ar] = 2;
    } else if (Math.random() < 0.25) items['mat_' + Math.min(AREAS.length - 1, S.unlockedAreas - 1)] = 2 + Math.floor(n / 10);
    for (const id in items) R.loot.items[id] = (R.loot.items[id] || 0) + items[id];
    R.done = n; if (n > S.dg.best) S.dg.best = n;
    Sfx.play(boss ? 'legendary' : 'unlock'); fx.flash = boss ? 0.45 : 0.2; fx.flashColor = boss ? '#ffd23a' : '#7ae8ff';
    burst(POND.x, POND.y - 40, boss ? 50 : 24, ['#7ae8ff', '#ffffff', '#c87aff', '#ffd23a'], 240, 'star');
    addText(PLAYER_POS.x, PLAYER_POS.y - 220, (boss ? 'BOSS BESIEGT! ' : 'Etage ' + n + ' geschafft! ') + '+' + pearls + ' Perlen', '#ffd23a', boss ? 34 : 28, 2);
    R.f = null;
    if (boss && n % 10 === 0) { R.choice = { type: 'rest' }; return; }
    this.offerRelic();
  },
  next() { const R = this.run; R.choice = null; R.floor++; this.setupFloor(); },
  offerRelic() {
    const pool = DG_RELICS.slice(), opts = [];
    while (opts.length < 3 && pool.length) opts.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0].id);
    this.run.choice = { type: 'relic', opts };
  },
  offerTreasure() {
    const n = this.run.floor, ar = Math.min(AREAS.length - 1, S.unlockedAreas - 1), lm = this.lootMult();
    const all = [
      { k: 'pearls', v: Math.round((4 + n * 0.8) * this.pearlMult() * lm), label: 'Tiefseeperlen', icon: 'gem' },
      { k: 'coins', v: Math.round(Math.max(500, incomePerSecond(S)) * (40 + n * 5) * lm), label: 'Coins', icon: 'coin' },
      { k: 'item', id: pickArtifact(ar, Math.random()), v: 1 },
      { k: 'item', id: ['pot_luck', 'pot_coin', 'pot_speed'][Math.floor(Math.random() * 3)], v: 3 },
      { k: 'item', id: 'tmat_' + ar, v: 1 + Math.floor(n / 15) },
      { k: 'heart', v: 1, label: 'Leben auffüllen', icon: 'heart' },
      { k: 'key', v: 1, label: 'Tauchschlüssel', icon: 'anchor' },
    ];
    const opts = []; while (opts.length < 3) { const o = all.splice(Math.floor(Math.random() * all.length), 1)[0]; opts.push(o); }
    this.run.choice = { type: 'treasure', opts, picks: Math.min(opts.length, 1 + this.rel('karte')), taken: [] };   // nie mehr Picks als Belohnungen
    Sfx.play('epic');
  },
  offerCurse() { this.run.choice = { type: 'curse', c: DG_CURSES.filter(c => !this.run.curses[c.id])[Math.floor(Math.random() * DG_CURSES.filter(c => !this.run.curses[c.id]).length)] || null }; if (!this.run.choice.c) this.next(); },
  choose(d) {
    const R = this.run;
    if (!R) { if (d.k === 'close') { this.end = null; this.renderHud(true); } return; }
    const C = R.choice; if (!C) return;
    if (C.type === 'relic') {
      if (d.k !== 'skip') { const id = C.opts[+d.k]; R.relics[id] = (R.relics[id] || 0) + 1; if (id === 'herz') R.hearts++; Sfx.play('buy'); }
      this.next();
    } else if (C.type === 'treasure') {
      const i = +d.k; if (C.taken.includes(i)) return;
      const o = C.opts[i]; C.taken.push(i);
      if (o.k === 'pearls') R.loot.pearls += o.v; else if (o.k === 'coins') R.loot.coins += o.v;
      else if (o.k === 'item') R.loot.items[o.id] = (R.loot.items[o.id] || 0) + o.v;
      else if (o.k === 'heart') R.hearts = this.maxHearts();
      else if (o.k === 'key') dgAddKeys(S, 1);
      Sfx.play('coin');
      if (C.taken.length >= Math.min(C.picks, C.opts.length)) this.next();
    } else if (C.type === 'curse') {
      if (d.k === 'yes') { R.curses[C.c.id] = 1; if (C.c.id === 'fragil') R.hearts = Math.min(R.hearts, this.maxHearts()); if (R.hearts <= 0) R.hearts = 1; Sfx.play('epic'); fx.flash = 0.3; fx.flashColor = '#8a2aff'; }
      this.next();
    } else if (C.type === 'rest') {
      if (d.k === 'go') this.next(); else this.surface(true);
    }
  },

  // ---------------- Angeln in der Tiefe ----------------
  rollFish() {
    const n = this.run.floor, L = (1 + n * 0.5) * (1 + this.rel('kompass')) * (1 + 0.2 * dgUp('licht'));
    const ch = rarityChances(L).slice(0, 12), tot = ch.reduce((a, b) => a + b, 0);
    let x = Math.random() * tot, r = 0; for (; r < 11; r++) { x -= ch[r]; if (x < 0) break; }
    if (r === 11 && n < 30) r = 10;
    const pool = DEEP_FISH.filter(f => f.r === r); return pool[Math.floor(Math.random() * pool.length)];
  },
  manualCatch(perfect) {
    const R = this.run;
    const f = this.rollFish(), first = !S.dg.caught[f.id];
    S.dg.caught[f.id] = (S.dg.caught[f.id] || 0) + 1; R.fish[f.id] = (R.fish[f.id] || 0) + 1;
    S.stats.manualCatches++; questEvent(S, 'manual', 1); if (perfect) { S.stats.perfect++; questEvent(S, 'perfect', 1); }
    gainXP(S, f, true, perfect);
    const bob = bobberPos(PLAYER_POS); splash(bob.x, bob.y); flyFish(f, bob, PLAYER_POS);
    addText(PLAYER_POS.x, PLAYER_POS.y - 110, f.name, RARITIES[f.r].color, 26, 1.5);
    if (perfect) addText(PLAYER_POS.x, PLAYER_POS.y - 145, 'PERFEKT!', '#ffef5a', 30, 1.4);
    Extras.catchFx(PLAYER_POS.x, PLAYER_POS.y, S.cos && S.cos.fx);
    if (first) { UI.toast(fishIcon(f, 48), 'Neuer Tiefsee-Fisch!', f.name + ' (' + RARITIES[f.r].name + ')', RARITIES[f.r].color); Sfx.play('legendary'); }
    else Sfx.play(perfect ? 'perfect' : 'catch');
    if (perfect) { R.perfects++; if (this.rel('stern') && R.perfects % 5 === 0 && R.hearts < this.maxHearts()) { R.hearts++; addText(PLAYER_POS.x, PLAYER_POS.y - 180, '+1 Leben (Seestern)', '#ff7a9a', 24, 1.5); } }
    player.streak = perfect ? (player.streak || 0) + 1 : 0;
    this.credit(perfect, f.r);
    player.state = 'reel'; player.t = 0;
  },
  missed() {   // Biss verpasst: Fisch weg, kostet 3 Sekunden
    const F = this.run && this.run.f;
    if (F && F.left > 0) F.left = Math.max(0.5, F.left - 3);
    addText(PLAYER_POS.x, PLAYER_POS.y - 150, 'Entwischt! −3 Sek.', '#ff9a7a', 24, 1.2);
    player.state = 'reel'; player.t = 0;
  },

  // ---------------- Zeichnen (Weltkoordinaten) ----------------
  draw(ctx, t) {
    const R = this.run; if (!R) return;
    const F = R.f;
    if (F && (F.type === 'guardian' || F.type === 'boss')) {
      const L = F.type === 'boss' ? 300 : 210, hit = Math.max(0, 1 - (gameTime - this.hitT) * 4);
      const x = POND.x + Math.sin(t * 0.5) * 50, y = POND.y + Math.sin(t * 1.2) * 10 + 10;
      ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#000'; ell(ctx, x, y + 40, L * 0.5, L * 0.1); ctx.fill(); ctx.restore();
      ctx.save();
      if (hit > 0) { ctx.shadowColor = '#ff3a4a'; ctx.shadowBlur = 40 * hit; }
      else { ctx.shadowColor = RARITIES[F.mon.r].color; ctx.shadowBlur = 24; }
      drawFish(ctx, F.mon, x + (hit ? (Math.random() - 0.5) * 10 * hit : 0), y, L, t, { flip: Math.cos(t * 0.5) < 0 });
      ctx.restore();
      if (this.shieldOn()) { ctx.save(); ctx.globalAlpha = 0.45 + 0.15 * Math.sin(t * 6); ctx.strokeStyle = '#a8e8ff'; ctx.lineWidth = 6; ctx.shadowColor = '#a8e8ff'; ctx.shadowBlur = 20; ell(ctx, x, y - 10, L * 0.62, L * 0.32); ctx.stroke(); ctx.globalAlpha = 0.12; ctx.fillStyle = '#a8e8ff'; ctx.fill(); ctx.restore(); }
    }
    // dunkler Rand: die Tiefe
    const X0 = Math.min(0, view.vx0 || 0), X1 = Math.max(1600, view.vx1 || 1600), Y0 = Math.min(0, view.vy0 || 0), Y1 = Math.max(900, view.vy1 || 900);
    const g = ctx.createRadialGradient(POND.x, POND.y + 60, 260, POND.x, POND.y + 60, Math.hypot(X1 - X0, Y1 - Y0) * 0.55);
    g.addColorStop(0, 'rgba(0,4,16,0)'); g.addColorStop(1, 'rgba(0,4,16,' + Math.min(0.75, 0.45 + R.floor * 0.004) + ')');
    ctx.fillStyle = g; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
    for (let i = 0; i < 16; i++) { const r = hash01(i * 3.7), per = 6 + r * 6, ph = ((t + r * per) % per) / per; ctx.globalAlpha = 0.35 * (1 - ph); ctx.strokeStyle = '#a8e0ff'; ctx.lineWidth = 1.5; circ(ctx, X0 + hash01(i * 9.1) * (X1 - X0) + Math.sin(t + i) * 8, Y1 - ph * (Y1 - Y0), 2 + r * 4); ctx.stroke(); }
    ctx.globalAlpha = 1;
  },

  // ---------------- Anzeige im Spiel ----------------
  renderHud(force) {
    let el = document.getElementById('dg-hud');
    if (!el) { el = document.createElement('div'); el.id = 'dg-hud'; document.getElementById('ui').insertBefore(el, document.getElementById('modal-root')); }
    let h = '';
    const R = this.run;
    if (R) {
      const F = R.f, mh = this.maxHearts();
      const hearts = Array.from({ length: Math.max(mh, R.hearts) }, (_, k) => '<i class="dg-heart' + (k < R.hearts ? ' on' : '') + '">' + ICONS.heart + '</i>').join('');
      let obj = '';
      if (F && F.type === 'catch') obj = '<div class="dg-obj">Fange <b>' + F.need + '</b> Fische · perfekte zählen doppelt</div><div class="bar dg-bar"><div style="width:' + (F.prog / F.need * 100) + '%"></div><span>' + F.prog + '/' + F.need + '</span></div>';
      else if (F && (F.type === 'guardian' || F.type === 'boss')) obj = '<div class="dg-obj">' + (F.type === 'boss' ? '<b class="dg-boss">TIEFEN-BOSS</b> ' : 'Wächter: ') + F.mon.name + (this.shieldOn() ? ' · <b class="dg-shield">Schild – nur perfekte Fänge!</b>' : '') + '</div><div class="bar dg-bar hp"><div style="width:' + (F.hp / F.max * 100) + '%"></div><span>' + fmt(F.hp) + '/' + fmt(F.max) + '</span></div>';
      const time = F && F.left !== undefined && (F.type === 'catch' || F.type === 'guardian' || F.type === 'boss') ? '<div class="dg-time' + (F.left < 10 ? ' low' : '') + '">' + Math.ceil(F.left) + 's</div>' : '';
      const rel = Object.keys(R.relics).map(id => { const X = DG_REL[id]; return '<i class="dg-rel" style="--rc:' + X.color + '" title="' + X.name + ': ' + X.text + '">' + ICONS[X.icon] + (R.relics[id] > 1 ? '<b>' + R.relics[id] + '</b>' : '') + '</i>'; }).join('') +
        Object.keys(R.curses).map(id => { const C = DG_CURSES.find(c => c.id === id); return '<i class="dg-rel curse" title="Fluch: ' + C.name + ' – ' + C.text + '">' + ICONS.flame + '</i>'; }).join('');
      h = '<div class="dg-top"><div class="dg-floor"><small>Die Tiefe</small><b>Etage ' + R.floor + '</b></div><div class="dg-mid">' + obj + '</div>' + time + '</div>' +
        '<div class="dg-row"><div class="dg-hearts">' + hearts + '</div><div class="dg-rels">' + rel + '</div><div class="dg-loot"><span>' + ICONS.gem + fmt(R.loot.pearls) + '</span><span>' + ICONS.coin + fmt(R.loot.coins) + '</span>' + (Object.keys(R.loot.items).length ? '<span>' + ICONS.bag + Object.values(R.loot.items).reduce((t, x) => t + x, 0) + '</span>' : '') + '</div>' +
        '<button class="btn grey small" data-act="d_flee" title="Sofort auftauchen – du behältst nur die Hälfte der Beute">Notaufstieg (50%)</button></div>';
      if (R.choice) h += this.choiceHtml(R.choice);
    } else if (this.end) h = this.endHtml();
    if (force || h !== this._hud) { el.innerHTML = h; this._hud = h; el.style.display = h ? '' : 'none'; el.classList.toggle('full', !!(R && R.choice) || !!(!R && this.end)); }
  },
  rewardLine(o) {
    if (o.k === 'item') return '<img src="' + itemIcon(o.id, 56) + '"><b>' + o.v + '× ' + ITEMS[o.id].name + '</b>';
    return '<i class="dg-ic">' + ICONS[o.icon] + '</i><b>' + (o.k === 'heart' ? 'Alle Leben auffüllen' : o.k === 'key' ? '+1 Tauchschlüssel' : '+' + fmt(o.v) + ' ' + o.label) + '</b>';
  },
  choiceHtml(C) {
    let h = '<div class="dg-choice"><div class="dg-ch-box">';
    if (C.type === 'relic') {
      h += '<div class="dg-ch-t">Etage geschafft! Wähle ein Relikt</div><div class="dg-ch-s">Gilt bis zum Ende dieses Tauchgangs</div><div class="dg-cards">' +
        C.opts.map((id, k) => { const X = DG_REL[id], have = this.rel(id); return '<button class="dg-card" style="--rc:' + X.color + '" data-act="d_ch" data-k="' + k + '"><i class="dg-ic big">' + ICONS[X.icon] + '</i><b>' + X.name + (have ? ' <small>(' + (have + 1) + '×)</small>' : '') + '</b><span>' + X.text + '</span></button>'; }).join('') +
        '</div><button class="btn grey small" data-act="d_ch" data-k="skip">Überspringen</button>';
    } else if (C.type === 'treasure') {
      h += '<div class="dg-ch-t">Schatz-Etage!</div><div class="dg-ch-s">Wähle ' + (C.picks > 1 ? (C.picks - C.taken.length) + ' von 3' : '1 von 3') + ' Belohnungen</div><div class="dg-cards">' +
        C.opts.map((o, k) => '<button class="dg-card treasure' + (C.taken.includes(k) ? ' taken' : '') + '" data-act="d_ch" data-k="' + k + '">' + this.rewardLine(o) + '</button>').join('') + '</div>';
    } else if (C.type === 'curse') {
      h += '<div class="dg-ch-t curse">Ein Fluch liegt auf dieser Etage</div><div class="dg-ch-s">Nimmst du ihn an, gilt er bis zum Ende – dafür gibt es mehr Beute.</div><div class="dg-cards"><div class="dg-card curse"><i class="dg-ic big">' + ICONS.flame + '</i><b>' + C.c.name + '</b><span>' + C.c.text + '</span><span class="dg-plus">+' + Math.round(C.c.loot * 100) + '% Beute</span></div></div>' +
        '<div class="btnrow"><button class="btn red" data-act="d_ch" data-k="yes">Fluch annehmen</button><button class="btn grey" data-act="d_ch" data-k="no">Ablehnen</button></div>';
    } else if (C.type === 'rest') {
      const L = this.run.loot;
      h += '<div class="dg-ch-t">Rastplatz – Etage ' + this.run.floor + '</div><div class="dg-ch-s">Hier kannst du sicher auftauchen und behältst <b>alles</b>. Tauchst du weiter und scheiterst, verlierst du die Hälfte.</div>' +
        '<div class="dg-lootbig"><span>' + ICONS.gem + fmt(L.pearls) + ' Perlen</span><span>' + ICONS.coin + fmt(L.coins) + ' Coins</span><span>' + ICONS.bag + Object.values(L.items).reduce((t, x) => t + x, 0) + ' Items</span></div>' +
        '<div class="btnrow"><button class="btn gold big" data-act="d_ch" data-k="up">Auftauchen & Beute sichern</button><button class="btn blue big" data-act="d_ch" data-k="go">Weiter tauchen</button></div>';
    }
    return h + '</div></div>';
  },
  endHtml() {
    const E = this.end, fishN = Object.values(E.fish || {}).reduce((t, x) => t + x, 0);
    return '<div class="dg-choice"><div class="dg-ch-box"><div class="dg-ch-t' + (E.full ? '' : ' curse') + '">' + (E.full ? 'Sicher aufgetaucht!' : 'Tauchgang beendet') + '</div>' +
      '<div class="dg-ch-s">' + (E.full ? 'Du behältst die ganze Beute.' : 'Du bist mit halber Beute aufgetaucht.') + ' Geschafft: <b>' + E.reached + (E.reached === 1 ? ' Etage' : ' Etagen') + '</b>' + (E.newBest ? ' · <b class="dg-best">Neuer Rekord!</b>' : '') + '</div>' +
      '<div class="dg-lootbig"><span>' + ICONS.gem + fmt(E.got.pearls) + ' Perlen</span><span>' + ICONS.coin + fmt(E.got.coins) + ' Coins</span>' + Object.keys(E.got.items).map(id => '<span><img src="' + itemIcon(id, 28) + '">' + E.got.items[id] + '× ' + ITEMS[id].name + '</span>').join('') + '<span>' + ICONS.fish + fishN + ' Tiefsee-Fische</span></div>' +
      '<div class="btnrow"><button class="btn gold" data-act="d_ch" data-k="close">Weiter</button>' + (S.dg.keys > 0 ? '<button class="btn blue" data-act="d_again">Nochmal tauchen (' + S.dg.keys + ' Schlüssel)</button>' : '') + '</div></div></div>';
  },

  // ---------------- Rangliste ----------------
  async loadBoard() {
    if (this.boardLoading || !Online.enabled) return;
    this.boardLoading = true;
    try {
      let list;
      try { list = await Online.top('depth'); }
      catch (e) {   // ohne ".indexOn: depth" in den Regeln: aus den Top-Spielern lokal sortieren
        const enc = v => encodeURIComponent(JSON.stringify(v));
        const res = await Online.req('players', { q: '?orderBy=' + enc('coinsEarned') + '&limitToLast=200' });
        list = Object.values(res || {}).filter(p => p && p.id);
      }
      list = list.filter(p => (p.depth || 0) > 0).sort((a, b) => (b.depth || 0) - (a.depth || 0)).slice(0, 25);
      this.board = { list, t: Date.now() };
    } catch (e) { this.board = { list: [], err: e.message || String(e), t: Date.now() }; }
    this.boardLoading = false;
  },
  boardHtml() {
    if (!Online.enabled) return '<div class="empty">Die Online-Rangliste braucht eine Datenbank-Verbindung (Einstellungen).</div>';
    if (!this.board || Date.now() - this.board.t > 30000) this.loadBoard();
    if (!this.board) return '<div class="empty">Lade…</div>';
    if (this.board.err) return '<div class="empty">Fehler: ' + esc(this.board.err) + '</div>';
    const L = this.board.list.slice(), me = { id: S.playerId, name: S.playerName || 'Du', depth: S.dg.best };
    if (!L.find(p => p.id === S.playerId) && me.depth > 0) L.push(me);
    L.sort((a, b) => (b.depth || 0) - (a.depth || 0));
    if (!L.length) return '<div class="empty">Noch keine Tauchgänge – sei der Erste!</div>';
    return '<div class="list">' + L.map((p, k) => '<div class="row lb' + (p.id === S.playerId ? ' me' : '') + '"><div class="lb-rank">' + (k + 1) + '</div><div class="grow"><div class="name">' + esc(p.name || 'Angler') + '</div></div><div class="lb-val">' + ICONS.anchor + ' Etage <b>' + (p.depth || 0) + '</b></div></div>').join('') + '</div>';
  },

  // ---------------- Fenster ----------------
  panels: {
    dungeon(tab) {
      tab = tab >= 0 && tab <= 3 ? tab : 0; dgRefreshKeys(S);
      const D = S.dg, R = Dungeon.run;
      const tabs = ['Tauchgang', 'Perlen-Shop', 'Tiefsee-Index', 'Rangliste'].map((n, k) => '<button class="tab ' + (tab === k ? 'active' : '') + '" data-act="tab" data-t="' + k + '">' + n + '</button>').join('');
      let body = '<div class="dg-head"><div class="dg-stat"><i>' + ICONS.anchor + '</i><b>' + D.keys + '</b><span>Schlüssel</span></div><div class="dg-stat"><i>' + ICONS.gem + '</i><b>' + fmt(D.pearls) + '</b><span>Tiefseeperlen</span></div><div class="dg-stat"><i>' + ICONS.trophy + '</i><b>' + D.best + '</b><span>Rekord-Etage</span></div><div class="dg-stat"><i>' + ICONS.fish + '</i><b>' + Object.keys(D.caught).length + '/' + DEEP_FISH.length + '</b><span>Tiefsee-Fische</span></div></div>';
      if (tab === 0) {
        body += R ? '<div class="dg-start"><div class="dg-start-t">Du bist gerade auf Etage ' + R.floor + '</div><button class="btn blue big" data-act="close">Zurück zum Tauchgang</button></div>'
          : '<div class="dg-start"><div class="dg-start-t">Bereit zum Abtauchen?</div><button class="btn gold big ' + (D.keys > 0 ? '' : 'disabled') + '" data-act="d_start">' + ICONS.anchor + ' Tauchgang starten (1 Schlüssel)</button>' +
            '<div class="sub">Jeden Tag gibt es ' + (DG_DAILY_KEYS + dgUp('bund')) + ' Gratis-Schlüssel. Weitere bekommst du von Weltbossen, Expeditionen, Aufträgen und Schatz-Etagen.</div>' +
            '<button class="btn blue small ' + (D.pearls >= DG_KEY_PRICE ? '' : 'disabled') + '" data-act="d_key">Schlüssel kaufen · ' + DG_KEY_PRICE + ' Perlen</button></div>';
        body += '<div class="section-title">So funktioniert die Tiefe</div><div class="dg-rules">' +
          [['fish', 'Fang-Etage', 'Fange in der Zeit genug Fische – selbst angeln, perfekte Fänge zählen doppelt.'],
           ['swords', 'Wächter-Etage', 'Ein Monsterfisch mit Lebensleiste: jeder Fang macht Schaden, seltene Fische mehr.'],
           ['gem', 'Schatz-Etage', 'Wähle 1 von 3 Belohnungen.'],
           ['flame', 'Fluch-Etage', 'Nimm freiwillig einen Nachteil an – dafür gibt es bis zum Ende mehr Beute.'],
           ['crystal', 'Tiefen-Boss (alle 5 Etagen)', 'Viel Leben und ein Schild, bei dem nur perfekte Fänge treffen.'],
           ['star', 'Relikte', 'Nach jeder geschafften Etage: 1 von 3 Boni, die nur für diesen Tauchgang gelten.'],
           ['heart', 'Leben', 'Läuft die Zeit ab, kostet das 1 Leben und die Etage beginnt neu. Ein verpasster Biss kostet 3 Sekunden.'],
           ['anchor', 'Rastplatz (alle 10 Etagen)', 'Sicher auftauchen und alles behalten – oder weiter, mit Risiko: Scheiterst du, behältst du nur die Hälfte.'],
           ['up', 'Spezialfähigkeiten', 'Wirken auch in der Tiefe: Würfe zählen als Fänge, gegen Wächter machen sie Schaden.']]
          .map(([ic, t, d]) => '<div class="dg-rule"><i>' + ICONS[ic] + '</i><div><b>' + t + '</b><span>' + d + '</span></div></div>').join('') + '</div>';
      } else if (tab === 1) {
        body += '<div class="hint">Tiefseeperlen gibt es für jede geschaffte Etage (Bosse ×4). Jeder entdeckte Tiefsee-Fisch gibt dauerhaft +1% Perlen.</div><div class="list">' +
          DG_SHOP.map(u => { const l = dgUp(u.id), max = l >= u.max, c = max ? 0 : u.cost(l);
            return '<div class="row"><i class="ic big">' + ICONS[u.icon] + '</i><div class="grow"><div class="name">' + u.name + ' <span class="lvl">' + l + '/' + u.max + '</span></div><div class="sub">' + u.desc + '</div></div>' +
              (max ? '<div class="claimed">MAX</div>' : '<button class="btn gold small ' + (D.pearls >= c ? '' : 'disabled') + '" data-act="d_buy" data-id="' + u.id + '">' + ICONS.gem + ' ' + fmt(c) + '</button>') + '</div>'; }).join('') + '</div>';
      } else if (tab === 2) {
        body += '<div class="hint">Diese Fische gibt es nur in der Tiefe. Je tiefer du tauchst, desto seltenere Arten beißen an – der Wächter des Abgrunds erst ab Etage 30.</div><div class="grid-index">' +
          DEEP_FISH.map(f => { const c = D.caught[f.id] || 0; return '<div class="card idx ' + (c ? 'r-border-' + RARITIES[f.r].id : 'unknown') + '"><img src="' + fishIcon(f, 80, !c) + '"><div class="name">' + (c ? f.name : '???') + '</div>' + this.rarityTag(f.r) + '<div class="sub">' + (c ? fmt(c) + '× gefangen' : 'Noch nicht gefangen') + '</div></div>'; }).join('') + '</div>';
      } else body += '<div class="hint">Wer kommt am tiefsten? Gezählt wird die tiefste geschaffte Etage.</div>' + Dungeon.boardHtml();
      return { title: 'Die Tiefe', tabs, body };
    },
  },
  action(act, d) {
    switch (act) {
      case 'start': this.start(); return;
      case 'again': this.end = null; this.start(); return;
      case 'flee': if (this.run) { if (this._flee && Date.now() - this._flee < 3000) { this._flee = 0; this.surface(false); } else { this._flee = Date.now(); addText(PLAYER_POS.x, PLAYER_POS.y - 200, 'Nochmal klicken zum Auftauchen (50% Beute)', '#ffffff', 22, 2.5); } } return;
      case 'ch': this.choose(d); this.renderHud(true); return;
      case 'key': if (S.dg.pearls >= DG_KEY_PRICE) { S.dg.pearls -= DG_KEY_PRICE; dgAddKeys(S, 1); Sfx.play('buy'); } else Sfx.play('error'); break;
      case 'buy': { const u = DG_SHOP.find(x => x.id === d.id), l = dgUp(d.id); if (u && l < u.max && S.dg.pearls >= u.cost(l)) { S.dg.pearls -= u.cost(l); S.dg.up[d.id] = l + 1; if (d.id === 'bund') S.dg.keys++; Sfx.play('buy'); } else Sfx.play('error'); break; }
    }
    if (UI.modal) UI.renderModal(true);
  },
  badge() { dgRefreshKeys(S); return S.dg.keys > 0 && !this.run ? 1 : 0; },
};
