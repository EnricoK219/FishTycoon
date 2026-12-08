// ============================================================
//  v4.0: Fischer-Stufen, Wetter-Ereignisse, Händler-Karawane, Prestige-Shop
// ============================================================
ICONS.cart = _I('#ffb03a', '<path d="M6 30h30l4-14H10" ' + _D + '/><path d="M8 12c4-6 10-8 16-8s12 2 16 8"/><circle cx="14" cy="38" r="4" ' + _D + '/><circle cx="32" cy="38" r="4" ' + _D + '/>');
ICONS.key = _I('#ffd23a', '<circle cx="15" cy="24" r="8" ' + _D + '/><path d="M23 24h20M37 24v7M42 24v5"/>');
const X2 = {
  WX: 1330, WY: 572, _seen: {}, meteors: [], nextMeteor: 0, _bar: '',

  init() {
    for (const k in this.panels) UI.panels[k] = function (tab) { return X2.panels[k].call(UI, tab); };
    // Prestige-Fenster bekommt einen zweiten Reiter: den Prestige-Shop
    const orig = UI.panels.prestige;
    UI.panels.prestige = function (tab) {
      tab = tab === 1 ? 1 : 0;
      const r = tab === 1 ? X2.pshopPanel() : orig.call(UI, 0);
      r.tabs = ['Prestige', 'Prestige-Shop' + ((S.pp || 0) > 0 ? ' (' + S.pp + ')' : '')].map((n, k) => '<button class="tab ' + (tab === k ? 'active' : '') + '" data-act="tab" data-t="' + k + '">' + n + '</button>').join('');
      return r;
    };
    setInterval(() => this.tick(), 1000);
    this.tick();
  },

  // ---------------- jede Sekunde: Ankündigungen, Händler-Wechsel ----------------
  tick() {
    if (!S || VISIT) { this.renderBar(); return; }
    const now = Date.now();
    // Wetter-Ereignisse
    const E = wEventAt(now), nx = wEventNext(now, 1)[0];
    if (E) {
      if (!S.weSeen[E.id]) { S.weSeen[E.id] = 1; const ks = Object.keys(S.weSeen); if (ks.length > 60) delete S.weSeen[ks[0]]; }
      if (!this._seen['s' + E.id]) { this._seen['s' + E.id] = 1; Sfx.play('legendary'); UI.toast(ICONS[E.E.icon], E.E.name + ' hat begonnen!', E.E.text + ' – für 10 Minuten', E.E.color); xbInvalidate(); }
    } else if (nx && nx.start - now <= 3 * 60000 && !this._seen['a' + nx.id]) {
      this._seen['a' + nx.id] = 1; Sfx.play('unlock'); UI.toast(ICONS[nx.E.icon], 'Bald: ' + nx.E.name, 'Beginnt in ' + Math.ceil((nx.start - now) / 60000) + ' Min. – ' + nx.E.text, nx.E.color);
    }
    // Meister ohne zweite Persönlichkeit nachrüsten
    S.fishers.forEach(L => L.forEach(f => { if (f.hired && !f.trait2 && fisherLvl(f) >= FISHER_MAX_LVL) { let t2; do t2 = randomTrait(); while (t2 === f.trait); f.trait2 = t2; } }));
    // Händler-Karawane
    const M = merchantAt(now);
    if (M) {
      if (S.merchant.slot !== M.id) { S.merchant = { slot: M.id, bought: {}, offers: this.makeOffers(M.idx) }; }
      if (!this._seen[M.id]) { this._seen[M.id] = 1; Sfx.play('unlock'); UI.toast(ICONS.cart || ICONS.coin, 'Die Händler-Karawane ist da!', 'Seltene Angebote – nur ' + Math.ceil((M.end - now) / 60000) + ' Minuten lang', '#ffb03a'); }
    }
    this.renderBar();
  },

  // ---------------- Leiste oben links unter dem Wetter ----------------
  renderBar() {
    let el = document.getElementById('x2-bar');
    if (!el) { el = document.createElement('div'); el.id = 'x2-bar'; document.getElementById('ui').insertBefore(el, document.getElementById('modal-root')); }
    if (!S || VISIT) { el.style.display = 'none'; return; }
    el.style.display = '';
    const now = Date.now(), E = wEventAt(now), nx = wEventNext(now, 1)[0], M = merchantAt(now);
    let h = '';
    if (E) h += '<div class="x2-ev on" style="--c:' + E.E.color + '" data-act="y_evInfo"><i>' + ICONS[E.E.icon] + '</i><div><b>' + E.E.name + '</b><span>' + E.E.text + '</span></div><em>' + fmtClock((E.end - now) / 1000) + '</em></div>';
    else if (nx && nx.start - now <= 15 * 60000) h += '<div class="x2-ev soon" style="--c:' + nx.E.color + '" data-act="y_evInfo"><i>' + ICONS[nx.E.icon] + '</i><div><b>Bald: ' + nx.E.name + '</b><span>' + nx.E.text + '</span></div><em>in ' + fmtClock((nx.start - now) / 1000) + '</em></div>';
    if (M) h += '<div class="x2-ev mer" style="--c:#ffb03a" data-act="y_merchant"><i>' + (ICONS.cart || ICONS.coin) + '</i><div><b>Händler-Karawane</b><span>Klicken zum Handeln</span></div><em>' + fmtClock((M.end - now) / 1000) + '</em></div>';
    if (h !== this._bar) { el.innerHTML = h; this._bar = h; }
  },

  // ==================== Händler-Angebote ====================
  makeOffers(idx) {
    const ua = S.unlockedAreas, top = ua - 1, inc = Math.max(200, incomePerSecond(S)), rnd = k => hash01(idx * 13.37 + k * 7.13);
    const coinP = sec => Math.ceil(inc * sec / 100) * 100;
    const pool = [];
    const D = eventDice(S); pool.push({ t: 'item', id: D.id || D, n: 2, cur: 'coins', p: coinP(1500), stock: 2 });
    const DI = DICE.findIndex(d => d.id === (D.id || D)); if (DI + 1 < DICE.length) pool.push({ t: 'item', id: DICE[DI + 1].id, n: 1, cur: 'crystals', p: 25 + DI * 5, stock: 1, hot: 1 });
    const ai = Math.min(ARTIFACTS.length - 1, Math.floor(top / 2) + Math.floor(rnd(1) * 3)); pool.push({ t: 'item', id: ARTIFACTS[ai].id, n: 1, cur: 'coins', p: coinP(2400), stock: 2 });
    pool.push({ t: 'item', id: 'pot_mega', n: 3, cur: 'coins', p: coinP(900), stock: 3 });
    pool.push({ t: 'keys', n: 2, cur: 'crystals', p: 6, stock: 2 });
    pool.push({ t: 'crystals', n: 10, cur: 'coins', p: coinP(1800), stock: 2 });
    // Fisch gegen Material
    const commons = AREAS[top].fish.filter(f => f.r <= 2), rares = AREAS[top].fish.filter(f => f.r >= 3 && f.r <= 5);
    if (commons.length) { const f = commons[Math.floor(rnd(2) * commons.length)]; pool.push({ t: 'trade', fish: f.id, fn: 30, id: 'mat_' + top, n: 12, stock: 3 }); }
    if (rares.length) { const f = rares[Math.floor(rnd(3) * rares.length)]; pool.push({ t: 'trade', fish: f.id, fn: 4, id: 'tmat_' + top, n: 3, stock: 2 }); }
    // Kosmetik zum halben Preis
    const cats = Object.keys(COSMETICS), cosList = [];
    cats.forEach(c => COSMETICS[c].forEach(o => { if (!o.ach && o.cur && o.cur !== 'free' && o.id !== 'std') cosList.push([c, o]); }));
    if (cosList.length) { const [c, o] = cosList[Math.floor(rnd(4) * cosList.length)]; pool.push({ t: 'cos', c, id: o.id, cur: o.cur, p: Math.ceil(o.p / 2), stock: 1, hot: 1 }); }
    // 6 Angebote zufällig, aber pro Karawane für alle gleich
    const out = []; const left = pool.slice();
    while (out.length < 6 && left.length) { const k = Math.floor(rnd(10 + out.length) * left.length); out.push(left.splice(k, 1)[0]); }
    return out;
  },
  offerName(o) {
    if (o.t === 'item' || o.t === 'trade') return o.n + '× ' + ITEMS[o.id].name;
    if (o.t === 'keys') return o.n + '× Tiefen-Schlüssel';
    if (o.t === 'crystals') return o.n + '× Abgrundkristall';
    if (o.t === 'cos') { const O = COSMETICS[o.c].find(x => x.id === o.id); return (O ? O.name : o.id) + ' (' + ({ rod: 'Rute', bobber: 'Pose', fx: 'Fang-Effekt', deko: 'Deko' }[o.c] || o.c) + ')'; }
    return '?';
  },
  offerIcon(o) {
    if (o.t === 'item' || o.t === 'trade') return '<img src="' + itemIcon(o.id, 48) + '">';
    if (o.t === 'keys') return ICONS.key || ICONS.anchor;
    if (o.t === 'crystals') return ICONS.crystal;
    if (o.t === 'cos') return ICONS.brush;
    return '';
  },
  canPay(o) {
    if (o.t === 'trade') return (S.inventory[o.fish] || 0) >= o.fn;
    return (o.cur === 'coins' ? S.coins : o.cur === 'crystals' ? (S.crystals || 0) : S.dg.pearls) >= o.p;
  },
  priceHtml(o) {
    if (o.t === 'trade') { const f = FISH[o.fish]; return '<img class="fi" src="' + fishIcon(f, 32, !S.caught[o.fish]) + '">' + fmt(S.inventory[o.fish] || 0) + '/' + o.fn + ' ' + f.name; }
    return (o.cur === 'coins' ? ICONS.coin : o.cur === 'crystals' ? ICONS.crystal : ICONS.gem) + ' ' + fmt(o.p);
  },
  buy(k) {
    const M = merchantAt(Date.now()), m = S.merchant, o = m && m.offers && m.offers[k];
    if (!M || !o || m.slot !== M.id || (m.bought[k] || 0) >= o.stock || !this.canPay(o)) { Sfx.play('error'); return; }
    if (o.t === 'cos' && Extras.cosOwned(o.c, o.id)) { Sfx.play('error'); return; }
    if (o.t === 'trade') { S.inventory[o.fish] -= o.fn; if (S.inventory[o.fish] <= 0) delete S.inventory[o.fish]; }
    else if (o.cur === 'coins') S.coins -= o.p; else if (o.cur === 'crystals') S.crystals -= o.p; else S.dg.pearls -= o.p;
    if (o.t === 'item' || o.t === 'trade') addItem(S, o.id, o.n);
    else if (o.t === 'keys') dgAddKeys(S, o.n);
    else if (o.t === 'crystals') { S.crystals = (S.crystals || 0) + o.n; S.stats.crystalsTotal += o.n; }
    else if (o.t === 'cos') { S.cos.own[o.c + ':' + o.id] = 1; S.cos[o.c] = o.id; }
    m.bought[k] = (m.bought[k] || 0) + 1; S.stats.merchantBuys = (S.stats.merchantBuys || 0) + 1;
    Sfx.play('buy');
  },

  // ==================== Prestige-Shop ====================
  pshopPanel() {
    const pp = S.pp || 0;
    let body = '<div class="pr-head"><div class="pr-stars">' + ICONS.star + '<b>' + pp + '</b></div><div class="grow"><div class="pr-title">Prestige-Punkte</div><div class="sub">Für jedes Prestige bekommst du Punkte (Prestige 1: ' + PP_PER_PRESTIGE[1] + ', Prestige 2: ' + PP_PER_PRESTIGE[2] + '). Die Upgrades hier bleiben für immer und machen jeden Neustart leichter.</div></div></div>';
    body += '<div class="ps-grid">' + PSHOP.map(U => {
      const l = psl(S, U.id), max = l >= U.max, c = max ? 0 : U.cost(l);
      return '<div class="ps-card' + (max ? ' max' : '') + '"><div class="ps-ic">' + (ICONS[U.icon] || ICONS.star) + '</div><div class="grow"><div class="name">' + U.name + ' <span class="ps-lv">' + l + '/' + U.max + '</span></div><div class="sub">' + U.desc + '</div>' +
        '<div class="ps-pips">' + Array.from({ length: U.max }, (_, k) => '<i class="' + (k < l ? 'on' : '') + '"></i>').join('') + '</div></div>' +
        (max ? '<div class="maxed">MAX</div>' : '<button class="btn gold ' + (pp >= c ? '' : 'disabled') + '" data-act="y_pbuy" data-id="' + U.id + '">' + ICONS.star + ' ' + c + '</button>') + '</div>';
    }).join('') + '</div>';
    if (!(S.prestige || 0)) body += '<div class="empty" style="margin-top:.6rem">Führe dein erstes Prestige durch, um Prestige-Punkte zu bekommen.</div>';
    return { title: 'Prestige', body };
  },

  panels: {
    merchant() {
      const now = Date.now(), M = merchantAt(now), m = S.merchant;
      if (!M || !m || m.slot !== M.id) {
        return { title: 'Händler-Karawane', body: '<div class="mer-away">' + (ICONS.cart || ICONS.coin) + '<div><b>Die Karawane ist gerade unterwegs.</b><div class="sub">Sie kommt alle 90 Minuten für 25 Minuten an den Teich. Nächster Besuch in <b>' + fmtClock((merchantNext(now) - now) / 1000) + '</b>.</div></div></div>' };
      }
      let body = '<div class="mer-head">' + (ICONS.cart || ICONS.coin) + '<div class="grow"><b>Willkommen, Angler!</b><div class="sub">Ich bleibe nur noch <b>' + fmtClock((M.end - now) / 1000) + '</b>. Jedes Angebot gibt es nur in begrenzter Menge.</div></div></div>';
      body += '<div class="mer-grid">' + m.offers.map((o, k) => {
        const b = m.bought[k] || 0, sold = b >= o.stock, owned = o.t === 'cos' && Extras.cosOwned(o.c, o.id), can = !sold && !owned && X2.canPay(o);
        return '<div class="mer-card' + (o.hot ? ' hot' : '') + (sold || owned ? ' sold' : '') + '">' + (o.hot ? '<div class="mer-tag">' + (o.t === 'cos' ? '−50%' : 'Selten') + '</div>' : '') + (o.t === 'trade' ? '<div class="mer-tag tr">Tausch</div>' : '') +
          '<div class="mer-ic">' + X2.offerIcon(o) + '</div><div class="name">' + X2.offerName(o) + '</div><div class="mer-price">' + X2.priceHtml(o) + '</div>' +
          '<div class="sub">Vorrat: ' + (o.stock - b) + '/' + o.stock + '</div>' +
          (owned ? '<button class="btn grey disabled small">Schon im Besitz</button>' : sold ? '<button class="btn grey disabled small">Ausverkauft</button>' : '<button class="btn ' + (o.t === 'trade' ? 'blue' : 'gold') + ' small ' + (can ? '' : 'disabled') + '" data-act="y_mbuy" data-k="' + k + '">' + (o.t === 'trade' ? 'Tauschen' : 'Kaufen') + '</button>') + '</div>';
      }).join('') + '</div>';
      return { title: 'Händler-Karawane', body };
    },
  },

  action(a, d) {
    switch (a) {
      case 'merchant': UI.open('merchant'); Sfx.play('click'); break;
      case 'evInfo': Features.chipOpen = true; Features._chip = ''; Sfx.play('click'); break;
      case 'mbuy': this.buy(+d.k); break;
      case 'pbuy': if (buyPshop(S, d.id)) { Sfx.play('unlock'); const U = PSHOP.find(u => u.id === d.id); UI.toast(ICONS[U.icon] || ICONS.star, U.name + ' Stufe ' + psl(S, d.id), U.desc, '#ffd23a'); } else Sfx.play('error'); break;
    }
  },
  badge() { const M = merchantAt(Date.now()); return M && S.merchant && S.merchant.slot === M.id && S.merchant.offers.some((o, k) => (S.merchant.bought[k] || 0) < o.stock && X2.canPay(o) && !(o.t === 'cos' && Extras.cosOwned(o.c, o.id))) ? 1 : 0; },

  // ==================== Fischer-Stufen ====================
  fisherXp(a, i, f) {
    const fs = S.fishers[a][i], wasMaster = fisherLvl(fs) >= FISHER_MAX_LVL;
    const up = fisherGainXp(fs, 1 + f.r * 0.4);
    if (!up || VISIT) return;
    const name = AREAS[a].fishers[i].name;
    if (a === S.currentArea) { const p = fisherPos(i); addText(p.x, p.y - 150, up >= FISHER_MAX_LVL ? 'MEISTER!' : 'Stufe ' + up + '!', up >= FISHER_MAX_LVL ? '#ffd23a' : '#7affb8', up >= FISHER_MAX_LVL ? 34 : 22, 1.8); }
    if (up >= FISHER_MAX_LVL && !wasMaster) { Sfx.play('legendary'); fx.flash = 0.35; fx.flashColor = '#ffd23a'; const T = TRAIT[fs.trait2]; UI.toast(ICONS.star, name + ' ist jetzt Meister-Fischer!', 'Goldener Rahmen, +10% Bonus-Coins und neue Persönlichkeit: „' + (T ? T.name : '?') + '“', '#ffd23a'); }
    else if (up % 10 === 0) UI.toast(ICONS.up, name + ' erreicht Stufe ' + up, '+' + up + '% Tempo und Glück für diesen Fischer', '#7affb8');
  },
  lvlHtml(fs) {
    const P = fisherLvlProg(fs), m = P.l >= FISHER_MAX_LVL, T2 = fs.trait2 && TRAIT[fs.trait2];
    return '<div class="flv' + (m ? ' m' : '') + '" title="Jede Stufe: +1% Tempo & Glück. Auf Stufe 50 wird der Fischer Meister: +10% Bonus-Coins und eine zweite Persönlichkeit."><b>Lv ' + P.l + '</b>' +
      (m ? '<span>Meister · +' + P.l + '% Tempo & Glück · +10% Coins</span>' : '<div class="bar"><div style="width:' + Math.min(100, P.x / P.need * 100) + '%"></div><span>' + fmt(Math.floor(P.x)) + '/' + fmt(P.need) + ' EP</span></div>') + '</div>' +
      (T2 ? '<div class="trait on t2" title="' + T2.text + '"><i>' + ICONS[T2.icon] + '</i><b>' + T2.name + '</b><span>' + T2.text + '</span></div>' : '');
  },
  // goldener Ring + Krone unter/über Meister-Fischern
  drawMasterBack(ctx, p, t) {
    ctx.save(); ctx.globalAlpha = 0.75 + 0.25 * Math.sin(t * 3);
    ctx.strokeStyle = '#ffd23a'; ctx.lineWidth = 4; ctx.shadowColor = '#ffd23a'; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.ellipse(p.x, p.y + 2, 34, 11, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2; ctx.globalAlpha *= 0.5; ctx.beginPath(); ctx.ellipse(p.x, p.y + 2, 42 + Math.sin(t * 2) * 3, 14, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  },
  drawMasterFront(ctx, p, t) {
    const y = p.y - 104 + Math.sin(t * 2.2) * 2;
    ctx.save(); ctx.fillStyle = '#ffd23a'; ctx.strokeStyle = '#7a4a00'; ctx.lineWidth = 2; ctx.shadowColor = '#ffd23a'; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.moveTo(p.x - 14, y + 8); ctx.lineTo(p.x - 16, y - 6); ctx.lineTo(p.x - 7, y + 1); ctx.lineTo(p.x, y - 10); ctx.lineTo(p.x + 7, y + 1); ctx.lineTo(p.x + 16, y - 6); ctx.lineTo(p.x + 14, y + 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.shadowBlur = 0; ctx.fillStyle = '#ff3a6a'; ctx.beginPath(); ctx.arc(p.x, y + 2, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // ein paar Glitzer
    for (let k = 0; k < 3; k++) { const a = t * 1.5 + k * 2.1, r = 26; ctx.fillStyle = 'rgba(255,230,120,' + (0.4 + 0.4 * Math.sin(t * 4 + k)) + ')'; ctx.beginPath(); ctx.arc(p.x + Math.cos(a) * r, p.y - 70 + Math.sin(a) * r * 1.6, 2.2, 0, Math.PI * 2); ctx.fill(); }
  },

  // ==================== Wetter-Ereignisse: Optik ====================
  drawSky(ctx, t) {
    const now = Date.now(), E = wEventAt(now);
    if (!E) { this.meteors.length = 0; return; }
    this.stepMeteors(E, t);
    if (S.settings.weatherFx === false || potato()) return;
    const X0 = Math.min(0, view.vx0 || 0) - 4, X1 = Math.max(1600, view.vx1 || 1600) + 4, Y0 = Math.min(0, view.vy0 || 0) - 4, Y1 = Math.max(900, view.vy1 || 900) + 4;
    const VW = X1 - X0, VH = Y1 - Y0, wk = VW / 1600, full = () => ctx.fillRect(X0, Y0, VW, VH);
    const fade = Math.min(1, (now - E.start) / 4000, (E.end - now) / 4000);
    ctx.save(); ctx.globalAlpha = fade;
    const id = E.E.id;
    if (id === 'blutmond') {
      const g = ctx.createLinearGradient(0, Y0, 0, Y1); g.addColorStop(0, 'rgba(120,0,10,0.35)'); g.addColorStop(1, 'rgba(60,0,20,0.22)'); ctx.fillStyle = g; full();
      const mx = X1 - 220, my = Y0 + 110, gl = ctx.createRadialGradient(mx, my, 20, mx, my, 160); gl.addColorStop(0, 'rgba(255,60,60,0.55)'); gl.addColorStop(1, 'rgba(255,0,0,0)'); ctx.fillStyle = gl; ctx.fillRect(mx - 160, my - 160, 320, 320);
      ctx.fillStyle = '#d8202a'; ctx.beginPath(); ctx.arc(mx, my, 48, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(90,0,0,0.45)'; [[-14, -10, 10], [12, 8, 13], [16, -18, 6], [-10, 20, 7]].forEach(c => { ctx.beginPath(); ctx.arc(mx + c[0], my + c[1], c[2], 0, Math.PI * 2); ctx.fill(); });
      // rote Glut-Partikel
      const n = Math.ceil(40 * wk); ctx.fillStyle = '#ff4a4a';
      for (let i = 0; i < n; i++) { const x = X0 + hash01(i * 3.7) * VW + Math.sin(t + i) * 20, y = Y1 - ((t * (20 + hash01(i) * 30) + hash01(i * 9.1) * VH) % VH); ctx.globalAlpha = fade * (0.3 + 0.4 * Math.sin(t * 2 + i)); ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill(); }
    } else if (id === 'gold') {
      ctx.fillStyle = 'rgba(255,210,60,0.08)'; full();
      const n = Math.ceil(110 * wk * VH / 900), fall = VH + 60;
      for (let i = 0; i < n; i++) {
        const x = X0 + hash01(i * 1.9) * VW + Math.sin(t * 2 + i) * 12, y = Y0 - 30 + ((t * (160 + hash01(i) * 80) + hash01(i * 5.3) * fall) % fall), w = Math.abs(Math.cos(t * 4 + i)) * 5 + 1;
        ctx.fillStyle = i % 5 === 0 ? '#fff6c0' : '#ffd23a'; ctx.globalAlpha = fade * 0.85; ctx.beginPath(); ctx.ellipse(x, y, w, 5, 0, 0, Math.PI * 2); ctx.fill();
      }
    } else if (id === 'schwarm') {
      // Fischschatten ziehen in Schwärmen durch den Teich
      ctx.fillStyle = 'rgba(10,40,80,0.35)';
      for (let s = 0; s < 4; s++) for (let i = 0; i < 9; i++) {
        const span = 760, ph = (t * (40 + s * 8) + s * 200) % span, x = POND.x - span / 2 + ph + (i % 3) * 18, y = POND.y - 60 + s * 40 + Math.floor(i / 3) * 12 + Math.sin(t * 3 + i) * 4;
        ctx.beginPath(); ctx.ellipse(x, y, 10, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.lineTo(x - 15, y - 4); ctx.lineTo(x - 15, y + 4); ctx.fill();
      }
      ctx.strokeStyle = 'rgba(160,230,255,0.4)'; ctx.lineWidth = 2;
      for (let i = 0; i < 6; i++) { const k = (t * 0.6 + i / 6) % 1, x = POND.x - 300 + hash01(i * 4.4) * 600, y = POND.y - 40 + hash01(i * 2.2) * 120; ctx.globalAlpha = fade * (1 - k); ctx.beginPath(); ctx.ellipse(x, y, 10 + k * 40, 4 + k * 14, 0, 0, Math.PI * 2); ctx.stroke(); }
    } else if (id === 'meteor') {
      ctx.fillStyle = 'rgba(30,10,60,0.25)'; full();
      // Hintergrund-Sternschnuppen
      for (let i = 0; i < Math.ceil(6 * wk); i++) { const k = (t * 0.5 + hash01(i * 3.3)) % 1, sx = X0 + hash01(i * 7.7) * VW, sy = Y0 + 20 + hash01(i * 1.1) * 200; if (k < 0.3) { const q = k / 0.3; ctx.strokeStyle = 'rgba(255,255,255,' + (0.7 * (1 - q)) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx + q * 160, sy + q * 80); ctx.lineTo(sx + q * 160 - 60, sy + q * 80 - 30); ctx.stroke(); } }
      // Meteore, die in den Teich fallen
      this.meteors.forEach(m => {
        if (m.k < 1) {
          const x = m.x0 + (m.x - m.x0) * m.k, y = m.y0 + (m.y - m.y0) * m.k;
          const g = ctx.createLinearGradient(x, y, x - (m.x - m.x0) * 0.25, y - (m.y - m.y0) * 0.25); g.addColorStop(0, 'rgba(255,220,255,0.95)'); g.addColorStop(1, 'rgba(200,120,255,0)');
          ctx.strokeStyle = g; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - (m.x - m.x0) * 0.25, y - (m.y - m.y0) * 0.25); ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.shadowColor = '#c8a8ff'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
        } else { const q = Math.min(1, (m.k - 1) / 0.6); ctx.strokeStyle = 'rgba(220,180,255,' + (1 - q) + ')'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(m.x, m.y, 10 + q * 70, 4 + q * 24, 0, 0, Math.PI * 2); ctx.stroke(); }
      });
    } else if (id === 'nordlicht') {
      ctx.fillStyle = 'rgba(0,20,40,0.22)'; full();
      ctx.globalCompositeOperation = 'lighter';
      for (let b = 0; b < 3; b++) {
        const col = ['rgba(90,255,170,', 'rgba(120,200,255,', 'rgba(200,120,255,'][b];
        ctx.beginPath(); const step = 40;
        for (let x = X0; x <= X1 + step; x += step) { const y = Y0 + 80 + b * 50 + Math.sin(x * 0.004 + t * 0.6 + b) * 40 + Math.sin(x * 0.011 - t * 0.4) * 15; x === X0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
        for (let x = X1 + step; x >= X0; x -= step) { const y = Y0 + 80 + b * 50 + Math.sin(x * 0.004 + t * 0.6 + b) * 40 + Math.sin(x * 0.011 - t * 0.4) * 15 + 110; ctx.lineTo(x, y); }
        const g = ctx.createLinearGradient(0, Y0 + 60, 0, Y0 + 320); g.addColorStop(0, col + '0)'); g.addColorStop(0.4, col + '0.22)'); g.addColorStop(1, col + '0)'); ctx.fillStyle = g; ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.restore();
  },
  // Meteore laufen auch ohne Optik weiter (die Fische gibt es trotzdem)
  stepMeteors(E, t) {
    if (E.E.id !== 'meteor' || VISIT || (typeof Dungeon !== 'undefined' && Dungeon.run)) { this.meteors.length = 0; return; }
    const dt = Math.min(0.1, frameDt || 0.016), now = performance.now();
    if (now > this.nextMeteor) {
      this.nextMeteor = now + 9000 + Math.random() * 9000;
      const x = POND.x - 280 + Math.random() * 560, y = POND.y - 50 + Math.random() * 110;
      this.meteors.push({ x0: x - 500, y0: (view.vy0 || 0) - 60, x, y, k: 0, hit: false });
    }
    this.meteors.forEach(m => {
      m.k += dt * (m.k < 1 ? 0.9 : 1);
      if (m.k >= 1 && !m.hit) {
        m.hit = true; this.hits = (this.hits || 0) + 1; Sfx.play('boom');
        const a = S.currentArea, f = rollFish(a, areaLuck(S, a) * 8), vr = rollVariant(), res = addFish(S, f, 1, vr);
        onCatch(f, 1, res, { x: m.x, y: m.y - 20 }, { x: m.x, y: m.y }, false, false, { vr });
        addText(m.x, m.y - 50, 'Meteor-Fang!', '#d8b8ff', 22, 1.6);
      }
    });
    this.meteors = this.meteors.filter(m => m.k < 1.6);
  },

  // Vorschau der Ereignisse im aufgeklappten Wetter-Fenster
  forecastHtml() {
    const now = Date.now(), L = wEventNext(now, 3);
    if (!L.length) return '';
    return '<div class="wc-fc-t">Wetter-Ereignisse</div>' + L.map(e => '<div class="wc-fc-r"><span>' + new Date(e.start).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + '</span><i>' + ICONS[e.E.icon] + '</i><b style="color:' + e.E.color + '">' + e.E.name + '</b></div>').join('') +
      '<div class="wc-fc-t">Händler-Karawane</div><div class="wc-fc-r"><b>' + (merchantAt(now) ? 'Jetzt am Teich!' : 'Kommt um ' + new Date(merchantNext(now)).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })) + '</b></div>';
  },

  // ==================== Händler-Wagen in der Welt ====================
  drawWagon(ctx, t) {
    if (VISIT || !merchantAt(Date.now())) return;
    const x = X2.WX, y = X2.WY;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(x, y + 32, 70, 12, 0, 0, Math.PI * 2); ctx.fill();
    // Wagen
    ctx.fillStyle = '#8a4a20'; ctx.fillRect(x - 60, y - 20, 120, 46);
    ctx.fillStyle = '#6a3410'; ctx.fillRect(x - 60, y + 18, 120, 8);
    // Plane
    ctx.fillStyle = '#e8d8b0'; ctx.beginPath(); ctx.moveTo(x - 62, y - 20); ctx.quadraticCurveTo(x, y - 90, x + 62, y - 20); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c83a3a'; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(x + k * 24 - 6, y - 20); ctx.quadraticCurveTo(x + k * 20, y - 80 + Math.abs(k) * 12, x + k * 24 + 6, y - 20); ctx.closePath(); ctx.fill(); }
    // Räder
    [-38, 38].forEach(dx => { ctx.fillStyle = '#3a2210'; ctx.beginPath(); ctx.arc(x + dx, y + 28, 15, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#c89a5a'; ctx.lineWidth = 2; for (let s = 0; s < 4; s++) { const a = s * Math.PI / 4; ctx.beginPath(); ctx.moveTo(x + dx - Math.cos(a) * 12, y + 28 - Math.sin(a) * 12); ctx.lineTo(x + dx + Math.cos(a) * 12, y + 28 + Math.sin(a) * 12); ctx.stroke(); } });
    // Laterne + Schild
    ctx.fillStyle = 'rgba(255,200,80,' + (0.5 + 0.3 * Math.sin(t * 5)) + ')'; ctx.shadowColor = '#ffc850'; ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(x + 66, y - 26, 6, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
    ctx.restore();
    textOutlined(ctx, 'Händler', x, y - 84 + Math.sin(t * 3) * 3, 18, '#ffb03a', 800);
  },
};
