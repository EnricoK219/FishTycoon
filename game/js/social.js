// ============================================================
//  ANGEL TYCOON – Gemeinschaft: Besuche, Angelvereine, Duelle, Handel
//  Alles über Firebase (REST). Wichtige Zustandswechsel nutzen
//  "nur einmal schreiben"-Regeln (res / fin / b), damit nichts doppelt passiert.
// ============================================================
const Social = {
  inbox: [], tradeCache: {}, duelCache: {}, crewData: null, crewWeek: null, crewList: null, crewBoard: null, err: '',
  draft: null, tab: 0,

  init() {
    setTimeout(() => this.poll(), 6000);
    setInterval(() => this.poll(), 30000);
    setInterval(() => this.tick(), 250);
  },
  uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); },
  me() { return { id: S.playerId, name: S.playerName || 'Angler' }; },
  fail(e) { this.err = (e && e.message) || String(e); },

  // ---------------- Abfragen ----------------
  async poll() {
    if (!Online.enabled || !S.playerId) return;
    try {
      // Posteingang (eingehende Handel / Duelle)
      const ib = await Online.req('at_inbox/' + S.playerId);
      this.inbox = Object.entries(ib || {}).map(([k, v]) => Object.assign({ k }, v)).sort((a, b) => (b.t || 0) - (a.t || 0));
      for (const it of this.inbox) {
        if (it.type === 'trade') { const t = await Online.req('at_trades/' + it.k); if (t) this.tradeCache[it.k] = t; else await this.dropInbox(it.k); }
        if (it.type === 'duel') { const d = await Online.req('at_duels/' + it.k); if (d) this.duelCache[it.k] = d; else await this.dropInbox(it.k); }
      }
      // eigene offene Handel / Duelle prüfen
      for (const id of Object.keys(S.trades)) { const L = S.trades[id]; if (L.done) continue; const t = await Online.req('at_trades/' + id); if (t) { this.tradeCache[id] = t; await this.processTrade(id, t); } }
      for (const id of Object.keys(S.duels)) { const L = S.duels[id]; if (L.done) continue; const d = await Online.req('at_duels/' + id); if (d) { this.duelCache[id] = d; await this.processDuel(id, d); } }
      // alte erledigte Einträge aufräumen
      ['trades', 'duels'].forEach(k => { const ids = Object.keys(S[k]).filter(id => S[k][id].done).sort((a, b) => (S[k][b].t || 0) - (S[k][a].t || 0)); ids.slice(25).forEach(id => delete S[k][id]); });
      await this.pollVisits();
      await this.pollCrew();
      this.err = '';
    } catch (e) { this.fail(e); }
    UI.tick && UI.refreshAll();
  },
  async dropInbox(k) { try { await Online.req('at_inbox/' + S.playerId + '/' + k, { method: 'DELETE' }); } catch (e) {} this.inbox = this.inbox.filter(x => x.k !== k); },
  badgeCount() {
    let n = 0;
    this.inbox.forEach(it => {
      if (it.type === 'trade') { const t = this.tradeCache[it.k]; if (t && !t.res) n++; }
      if (it.type === 'duel') { const d = this.duelCache[it.k]; if (d && !d.b) n++; }
    });
    if (this.crewChestReady()) n++;
    return n;
  },

  // ---------------- Besuche ----------------
  visitLog(owner) { const d = dayKey(); let L = S.visitLog[owner]; if (!L || L.d !== d) L = S.visitLog[owner] = { d }; return L; },
  async visitAct(kind, msg) {
    if (!VISIT || !Online.enabled) return;
    const owner = VISIT.p.id; if (!owner || owner === S.playerId) return;
    const L = this.visitLog(owner);
    if (L[kind]) { UI.toast(ICONS.clock, 'Schon erledigt', 'Das geht nur einmal pro Tag und Spieler', '#ffb03a'); return; }
    try {
      await Online.req('at_visits/' + owner + '/' + this.uid(), { method: 'PUT', body: { from: S.playerId, name: S.playerName || 'Angler', kind, msg: msg || '', t: Date.now() } });
      L[kind] = 1;
      if (kind === 'bait') { S.stats.baitsGiven++; UI.toast(ICONS.rod, 'Köder geworfen!', esc(VISIT.p.name) + ' bekommt 1 Std. +10% Glück', '#6aff7a'); Sfx.play('splash'); }
      if (kind === 'like') { UI.toast(ICONS.heart, 'Like gesendet', esc(VISIT.p.name) + ' freut sich', '#ff6a8a'); Sfx.play('coin'); }
      if (kind === 'msg') { UI.toast(ICONS.scroll, 'Ins Gästebuch geschrieben', '„' + esc(msg) + '“', '#6ac8ff'); Sfx.play('click'); }
      UI.renderVisitBar();
    } catch (e) { this.fail(e); UI.toast(ICONS.close, 'Fehler', esc(this.err), '#ff4f72'); }
  },
  async pollVisits() {
    const v = await Online.req('at_visits/' + S.playerId);
    const list = Object.entries(v || {}).map(([k, x]) => Object.assign({ k }, x)).filter(x => x && x.from).sort((a, b) => (a.t || 0) - (b.t || 0));
    if (!list.length) return;
    const sum = { bait: 0, like: 0, msg: 0 }, names = new Set();
    for (const x of list) {
      try { await Online.req('at_visits/' + S.playerId + '/' + x.k, { method: 'DELETE' }); } catch (e) { continue; }
      names.add(x.name);
      if (x.kind === 'bait') { S.bait = Math.min(BAIT_MAX, (S.bait || 0) + BAIT_TIME); sum.bait++; }
      if (x.kind === 'like') { S.stats.likes++; sum.like++; }
      if (x.kind === 'msg' && GUESTBOOK_MSGS.includes(x.msg)) { S.guestbook.unshift({ from: x.from, name: x.name, msg: x.msg, t: x.t }); sum.msg++; }
      S.visitors = [{ id: x.from, name: x.name, t: x.t }].concat(S.visitors.filter(y => y.id !== x.from)).slice(0, 12);
    }
    S.guestbook = S.guestbook.slice(0, 30);
    const parts = [];
    if (sum.bait) parts.push(sum.bait + ' Köder (+' + fmtDur(sum.bait * BAIT_TIME) + ' Glück-Bonus)');
    if (sum.like) parts.push(sum.like + ' Like' + (sum.like > 1 ? 's' : ''));
    if (sum.msg) parts.push(sum.msg + ' Gästebuch-Eintr' + (sum.msg > 1 ? 'äge' : 'ag'));
    UI.toast(ICONS.users, names.size === 1 ? esc([...names][0]) + ' war zu Besuch!' : names.size + ' Besucher waren da!', parts.join(' · '), '#6ac8ff');
    Sfx.play('legendary');
  },

  // ---------------- Handel ----------------
  newPkg() { return { coins: 0, items: {}, fish: {} }; },
  startTrade(p) {
    if (!p || !p.id || p.id === S.playerId) return;
    this.draft = { to: p.id, toName: p.name || 'Angler', give: this.newPkg(), want: this.newPkg(), inv: p.inv || {}, items: p.items || {}, side: 'give', q: '' };
    UI.open('social', 0);
    if (!p.inv) Online.get(p.id).then(x => { if (this.draft && this.draft.to === p.id && x) { this.draft.inv = x.inv || {}; this.draft.items = x.items || {}; UI.renderModal(true); } }).catch(() => {});
  },
  draftAvail(side) {   // was kann auf dieser Seite gewählt werden: [{kind, k, have}]
    const D = this.draft, inv = side === 'give' ? S.inventory : D.inv, items = side === 'give' ? S.items : D.items, out = [];
    Object.keys(inv || {}).forEach(k => { const f = FISH[k.split('@')[0]]; if (f && inv[k] > 0) out.push({ kind: 'fish', k, have: inv[k], f, v: parseKey(k).v }); });
    Object.keys(items || {}).forEach(k => { if (ITEMS[k] && items[k] > 0) out.push({ kind: 'items', k, have: items[k] }); });
    out.sort((a, b) => (a.kind === b.kind ? 0 : a.kind === 'fish' ? -1 : 1) || ((b.f ? b.f.r * 10 + b.v * 3 : 0) - (a.f ? a.f.r * 10 + a.v * 3 : 0)));
    return out;
  },
  draftAdd(side, kind, k, n) {
    const P = this.draft[side], have = (this.draftAvail(side).find(x => x.kind === kind && x.k === k) || {}).have || 0;
    const cur = P[kind][k] || 0, nv = n === 'max' ? have : Math.max(0, Math.min(side === 'give' ? have : Math.max(have, cur + n), cur + n));
    if (nv <= 0) delete P[kind][k]; else P[kind][k] = nv;
  },
  readCoins() {
    ['give', 'want'].forEach(side => { const el = document.getElementById('inp-coins-' + side); if (el) { const v = Math.max(0, Math.floor(parseNum(el.value))); this.draft[side].coins = side === 'give' ? Math.min(v, Math.floor(S.coins)) : v; } });
  },
  async sendTrade() {
    const D = this.draft; if (!D) return;
    this.readCoins();
    if (pkgEmpty(D.give) && pkgEmpty(D.want)) { UI.toast(ICONS.close, 'Leerer Handel', 'Wähle etwas zum Geben oder Bekommen', '#ff4f72'); return; }
    if (!pkgHave(S, D.give)) { UI.toast(ICONS.close, 'Nicht genug', 'Du hast nicht alles, was du anbietest', '#ff4f72'); return; }
    const id = 't' + this.uid(), me = this.me();
    const T = { id, from: me.id, fromName: me.name, to: D.to, toName: D.toName, give: D.give, want: D.want, t: Date.now() };
    pkgTake(S, D.give);   // Treuhand: Angebot wird sofort zurückgelegt
    try {
      await Online.req('at_trades/' + id, { method: 'PUT', body: T });
      await Online.req('at_inbox/' + D.to + '/' + id, { method: 'PUT', body: { type: 'trade', from: me.id, name: me.name, t: Date.now() } });
      S.trades[id] = { role: 'out', t: Date.now(), name: T.toName }; this.tradeCache[id] = T; this.draft = null; saveGame();
      UI.toast(ICONS.trade, 'Angebot gesendet', 'an ' + esc(T.toName), '#ffb03a'); Sfx.play('buy');
    } catch (e) { pkgGive(S, D.give); this.fail(e); UI.toast(ICONS.close, 'Fehler', esc(this.err), '#ff4f72'); }
    UI.renderModal(true);
  },
  async answerTrade(id, accept) {
    const T = this.tradeCache[id]; if (!T || T.res) return;
    if (accept && !pkgHave(S, T.want)) { UI.toast(ICONS.close, 'Nicht genug', 'Dir fehlt etwas, das ' + esc(T.fromName) + ' möchte', '#ff4f72'); return; }
    try {
      await Online.req('at_trades/' + id + '/res', { method: 'PUT', body: { s: accept ? 'accepted' : 'declined', by: S.playerId, t: Date.now() } });
    } catch (e) { UI.toast(ICONS.close, 'Nicht mehr möglich', 'Das Angebot wurde schon beantwortet oder zurückgezogen', '#ff4f72'); this.poll(); return; }
    T.res = { s: accept ? 'accepted' : 'declined' };
    if (accept) { pkgTake(S, T.want); pkgGive(S, T.give); S.stats.tradesDone++; UI.toast(ICONS.trade, 'Handel abgeschlossen!', 'mit ' + esc(T.fromName), '#6aff7a'); Sfx.play('legendary'); }
    else { UI.toast(ICONS.trade, 'Abgelehnt', 'Angebot von ' + esc(T.fromName), '#c8cee0'); Sfx.play('click'); }
    S.trades[id] = { role: 'in', done: true, t: Date.now(), s: T.res.s, name: T.fromName };
    await this.dropInbox(id); saveGame(); UI.renderModal(true);
  },
  async cancelTrade(id) {
    const T = this.tradeCache[id]; if (!T || T.res) return;
    try { await Online.req('at_trades/' + id + '/res', { method: 'PUT', body: { s: 'cancelled', by: S.playerId, t: Date.now() } }); }
    catch (e) { UI.toast(ICONS.close, 'Zu spät', 'Das Angebot wurde gerade beantwortet', '#ff4f72'); this.poll(); return; }
    pkgGive(S, T.give); T.res = { s: 'cancelled' }; S.trades[id] = Object.assign(S.trades[id] || {}, { done: true, s: 'cancelled' });
    try { await Online.req('at_inbox/' + T.to + '/' + id, { method: 'DELETE' }); } catch (e) {}
    UI.toast(ICONS.trade, 'Zurückgezogen', 'Deine Sachen sind zurück', '#c8cee0'); saveGame(); UI.renderModal(true);
  },
  async processTrade(id, T) {   // eigenes Angebot: Antwort verarbeiten
    const L = S.trades[id]; if (!L || L.done || L.role !== 'out' || !T.res) return;
    if (T.res.s === 'cancelled') { L.done = true; L.s = 'cancelled'; return; }
    let ok = true;
    try { await Online.req('at_trades/' + id + '/fin', { method: 'PUT', body: { t: Date.now() } }); } catch (e) { ok = false; }
    L.done = true; L.s = T.res.s;
    if (!ok) return;   // schon woanders verarbeitet
    if (T.res.s === 'accepted') { pkgGive(S, T.want); S.stats.tradesDone++; UI.toast(ICONS.trade, 'Handel angenommen!', esc(T.toName) + ' hat zugestimmt', '#6aff7a'); Sfx.play('legendary'); }
    else { pkgGive(S, T.give); UI.toast(ICONS.trade, 'Handel abgelehnt', esc(T.toName) + ' – deine Sachen sind zurück', '#c8cee0'); }
    saveGame();
  },

  // ---------------- Duelle ----------------
  challenge(p) {
    if (!p || !p.id || p.id === S.playerId) return;
    if (DUEL) { UI.toast(ICONS.close, 'Läuft schon', 'Du bist gerade in einem Duell', '#ff4f72'); return; }
    this.startDuel({ role: 'a', opp: p.id, oppName: p.name || 'Angler' });
  },
  startDuel(o) {
    if (VISIT) UI.endVisit();
    UI.close();
    const now = Date.now();
    DUEL = Object.assign({ start: now + DUEL_COUNTDOWN * 1000, end: now + (DUEL_COUNTDOWN + DUEL_TIME) * 1000, score: 0, catches: 0, perfect: 0, best: null, done: false }, o);
    player.state = 'idle'; player.t = 0;
    Sfx.play('unlock');
  },
  acceptDuel(id) {
    const D = this.duelCache[id]; if (!D || D.b) return;
    this.startDuel({ role: 'b', id, opp: D.from, oppName: D.fromName });
  },
  async declineDuel(id) {
    try { await Online.req('at_duels/' + id + '/b', { method: 'PUT', body: { declined: true, t: Date.now() } }); } catch (e) {}
    await this.dropInbox(id); UI.renderModal(true);
  },
  async finishDuel() {
    const D = DUEL; if (!D || D.done) return; D.done = true;
    const res = { s: D.score, c: D.catches, p: D.perfect, best: D.best, t: Date.now() };
    S.stats.duelsPlayed++;
    try {
      if (D.role === 'a') {
        const id = 'd' + this.uid(), me = this.me();
        const rec = { id, from: me.id, fromName: me.name, to: D.opp, toName: D.oppName, t: Date.now(), a: res };
        await Online.req('at_duels/' + id, { method: 'PUT', body: rec });
        await Online.req('at_inbox/' + D.opp + '/' + id, { method: 'PUT', body: { type: 'duel', from: me.id, name: me.name, t: Date.now() } });
        S.duels[id] = { role: 'a', t: Date.now(), my: D.score, name: D.oppName }; this.duelCache[id] = rec;
        this.duelResult = { title: 'Duell gesendet!', text: 'Du hast <b>' + fmt(D.score) + '</b> Punkte (' + D.catches + ' Fänge). ' + esc(D.oppName) + ' muss das jetzt schlagen – das Ergebnis kommt, sobald gespielt wurde.' };
      } else {
        await Online.req('at_duels/' + D.id + '/b', { method: 'PUT', body: res });
        const rec = this.duelCache[D.id]; rec.b = res;
        const won = res.s > rec.a.s, draw = res.s === rec.a.s;
        this.payDuel(won, draw);
        S.duels[D.id] = { role: 'b', t: Date.now(), done: true, my: res.s, opp: rec.a.s, won, draw, name: rec.fromName };
        await this.dropInbox(D.id);
        this.duelResult = { title: draw ? 'Unentschieden!' : won ? 'Gewonnen!' : 'Verloren', win: won, text: 'Du: <b>' + fmt(res.s) + '</b> · ' + esc(rec.fromName) + ': <b>' + fmt(rec.a.s) + '</b>', reward: duelReward(S, won || draw) };
      }
    } catch (e) { this.fail(e); this.duelResult = { title: 'Fehler', text: 'Das Ergebnis konnte nicht gesendet werden: ' + esc(this.err) }; }
    DUEL = null; saveGame();
    UI.open('social', 1);
  },
  payDuel(won, draw) {
    const r = duelReward(S, won || draw);
    earn(S, r.coins); for (const id in r.items) addItem(S, id, r.items[id]);
    if (won) S.stats.duelsWon++;
    Sfx.play(won ? 'legendary' : 'click');
  },
  async processDuel(id, D) {   // eigene Herausforderung: Antwort verarbeiten
    const L = S.duels[id]; if (!L || L.done || L.role !== 'a' || !D.b) return;
    let ok = true;
    try { await Online.req('at_duels/' + id + '/fin', { method: 'PUT', body: { t: Date.now() } }); } catch (e) { ok = false; }
    L.done = true;
    if (D.b.declined) { L.declined = true; UI.toast(ICONS.swords, 'Duell abgelehnt', esc(D.toName) + ' hat abgelehnt', '#c8cee0'); return; }
    const won = D.a.s > D.b.s, draw = D.a.s === D.b.s;
    Object.assign(L, { my: D.a.s, opp: D.b.s, won, draw, name: D.toName });
    if (!ok) return;
    this.payDuel(won, draw);
    UI.toast(ICONS.swords, draw ? 'Duell: Unentschieden' : won ? 'Duell gewonnen!' : 'Duell verloren', 'Du ' + fmt(D.a.s) + ' : ' + fmt(D.b.s) + ' ' + esc(D.toName), won ? '#6aff7a' : '#ff6a8a');
    saveGame();
  },
  tick() {
    let el = document.getElementById('duel-hud');
    if (!DUEL) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'duel-hud'; document.getElementById('ui').insertBefore(el, document.getElementById('modal-root')); }
    const now = Date.now();
    if (!DUEL.done && now >= DUEL.end) { this.finishDuel(); return; }
    const pre = now < DUEL.start;
    const h = '<div class="dh-ic">' + ICONS.swords + '</div><div><div class="dh-top">DUELL gegen <b>' + esc(DUEL.oppName) + '</b></div>' +
      (pre ? '<div class="dh-big">Start in ' + Math.ceil((DUEL.start - now) / 1000) + '…</div>' : '<div class="dh-big">' + fmtClock((DUEL.end - now) / 1000) + ' · <span>' + fmt(DUEL.score) + ' Punkte</span></div>') +
      '<div class="dh-sub">Selbst angeln (Leertaste) · faire Grundchancen · ' + DUEL.catches + ' Fänge · ' + DUEL.perfect + ' perfekt</div></div>' +
      '<button class="btn small red" data-act="s_duelQuit">Aufgeben</button>';
    if (h !== this._dh) { el.innerHTML = h; this._dh = h; }
  },

  // ---------------- Angelvereine ----------------
  async pollCrew() {
    if (!S.crew) { this.crewData = null; this.crewWeek = null; return; }
    const [c, w] = await Promise.all([Online.req('at_crews/' + S.crew.id), Online.req('at_crewweek/' + weekId() + '/' + S.crew.id)]);
    if (!c || !c.members || !c.members[S.playerId]) { UI.toast(ICONS.users, 'Verein verlassen', 'Du bist nicht mehr Mitglied in ' + esc(S.crew.name), '#c8cee0'); S.crew = null; this.crewData = null; return; }
    this.crewData = c; this.crewWeek = w || {};
    Object.assign(S.crew, { name: c.name, tag: c.tag, icon: c.icon, color: c.color });
    const P = this.crewProgress(), wk = weekId();
    if (!S.crew.goals || S.crew.goals.wid !== wk) S.crew.goals = { wid: wk, done: {} };
    P.goals.forEach(G => { if (G.total >= G.target && !S.crew.goals.done[G.g.id]) { S.crew.goals.done[G.g.id] = 1; UI.toast(ICONS.users, 'Vereinsziel erreicht: ' + G.g.name, 'Alle Mitglieder: +' + Math.round(CREW_GOAL_LUCK * 100) + '% Glück bis Sonntag + Truhe', '#6aff7a'); Sfx.play('legendary'); } });
  },
  crewProgress() {
    const c = this.crewData, w = this.crewWeek || {}, members = Object.keys((c && c.members) || {}), wid = weekId();
    const rows = members.map(id => { const raw = w[id] && w[id].n, n = evNorm(typeof raw === 'number' ? { catch: raw } : raw, wid);
      if (id === S.playerId) EV_KEYS.forEach(k => n[k] = Math.max(n[k], S.ev.n[k] || 0));
      return { id, name: (c.members[id] && c.members[id].name) || 'Angler', n }; });
    const mult = Math.max(CREW_MIN, members.length);
    const goals = CREW_GOALS.map(g => { const total = rows.reduce((t, r) => t + (r.n[g.id] || 0), 0); return { g, total, target: g.per * mult }; });
    const list = rows.map(r => ({ id: r.id, name: r.name, s: CREW_GOALS.reduce((t, g) => t + (r.n[g.id] || 0) / g.per, 0), n: r.n })).sort((a, b) => b.s - a.s);
    return { list, goals };
  },
  crewChestReady() { return !!(S.crew && S.crew.goals && S.crew.goals.wid === weekId() && Object.keys(S.crew.goals.done).some(k => !(S.crewClaimed[weekId()] || {})[k])); },
  claimChest(gid) {
    const w = weekId(); if (!S.crew || !S.crew.goals || S.crew.goals.wid !== w || !S.crew.goals.done[gid]) return;
    const cl = S.crewClaimed[w] = (S.crewClaimed[w] && typeof S.crewClaimed[w] === 'object') ? S.crewClaimed[w] : {};
    if (cl[gid]) return;
    const coins = QUEST_REWARD[Math.min(QUEST_REWARD.length - 1, S.unlockedAreas - 1)] * CREW_CHEST, items = { [eventDice(S)]: 1, pot_mega: 1 };
    cl[gid] = true; earn(S, coins); for (const id in items) addItem(S, id, items[id]);
    UI.toast(ICONS.users, 'Vereinstruhe!', '+' + fmt(coins) + ' Coins + Items', '#6aff7a'); Sfx.play('legendary');
  },
  async loadCrewLists() {
    try {
      const [all, wk] = await Promise.all([Online.req('at_crews'), Online.req('at_crewweek/' + weekId())]);
      this.crewList = Object.values(all || {}).filter(c => c && c.id && c.name).map(c => Object.assign(c, { n: Object.keys(c.members || {}).length })).filter(c => c.n > 0);
      this.crewBoard = this.crewList.map(c => { const w = (wk || {})[c.id] || {}; return { c, total: Object.values(w).reduce((t, x) => t + (x ? (typeof x.n === 'number' ? x.n : (x.n && x.n.catch) || 0) : 0), 0) }; }).sort((a, b) => b.total - a.total);
      this.crewListT = Date.now(); this.err = '';
    } catch (e) { this.fail(e); this.crewList = []; this.crewBoard = []; this.crewListT = Date.now(); }
    if (UI.modal && UI.modal.type === 'social') UI.renderModal(true);
  },
  async createCrew() {
    const name = ((document.getElementById('inp-crew') || {}).value || '').trim().slice(0, 20), tag = ((document.getElementById('inp-tag') || {}).value || '').trim().toUpperCase().replace(/[^A-Z0-9ÄÖÜ]/g, '').slice(0, 4);
    if (name.length < 3 || tag.length < 2) { UI.toast(ICONS.close, 'Ungültig', 'Name mind. 3 Zeichen, Kürzel 2–4 Zeichen', '#ff4f72'); return; }
    const id = 'c' + this.uid(), me = this.me(), d = this.crewDraft || {};
    const c = { id, name, tag, icon: d.icon || CREW_ICONS[0], color: d.color || CREW_COLORS[0], owner: me.id, created: Date.now(), members: { [me.id]: { name: me.name, t: Date.now() } } };
    try { await Online.req('at_crews/' + id, { method: 'PUT', body: c }); S.crew = { id, name, tag, icon: c.icon, color: c.color }; S.stats.crewJoined = 1; this.crewData = c; this.crewWeek = {}; UI.toast(ICONS.users, 'Verein gegründet!', esc(name) + ' [' + tag + ']', '#6aff7a'); Sfx.play('unlock'); Online.submit(); }
    catch (e) { this.fail(e); UI.toast(ICONS.close, 'Fehler', esc(this.err), '#ff4f72'); }
    UI.renderModal(true);
  },
  async joinCrew(id) {
    const c = (this.crewList || []).find(x => x.id === id); if (!c) return;
    try {
      const cur = await Online.req('at_crews/' + id);
      if (!cur) throw new Error('Verein existiert nicht mehr');
      if (Object.keys(cur.members || {}).length >= CREW_MAX) throw new Error('Verein ist voll (' + CREW_MAX + ')');
      await Online.req('at_crews/' + id + '/members/' + S.playerId, { method: 'PUT', body: { name: S.playerName || 'Angler', t: Date.now() } });
      S.crew = { id, name: cur.name, tag: cur.tag, icon: cur.icon, color: cur.color }; S.stats.crewJoined = 1;
      UI.toast(ICONS.users, 'Beigetreten!', esc(cur.name), '#6aff7a'); Sfx.play('unlock'); await this.pollCrew(); Online.submit();
    } catch (e) { this.fail(e); UI.toast(ICONS.close, 'Nicht möglich', esc(this.err), '#ff4f72'); }
    UI.renderModal(true);
  },
  async leaveCrew() {
    if (!S.crew) return;
    if (!this.leaveConfirm) { this.leaveConfirm = true; UI.renderModal(true); return; }
    this.leaveConfirm = false;
    try { await Online.req('at_crews/' + S.crew.id + '/members/' + S.playerId, { method: 'DELETE' }); } catch (e) {}
    try { await Online.req('at_crewweek/' + weekId() + '/' + S.crew.id + '/' + S.playerId, { method: 'DELETE' }); } catch (e) {}
    UI.toast(ICONS.users, 'Verein verlassen', esc(S.crew.name), '#c8cee0');
    S.crew = null; this.crewData = null; this.crewList = null; Online.submit(); UI.renderModal(true);
  },

  // ---------------- Aktionen (data-act="s_…") ----------------
  action(act, d) {
    const D = this.draft;
    switch (act) {
      case 'trade': { const p = this.findPlayer(d.id); if (p) this.startTrade(p); else Online.get(d.id).then(x => this.startTrade(x)).catch(e => UI.toast(ICONS.close, 'Fehler', esc(e.message), '#ff4f72')); return; }
      case 'duel': { const p = this.findPlayer(d.id); if (p) this.challenge(p); else Online.get(d.id).then(x => this.challenge(x)).catch(e => UI.toast(ICONS.close, 'Fehler', esc(e.message), '#ff4f72')); return; }
      case 'dSide': if (D) { this.readCoins(); D.side = d.v; } break;
      case 'dAdd': if (D) { this.readCoins(); this.draftAdd(d.s, d.kind, d.k, d.n === 'max' ? 'max' : +d.n); Sfx.play('click'); } break;
      case 'dCancel': this.draft = null; break;
      case 'dSend': this.sendTrade(); return;
      case 'tAccept': this.answerTrade(d.id, true); return;
      case 'tDecline': this.answerTrade(d.id, false); return;
      case 'tCancel': this.cancelTrade(d.id); return;
      case 'duelAccept': this.acceptDuel(d.id); return;
      case 'duelDecline': this.declineDuel(d.id); return;
      case 'duelQuit': if (DUEL) { DUEL.end = Date.now(); } return;
      case 'duelOk': this.duelResult = null; break;
      case 'crewIcon': this.crewDraft = Object.assign(this.crewDraft || {}, { icon: d.v }); break;
      case 'crewColor': this.crewDraft = Object.assign(this.crewDraft || {}, { color: d.v }); break;
      case 'crewCreate': this.createCrew(); return;
      case 'crewJoin': this.joinCrew(d.id); return;
      case 'crewLeave': this.leaveCrew(); return;
      case 'crewChest': this.claimChest(d.g); break;
      case 'crewReload': this.crewList = null; this.pollCrew().then(() => UI.renderModal(true)); return;
      case 'bait': this.visitAct('bait'); return;
      case 'like': this.visitAct('like'); return;
      case 'gbOpen': this.gbOpen = !this.gbOpen; UI.renderVisitBar(); return;
      case 'gbMsg': this.gbOpen = false; this.visitAct('msg', GUESTBOOK_MSGS[+d.i]); return;
      case 'reload': this.poll(); return;
    }
    if (UI.modal) UI.renderModal(true);
  },
  findPlayer(id) {
    if (UI.viewP && UI.viewP.id === id) return UI.viewP;
    if (VISIT && VISIT.p.id === id) return VISIT.p;
    const fc = UI.friendCache && UI.friendCache.list.find(p => p.id === id); if (fc && !fc.missing) return fc;
    return Array.isArray(UI.searchRes) ? UI.searchRes.find(p => p.id === id) : null;
  },

  // ---------------- Fenster ----------------
  pkgHtml(p) {
    const parts = [];
    if (p.coins > 0) parts.push('<span class="pk"><i class="ic">' + ICONS.coin + '</i>' + fmt(p.coins) + '</span>');
    Object.keys(p.fish || {}).forEach(k => { const pk = parseKey(k); if (pk.f) parts.push('<span class="pk" title="' + (pk.v ? VARIANTS[pk.v].name + ' ' : '') + pk.f.name + '"><img src="' + fishIcon(pk.f, 32, false, pk.v) + '">×' + fmt(p.fish[k]) + '</span>'); });
    Object.keys(p.items || {}).forEach(k => { if (ITEMS[k]) parts.push('<span class="pk" title="' + ITEMS[k].name + '"><img src="' + itemIcon(k, 32) + '">×' + fmt(p.items[k]) + '</span>'); });
    return parts.length ? parts.join('') : '<span class="sub">nichts</span>';
  },
  panel(tab) {
    tab = tab >= 0 && tab <= 3 ? tab : 0; this.tab = tab;
    const inT = this.inbox.filter(x => x.type === 'trade' && this.tradeCache[x.k] && !this.tradeCache[x.k].res).length;
    const inD = this.inbox.filter(x => x.type === 'duel' && this.duelCache[x.k] && !this.duelCache[x.k].b).length;
    const names = [['Handel', inT], ['Duelle', inD], ['Angelverein', this.crewChestReady() ? 1 : 0], ['Besucher', 0]];
    const tabs = names.map(([n, c], k) => '<button class="tab ' + (tab === k ? 'active' : '') + '" data-act="tab" data-t="' + k + '">' + n + (c ? ' <span class="tab-n">' + c + '</span>' : '') + '</button>').join('');
    if (!Online.enabled) return { title: 'Gemeinschaft', tabs, body: UI.onlineSetupHtml() };
    let body = tab === 0 ? this.tradeBody() : tab === 1 ? this.duelBody() : tab === 2 ? this.crewBody() : this.visitBody();
    if (this.err && /401|Berechtigung|Regeln/.test(this.err)) body = '<div class="hint warn-box"><b>Online-Funktion nicht verfügbar:</b> ' + esc(this.err) + '<br>Bitte die Firebase-Regeln komplett ersetzen und veröffentlichen:<pre class="rules">' + esc(ONLINE_RULES) + '</pre></div>' + body;
    return { title: 'Gemeinschaft', tabs, body };
  },
  playerPicker(act, label) {
    const fr = Object.keys(S.friends);
    if (!fr.length) return '<div class="hint">Füge zuerst Freunde hinzu (Profil → Spieler suchen) – oder öffne ein Profil und klicke dort auf „' + label + '“.</div>';
    return '<div class="pick-row"><span class="sub">' + label + ' mit:</span>' + fr.map(id => '<button class="btn small blue" data-act="s_' + act + '" data-id="' + esc(id) + '">' + esc(S.friends[id].name) + '</button>').join('') + '</div>';
  },
  tradeBody() {
    const D = this.draft;
    if (D) {
      const side = D.side, avail = this.draftAvail(side).filter(x => !D.q || (x.f ? x.f.name : ITEMS[x.k].name).toLowerCase().includes(D.q));
      const col = (s, title) => {
        const P = D[s], rows = [];
        Object.keys(P.fish).forEach(k => { const pk = parseKey(k); rows.push({ kind: 'fish', k, n: P.fish[k], icon: fishIcon(pk.f, 36, false, pk.v), name: (pk.v ? VARIANTS[pk.v].name + ' ' : '') + pk.f.name, color: pk.v === 1 ? '#ffd23a' : pk.v === 2 ? '#ff9ae8' : RARITIES[pk.f.r].color }); });
        Object.keys(P.items).forEach(k => rows.push({ kind: 'items', k, n: P.items[k], icon: itemIcon(k, 36), name: ITEMS[k].name, color: '#fff' }));
        return '<div class="td-col ' + (side === s ? 'on' : '') + '"><div class="td-head"><b>' + title + '</b><button class="btn small ' + (side === s ? 'gold' : 'grey') + '" data-act="s_dSide" data-v="' + s + '">' + (side === s ? 'Auswahl aktiv' : 'Hier auswählen') + '</button></div>' +
          '<div class="td-coins"><i class="ic">' + ICONS.coin + '</i><input id="inp-coins-' + s + '" class="keepf" value="' + (P.coins || '') + '" placeholder="Coins (z. B. 5M)">' + (s === 'give' ? '<span class="sub">du hast ' + fmt(S.coins) + '</span>' : '') + '</div>' +
          (rows.length ? rows.map(r => '<div class="td-row"><img src="' + r.icon + '"><span class="grow" style="color:' + r.color + '">' + r.name + '</span>' +
            '<button class="btn tiny grey" data-act="s_dAdd" data-s="' + s + '" data-kind="' + r.kind + '" data-k="' + r.k + '" data-n="-10">−10</button><button class="btn tiny grey" data-act="s_dAdd" data-s="' + s + '" data-kind="' + r.kind + '" data-k="' + r.k + '" data-n="-1">−</button>' +
            '<b class="td-n">' + fmt(r.n) + '</b><button class="btn tiny blue" data-act="s_dAdd" data-s="' + s + '" data-kind="' + r.kind + '" data-k="' + r.k + '" data-n="1">+</button><button class="btn tiny blue" data-act="s_dAdd" data-s="' + s + '" data-kind="' + r.kind + '" data-k="' + r.k + '" data-n="10">+10</button>' +
            '<button class="btn tiny gold" data-act="s_dAdd" data-s="' + s + '" data-kind="' + r.kind + '" data-k="' + r.k + '" data-n="max">Max</button></div>').join('') : '<div class="sub td-empty">Noch nichts gewählt</div>') + '</div>';
      };
      let h = '<div class="inv-head"><div>Handel mit <b>' + esc(D.toName) + '</b> · beliebig viel möglich</div><button class="btn small grey" data-act="s_dCancel">Abbrechen</button></div>' +
        '<div class="td-grid">' + col('give', 'Du gibst') + '<div class="td-mid">' + ICONS.trade + '</div>' + col('want', 'Du bekommst') + '</div>' +
        '<div class="section-title">' + (side === 'give' ? 'Dein Inventar' : 'Inventar von ' + esc(D.toName)) + ' – klicken zum Hinzufügen</div>' +
        '<div class="td-pick">' + (avail.length ? avail.slice(0, 160).map(x => { const nm = x.f ? (x.v ? VARIANTS[x.v].name + ' ' : '') + x.f.name : ITEMS[x.k].name, ic = x.f ? fishIcon(x.f, 40, false, x.v) : itemIcon(x.k, 40);
          return '<button class="td-item" data-act="s_dAdd" data-s="' + side + '" data-kind="' + x.kind + '" data-k="' + x.k + '" data-n="1" title="' + nm + '"><img src="' + ic + '"><span class="ti-n">' + fmt(x.have) + '</span><span class="ti-name" style="color:' + (x.f ? (x.v === 1 ? '#ffd23a' : x.v === 2 ? '#ff9ae8' : RARITIES[x.f.r].color) : '#fff') + '">' + nm + '</span></button>'; }).join('')
          : '<div class="empty">' + (side === 'want' && !Object.keys(D.inv).length ? 'Inventar des Spielers wird geladen… (oder ist leer)' : 'Nichts vorhanden') + '</div>') + '</div>' +
        '<div class="td-send"><span class="sub">Was du gibst, wird bis zur Antwort zurückgelegt. Bei Ablehnung oder Zurückziehen bekommst du alles wieder.</span><button class="btn green big" data-act="s_dSend">Angebot senden</button></div>';
      return h;
    }
    let h = this.playerPicker('trade', 'Handeln');
    const incoming = this.inbox.filter(x => x.type === 'trade').map(x => this.tradeCache[x.k]).filter(t => t && !t.res);
    h += '<div class="section-title">Eingehende Angebote</div>';
    h += incoming.length ? incoming.map(T => { const can = pkgHave(S, T.want);
      return '<div class="row trade-row in"><div class="grow"><div class="name">' + esc(T.fromName) + ' <span class="sub">· ' + UI.ago(T.t) + '</span></div><div class="tr-pk"><span class="tr-l">Du bekommst</span>' + this.pkgHtml(T.give) + '</div><div class="tr-pk"><span class="tr-l">Du gibst</span>' + this.pkgHtml(T.want) + '</div>' +
        (can ? '' : '<div class="warn">Dir fehlt etwas davon</div>') + '</div><button class="btn green ' + (can ? '' : 'disabled') + '" data-act="s_tAccept" data-id="' + T.id + '">Annehmen</button><button class="btn grey" data-act="s_tDecline" data-id="' + T.id + '">Ablehnen</button></div>'; }).join('') : '<div class="sub empty-s">Keine offenen Angebote</div>';
    const out = Object.keys(S.trades).filter(id => S.trades[id].role === 'out' && !S.trades[id].done).map(id => this.tradeCache[id]).filter(Boolean);
    h += '<div class="section-title">Deine offenen Angebote</div>';
    h += out.length ? out.map(T => '<div class="row trade-row out"><div class="grow"><div class="name">an ' + esc(T.toName) + ' <span class="sub">· ' + UI.ago(T.t) + ' · wartet auf Antwort</span></div><div class="tr-pk"><span class="tr-l">Du gibst</span>' + this.pkgHtml(T.give) + '</div><div class="tr-pk"><span class="tr-l">Du bekommst</span>' + this.pkgHtml(T.want) + '</div></div>' +
      '<button class="btn grey" data-act="s_tCancel" data-id="' + T.id + '">Zurückziehen</button></div>').join('') : '<div class="sub empty-s">Keine</div>';
    const hist = Object.keys(S.trades).filter(id => S.trades[id].done).sort((a, b) => (S.trades[b].t || 0) - (S.trades[a].t || 0)).slice(0, 8);
    if (hist.length) h += '<div class="section-title">Verlauf</div><div class="hist">' + hist.map(id => { const L = S.trades[id], T = this.tradeCache[id], who = L.name || (T ? (L.role === 'out' ? T.toName : T.fromName) : '?');
      const st = { accepted: '<b class="ok">angenommen</b>', declined: '<b class="no">abgelehnt</b>', cancelled: 'zurückgezogen' }[L.s] || 'erledigt';
      return '<div class="hist-row">' + (L.role === 'out' ? 'An ' : 'Von ') + esc(who) + ' · ' + st + '</div>'; }).join('') + '</div>';
    return h;
  },
  duelBody() {
    let h = '';
    if (this.duelResult) {
      const R = this.duelResult;
      h += '<div class="duel-res ' + (R.win ? 'win' : '') + '"><div class="dr-title">' + R.title + '</div><div>' + R.text + '</div>' + (R.reward ? '<div class="reward">' + '<span><i class="ic">' + ICONS.coin + '</i>' + fmt(R.reward.coins) + '</span>' + UI.itemRewardHtml(R.reward.items) + '</div>' : '') + '<button class="btn blue" data-act="s_duelOk">OK</button></div>';
    }
    h += '<div class="hint"><b>So geht’s:</b> Du angelst 2 Minuten selbst. Alle haben die gleichen Grundchancen (Upgrades und Tempo zählen nicht), es geht um Geschick und Glück. Punkte: Common 1 · Rare 4 · Epic 8 · Legendary 16 … Unmöglich 1024, perfekte Fänge ×1,5, Golden ×3, Regenbogen ×10. Der Gegner spielt später gegen deine Punktzahl. Sieg: ' + fmt(duelReward(S, true).coins) + ' Coins + Würfel, sonst ' + fmt(duelReward(S, false).coins) + ' Coins.</div>';
    h += this.playerPicker('duel', 'Duell');
    const inc = this.inbox.filter(x => x.type === 'duel').map(x => this.duelCache[x.k]).filter(d => d && !d.b);
    h += '<div class="section-title">Herausforderungen an dich</div>';
    h += inc.length ? inc.map(D => '<div class="row"><div class="upg-ic">' + ICONS.swords + '</div><div class="grow"><div class="name">' + esc(D.fromName) + ' fordert dich heraus</div><div class="sub">' + UI.ago(D.t) + ' · Punktzahl wird nach deinem Duell aufgedeckt</div></div><button class="btn green" data-act="s_duelAccept" data-id="' + D.id + '">Annehmen & spielen</button><button class="btn grey" data-act="s_duelDecline" data-id="' + D.id + '">Ablehnen</button></div>').join('') : '<div class="sub empty-s">Keine</div>';
    const ids = Object.keys(S.duels).sort((a, b) => (S.duels[b].t || 0) - (S.duels[a].t || 0));
    const open = ids.filter(id => !S.duels[id].done), done = ids.filter(id => S.duels[id].done).slice(0, 10);
    if (open.length) h += '<div class="section-title">Warten auf Gegner</div>' + open.map(id => { const D = this.duelCache[id], L = S.duels[id]; return '<div class="row"><div class="grow"><div class="name">gegen ' + esc(L.name || (D ? D.toName : '?')) + '</div><div class="sub">deine Punkte: ' + fmt(L.my || 0) + '</div></div></div>'; }).join('');
    if (done.length) h += '<div class="section-title">Ergebnisse · ' + S.stats.duelsWon + ' Siege / ' + S.stats.duelsPlayed + ' Duelle</div><div class="hist">' + done.map(id => { const L = S.duels[id], D = this.duelCache[id];
      if (L.declined) return '<div class="hist-row">' + esc(L.name || (D ? D.toName : '?')) + ' hat abgelehnt</div>';
      return '<div class="hist-row"><b class="' + (L.won ? 'ok' : L.draw ? '' : 'no') + '">' + (L.won ? 'Sieg' : L.draw ? 'Unentschieden' : 'Niederlage') + '</b> gegen ' + esc(L.name || '?') + ' · ' + fmt(L.my || 0) + ' : ' + fmt(L.opp || 0) + '</div>'; }).join('') + '</div>';
    return h;
  },
  crewBadge(c, big) { if (!c || !c.name) return ''; return '<span class="crew-badge' + (big ? ' big' : '') + '" style="--cc:' + (c.color || '#fff') + '"><i>' + (ICONS[c.icon] || ICONS.users) + '</i>' + esc(c.tag || '') + '</span>'; },
  crewBody() {
    if (!this.crewList || Date.now() - (this.crewListT || 0) > 60000) { if (!this.crewLoading) { this.crewLoading = true; this.loadCrewLists().finally(() => { this.crewLoading = false; }); } }
    let h = '';
    if (S.crew) {
      const c = this.crewData;
      if (!c) return '<div class="empty">Lade Verein…</div>';
      const P = this.crewProgress(), nd = crewGoalsDone(S), cl = S.crewClaimed[weekId()] || {};
      h += '<div class="crew-card" style="--cc:' + c.color + '"><div class="crew-emb">' + (ICONS[c.icon] || ICONS.users) + '</div><div class="grow"><div class="crew-name">' + esc(c.name) + ' <span class="crew-tag">[' + esc(c.tag) + ']</span></div><div class="sub">' + P.list.length + '/' + CREW_MAX + ' Mitglieder · 5 Wochenziele (Ziel × Mitglieder, mind. ' + CREW_MIN + ')</div></div>' +
        '<button class="btn small ' + (this.leaveConfirm ? 'red' : 'grey') + '" data-act="s_crewLeave">' + (this.leaveConfirm ? 'Wirklich verlassen?' : 'Verlassen') + '</button></div>';
      h += '<div class="crew-bonus ' + (nd ? 'on' : '') + '">' + ICONS.clover + (nd ? '<b>Vereinsbonus: +' + Math.round(crewLuck(S) * 100) + '% Glück</b> für alle Mitglieder bis Sonntag (' + nd + '/5 Ziele)' : 'Jedes erreichte Ziel: <b>+' + Math.round(CREW_GOAL_LUCK * 100) + '% Glück</b> für alle bis Sonntag + eine Vereinstruhe') + '</div>';
      h += '<div class="ev-goals">' + P.goals.map(G => { const pc = Math.min(1, G.total / G.target), done = S.crew.goals && S.crew.goals.wid === weekId() && S.crew.goals.done[G.g.id];
        return '<div class="ev-goal crew' + (pc >= 1 ? ' full' : '') + '"><div class="eg-head"><b>' + G.g.name + '</b><span class="sub">' + fmt(G.g.per) + ' ' + G.g.unit + ' pro Mitglied</span></div>' +
          '<div class="ev-bar sm crew-bar"><div class="ev-fill" style="width:' + (pc * 100) + '%"></div><span>' + fmt(G.total) + ' / ' + fmt(G.target) + ' · ' + Math.floor(pc * 100) + '%</span></div>' +
          (done ? (cl[G.g.id] ? '<span class="claimed">Truhe abgeholt ✔</span>' : '<button class="btn gold tiny" data-act="s_crewChest" data-g="' + G.g.id + '">Truhe abholen</button>') : '') + '</div>'; }).join('') + '</div>';
      h += '<div class="section-title">Mitglieder (Anteil an allen Zielen)</div><div class="ev-top-list">' + P.list.map((m, k) => '<div class="ev-row' + (m.id === S.playerId ? ' me' : '') + '"><b>' + (k + 1) + '.</b><span class="grow">' + esc(m.name) + (c.owner === m.id ? ' <span class="fr-tag">Gründer</span>' : '') + '</span><b>' + Math.round(m.s * 100) + '%</b></div>').join('') + '</div>';
    } else {
      const d = this.crewDraft || {};
      h += '<div class="crew-new"><div class="section-title" style="margin-top:0">Eigenen Verein gründen</div><div class="cn-row"><input id="inp-crew" class="keepf" maxlength="20" placeholder="Vereinsname"><input id="inp-tag" class="keepf" maxlength="4" placeholder="Kürzel (2–4)"><button class="btn green" data-act="s_crewCreate">Gründen</button></div>' +
        '<div class="cn-row">' + CREW_ICONS.map(ic => '<button class="cn-ic ' + ((d.icon || CREW_ICONS[0]) === ic ? 'on' : '') + '" style="color:' + (d.color || CREW_COLORS[0]) + '" data-act="s_crewIcon" data-v="' + ic + '">' + ICONS[ic] + '</button>').join('') + '</div>' +
        '<div class="cn-row">' + CREW_COLORS.map(cl => '<button class="cn-col ' + ((d.color || CREW_COLORS[0]) === cl ? 'on' : '') + '" style="background:' + cl + '" data-act="s_crewColor" data-v="' + cl + '"></button>').join('') + '</div></div>';
      h += '<div class="section-title">Vereinen beitreten</div>';
      if (!this.crewList) h += '<div class="empty">Lade…</div>';
      else h += this.crewList.length ? '<div class="list">' + this.crewList.slice().sort((a, b) => b.n - a.n).slice(0, 30).map(c => '<div class="row"><div class="crew-emb sm" style="--cc:' + c.color + '">' + (ICONS[c.icon] || ICONS.users) + '</div><div class="grow"><div class="name">' + esc(c.name) + ' <span class="crew-tag" style="color:' + c.color + '">[' + esc(c.tag) + ']</span></div><div class="sub">' + c.n + '/' + CREW_MAX + ' Mitglieder</div></div>' +
        (c.n >= CREW_MAX ? '<span class="sub">voll</span>' : '<button class="btn green small" data-act="s_crewJoin" data-id="' + c.id + '">Beitreten</button>') + '</div>').join('') + '</div>' : '<div class="sub empty-s">Noch keine Vereine – gründe den ersten!</div>';
    }
    if (this.crewBoard && this.crewBoard.length) h += '<div class="section-title">Vereins-Rangliste dieser Woche</div><div class="list">' + this.crewBoard.slice(0, 15).map((x, k) => '<div class="row lb-row' + (S.crew && S.crew.id === x.c.id ? ' me' : '') + '"><div class="lb-rank' + (k < 3 ? ' medal m' + (k + 1) : '') + '">' + (k + 1) + '</div><div class="crew-emb sm" style="--cc:' + x.c.color + '">' + (ICONS[x.c.icon] || ICONS.users) + '</div><div class="grow"><div class="name">' + esc(x.c.name) + ' <span class="crew-tag" style="color:' + x.c.color + '">[' + esc(x.c.tag) + ']</span></div><div class="sub">' + x.c.n + ' Mitglieder</div></div><div class="lb-val">' + fmt(x.total) + '<span class="sub"> Fische</span></div></div>').join('') + '</div>';
    return h;
  },
  visitBody() {
    let h = '<div class="hint">Wenn andere deine Welt besuchen, können sie dir einmal am Tag einen <b>Köder</b> schenken (1 Std. +10% Glück, stapelt sich), ein <b>Like</b> geben und ins <b>Gästebuch</b> schreiben. Du kannst das bei anderen genauso – unten in der Besuchsleiste.</div>';
    h += '<div class="vis-stats"><div class="ps"><span class="sub">Likes bekommen</span><b>' + fmt(S.stats.likes) + '</b></div><div class="ps"><span class="sub">Köder verschenkt</span><b>' + fmt(S.stats.baitsGiven) + '</b></div><div class="ps"><span class="sub">Köder-Bonus aktiv</span><b>' + (S.bait > 0 ? fmtDur(S.bait) : '–') + '</b></div></div>';
    h += '<div class="section-title">Letzte Besucher</div>' + (S.visitors.length ? '<div class="hist">' + S.visitors.map(v => '<div class="hist-row gb">' + esc(v.name) + ' <span class="sub">· ' + UI.ago(v.t) + '</span><button class="btn tiny blue" data-act="viewPlayer" data-id="' + esc(v.id) + '">Profil</button><button class="btn tiny green" data-act="visit" data-id="' + esc(v.id) + '">Zurückbesuchen</button></div>').join('') + '</div>' : '<div class="sub empty-s">Noch niemand</div>');
    h += '<div class="section-title">Gästebuch</div>' + (S.guestbook.length ? '<div class="hist">' + S.guestbook.map(g => '<div class="hist-row gb"><b>' + esc(g.name) + ':</b> „' + esc(g.msg) + '“ <span class="sub">· ' + UI.ago(g.t) + '</span></div>').join('') + '</div>' : '<div class="sub empty-s">Noch keine Einträge</div>');
    return h;
  },
  visitBarHtml() {
    if (!VISIT || !Online.enabled || !VISIT.p.id || VISIT.p.id === S.playerId) return '';
    const L = this.visitLog(VISIT.p.id);
    return '<div class="vb-acts"><button class="btn small ' + (L.like ? 'grey disabled' : 'red') + '" data-act="s_like">' + ICONS.heart + ' Like</button>' +
      '<button class="btn small ' + (L.bait ? 'grey disabled' : 'green') + '" data-act="s_bait">' + ICONS.rod + ' Köder werfen</button>' +
      '<span class="gb-wrap"><button class="btn small ' + (L.msg ? 'grey disabled' : 'blue') + '" data-act="s_gbOpen">' + ICONS.scroll + ' Gästebuch</button>' +
      (this.gbOpen && !L.msg ? '<div class="gb-menu">' + GUESTBOOK_MSGS.map((m, i) => '<button data-act="s_gbMsg" data-i="' + i + '">' + esc(m) + '</button>').join('') + '</div>' : '') + '</span>' +
      '<button class="btn small gold" data-act="s_trade" data-id="' + esc(VISIT.p.id) + '">' + ICONS.trade + ' Handeln</button><button class="btn small" data-act="s_duel" data-id="' + esc(VISIT.p.id) + '">' + ICONS.swords + ' Duell</button></div>';
  },
};
function parseNum(v) {
  v = String(v || '').trim().toUpperCase().replace(/\s/g, '');
  if (/^\d{1,3}(\.\d{3})+$/.test(v)) v = v.replace(/\./g, '');
  v = v.replace(',', '.');
  const m = v.match(/^([0-9]*\.?[0-9]+)\s*([KMBTQ]?)/); if (!m) return 0;
  return parseFloat(m[1]) * ({ '': 1, K: 1e3, M: 1e6, B: 1e9, T: 1e12, Q: 1e15 }[m[2]]);
}
UI.panels.social = function (tab) { return Social.panel(tab); };
