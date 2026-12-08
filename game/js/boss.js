// ============================================================
//  ANGEL TYCOON – Weltboss & Abgrundkristalle
//  Alle 30 Min. (zu :00 und :30) erscheint ein Boss für 5 Min.
//  Um 13, 19 und 21 Uhr (deutsche Zeit) kommt stattdessen ein Mega-Boss (10 Min.).
//  Alle Spieler machen Schaden an derselben Lebensleiste (Firebase: at_boss/<bossId>/<spieler>).
// ============================================================
const BOSS_SLOT = 30 * 60 * 1000;
const BOSS_DUR = 5 * 60 * 1000, MEGA_DUR = 10 * 60 * 1000, BOSS_ANNOUNCE = 2 * 60 * 1000;
const MEGA_HOURS = [13, 19, 21];
const BOSS_DMG = [10, 15, 25, 40, 70, 120, 250, 500, 1000, 2000, 5000, 12000, 30000, 80000, 200000, 500000];   // Schaden pro eigenem Fang nach Rarität
const BOSS_VAR = [1, 2, 5];
const BOSS_HP = { normal: 2600, mega: 7500 }, BOSS_MIN = { normal: 4, mega: 5 };
const BOSS_FISHER_CAP = { normal: 600, mega: 1500 };                       // max. Schaden durch Fischer pro Kampf
const BOSS_REWARD = { normal: { base: 12, per: 70, top: [20, 12, 6], coins: 3 }, mega: { base: 50, per: 40, top: [60, 36, 18], coins: 10 } };
const BOSSES = [
  { id: 'kraken', name: 'Waldkraken',     color: '#6aff7a', fish: { r: 9, shape: 'puffer', c1: '#3a8a3a', c2: '#a8e86a', c3: '#1a5a2a', pattern: 'spots' }, mech: 'none',   mechText: 'Keine Besonderheit – einfach draufhauen!' },
  { id: 'wal',    name: 'Gletscherwal',   color: '#a8d8ff', fish: { r: 9, shape: 'shark',  c1: '#d8ecff', c2: '#ffffff', c3: '#6a9ad8', pattern: 'none' },  mech: 'shield', mechText: 'Frostpanzer: alle 35 Sek. für 12 Sek. – dann machen nur perfekte Fänge Schaden.' },
  { id: 'drache', name: 'Korallendrache', color: '#5ae8e0', fish: { r: 9, shape: 'sword',  c1: '#ff7a9a', c2: '#ffe0e8', c3: '#3ae0d8', pattern: 'scales' }, mech: 'rage',  mechText: 'Raserei: unter 30% Leben macht jeder Fang 50% mehr Schaden – aber er heilt sich alle 60 Sek. um 6%.' },
  { id: 'mond',   name: 'Mondleviathan',  color: '#b8a8ff', fish: { r: 9, shape: 'koi',    c1: '#3a2a8a', c2: '#c8b8ff', c3: '#ff9ae8', pattern: 'gradient' }, mech: 'night', mechText: 'Mondnacht: goldene Fische ×4, Regenbogen ×12 Schaden.' },
  { id: 'magma',  name: 'Magmaschlange',  color: '#ff8a3a', fish: { r: 9, shape: 'eel',    c1: '#c82a0a', c2: '#ffb03a', c3: '#2a0a0a', pattern: 'stripes' }, mech: 'heat',  mechText: 'Glut: Fische ab Epic machen doppelten Schaden.' },
];
BOSSES.forEach((B, i) => { B.fish.id = 'boss_' + B.id; B.fish.idx = i; B.fish.name = B.name; });
const BOSS_SHOP = [
  { id: 'harpune', name: 'Abgrund-Harpune', icon: 'trident', desc: '+10% Schaden gegen Weltbosse', max: 20, base: 25, growth: 1.3, effect: l => '+' + l * 10 + '% Boss-Schaden' },
  { id: 'sammler', name: 'Kristallsammler', icon: 'crystal', desc: '+5% Abgrundkristalle pro Boss', max: 20, base: 30, growth: 1.32, effect: l => '+' + l * 5 + '% Kristalle' },
  { id: 'koeder',  name: 'Ewiger Köder',    icon: 'clover',  desc: 'Dauerhaft +2% Glück – überall', max: 25, base: 40, growth: 1.28, effect: l => '+' + l * 2 + '% Glück' },
  { id: 'netz',    name: 'Abgrund-Netz',    icon: 'fish',    desc: '+1% Chance auf Doppelfang für alle', max: 15, base: 50, growth: 1.33, effect: l => '+' + l + '% Doppelfang' },
  { id: 'rausch',  name: 'Tiefenrausch',    icon: 'flask',   desc: 'Tränke wirken stärker (+5% pro Stufe)', max: 10, base: 70, growth: 1.4, effect: l => 'Tränke +' + (50 + l * 5) + '%' },
  { id: 'schnur',  name: 'Flinke Schnur',   icon: 'clock',   desc: 'Im Bosskampf beißen Fische 8% schneller', max: 5, base: 40, growth: 1.6, effect: l => '−' + l * 8 + '% Wartezeit im Kampf' },
  { id: 't1',      name: 'Titel: Abgrundjäger', icon: 'crystal', desc: 'Exklusiver Titel mit Kristall-Effekt', max: 1, base: 400, growth: 1, effect: l => l ? 'Freigeschaltet' : 'Gesperrt' },
  { id: 't2',      name: 'Titel: Leviathan-Bezwinger', icon: 'trophy', desc: 'Der seltenste Boss-Titel', max: 1, base: 2500, growth: 1, effect: l => l ? 'Freigeschaltet' : 'Gesperrt' },
];
function bossShopCost(u, l) { return Math.round(u.base * Math.pow(u.growth, l)); }

const Boss = {
  data: null, lastSend: 0, lastSentD: -1, lastPoll: 0, hit: 0, dying: 0, dyingT: 0, err: '',
  // ---------- Zeitplan ----------
  berlin(ms) {
    const p = new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date(ms));
    return { h: +p.find(x => x.type === 'hour').value, m: +p.find(x => x.type === 'minute').value };
  },
  slot(ms) {
    const start = Math.floor(ms / BOSS_SLOT) * BOSS_SLOT, b = this.berlin(start);
    const mega = b.m === 0 && MEGA_HOURS.includes(b.h), idx = Math.floor(start / BOSS_SLOT);
    const B = BOSSES[((idx % BOSSES.length) + BOSSES.length) % BOSSES.length];
    return { id: 'B' + start, start, end: start + (mega ? MEGA_DUR : BOSS_DUR), mega, kind: mega ? 'mega' : 'normal', B, name: (mega ? 'Mega-' : '') + B.name };
  },
  current() {   // besiegte Bosse verschwinden nach der Todesanimation sofort
    const s = this.slot(Date.now());
    if (Date.now() >= s.end || (S && S.bossDone && S.bossDone[s.id]) || (this.killedId === s.id && Date.now() - this.killedAt > 3500)) return null;
    return s;
  },
  next() { return this.slot(Math.floor(Date.now() / BOSS_SLOT) * BOSS_SLOT + BOSS_SLOT); },
  upcoming(n) { const out = []; let t = Math.floor(Date.now() / BOSS_SLOT) * BOSS_SLOT; for (let k = 0; k < n; k++) { out.push(this.slot(t)); t += BOSS_SLOT; } return out; },
  timeStr(ms) { return new Date(ms).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }); },

  // ---------- Kampf ----------
  my(id) { return S.bossPend[id] || (S.bossPend[id] = { d: 0, fd: 0, mega: false, end: 0, name: '' }); },
  state(c) {   // Gesamtschaden, Ziel, Teilnehmer
    const list = Object.entries((this.data && this.data.id === c.id && this.data.v) || {}).map(([id, v]) => ({ id, d: Math.min(+(v && v.d) || 0, BOSS_HP[c.kind] * 4), name: (v && v.name) || 'Angler' })).filter(x => x.id !== S.playerId && x.d > 0);
    const me = S.bossPend[c.id]; if (me && me.d > 0) list.push({ id: S.playerId, d: me.d, name: S.playerName || 'Angler' });
    list.sort((a, b) => b.d - a.d);
    const total = list.reduce((t, x) => t + x.d, 0), n = list.length;
    // Regeneration: der Boss heilt sich jede volle Minute (Drache stärker)
    const ticks = Math.max(0, Math.floor((Math.min(Date.now(), c.end) - c.start) / 60000)), regen = c.B.mech === 'rage' ? 0.06 : 0.04;
    return { list, total, n, hp: Math.round(BOSS_HP[c.kind] * Math.max(BOSS_MIN[c.kind], n) * (1 + regen * ticks)), regen };
  },
  shieldOn(c) { return c.B.mech === 'shield' && ((Date.now() - c.start) % 35000) >= 23000; },
  onCatch(f, n, v, manual, perfect) {
    const c = this.current(); if (!c || Date.now() < c.start) return;
    const st = this.state(c); if (st.total >= st.hp || this.killedId === c.id) return;   // schon besiegt
    const M = this.my(c.id); M.mega = c.mega; M.end = c.end; M.name = c.name;
    let d;
    if (manual) {
      if (this.shieldOn(c) && !perfect) { addText(POND.x, POND.y - 150, 'Frostpanzer!', '#a8d8ff', 26, 1); return; }
      const vm = c.B.mech === 'night' ? [1, 4, 12][v] : BOSS_VAR[v];
      d = BOSS_DMG[f.r] * (perfect ? 2 : 1) * vm * (c.B.mech === 'heat' && f.r >= 3 ? 2 : 1);
    } else {
      if (this.shieldOn(c)) return;
      if (M.fd >= BOSS_FISHER_CAP[c.kind]) return;
      d = Math.min(n, BOSS_FISHER_CAP[c.kind] - M.fd); M.fd += d;
    }
    if (c.B.mech === 'rage' && st.total >= st.hp * 0.7) d *= 1.5;
    d = Math.round(d * (1 + bossUpl('harpune') * 0.1) * (1 + xb(S, 'boss')));
    M.d += d; S.stats.bossDmg += d; socialBoss(S, d); this.hit = gameTime;
    if (manual && !VISIT && d > 0) addText(POND.x + (Math.random() - 0.5) * 160, POND.y - 120 - Math.random() * 40, '−' + fmt(d), '#ff5a6a', manual ? 28 : 16, 1.1);
    if (st.total + d >= st.hp) this.send(c, true);
  },
  active() { const c = this.current(); return c && Date.now() >= c.start && this.killedId !== c.id ? c : null; },
  direct(d0) {   // Spezialfähigkeit (Titanharpune): fester Schaden, ignoriert den Frostpanzer
    const c = this.active(); if (!c) return 0;
    const st = this.state(c); if (st.total >= st.hp) return 0;
    const M = this.my(c.id); M.mega = c.mega; M.end = c.end; M.name = c.name;
    const d = Math.round(d0 * (1 + bossUpl('harpune') * 0.1) * (1 + xb(S, 'boss')));
    M.d += d; S.stats.bossDmg += d; socialBoss(S, d); this.hit = gameTime;
    if (st.total + d >= st.hp) this.send(c, true);
    return d;
  },
  waitMult() { const c = this.current(); return c && Date.now() >= c.start ? 1 - bossUpl('schnur') * 0.08 : 1; },
  async send(c, force) {
    const M = S.bossPend[c.id]; if (!M || !Online.enabled) return;
    if (!force && (M.d === this.lastSentD || Date.now() - this.lastSend < 3000)) return;
    this.lastSend = Date.now(); this.lastSentD = M.d;
    try { await Online.req('at_boss/' + c.id + '/' + S.playerId, { method: 'PUT', body: { d: M.d, name: S.playerName || 'Angler', t: Date.now() } }); this.err = ''; } catch (e) { this.err = e.message || String(e); }
  },
  async poll(c) {
    if (!Online.enabled || Date.now() - this.lastPoll < 3000) return;
    this.lastPoll = Date.now();
    try { const v = await Online.req('at_boss/' + c.id); this.data = { id: c.id, v: v || {}, t: Date.now() }; this.err = ''; } catch (e) { this.err = e.message || String(e); }
  },
  // ---------- Belohnung ----------
  async settle() {
    const ids = Object.keys(S.bossPend).filter(id => { const M = S.bossPend[id]; return (M.end && M.end + 8000 < Date.now()) || (M.killedAt && M.killedAt + 3000 < Date.now()); });
    for (const id of ids) {
      const M = S.bossPend[id]; delete S.bossPend[id];
      if (S.bossDone[id] || !(M.d > 0)) continue;
      S.bossDone[id] = 1;
      Object.keys(S.bossDone).sort().slice(0, -30).forEach(k => delete S.bossDone[k]);
      const c = this.slot(+id.slice(1));
      let v = null;
      if (Online.enabled) { try { v = await Online.req('at_boss/' + id); } catch (e) {} }
      this.data = { id, v: v || {}, t: Date.now() };
      S.bossPend[id] = M; const st = this.state(c); delete S.bossPend[id];
      const killed = !!M.killed || st.total >= st.hp, rank = st.list.findIndex(x => x.id === S.playerId) + 1, R = BOSS_REWARD[c.kind];
      let cr = R.base + Math.min(M.d, BOSS_HP[c.kind] * 4) / R.per;
      if (rank >= 1 && rank <= 3 && st.n > 1) cr += R.top[rank - 1];
      cr = Math.max(1, Math.round(cr * (killed ? 1 : 0.25) * (1 + bossUpl('sammler') * 0.05) * (1 + psl(S, 'cryst') * 0.1)));
      S.crystals += cr; S.stats.crystalsTotal += cr; S.stats.bossFights++;
      const items = {}, ar = Math.min(AREAS.length - 1, S.unlockedAreas - 1);
      let coins = 0;
      if (killed) {
        S.stats.bossKills++;
        coins = Math.round(QUEST_REWARD[Math.min(QUEST_REWARD.length - 1, ar)] * R.coins * Math.max(0.3, Math.min(1, M.d / (BOSS_HP[c.kind] * 1.5))));
        items[['pot_luck', 'pot_coin', 'pot_speed'][Math.floor(Math.random() * 3)]] = c.mega ? 4 : 2;
        items['mat_' + ar] = c.mega ? 12 : 4;
        if (Math.random() < (c.mega ? 1 : 0.35)) items['tmat_' + ar] = c.mega ? 3 : 1;
        items[pickArtifact(ar, Math.random())] = (c.mega ? 2 : 1);
        if (c.mega) { S.stats.megaKills++; items.pot_mega = 2; items[eventDice(S)] = 2; { const ah = ARTIFACTS[Math.min(4, 2 + Math.floor(Math.random() * 3))].id; items[ah] = (items[ah] || 0) + 1; } }
        else if (Math.random() < 0.25) items[eventDice(S)] = 1;
      }
      if (coins) earn(S, coins);
      if (killed) dgAddKeys(S, c.mega ? 2 : 1);
      for (const k in items) addItem(S, k, items[k]);
      S.bossLog.unshift({ id, name: c.name, mega: c.mega, killed, d: M.d, rank, n: st.n, cr, t: c.start });
      S.bossLog = S.bossLog.slice(0, 15);
      UI.toast(ICONS.crystal, killed ? c.name + ' besiegt!' : c.name + ' ist entkommen', '+' + cr + ' Abgrundkristalle' + (coins ? ', +' + fmt(coins) + ' Coins' : '') + (Object.keys(items).length ? ' + ' + Object.values(items).reduce((t, x) => t + x, 0) + ' Items' : '') + ' · dein Schaden ' + fmt(M.d) + (rank ? ' (Platz ' + rank + '/' + st.n + ')' : ''), killed ? '#7af0ff' : '#c8cee0');
      Sfx.play(killed ? 'legendary' : 'click');
      saveGame();
    }
  },
  async cleanup() {
    if (!Online.enabled || Math.random() > 0.3) return;
    try {
      const enc = v => encodeURIComponent(JSON.stringify(v));
      const old = await Online.req('at_boss', { q: '?orderBy=' + enc('$key') + '&endAt=' + enc('B' + (Date.now() - 6 * 3600000)) + '&limitToFirst=10' });
      for (const k of Object.keys(old || {})) await Online.req('at_boss/' + k, { method: 'DELETE' });
    } catch (e) {}
  },
  init() {
    setInterval(() => this.tick(), 250);
    setInterval(() => this.cleanup(), 600000);
  },
  tick() {
    if (!S || !S.bossPend) return;
    const c = this.current();
    if (c) {
      const before = Date.now() < c.start;
      if (!before) {
        if (this.announced !== c.id + 's') { this.announced = c.id + 's'; UI.toast(ICONS.crystal, c.name + ' ist aufgetaucht!', 'Fang Fische, um ihm Schaden zu machen – selbst angeln trifft am stärksten', c.B.color); Sfx.play('legendary'); fx.flash = 0.25; fx.flashColor = c.B.color; }
        this.poll(c); this.send(c, false);
        const st = this.state(c);
        if (st.total >= st.hp && this.killedId !== c.id) { this.killedId = c.id; this.killedAt = Date.now(); if (S.bossPend[c.id]) { S.bossPend[c.id].killed = true; S.bossPend[c.id].killedAt = Date.now(); } this.dying = gameTime; fx.flash = 0.4; fx.flashColor = '#fff'; fx.shake = Math.max(fx.shake, 10); Sfx.play('legendary'); }
      }
    } else {
      const nx = this.next(), left = nx.start - Date.now();
      if (left < BOSS_ANNOUNCE && this.announced !== nx.id + 'a') { this.announced = nx.id + 'a'; UI.toast(ICONS.clock, (nx.mega ? 'MEGA-BOSS' : 'Weltboss') + ' in 2 Minuten', nx.name, nx.B.color); }
    }
    this.settle();
    this.renderHud(c);
  },
  // ---------- HUD (oben rechts) ----------
  renderHud(c) {
    let el = document.getElementById('boss-hud');
    if (!el) { el = document.createElement('div'); el.id = 'boss-hud'; el.dataset.act = 'open'; el.dataset.p = 'boss'; document.getElementById('ui').insertBefore(el, document.getElementById('modal-root')); }
    let h = '';
    if (VISIT) h = '';
    else if (c) {
      const st = this.state(c), dead = st.total >= st.hp || this.killedId === c.id, pc = dead ? 0 : Math.max(0, 1 - st.total / st.hp), M = S.bossPend[c.id];
      h = '<div class="bh-top"><b style="color:' + c.B.color + '">' + (c.mega ? '<span class="bh-mega">MEGA</span> ' : '') + c.B.name + '</b><span>' + (dead ? 'BESIEGT' : fmtClock((c.end - Date.now()) / 1000)) + '</span></div>' +
        '<div class="bh-bar"><div style="width:' + (pc * 100) + '%;background:' + c.B.color + '"></div><span>' + fmt(Math.max(0, st.hp - st.total)) + ' / ' + fmt(st.hp) + '</span></div>' +
        '<div class="bh-sub"><span>' + ICONS.users + st.n + ' Teilnehmer</span><span>Dein Schaden: <b>' + fmt(M ? M.d : 0) + '</b></span></div>' +
        (this.shieldOn(c) && !dead ? '<div class="bh-mech on">❄ Frostpanzer aktiv – nur perfekte Fänge!</div>' : c.B.mech === 'rage' && st.total >= st.hp * 0.7 && !dead ? '<div class="bh-mech on">Raserei: +50% Schaden!</div>' : '');
    } else {
      const nx = this.next(), left = nx.start - Date.now();
      if (left < 10 * 60000) h = '<div class="bh-top"><b style="color:' + nx.B.color + '">' + (nx.mega ? '<span class="bh-mega">MEGA</span> ' : '') + nx.B.name + '</b><span>in ' + fmtClock(left / 1000) + '</span></div><div class="bh-sub small">Weltboss – nächster Kampf um ' + this.timeStr(nx.start) + ' Uhr</div>';
    }
    if (h !== this._hud) { el.innerHTML = h; this._hud = h; el.style.display = h ? '' : 'none'; el.style.setProperty('--bc', c ? c.B.color : '#7af0ff'); }
  },
  // ---------- Zeichnen im Teich ----------
  draw(ctx, t) {
    if (VISIT) return;
    const c = this.current(); const now = Date.now();
    if (!c) return;
    const B = c.B, L = (c.mega ? 340 : 270) * (B.fish.shape === 'puffer' ? 0.8 : 1);
    if (now < c.start) return;
    const st = this.state(c), dead = st.total >= st.hp || this.killedId === c.id;
    let k = 1;
    const appear = Math.min(1, (now - c.start) / 2500);
    if (dead) k = Math.max(0, 1 - (t - this.dying) / 2.5);
    if (dead && k <= 0) return;
    const rise = appear * k, x = POND.x + Math.sin(t * 0.4) * 30, y = POND.y + 10 + (1 - rise) * 120 + Math.sin(t * 1.3) * 8;
    ctx.save();
    ctx.globalAlpha = Math.min(1, rise * 1.2);
    // Schatten & Wellenringe
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ell(ctx, x, y + 40, L * 0.55, L * 0.12); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) { const p = ((t * 0.5 + i / 3) % 1); ctx.globalAlpha = (1 - p) * 0.6 * rise; ell(ctx, x, y + 40, L * (0.45 + p * 0.35), L * (0.1 + p * 0.08)); ctx.stroke(); }
    ctx.globalAlpha = Math.min(1, rise * 1.2);
    // Tentakel (Kraken)
    if (B.id === 'kraken') {
      ctx.lineCap = 'round';
      for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.3, sw = Math.sin(t * 2 + i) * 30, r = L * 0.42;
        ctx.strokeStyle = OL; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(x, y + 10); ctx.quadraticCurveTo(x + Math.cos(a) * r * 0.6 + sw, y + Math.sin(a) * r * 0.25 - 40, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.32 + 20); ctx.stroke();
        ctx.strokeStyle = B.fish.c1; ctx.lineWidth = 20; ctx.stroke(); }
    }
    if (c.B.mech === 'rage' && st.total >= st.hp * 0.7) { ctx.shadowColor = '#ff3a3a'; ctx.shadowBlur = 40; }
    if (c.B.mech === 'heat') { ctx.shadowColor = '#ff6a1a'; ctx.shadowBlur = 30 + Math.sin(t * 4) * 10; }
    if (c.B.mech === 'night') { ctx.shadowColor = '#c8b8ff'; ctx.shadowBlur = 35; }
    const flash = t - this.hit < 0.12;
    if (flash) ctx.filter = 'brightness(1.8)';
    drawFish(ctx, B.fish, x, y - 20, L, t * 0.6, { noGlow: true, flip: Math.sin(t * 0.2) < 0 });
    ctx.filter = 'none'; ctx.shadowBlur = 0;
    // Krone für Mega-Boss
    if (c.mega) { const cx = x, cy = y - 20 - L * 0.28; ctx.beginPath(); ctx.moveTo(cx - 40, cy); ctx.lineTo(cx - 44, cy - 34); ctx.lineTo(cx - 20, cy - 16); ctx.lineTo(cx, cy - 44); ctx.lineTo(cx + 20, cy - 16); ctx.lineTo(cx + 44, cy - 34); ctx.lineTo(cx + 40, cy); ctx.closePath(); ctx.fillStyle = '#ffd23a'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OL; ctx.stroke(); }
    // Frostpanzer
    if (this.shieldOn(c) && !dead) { ctx.globalAlpha = 0.35 + Math.sin(t * 6) * 0.08; ctx.fillStyle = '#c8ecff'; ell(ctx, x, y - 20, L * 0.6, L * 0.32); ctx.fill(); ctx.globalAlpha = 0.9; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.stroke(); }
    // Wasser über dem unteren Teil
    ctx.globalAlpha = 0.45 * rise; ctx.fillStyle = THEMES[AREAS[viewArea()].theme].water1; ell(ctx, x, y + 36, L * 0.5, L * 0.07); ctx.fill();
    ctx.restore();
    if (dead) textOutlined(ctx, 'BESIEGT!', POND.x, POND.y - 170, 54, '#ffffff', 800);
  },
  // ---------- Fenster ----------
  panel(tab) {
    tab = tab === 1 ? 1 : 0;
    const tabs = '<button class="tab ' + (tab === 0 ? 'active' : '') + '" data-act="tab" data-t="0">' + ICONS.crystal + ' Weltboss</button><button class="tab ' + (tab === 1 ? 'active' : '') + '" data-act="tab" data-t="1">Kristall-Shop</button>';
    let body = '<div class="bs-head"><div class="bs-cr">' + ICONS.crystal + '</div><div class="grow"><div class="bs-val">' + fmt(S.crystals) + '</div><div class="sub">Abgrundkristalle · insgesamt ' + fmt(S.stats.crystalsTotal) + ' gesammelt</div></div>' +
      '<div class="sub" style="text-align:right">' + S.stats.bossKills + ' Bosse besiegt<br>' + S.stats.megaKills + ' Mega-Bosse</div></div>';
    if (tab === 1) {
      body += '<div class="list">' + BOSS_SHOP.map(u => {
        const l = bossUpl(u.id), max = l >= u.max, c = bossShopCost(u, l);
        return '<div class="row upg"><div class="upg-ic">' + ICONS[u.icon] + '</div><div class="grow"><div class="name">' + u.name + ' <span class="lvl">' + (u.max > 1 ? 'Lv ' + l + '/' + u.max : '') + '</span></div><div class="sub">' + u.desc + '</div>' +
          (u.max > 1 ? '<div class="upg-pips">' + Array.from({ length: u.max }, (_, k) => '<i class="' + (k < l ? 'on' : '') + '"></i>').join('') + '</div>' : '') +
          '<div class="eff">Aktuell: ' + u.effect(l) + (max ? '' : ' <span class="next">→ ' + u.effect(l + 1) + '</span>') + '</div></div>' +
          (max ? '<div class="maxed">' + (u.max > 1 ? 'MAX' : '✔') + '</div>' : '<div class="buy"><div class="cost cr-cost">' + ICONS.crystal + fmt(c) + '</div><button class="btn green ' + (S.crystals >= c ? '' : 'disabled') + '" data-act="b_buy" data-id="' + u.id + '">Kaufen</button></div>') + '</div>';
      }).join('') + '</div>';
      return { title: 'Weltboss', tabs, body };
    }
    const c = this.current();
    if (c && Date.now() >= c.start) {
      const st = this.state(c), pc = Math.max(0, 1 - st.total / st.hp), M = S.bossPend[c.id];
      body += '<div class="bs-fight" style="--bc:' + c.B.color + '"><div class="bs-name">' + (c.mega ? '<span class="bh-mega">MEGA</span> ' : '') + c.B.name + '<span class="sub"> · noch ' + fmtClock(Math.max(0, c.end - Date.now()) / 1000) + '</span></div>' +
        '<div class="ev-bar"><div class="ev-fill" style="width:' + (pc * 100) + '%;background:' + c.B.color + '"></div><span>' + fmt(Math.max(0, st.hp - st.total)) + ' / ' + fmt(st.hp) + ' Leben</span></div>' +
        '<div class="sub">' + c.B.mechText + '</div><div class="section-title">Schaden</div><div class="ev-top-list">' + st.list.slice(0, 10).map((p, k) => '<div class="ev-row' + (p.id === S.playerId ? ' me' : '') + '"><b>' + (k + 1) + '.</b><span class="grow">' + esc(p.name) + '</span><b>' + fmt(p.d) + '</b></div>').join('') + (M ? '' : '<div class="sub">Fang Fische, um mitzumachen!</div>') + '</div></div>';
    }
    body += '<div class="hint"><b>So funktioniert’s:</b> Alle 30 Minuten (zu :00 und :30) taucht ein Weltboss für 5 Minuten auf, um 13, 19 und 21 Uhr ein <b>Mega-Boss</b> für 10 Minuten (viel mehr Leben, deutlich mehr Kristalle, Coins und Items). Alle Spieler kämpfen gegen dieselbe Lebensleiste, die mit jedem Teilnehmer wächst – und <b>jeder Boss heilt sich jede Minute um 4%</b> (Drache 6%), also schnell und gemeinsam zuschlagen! ' +
      'Selbst angeln macht den meisten Schaden (Common ' + BOSS_DMG[0] + ' … Unmöglich ' + fmt(BOSS_DMG[10]) + ', perfekt ×2, Golden ×2, Regenbogen ×5), Fischer helfen ein bisschen. Besiegt = volle Kristalle, entkommen = ein Viertel. Die Top 3 beim Schaden bekommen extra.</div>';
    body += '<div class="section-title">Nächste Bosse</div><div class="bs-sched">' + this.upcoming(8).filter(s => s.end > Date.now()).slice(0, 6).map(s => '<div class="bs-slot' + (s.mega ? ' mega' : '') + '" style="--bc:' + s.B.color + '"><b>' + this.timeStr(s.start) + '</b><span>' + (s.mega ? 'MEGA · ' : '') + s.B.name + '</span></div>').join('') + '</div>';
    body += '<div class="section-title">Die Bosse</div><div class="bs-list">' + BOSSES.map(B => '<div class="bs-b" style="--bc:' + B.color + '"><b>' + B.name + '</b><span class="sub">' + B.mechText + '</span></div>').join('') + '</div>';
    if (S.bossLog.length) body += '<div class="section-title">Deine letzten Kämpfe</div><div class="hist">' + S.bossLog.map(L => '<div class="hist-row"><b class="' + (L.killed ? 'ok' : 'no') + '">' + (L.killed ? 'Besiegt' : 'Entkommen') + '</b> ' + L.name + ' · ' + this.timeStr(L.t) + ' Uhr · Schaden ' + fmt(L.d) + (L.rank ? ' (Platz ' + L.rank + '/' + L.n + ')' : '') + ' · <span class="cr-txt">+' + L.cr + ' Kristalle</span></div>').join('') + '</div>';
    if (this.err && /401|Berechtigung/.test(this.err)) body += '<div class="hint warn-box">Weltboss-Online nicht verfügbar: ' + esc(this.err) + ' – Firebase-Regeln ergänzen (siehe Gemeinschaft).</div>';
    return { title: 'Weltboss', tabs, body };
  },
  buy(id) {
    const u = BOSS_SHOP.find(x => x.id === id); if (!u) return;
    const l = bossUpl(id); if (l >= u.max) return;
    const c = bossShopCost(u, l); if (S.crystals < c) { Sfx.play('error'); return; }
    S.crystals -= c; S.bossUp[id] = l + 1; Sfx.play('buy');
    UI.toast(ICONS[u.icon], u.name, u.max > 1 ? 'Stufe ' + (l + 1) + ' gekauft' : 'Freigeschaltet!', '#7af0ff');
  },
};
UI.panels.boss = function (tab) { return Boss.panel(tab); };
