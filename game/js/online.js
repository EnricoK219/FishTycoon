// ============================================================
//  ANGEL TYCOON – Online (Firebase Realtime Database über REST)
//  Einmal einrichten: Firebase-Projekt -> Realtime Database anlegen,
//  URL hier eintragen (oder im Spiel unter Profil -> Spieler suchen).
//  Regeln (Firebase Konsole -> Realtime Database -> Regeln): siehe ONLINE_RULES unten
// ============================================================

const ONLINE_DEFAULT_URL = 'https://incremental-18b1d-default-rtdb.europe-west1.firebasedatabase.app';   // z.B. 'https://angel-tycoon-default-rtdb.europe-west1.firebasedatabase.app'

const ONLINE_RULES = `{
  "rules": {
    "players": { ".read": true, "$id": { ".write": true },
                 ".indexOn": ["nameLower", "coinsEarned", "totalCaught", "depth"] },
    "at_events": { ".read": true, "$week": { "$id": { ".write": true } } },
    "at_season": { ".read": true, "$week": { "$id": { ".write": true } } },
    "at_feed":   { ".read": true, "$key":  { ".write": true } },
    "at_visits": { ".read": true, "$owner": { "$k": { ".write": true } } },
    "at_inbox":  { ".read": true, "$pid": { "$k": { ".write": true } } },
    "at_trades": { ".read": true, "$id": { ".write": "!data.exists() || !newData.exists()", "res": { ".write": "!data.exists()" }, "fin": { ".write": "!data.exists()" } } },
    "at_duels":  { ".read": true, "$id": { ".write": "!data.exists() || !newData.exists()", "b": { ".write": "!data.exists()" }, "fin": { ".write": "!data.exists()" } } },
    "at_crews":  { ".read": true, "$cid": { ".write": true } },
    "at_crewweek": { ".read": true, "$week": { "$cid": { "$pid": { ".write": true } } } },
    "at_boss":   { ".read": true, "$b": { ".write": true } },
    "at_meta":   { "epoch": { ".read": true }, ".write": "newData.child('pw').val() === 'DEIN-ADMIN-PASSWORT'" }
  }
}`;

const Online = {
  socialErr: '', ev: null, feed: [], feedSeen: {}, lastPost: 0, postQ: null, seasonCache: {},
  status: 'aus', lastError: '', lastSync: 0,
  url() { return String((S.settings && S.settings.dbUrl) || ONLINE_DEFAULT_URL || '').trim().replace(/\/+$/, ''); },
  get enabled() { return /^https:\/\/.+/.test(this.url()); },
  init() {
    if (!S.playerId) S.playerId = 'p' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    setTimeout(() => { this.submit(); this.pollEvent(); this.pollFeed(); }, 4000);
    setTimeout(() => this.checkSeason(), 9000);
    setInterval(() => { this.submit(); this.pollEvent(); }, 60000);
    setInterval(() => this.pollFeed(), 20000);
    setInterval(() => this.flushPost(), 3000);
    setInterval(() => this.cleanFeed(), 600000);
  },
  snapshot() {
    const st = profileStats(S);
    return {
      id: S.playerId, name: S.playerName || 'Angler', nameLower: (S.playerName || 'angler').toLowerCase(),
      title: S.title || 'anfaenger', updated: Date.now(), look: S.appearance, coinsEarned: st.coinsEarned, totalCaught: st.totalCaught, depth: (S.dg && S.dg.best) || 0, stats: Object.assign(st, { likes: S.stats.likes, duelsWon: S.stats.duelsWon, tradesDone: S.stats.tradesDone }),
      prestige: S.prestige || 0, trophies: (S.trophies || []).filter(Boolean), pet: (S.petsOn && S.petsOn[0]) || '', pets: S.petsOn || [], cos: S.cos ? { rod: S.cos.rod, bobber: S.cos.bobber, fx: S.cos.fx, deko: S.cos.deko } : null, petEvo: S.petEvo || {}, level: anglerLevel(S), crew: S.crew ? { id: S.crew.id, name: S.crew.name, tag: S.crew.tag, icon: S.crew.icon, color: S.crew.color } : null, inv: S.inventory, items: S.items,
      world: {
        area: S.currentArea, unlocked: S.unlockedAreas,
        fishers: AREAS.map((A, a) => S.fishers[a].map(f => f.hired ? { g: GEAR.map(g => [f.gear[g.id].t, f.gear[g.id].l]), e: f.enchant ? f.enchant.r : -1 } : 0)),
      },
    };
  },
  async req(path, opt) {
    opt = opt || {};
    const r = await fetch(this.url() + '/' + path + '.json' + (opt.q || ''), {
      method: opt.method || 'GET', headers: { 'Content-Type': 'application/json' },
      body: opt.body ? JSON.stringify(opt.body) : undefined,
    });
    if (!r.ok) {
      let msg = ''; try { msg = (await r.json()).error || ''; } catch (e) {}
      if (r.status === 401 || /permission/i.test(msg)) throw new Error('Keine Berechtigung (401) – Regeln in Firebase noch nicht gesetzt/veröffentlicht');
      if (r.status === 400 && /index/i.test(msg)) throw new Error('Index fehlt (400) – ".indexOn" in den Firebase-Regeln ergänzen');
      if (r.status === 404) throw new Error('Datenbank nicht gefunden (404) – URL prüfen');
      throw new Error('Fehler ' + r.status + (msg ? ': ' + msg : ''));
    }
    return r.json();
  },
  async submit() {
    if (!this.enabled) { this.status = 'aus'; return; }
    try { if (await this.checkEpoch()) return; } catch (e) {}
    try { await this.req('players/' + S.playerId, { method: 'PUT', body: this.snapshot() }); this.status = 'online'; this.lastSync = Date.now(); this.lastError = ''; }
    catch (e) { this.status = 'fehler'; this.lastError = (e && e.name === 'TypeError') ? 'Keine Verbindung zum Server (Internet/Firewall?)' : (e.message || String(e)); return; }
    // Wochen-Event-Beitrag & Saison-Werte
    socialRoll(S);
    const name = S.playerName || 'Angler', w = S.ev.id;
    try {
      const jobs = [];
      if (S.ev.n.catch > 0 || S.ev.n.manual > 0) jobs.push(this.req('at_events/' + w + '/' + S.playerId, { method: 'PUT', body: { n: S.ev.n, name, t: Date.now() } }));
      if (S.crew) jobs.push(this.req('at_crewweek/' + w + '/' + S.crew.id + '/' + S.playerId, { method: 'PUT', body: { n: S.ev.n, name, t: Date.now() } }));
      if (S.season.c > 0) jobs.push(this.req('at_season/' + w + '/' + S.playerId, { method: 'PUT', body: { name, title: S.title || 'anfaenger', c: S.season.c, b: S.season.b, bf: S.season.bf, bv: S.season.bv, look: S.appearance, t: Date.now() } }));
      await Promise.all(jobs); this.socialErr = '';
    } catch (e) { this.socialErr = e.message || String(e); }
  },
  // ---------- Wochen-Event ----------
  sumEvent(wid, data) {
    const rows = Object.entries(data || {}).map(([id, v]) => ({ id, n: evNorm(v && v.n, wid), name: (v && v.name) || 'Angler' }));
    const mine = S.ev.id === wid ? S.ev.n : (S.evHist[wid] || null);
    if (mine) { const r = rows.find(x => x.id === S.playerId); if (r) EV_KEYS.forEach(k => r.n[k] = Math.max(r.n[k], mine[k] || 0)); else rows.push({ id: S.playerId, n: Object.assign({}, mine), name: S.playerName || 'Angler' }); }
    const goals = EVENT_TYPES.map(T => {
      const list = rows.map(r => ({ id: r.id, name: r.name, n: r.n[T.id] || 0 })).filter(x => x.n > 0).sort((a, b) => b.n - a.n);
      const total = list.reduce((t, x) => t + x.n, 0);
      return { type: T, total, players: list.length, target: T.per * Math.max(EVENT_MIN_PLAYERS, list.length), list };
    });
    return { wid, goals, players: rows.filter(r => EV_KEYS.some(k => r.n[k] > 0)).length };
  },
  async pollEvent() {
    if (!this.enabled) return;
    socialRoll(S);
    const cur = weekId(), prev = weekId(1);
    try {
      const [a, b] = await Promise.all([this.req('at_events/' + cur), this.req('at_events/' + prev)]);
      this.ev = { cur: this.sumEvent(cur, a), prev: this.sumEvent(prev, b), t: Date.now() }; this.socialErr = '';
    } catch (e) { this.socialErr = e.message || String(e); }
  },
  // ---------- Welt-Feed ----------
  postFeed(f, v) {
    if (!this.enabled) return;
    const sc = fishScore(f, v || 0);
    if (!this.postQ || sc > this.postQ.s) this.postQ = { f: f.id, v: v || 0, r: f.r, s: sc };
  },
  async flushPost() {
    if (!this.postQ || !this.enabled || Date.now() - this.lastPost < 8000) return;
    const q = this.postQ; this.postQ = null; this.lastPost = Date.now();
    const key = String(Date.now()) + '_' + S.playerId;
    const e = { id: S.playerId, name: S.playerName || 'Angler', title: S.title || 'anfaenger', f: q.f, v: q.v, r: q.r, s: q.s, t: Date.now() };
    this.feedSeen[key] = 1; this.feed = [Object.assign({ key }, e)].concat(this.feed).slice(0, 30); UI.renderWorldFeed();
    try { await this.req('at_feed/' + key, { method: 'PUT', body: e }); } catch (err) { this.socialErr = err.message || String(err); }
  },
  async pollFeed() {
    if (!this.enabled) return;
    try {
      const enc = v => encodeURIComponent(JSON.stringify(v));
      const res = await this.req('at_feed', { q: '?orderBy=' + enc('$key') + '&limitToLast=30' });
      const list = Object.entries(res || {}).map(([key, v]) => Object.assign({ key }, v)).filter(e => e && FISH[e.f]).sort((a, b) => (b.t || 0) - (a.t || 0));
      const first = !this.feedInit; this.feedInit = true;
      list.forEach(e => {
        if (this.feedSeen[e.key]) return; this.feedSeen[e.key] = 1;
        if (!first && e.id !== S.playerId && e.r >= 8 && Date.now() - e.t < 120000) UI.worldToast(e);
      });
      this.feed = list; UI.renderWorldFeed();
    } catch (e) { this.socialErr = e.message || String(e); }
  },
  async cleanFeed() {   // Einträge älter als 24h entfernen (macht jeder Client ab und zu)
    if (!this.enabled || Math.random() > 0.3) return;
    try {
      const enc = v => encodeURIComponent(JSON.stringify(v));
      const old = await this.req('at_feed', { q: '?orderBy=' + enc('$key') + '&endAt=' + enc(String(Date.now() - 86400000)) + '&limitToFirst=20' });
      for (const k of Object.keys(old || {})) await this.req('at_feed/' + k, { method: 'DELETE' });
    } catch (e) {}
  },
  // ---------- Wochen-Rangliste ----------
  async season(wid) {
    const c = this.seasonCache[wid]; if (c && Date.now() - c.t < 30000) return c.list;
    const res = await this.req('at_season/' + wid);
    const list = Object.entries(res || {}).map(([id, v]) => Object.assign({ id }, v)).filter(p => p && p.c > 0);
    this.seasonCache[wid] = { list, t: Date.now() };
    return list;
  },
  // Belohnung für die letzte Woche (einmalig beim ersten Start der neuen Woche)
  async checkSeason() {
    if (!this.enabled) return;
    const prev = weekId(1);
    if (S.seasonPaid === prev) return;
    try {
      const list = await this.season(prev);
      S.seasonPaid = prev;
      const me = list.find(p => p.id === S.playerId); if (!me) return;
      const rankC = list.slice().sort((a, b) => b.c - a.c).findIndex(p => p.id === S.playerId) + 1;
      const rankB = list.slice().sort((a, b) => b.b - a.b).findIndex(p => p.id === S.playerId) + 1;
      const res = [];
      [['Meiste Fänge', rankC], ['Seltenster Fang', rankB]].forEach(([cat, rank]) => {
        const r = seasonReward(S, rank); if (!r) return;
        earn(S, r.coins); for (const id in r.items) addItem(S, id, r.items[id]);
        S.stats.seasonTop10++; if (rank === 1) S.stats.seasonWins++;
        res.push({ cat, rank, r });
      });
      if (res.length) UI.seasonReport(res, list.length);
    } catch (e) { this.socialErr = e.message || String(e); }
  },
  async search(q) {
    q = String(q || '').trim().toLowerCase();
    const enc = v => encodeURIComponent(JSON.stringify(v));
    const query = '?orderBy=' + enc('nameLower') + '&startAt=' + enc(q) + '&endAt=' + enc(q + '') + '&limitToFirst=30';
    const res = await this.req('players', { q: query });
    return Object.values(res || {}).filter(p => p && p.id && p.id !== S.playerId).sort((a, b) => (b.coinsEarned || 0) - (a.coinsEarned || 0));
  },
  async top(field) {
    const enc = v => encodeURIComponent(JSON.stringify(v));
    const res = await this.req('players', { q: '?orderBy=' + enc(field) + '&limitToLast=25' });
    return Object.values(res || {}).filter(p => p && p.id).sort((a, b) => (b[field] || 0) - (a[field] || 0));
  },
  // ---------- Globaler Reset (Admin) ----------
  // at_meta/epoch = Zeitpunkt des letzten globalen Resets. Ist er neuer als der eigene, wird der Spielstand gelöscht.
  async checkEpoch() {
    const e = await this.req('at_meta/epoch');
    if (!(e > 0)) return false;
    if (e > (S.epochSeen || 0)) { globalResetLocal(e); return true; }
    return false;
  },
  async shallow(path) { const r = await this.req(path, { q: '?shallow=true' }); return Object.keys(r || {}); },
  async adminReset(pw, progress) {
    const epoch = Date.now();
    try { await this.req('at_meta', { method: 'PUT', body: { epoch, pw } }); }
    catch (e) { throw new Error(/401|Berechtigung/.test(e.message) ? 'Falsches Admin-Passwort (oder Regel „at_meta“ fehlt in Firebase)' : e.message); }
    // alles löschen – jeweils auf der Ebene, auf der die Regeln Schreiben erlauben
    const del = p => this.req(p, { method: 'DELETE' }).catch(() => {});
    const levels = { players: 1, at_feed: 1, at_trades: 1, at_duels: 1, at_crews: 1, at_boss: 1, at_events: 2, at_season: 2, at_visits: 2, at_inbox: 2, at_crewweek: 3 };
    let n = 0;
    const walk = async (path, depth) => {
      const keys = await this.shallow(path).catch(() => []);
      for (let i = 0; i < keys.length; i += 6) {
        await Promise.all(keys.slice(i, i + 6).map(k => depth <= 1 ? del(path + '/' + encodeURIComponent(k)).then(() => { n++; progress && progress(n); }) : walk(path + '/' + encodeURIComponent(k), depth - 1)));
      }
    };
    for (const root in levels) await walk(root, levels[root]);
    return { epoch, n };
  },
  async get(id) { return this.req('players/' + encodeURIComponent(id)); },
};

function globalResetLocal(epoch, byAdmin) {
  try { localStorage.setItem('angeltycoon_reset_notice', byAdmin ? 'admin' : 'global'); } catch (e) {}
  S = newState(); S.epochSeen = epoch;
  saveGame();
  setTimeout(() => { saveGame(); location.reload(); }, 600);
}
