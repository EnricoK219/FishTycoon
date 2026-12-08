// ============================================================
//  ANGEL TYCOON – Spiellogik (ohne Grafik)
// ============================================================

const SAVE_KEY = 'angeltycoon_save_v1';
const MANUAL_LUCK = 1.25;     // eigenes Angeln: etwas mehr Glück
const PERFECT_LUCK = 2.0;     // perfekter Fang
function perfectWindow(s) { return PERFECT_WINDOW_BASE + upl('perfect', s) * 0.04 + xb(s, 'perfect'); }   // Sekunden Reaktionszeit für "Perfekt"

function newGear() { const g = {}; GEAR.forEach(x => g[x.id] = { t: 0, l: 0 }); return g; }
function newFisher() { return { hired: false, gear: newGear(), enchant: null }; }
function newState() {
  return {
    version: 2,
    coins: 0,
    lastSave: Date.now(),
    currentArea: 0,
    unlockedAreas: 1,
    inventory: {},
    locked: {},
    caught: {},
    caughtG: {},
    caughtR: {},
    goldClaimed: {},
    rainbowClaimed: {},
    items: {},
    potions: { coin: 0, luck: 0, speed: 0 },
    quests: { daily: null, weekly: null },
    pendingEnchant: null,
    questsV2: true,
    questsV3: true,
    appearance: Object.assign({}, DEFAULT_APPEARANCE),
    appearanceSet: false,
    title: 'anfaenger',
    titlesSeen: { anfaenger: true },
    playerId: '',
    upgNotified: {},
    areaCaught: AREAS.map(() => 0),
    fishers: AREAS.map(() => [0, 1, 2, 3, 4, 5].map(newFisher)),
    upgrades: { luck: 0, speed: 0, double: 0, value: 0, offline: 0, autosell: 0, ultra: 0, variant: 0, manual: 0, perfect: 0, triple: 0, deep: 0, bonus: 0, quest: 0, hire: 0, goldval: 0, items: 0, potion: 0, mats: 0, smith: 0, clone: 0, dice: 0 },
    exped: [], pets: {}, pet: '', login: { n: 0, last: '', streak: 0 }, trophies: [], xp: 0, skills: {}, market: null, orders: [], dishes: {}, petSlots: 1, petsOn: [], abil: {}, abEq: [], abCd: {}, abBuff: {}, pp: 0, pshop: {}, weSeen: {}, merchant: { slot: '', bought: {} }, petEvo: {}, cos: { own: {}, rod: 'std', bobber: 'std', fx: 'std', deko: 'std' }, auto: { own: {}, on: {}, pots: { luck: true, coin: true, speed: true }, dishes: {} }, dg: { keys: DG_DAILY_KEYS, keyDay: '', pearls: 0, best: 0, runs: 0, up: {}, caught: {} },
    epochSeen: Date.now(), prestige: 0, crystals: 0, bossUp: {}, bossPend: {}, bossDone: {}, bossLog: [],
    bait: 0, crew: null, crewClaimed: {}, visitLog: {}, guestbook: [], visitors: [], trades: {}, duels: {},
    friends: {}, ev: { id: '', n: {} }, evHist: {}, evClaimed: {}, season: { id: '', c: 0, b: 0, bf: '', bv: 0 }, seasonPaid: '',
    autoSell: RARITIES.map(() => false),
    indexClaimed: {},
    discoveryClaimed: {},
    achClaimed: {},
    stats: { merchantBuys: 0, abilRolls: 0, abilUses: 0, expeditions: 0, ordersDone: 0, dishes: 0, loginClaims: 0, prestiges: 0, bossKills: 0, megaKills: 0, bossFights: 0, crystalsTotal: 0, bossDmg: 0, likes: 0, duelsWon: 0, duelsPlayed: 0, tradesDone: 0, baitsGiven: 0, crewJoined: 0, eventsDone: 0, seasonTop10: 0, seasonWins: 0, totalCaught: 0, coinsEarned: 0, fishSold: 0, manualCatches: 0, perfect: 0,
             rarity: RARITIES.map(() => 0), hired: 0, gearUps: 0, tierUps: 0, maxGearLevel: 0,
             potionsUsed: 0, itemsFound: 0, dailyDone: 0, weeklyDone: 0, playTime: 0, enchantRolls: 0, bestEnchant: -1, golden: 0, rainbow: 0 },
    settings: { sound: true, music: true, shake: true, musicVol: 0.5, sfxVol: 0.8, animFrom: 5, fisherVol: 0.4, weatherFx: true, toasts: true },
    playerName: '',
  };
}

// Alte/unvollständige Spielstände auffüllen (inkl. Umstellung Angel-Stufen -> Ausrüstung)
function migrateState(s) {
  if (s.epochSeen === undefined) s.epochSeen = 1;   // alte Spielstände: vor jedem globalen Reset entstanden
  if (s.settings && s.settings.weatherFx === undefined) s.settings.weatherFx = true;   // v3.4.3
  if (s.settings && s.settings.toasts === undefined) s.settings.toasts = true;
  if (s.pp === undefined) s.pp = PP_PER_PRESTIGE.slice(1, (s.prestige || 0) + 1).reduce((t, x) => t + x, 0);   // v4.0: Prestige-Punkte nachträglich
  if (s.fishers) s.fishers.forEach(L => L.forEach(f => { if (f.hired && !f.trait) f.trait = randomTrait(); }));   // v3.9: Persönlichkeit nachrüsten
  if (!Array.isArray(s.petsOn)) s.petsOn = s.pet ? [s.pet] : [];   // v3.4: mehrere aktive Begleiter
  if (s.dish !== undefined) { if (s.dish && s.dish.until > Date.now()) { s.dishes = s.dishes || {}; s.dishes[s.dish.id] = Math.min(s.dish.until, Date.now() + DISH_MAX); } delete s.dish; }   // v3.3 → mehrere Gerichte
  const d = newState();
  for (const k in d) if (s[k] === undefined) s[k] = d[k];
  for (const k in d.stats) if (s.stats[k] === undefined) s.stats[k] = d.stats[k];
  for (const k in d.upgrades) if (s.upgrades[k] === undefined) s.upgrades[k] = 0;
  if (s.settings.musicVol === undefined) s.settings.music = true;
  if (s.settings.animFrom === undefined) s.settings.animFrom = s.settings.rareAnim === false ? 99 : 5;
  for (const k in d.settings) if (s.settings[k] === undefined) s.settings[k] = d.settings[k];
  for (const k in d.potions) if (s.potions[k] === undefined) s.potions[k] = 0;
  for (const k in DEFAULT_APPEARANCE) if (s.appearance[k] === undefined) s.appearance[k] = DEFAULT_APPEARANCE[k];
  while (s.areaCaught.length < AREAS.length) s.areaCaught.push(0);
  while (s.stats.rarity.length < RARITIES.length) s.stats.rarity.push(0);
  while (s.autoSell.length < RARITIES.length) s.autoSell.push(false);
  while (s.fishers.length < AREAS.length) s.fishers.push(d.fishers[s.fishers.length]);
  s.fishers.forEach(list => list.forEach(fs => {
    if (!fs.gear) {
      fs.gear = newGear();
      fs.gear.rod = { t: fs.type || 0, l: Math.min(GEAR_MAX_LEVEL, fs.lvl || 0) };
      delete fs.type; delete fs.lvl;
    }
    GEAR.forEach(g => { if (!fs.gear[g.id]) fs.gear[g.id] = { t: 0, l: 0 }; });
  }));
  if (s.stats.rodTypeUps) { s.stats.tierUps = Math.max(s.stats.tierUps, s.stats.rodTypeUps); delete s.stats.rodTypeUps; }
  if (s.stats.maxRodLevel) { s.stats.maxGearLevel = Math.max(s.stats.maxGearLevel, Math.min(9, s.stats.maxRodLevel)); delete s.stats.maxRodLevel; }
  if (s.upgrades.speed > 20) s.upgrades.speed = 20;
  s.version = 2;
  return s;
}

// ---------- Tränke ----------
function titleBonus(s, stat) { const t = TITLES.find(x => x.id === s.title); return t && t.stat(s) >= t.goal ? (t.bonus[stat] || 0) : 0; }
function bossUpl(id, s) { s = s || (typeof S !== 'undefined' ? S : null); return (s && s.bossUp && s.bossUp[id]) || 0; }
function potionMult(s, e) { return s.potions[e] > 0 ? POTION_MULT + bossUpl('rausch', s) * 0.05 : 1; }
function usePotion(s, id, n) {
  const have = s.items[id] || 0; n = Math.min(have, n);
  if (n <= 0 || !ITEMS[id] || ITEMS[id].kind !== 'potion') return 0;
  ITEMS[id].effects.forEach(e => s.potions[e] = Math.min(POTION_MAX_TIME, s.potions[e] + potionDuration(s) * n));
  removeItem(s, id, n);
  s.stats.potionsUsed += n; questEvent(s, 'potion', n);
  return n;
}
function tickPotions(s, dt) { for (const e in s.potions) s.potions[e] = Math.max(0, s.potions[e] - dt); if (s.bait > 0) s.bait = Math.max(0, s.bait - dt); }
function crewGoalsDone(s) { return (s.crew && s.crew.goals && s.crew.goals.wid === weekId()) ? Object.keys(s.crew.goals.done || {}).length : 0; }
function crewLuck(s) { return crewGoalsDone(s) * CREW_GOAL_LUCK; }
function crewBonusActive(s) { return crewGoalsDone(s) > 0; }

// ---------- Modifikatoren ----------
function indexMilestonesClaimed(s, area) {
  let n = 0;
  INDEX_MILESTONES.forEach(m => { if (s.indexClaimed[area + '-' + m]) n++; });
  return n;
}
function areaLuck(s, area) {
  return (1 + s.upgrades.luck * 0.08) * (s.discoveryClaimed[area] ? 1 + DISCOVERY_LUCK : 1) * (s.rainbowClaimed[area] ? 1 + RAINBOW_SET_LUCK : 1) * potionMult(s, 'luck') * (1 + titleBonus(s, 'luck')) * (s.bait > 0 ? 1 + BAIT_LUCK : 1) * (1 + crewLuck(s)) * (1 + presM(s) * PRESTIGE_BOOST.luck) * (1 + bossUpl('koeder', s) * 0.02) * (1 + xb(s, 'luck'));
}
function speedMult(s) { return 1 / Math.pow(0.97, s.upgrades.speed) * potionMult(s, 'speed') * (1 + titleBonus(s, 'speed')) * (1 + presM(s) * PRESTIGE_BOOST.speed) * (1 + xb(s, 'speed')); }
function doubleChance(s) { return s.upgrades.double * 0.02 + bossUpl('netz', s) * 0.01; }
function tripleChance(s) { return upl('triple', s) * 0.01; }
function potionDuration(s) { return POTION_DURATION * (1 + upl('potion', s) * 0.1); }
function diceLuck(s, id) { return ITEMS[id].luck * (1 + upl('dice', s) * 0.05); }
function questCoins(s, q) { return Math.round(q.coins * (1 + upl('quest', s) * 0.1)); }
function fishValue(s, f, v) {
  return Math.round(fishBaseValue(f) * (1 + s.upgrades.value * 0.12) * (v ? VARIANTS[v].mult * (1 + upl('goldval', s) * 0.1) : 1) *
         (1 + INDEX_BONUS_PER * indexMilestonesClaimed(s, f.area)) * (s.goldClaimed[f.area] ? 1 + GOLD_SET_BONUS : 1) * potionMult(s, 'coin') * (1 + titleBonus(s, 'coins')) * (1 + presM(s) * PRESTIGE_BOOST.value) * (1 + xb(s, 'value')));
}
// Inventar-Schlüssel: "rotauge" (normal), "rotauge@g" (golden), "rotauge@r" (regenbogen)
function invKey(id, v) { return v ? id + '@' + VARIANTS[v].id : id; }
function parseKey(key) { const p = key.split('@'); return { f: FISH[p[0]], v: p[1] === 'g' ? 1 : p[1] === 'r' ? 2 : 0 }; }
function keyValue(s, key) { const k = parseKey(key); return Math.round(fishValue(s, k.f, k.v) * demandMult(s, k.f.id)); }
function varMult(s) { s = s || (typeof S !== 'undefined' ? S : null); return (1 + ((s && s.upgrades && s.upgrades.variant) || 0) * 0.1) * (s ? 1 + xb(s, 'variant') : 1); }
function varChance(v, s) { return VARIANTS[v].chance * varMult(s); }
function rollVariant(s) { const r = Math.random(), c2 = varChance(2, s), c1 = varChance(1, s); return r < c2 ? 2 : r < c2 + c1 ? 1 : 0; }
const VARIANT_EV = 1 - VARIANTS[1].chance - VARIANTS[2].chance + VARIANTS[1].chance * VARIANTS[1].mult + VARIANTS[2].chance * VARIANTS[2].mult;

// Summe eines Ausrüstungs-Werts (speed / luck / coins / clone)
function fisherStat(s, area, slot, stat) {
  const fs = s.fishers[area][slot]; let v = 0;
  GEAR.forEach((g, si) => { if (g.stat === stat) { const x = fs.gear[g.id]; v += gearValue(si, x.t, x.l); } });
  if (fs.enchant) fs.enchant.lines.forEach(L => { if (L.s === stat) v += L.v; });
  if (fs.trait) v += traitBonus(fs.trait, stat);
  if (fs.trait2) v += traitBonus(fs.trait2, stat);
  const lv = fisherLvl(fs); if (stat === 'speed' || stat === 'luck') v += lv * 0.01; if (stat === 'coins' && lv >= FISHER_MAX_LVL) v += 0.1;
  return v;
}
function fisherInterval(s, area, slot) {
  return FISHER_BASE_INTERVAL / ((1 + fisherStat(s, area, slot, 'speed')) * speedMult(s));
}
function fisherLuck(s, area, slot) { return areaLuck(s, area) * (1 + fisherStat(s, area, slot, 'luck')); }
function fisherCoinBonus(s, area, slot) { return fisherStat(s, area, slot, 'coins') + upl('bonus', s) * 0.02; }
function fisherClone(s, area, slot) { return fisherStat(s, area, slot, 'clone') + upl('clone', s) * 0.0025 + xb(s, 'clone'); }
function countFishers(s, pred, allSlots) {
  let n = 0;
  s.fishers.forEach(list => list.forEach(fs => { if (fs.hired && GEAR.every(g => pred(fs.gear[g.id]))) n++; }));
  return n;
}

// ---------- Fisch würfeln ----------
function rarityWeights(luck) {
  const um = 1 + upl('ultra') * 0.1, dm = 1 + upl('deep') * 0.04;
  return RARITIES.map((r, i) => r.weight * Math.pow(Math.max(1, luck), r.lexp !== undefined ? r.lexp : i * LUCK_EXP) * (i >= 8 ? um : 1) * (i >= 3 ? dm : 1));
}
function rarityChances(luck) {
  const w = rarityWeights(luck); const sum = w.reduce((a, b) => a + b, 0);
  return w.map(x => x / sum);
}
function rollFish(area, luck) {
  const w = rarityWeights(luck);
  let sum = 0; w.forEach(x => sum += x);
  let r = Math.random() * sum, ri = 0;
  for (; ri < w.length - 1; ri++) { r -= w[ri]; if (r < 0) break; }
  const pool = AREAS[area].fish.filter(f => f.r === ri);
  return pool[Math.floor(Math.random() * pool.length)];
}

// ---------- Items ----------
function itemQuest(s, id, n) {
  const k = ITEMS[id].kind;
  if (k === 'mat' || k === 'tmat') questEvent(s, 'mat', n);
  else if (k === 'dice') questEvent(s, 'dice', n);
  else if (k === 'potion') questEvent(s, 'potionfind', n);
}
function addItem(s, id, n) { s.items[id] = (s.items[id] || 0) + n; }
function removeItem(s, id, n) { s.items[id] = (s.items[id] || 0) - n; if (s.items[id] <= 0) delete s.items[id]; }
function rollItems(s, area, mult) {
  mult *= (1 + titleBonus(s, 'items')) * (1 + upl('items', s) * 0.04) * (1 + presM(s) * PRESTIGE_BOOST.items) * (1 + xb(s, 'items'));
  const out = [], mm = 1 + upl('mats', s) * 0.05;
  if (Math.random() < DROP.mat * mult * mm) out.push('mat_' + area);
  if (Math.random() < DROP.tmat * mult * mm) out.push('tmat_' + area);
  if (Math.random() < DROP.potion * mult) out.push(['pot_coin', 'pot_luck', 'pot_speed'][Math.floor(Math.random() * 3)]);
  if (Math.random() < DROP.mega * mult) out.push('pot_mega');
  if (Math.random() < DROP.dice * mult) out.push(pickDice(area, Math.random()));
  if (Math.random() < DROP.art * mult) out.push(pickArtifact(area, Math.random()));
  out.forEach(id => { addItem(s, id, 1); s.stats.itemsFound++; itemQuest(s, id, 1); });
  if (out.length) questEvent(s, 'item', out.length);
  return out;
}

function pickDice(area, r) {
  const w = DICE_AREA_WEIGHTS[area]; let t = w.reduce((a, b) => a + b, 0) * r;
  for (let i = 0; i < w.length; i++) { t -= w[i]; if (t < 0) return DICE[i].id; }
  return DICE[0].id;
}

// ---------- Verzauberung ----------
function enchantWeights(luck) { return ENCHANT_RARITIES.map((r, i) => r.weight * Math.pow(luck, i * ENCHANT_LUCK_EXP)); }
function enchantChances(luck) { const w = enchantWeights(luck), t = w.reduce((a, b) => a + b, 0); return w.map(x => x / t); }
function makeEnchant(rank) {
  const stats = ENCHANT_STATS.slice(), lines = [];
  for (let k = 0; k < enchantLines(rank); k++) {
    const st = stats.splice(Math.floor(Math.random() * stats.length), 1)[0];
    const v = st.base * Math.pow(ENCHANT_POWER, rank) * (0.8 + Math.random() * 0.4);
    lines.push({ s: st.id, v: Math.round(v * 1000) / 1000 });
  }
  return { r: rank, lines };
}
function rollEnchant(s, a, i, diceId) {
  const fs = s.fishers[a] && s.fishers[a][i];
  if (!fs || !fs.hired || !(s.items[diceId] > 0) || s.pendingEnchant) return null;
  removeItem(s, diceId, 1);
  const w = enchantWeights(diceLuck(s, diceId)); let t = w.reduce((x, y) => x + y, 0) * Math.random(), r = 0;
  for (; r < w.length - 1; r++) { t -= w[r]; if (t < 0) break; }
  const e = makeEnchant(r);
  s.stats.enchantRolls++; s.stats.bestEnchant = Math.max(s.stats.bestEnchant, r); questEvent(s, 'roll', 1); if (r >= 2) questEvent(s, 'enchrare', 1);
  s.pendingEnchant = { a, i, e };
  return e;
}
function resolveEnchant(s, accept) {
  const p = s.pendingEnchant; if (!p) return false;
  if (accept) s.fishers[p.a][p.i].enchant = p.e;
  s.pendingEnchant = null; return true;
}
function enchantScore(e) { return e ? e.r * 1000 + e.lines.reduce((t, L) => t + L.v / ENCHANT_STATS.find(x => x.id === L.s).base, 0) : -1; }

// ---------- Inventar ----------
function addFish(s, f, n, v) {
  v = v || 0;
  s.caught[f.id] = (s.caught[f.id] || 0) + n;
  if (v === 1) { s.caughtG[f.id] = (s.caughtG[f.id] || 0) + n; s.stats.golden += n; }
  if (v === 2) { s.caughtR[f.id] = (s.caughtR[f.id] || 0) + n; s.stats.rainbow += n; }
  s.areaCaught[f.area] += n;
  s.stats.totalCaught += n;
  s.stats.rarity[f.r] += n;
  questEvent(s, 'catch', n);
  socialTrack(s, f, n, v);
  if (f.r >= 2) questEvent(s, 'rare', n);
  if (f.r >= 3) questEvent(s, 'epic', n);
  if (f.r >= 4) questEvent(s, 'legendary', n);
  if (f.r >= 5) questEvent(s, 'mythic', n);
  if (v === 1) questEvent(s, 'golden', n);
  if (v === 2) questEvent(s, 'rainbow', n);
  if (f.area === s.unlockedAreas - 1) questEvent(s, 'topcatch', n);
  const key = invKey(f.id, v);
  if (v === 0 && s.upgrades.autosell && s.autoSell[f.r] && !s.locked[key]) {
    const val = fishValue(s, f, 0) * n;
    earn(s, val); s.stats.fishSold += n; questEvent(s, 'sell', val); questEvent(s, 'sellcount', n);
    return { sold: true, value: val };
  }
  s.inventory[key] = (s.inventory[key] || 0) + n;
  return { sold: false };
}
function earn(s, v) { s.coins += v; s.stats.coinsEarned += v; }
function sellFish(s, id, n) {
  const have = s.inventory[id] || 0; n = Math.min(have, n);
  if (n <= 0) return 0;
  const v = keyValue(s, id) * n;
  s.inventory[id] = have - n;
  if (s.inventory[id] <= 0) delete s.inventory[id];
  earn(s, v); s.stats.fishSold += n; questEvent(s, 'sell', v); questEvent(s, 'sellcount', n);
  return v;
}
function sellAll(s, areaFilter) {
  let total = 0;
  for (const id of Object.keys(s.inventory)) {
    if (s.locked[id]) continue;
    if (areaFilter !== undefined && areaFilter >= 0 && parseKey(id).f.area !== areaFilter) continue;
    total += sellFish(s, id, s.inventory[id]);
  }
  return total;
}
function inventoryValue(s, onlyUnlocked) {
  let t = 0;
  for (const id in s.inventory) if (!onlyUnlocked || !s.locked[id]) t += keyValue(s, id) * s.inventory[id];
  return t;
}
function inventoryCount(s) { let t = 0; for (const id in s.inventory) t += s.inventory[id]; return t; }

// ---------- Käufe ----------
function hireFisher(s, area, slot) {
  const c = fisherCost(area, slot); const fs = s.fishers[area][slot];
  if (fs.hired || s.coins < c) return false;
  if (slot > 0 && !s.fishers[area][slot - 1].hired) return false;
  s.coins -= c; fs.hired = true; s.stats.hired++; if (!fs.trait) fs.trait = randomTrait();
  return true;
}
function gearNextCost(s, area, slot, si) {
  const g = s.fishers[area][slot].gear[GEAR[si].id];
  return gearCost(area, si, g.t, g.l);
}
function canPayGear(s, c) {
  if (!c || s.coins < c.coins) return false;
  for (const id in c.items) if ((s.items[id] || 0) < c.items[id]) return false;
  if (c.fish && (s.inventory[c.fish] || 0) < c.count) return false;
  return true;
}
function upgradeGear(s, area, slot, si) {
  const fs = s.fishers[area][slot]; const c = gearNextCost(s, area, slot, si);
  if (!fs.hired || !canPayGear(s, c)) return null;
  s.coins -= c.coins;
  for (const id in c.items) removeItem(s, id, c.items[id]);
  if (c.fish) { s.inventory[c.fish] -= c.count; if (s.inventory[c.fish] <= 0) delete s.inventory[c.fish]; }
  const g = fs.gear[GEAR[si].id];
  if (c.kind === 'level') { g.l++; s.stats.maxGearLevel = Math.max(s.stats.maxGearLevel, g.l); }
  else { g.t++; g.l = 0; s.stats.tierUps++; }
  s.stats.gearUps++; questEvent(s, 'gear', 1);
  return c.kind;
}
function buyUpgrade(s, id) {
  const u = UPGRADES.find(x => x.id === id); const l = s.upgrades[id];
  if (l >= u.max) return false;
  if (u.needArea && s.unlockedAreas <= u.needArea) return false;
  const c = upgradeCost(u, l); if (s.coins < c) return false;
  s.coins -= c; s.upgrades[id]++; if (id !== 'autosell') questEvent(s, 'upgrade', 1); return true;
}
function canUnlockArea(s, area) {
  const A = AREAS[area]; if (!A || !A.unlock || s.unlockedAreas !== area) return false;
  return s.coins >= A.unlock.coins && s.areaCaught[area - 1] >= A.unlock.fishFromPrev;
}
function unlockArea(s, area) {
  if (!canUnlockArea(s, area)) return false;
  s.coins -= AREAS[area].unlock.coins; s.unlockedAreas = area + 1; return true;
}

// ---------- Index & Erfolge ----------
function indexClaimable(s, area, m) { return s.areaCaught[area] >= m && !s.indexClaimed[area + '-' + m]; }
function claimIndex(s, area, mi) {
  const m = INDEX_MILESTONES[mi]; if (!indexClaimable(s, area, m)) return 0;
  s.indexClaimed[area + '-' + m] = true;
  const c = Math.round(INDEX_REWARD_COINS[mi] * AREAS[area].valueMult); earn(s, c); return c;
}
function baseFish(area) { return AREAS[area].fish.filter(f => f.r <= SET_MAX_RARITY); }
function areaDiscovered(s, area) { return AREAS[area].fish.filter(f => s.caught[f.id]).length; }
function baseDiscovered(s, area) { return baseFish(area).filter(f => s.caught[f.id]).length; }
function discoveryClaimable(s, area) { return baseDiscovered(s, area) === baseFish(area).length && !s.discoveryClaimed[area]; }
function setCount(s, area, v) { const m = v === 1 ? s.caughtG : s.caughtR; return baseFish(area).filter(f => m[f.id]).length; }
function setClaimable(s, area, v) { const done = v === 1 ? s.goldClaimed : s.rainbowClaimed; return setCount(s, area, v) === baseFish(area).length && !done[area]; }
function claimSet(s, area, v) { if (!setClaimable(s, area, v)) return false; (v === 1 ? s.goldClaimed : s.rainbowClaimed)[area] = true; return true; }
function claimDiscovery(s, area) { if (!discoveryClaimable(s, area)) return false; s.discoveryClaimed[area] = true; return true; }
function achDone(s, a) { return a.stat(s) >= a.goal; }
function claimAch(s, id) {
  const a = ACHIEVEMENTS.find(x => x.id === id);
  if (!a || s.achClaimed[id] || !achDone(s, a)) return 0;
  s.achClaimed[id] = true; earn(s, a.reward);
  if (a.items) for (const it in a.items) addItem(s, it, a.items[it]);
  return a.reward;
}

// ---------- Tägliche / wöchentliche Aufgaben ----------
function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function weekKey(d) { d = new Date(d || Date.now()); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return 'W' + dayKey(d); }
function seededRand(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
  return function () { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
}
function niceNum(n) { if (n < 100) return Math.round(n); const p = Math.pow(10, Math.floor(Math.log10(n)) - 1); return Math.round(n / p) * p; }
function genQuests(s, key, weekly) {
  const r = seededRand(key + (s.playerName || ''));
  const pool = QUEST_TYPES.slice();   // alle anzeigen, auch wenn noch nicht machbar
  const list = [];
  const u = s.unlockedAreas - 1;
  while (list.length < QUESTS_PER_PERIOD && pool.length) {
    const q = pool.shift();
    const mult = weekly ? (WEEKLY_MULT[q.id] || WEEKLY_MULT.default) : 1;
    const items = {};
    const pot = ['pot_coin', 'pot_luck', 'pot_speed'][Math.floor(r() * 3)];
    if (weekly) { items['tmat_' + u] = 1; items[pot] = 1; items[u >= 2 ? 'dice_crystal' : u >= 1 ? 'dice_gold' : 'dice_iron'] = 1; if (r() < 0.2) items['pot_mega'] = 1; }
    else { items['mat_' + u] = 2; if (r() < 0.3) items[pot] = 1; if (r() < 0.25) items[u >= 2 ? 'dice_gold' : u >= 1 ? 'dice_iron' : 'dice_wood'] = 1; }
    let target = niceNum(q.base[u] * mult * (q.id === 'streak' ? 1 : weekly ? QUEST_HARD_W : QUEST_HARD_D));
    if (q.id === 'upgrade') target = Math.max(1, Math.min(target, UPGRADES.filter(x => x.id !== 'autosell').reduce((t, x) => t + x.max - s.upgrades[x.id], 0)));
    list.push({ type: q.id, target, prog: 0, claimed: false,
                coins: Math.round(QUEST_REWARD[u] * (weekly ? WEEKLY_COIN_MULT : 1)), items });
  }
  return { key, list };
}
const QUEST_HARD_D = 1.3, QUEST_HARD_W = 1.45;
function ensureQuests(s) {
  if (!s.questHardV && s.quests) {   // bestehende Aufgaben einmalig anheben
    ['daily', 'weekly'].forEach(k => { const Q = s.quests[k]; if (Q && Q.list) Q.list.forEach(q => { if (!q.claimed && q.type !== 'streak' && q.type !== 'upgrade') q.target = niceNum(q.target * (k === 'weekly' ? QUEST_HARD_W : QUEST_HARD_D)); }); });
    s.questHardV = 1;
  }
  const dk = dayKey(), wk = weekKey();
  [['daily', dk, false], ['weekly', wk, true]].forEach(([k, key, weekly]) => {
    const old = s.quests[k];
    if (!old || old.key !== key) { s.quests[k] = genQuests(s, key, weekly); return; }
    // fehlen Aufgabentypen (z.B. nach einem Update)? -> ergänzen, Fortschritt & Abgeholt behalten
    if (old.list.length < Math.min(QUESTS_PER_PERIOD, QUEST_TYPES.length) || old.list.some(q => !QUEST_TYPES.find(t => t.id === q.type))) {
      const fresh = genQuests(s, key, weekly);
      fresh.list.forEach(q => { const o = old.list.find(x => x.type === q.type); if (o) { q.prog = Math.min(q.target, o.prog); q.claimed = o.claimed; } });
      s.quests[k] = fresh;
    }
  });
}
function questSet(s, type, v) {   // für "in Folge"-Aufgaben: bester Wert zählt
  ['daily', 'weekly'].forEach(k => { const Q = s.quests && s.quests[k]; if (!Q) return;
    Q.list.forEach(q => { if (q.type === type && q.prog < q.target) q.prog = Math.min(q.target, Math.max(q.prog, v)); }); });
}
function questEvent(s, type, n) {
  ['daily', 'weekly'].forEach(k => {
    const Q = s.quests && s.quests[k]; if (!Q) return;
    Q.list.forEach(q => { if (q.type === type && q.prog < q.target) q.prog = Math.min(q.target, q.prog + n); });
  });
}
function claimQuest(s, k, idx) {
  const q = s.quests[k] && s.quests[k].list[idx];
  if (!q || q.claimed || q.prog < q.target) return null;
  q.claimed = true; earn(s, questCoins(s, q));
  for (const id in q.items) addItem(s, id, q.items[id]);
  if (k === 'daily') s.stats.dailyDone++; else s.stats.weeklyDone++;
  return q;
}

function countClaimables(s) {
  let ach = ACHIEVEMENTS.filter(a => !s.achClaimed[a.id] && achDone(s, a)).length;
  let idx = 0;
  for (let a = 0; a < s.unlockedAreas; a++) {
    INDEX_MILESTONES.forEach(m => { if (indexClaimable(s, a, m)) idx++; });
    if (discoveryClaimable(s, a)) idx++;
    if (setClaimable(s, a, 1)) idx++; if (setClaimable(s, a, 2)) idx++;
  }
  let quests = 0;
  ['daily', 'weekly'].forEach(k => { if (s.quests[k]) s.quests[k].list.forEach(q => { if (!q.claimed && q.prog >= q.target) quests++; }); });
  return { ach, idx, quests };
}

// ---------- Fischer-Simulation ----------
function expectedFishValue(s, area, luck) {
  const ch = rarityChances(luck); let ev = 0;
  RARITIES.forEach((r, ri) => {
    const pool = AREAS[area].fish.filter(f => f.r === ri);
    pool.forEach(f => ev += ch[ri] / pool.length * fishValue(s, f));
  });
  return ev * VARIANT_EV;
}
function fishPerSecond(s, area) {
  let t = 0;
  s.fishers[area].forEach((fs, i) => { if (fs.hired && !fisherAway(s, area, i)) t += (1 + doubleChance(s) + fisherClone(s, area, i)) / fisherInterval(s, area, i); });
  return t;
}
function incomePerSecond(s) {
  let t = 0;
  for (let a = 0; a < s.unlockedAreas; a++)
    s.fishers[a].forEach((fs, i) => {
      if (!fs.hired || fisherAway(s, a, i)) return;
      t += (1 + doubleChance(s) + fisherClone(s, a, i)) / fisherInterval(s, a, i) *
           expectedFishValue(s, a, fisherLuck(s, a, i)) * (1 + fisherCoinBonus(s, a, i));
    });
  return t;
}

// Offline: erwartete Mengen mit zufälliger Rundung
function randRound(x) { let n = Math.floor(x); if (Math.random() < x - n) n++; return n; }
function simulateOffline(s, seconds) {
  tickPotions(s, seconds);   // Tränke laufen auch offline ab
  const result = {}, items = {};
  let total = 0, bonusCoins = 0;
  for (let a = 0; a < s.unlockedAreas; a++) {
    s.fishers[a].forEach((fs, i) => {
      if (!fs.hired || fisherAway(s, a, i)) return;
      const events = seconds / fisherInterval(s, a, i);
      const catches = events * (1 + doubleChance(s) + 2 * tripleChance(s) + fisherClone(s, a, i));
      fisherGainXp(s.fishers[a][i], events * 1.4);
      const ch = rarityChances(fisherLuck(s, a, i));
      bonusCoins += catches * expectedFishValue(s, a, fisherLuck(s, a, i)) * fisherCoinBonus(s, a, i);
      questEvent(s, 'clone', randRound(events * fisherClone(s, a, i))); questEvent(s, 'double', randRound(events * doubleChance(s)));
      RARITIES.forEach((r, ri) => {
        const pool = AREAS[a].fish.filter(f => f.r === ri);
        pool.forEach(f => {
          const n = randRound(catches * ch[ri] / pool.length);
          if (n > 0) { result[f.id] = (result[f.id] || 0) + n; total += n; }
        });
      });
      const im = (1 + fisherStat(s, a, i, 'items')) * (1 + titleBonus(s, 'items')) * (1 + upl('items', s) * 0.04) * (1 + presM(s) * PRESTIGE_BOOST.items) * (1 + xb(s, 'items')), mm = 1 + upl('mats', s) * 0.05;
      const drop = (id, p) => { const n = randRound(events * p * im); if (n > 0) items[id] = (items[id] || 0) + n; };
      const dw = DICE_AREA_WEIGHTS[a], dt = dw.reduce((x, y) => x + y, 0);
      DICE.forEach((d, k) => drop(d.id, DROP.dice * dw[k] / dt));
      const aw = ART_AREA_WEIGHTS[a], at = aw.reduce((x, y) => x + y, 0); ARTIFACTS.forEach((d, k) => { if (aw[k]) drop(d.id, DROP.art * aw[k] / at); });
      drop('mat_' + a, DROP.mat * mm); drop('tmat_' + a, DROP.tmat * mm);
      ['pot_coin', 'pot_luck', 'pot_speed'].forEach(id => drop(id, DROP.potion / 3));
      drop('pot_mega', DROP.mega);
    });
  }
  let soldValue = 0;
  for (const id in result) {
    let n = result[id];
    const nr = randRound(n * varChance(2, s)), ng = randRound(n * varChance(1, s)); n = Math.max(0, n - nr - ng);
    if (nr) addFish(s, FISH[id], nr, 2);
    if (ng) addFish(s, FISH[id], ng, 1);
    if (n) { const r = addFish(s, FISH[id], n, 0); if (r.sold) soldValue += r.value; }
  }
  bonusCoins = Math.round(bonusCoins); if (bonusCoins > 0) { earn(s, bonusCoins); questEvent(s, 'bonus', bonusCoins); }
  let itemCount = 0;
  for (const id in items) { addItem(s, id, items[id]); itemCount += items[id]; itemQuest(s, id, items[id]); }
  s.stats.itemsFound += itemCount; if (itemCount) questEvent(s, 'item', itemCount);
  return { fish: result, total, soldValue, bonusCoins, items };
}

// ---------- Titel ----------
function titleUnlocked(s, t) { return t.stat(s) >= t.goal; }
function titleById(id) { return TITLES.find(t => t.id === id) || TITLES[0]; }
function setTitle(s, id) { const t = TITLES.find(x => x.id === id); if (!t || !titleUnlocked(s, t)) return false; s.title = id; return true; }
// Grundchance eines Fisches (ohne Glück) – für Vitrine & Anzeige
const BASE_WSUM = RARITIES.reduce((t, r) => t + r.weight, 0);
function fishBaseChance(f, v) {
  const pool = AREAS[f.area].fish.filter(x => x.r === f.r).length;
  const vc = v === 0 ? 1 - varChance(1) - varChance(2) : varChance(v);
  return RARITIES[f.r].weight / BASE_WSUM / pool * vc;
}
// Top 3 seltenste Fänge
function topShowcase(s) {
  const c = [];
  for (const id in s.caught) { const f = FISH[id]; if (!f) continue;
    c.push({ id, v: 0 }); if (s.caughtG[id]) c.push({ id, v: 1 }); if (s.caughtR[id]) c.push({ id, v: 2 }); }
  const seen = {}; return c.sort((a, b) => fishBaseChance(FISH[a.id], a.v) - fishBaseChance(FISH[b.id], b.v)).filter(x => !seen[x.id] && (seen[x.id] = 1)).slice(0, 5);
}
function profileStats(s) {
  return {
    totalCaught: s.stats.totalCaught, coinsEarned: s.stats.coinsEarned, playTime: Math.floor(s.stats.playTime),
    species: Object.keys(s.caught).length, golden: s.stats.golden, rainbow: s.stats.rainbow,
    secret: s.stats.rarity[6], exotic: s.stats.rarity[7], perfect: s.stats.perfect, bestEnchant: s.stats.bestEnchant,
    achievements: Object.keys(s.achClaimed).length, hired: s.stats.hired, unlockedAreas: s.unlockedAreas,
    showcase: topShowcase(s),
  };
}

// ---------- Zahlenformat ----------
const SUFFIX = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'];
function fmt(n) {
  if (n === undefined || n === null || isNaN(n)) return '0';
  if (n < 1000) return Math.floor(n).toString();
  let i = 0; while (n >= 999.995 && i < SUFFIX.length - 1) { n /= 1000; i++; }
  return (n >= 100 ? n.toFixed(0) : n >= 10 ? n.toFixed(1) : n.toFixed(2)).replace(/\.0+$/, '').replace(/(\.\d*[1-9])0+$/, '$1') + SUFFIX[i];
}
function fmtTime(sec) {
  sec = Math.floor(sec);
  const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
  if (h) return h + 'h ' + m + 'm'; if (m) return m + 'm ' + s + 's'; return s + 's';
}
function fmtClock(sec) { sec = Math.ceil(sec); const m = Math.floor(sec / 60), s = sec % 60; return (m >= 60 ? Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0'); }
function pctStr(x) { return '+' + (Math.round(x * 1000) / 10) + '%'; }

if (typeof module !== 'undefined') module.exports = {};


// ---------- Gemeinschaft: Wochen (Mo 00:00 UTC), Events & Saison ----------
function weekId(off) {
  const d = new Date(), day = (d.getUTCDay() + 6) % 7;
  const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - day - 7 * (off || 0)));
  return 'W' + x.getUTCFullYear() + '-' + String(x.getUTCMonth() + 1).padStart(2, '0') + '-' + String(x.getUTCDate()).padStart(2, '0');
}
function weekEndsIn() {
  const d = new Date(), day = (d.getUTCDay() + 6) % 7;
  return (Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - day + 7) - d.getTime()) / 1000;
}
function eventType(wid) {
  const n = Math.round(Date.parse(wid.slice(1) + 'T00:00:00Z') / 604800000), L = EVENT_TYPES.length;
  return EVENT_TYPES[((n % L) + L) % L];
}
const EV_KEYS = ['catch', 'rare', 'golden', 'epic', 'manual', 'boss'];
function evZero() { const o = {}; EV_KEYS.forEach(k => o[k] = 0); return o; }
function evNorm(v, wid) { // alte Spielstände: Zahl -> Objekt
  if (v && typeof v === 'object') { EV_KEYS.forEach(k => { if (!(v[k] >= 0)) v[k] = 0; }); return v; }
  const o = evZero(); if (v > 0 && wid) o[eventType(wid).id] = v; return o;
}
function socialRoll(s) {
  const w = weekId();
  if (s.ev && s.ev.id) s.ev.n = evNorm(s.ev.n, s.ev.id);
  Object.keys(s.evHist || {}).forEach(k => s.evHist[k] = evNorm(s.evHist[k], k));
  Object.keys(s.evClaimed || {}).forEach(k => { if (Array.isArray(s.evClaimed[k])) s.evClaimed[k] = { [eventType(k).id]: s.evClaimed[k] }; });
  if (!s.ev || s.ev.id !== w) {
    if (s.ev && s.ev.id) s.evHist[s.ev.id] = s.ev.n;
    Object.keys(s.evHist).sort().slice(0, -3).forEach(k => delete s.evHist[k]);
    Object.keys(s.evClaimed).sort().slice(0, -3).forEach(k => delete s.evClaimed[k]);
    s.ev = { id: w, n: evZero() };
  }
  if (!s.season || s.season.id !== w) s.season = { id: w, c: 0, b: 0, bf: '', bv: 0 };
}
// Seltenheits-Punkte eines Fangs = 1 / Grundchance (ohne Glück)
function fishScore(f, v) {
  const pool = AREAS[f.area].fish.filter(x => x.r === f.r).length;
  return Math.round(BASE_WSUM * pool / RARITIES[f.r].weight / (v ? VARIANTS[v].chance : 1));
}
function socialTrack(s, f, n, v) {
  if (!s.ev) return;
  socialRoll(s);
  const E = s.ev.n;
  E.catch += n; if (f.r >= 2) E.rare += n; if (v === 1) E.golden += n; if (f.r >= 3) E.epic += n;
  s.season.c += n;
  const sc = fishScore(f, v || 0);
  if (sc > s.season.b) { s.season.b = sc; s.season.bf = f.id; s.season.bv = v || 0; }
}
function socialManual(s, n) { socialRoll(s); s.ev.n.manual += n; }
function socialBoss(s, d) { socialRoll(s); s.ev.n.boss += d; }
function eventDice(s) { return DICE[Math.min(5, s.unlockedAreas) + (s.unlockedAreas >= 7 ? 1 : 0) + (s.unlockedAreas >= 10 ? 1 : 0)].id; }   // ab Himmelssee: Rubinwürfel
function eventReward(s, k) {
  const coins = QUEST_REWARD[Math.min(QUEST_REWARD.length - 1, s.unlockedAreas - 1)] * EVENT_TIER_COINS[k];
  const items = [{ pot_luck: 2 }, { pot_coin: 2, pot_speed: 2 }, { pot_mega: 1 }, { [eventDice(s)]: 2, pot_mega: 2 }][k];
  return { coins, items };
}
// info = { total, target } vom Server; myN = eigener Beitrag in dieser Woche
// goal = { type: {id, per…}, total, target }; myN = eigener Beitrag zu diesem Ziel
function evClaimedArr(s, wid, tid) { const c = s.evClaimed[wid] = s.evClaimed[wid] || {}; return c[tid] = c[tid] || []; }
function canClaimEvent(s, wid, goal, k, myN) {
  if (!goal || !(goal.target > 0)) return false;
  if (evClaimedArr(s, wid, goal.type.id)[k]) return false;
  return goal.total >= goal.target * EVENT_TIERS[k] && myN >= goal.type.per * EVENT_MIN_SHARE;
}
function claimEvent(s, wid, goal, k, myN) {
  if (!canClaimEvent(s, wid, goal, k, myN)) return null;
  const r = eventReward(s, k);
  evClaimedArr(s, wid, goal.type.id)[k] = true;
  earn(s, r.coins); for (const id in r.items) addItem(s, id, r.items[id]);
  if (k === EVENT_TIERS.length - 1) s.stats.eventsDone++;
  return r;
}
function seasonReward(s, rank) {
  const R = SEASON_REWARDS.find(x => rank <= x.rank); if (!R) return null;
  return { name: R.name, coins: QUEST_REWARD[Math.min(QUEST_REWARD.length - 1, s.unlockedAreas - 1)] * R.mult, items: Object.assign({ [eventDice(s)]: R.rank === 1 ? 3 : 1 }, R.items) };
}

// ---------- Handel: Pakete prüfen / bewegen ----------
// pkg = { coins, items: {id: n}, fish: {invKey: n} }
function pkgEmpty(p) { return !p || (!(p.coins > 0) && !Object.keys(p.items || {}).length && !Object.keys(p.fish || {}).length); }
function pkgHave(s, p) {
  if (!p) return true;
  if ((p.coins || 0) > s.coins) return false;
  for (const id in p.items || {}) if ((s.items[id] || 0) < p.items[id]) return false;
  for (const k in p.fish || {}) if ((s.inventory[k] || 0) < p.fish[k]) return false;
  return true;
}
function pkgTake(s, p) {
  s.coins -= p.coins || 0;
  for (const id in p.items || {}) removeItem(s, id, p.items[id]);
  for (const k in p.fish || {}) { s.inventory[k] -= p.fish[k]; if (s.inventory[k] <= 0) { delete s.inventory[k]; delete s.locked[k]; } }
}
function pkgGive(s, p) {
  s.coins += p.coins || 0;
  for (const id in p.items || {}) if (ITEMS[id]) addItem(s, id, p.items[id]);
  for (const k in p.fish || {}) { const f = FISH[k.split('@')[0]]; if (!f) continue; s.inventory[k] = (s.inventory[k] || 0) + p.fish[k]; if (!s.caught[f.id]) s.caught[f.id] = 0; }
}
function pkgValue(s, p) {
  let v = p.coins || 0;
  for (const k in p.fish || {}) if (FISH[k.split('@')[0]]) v += keyValue(s, k) * p.fish[k];
  return v;
}
function duelReward(s, won) { return { coins: QUEST_REWARD[Math.min(QUEST_REWARD.length - 1, s.unlockedAreas - 1)] * (won ? 5 : 1), items: won ? { [eventDice(s)]: 1 } : {} }; }

// ---------- Prestige ----------
function prestigeCheck(s) {
  const R = prestigeReq(s.prestige || 0), miss = [];
  if ((s.prestige || 0) >= PRESTIGE_MAX) return { R, ok: false, miss: ['max'], max: true };
  if (s.unlockedAreas < prestigeArea(s.prestige || 0)) miss.push('area');
  if (s.coins < R.coins) miss.push('coins');
  for (const id in R.items) if ((s.items[id] || 0) < R.items[id]) miss.push(id);
  return { R, ok: !miss.length, miss };
}
function doPrestige(s) {
  if (!prestigeCheck(s).ok) return false;
  const d = newState(), keepEnchant = s.fishers.map(L => L.map(f => f.enchant || null)), keepF = s.fishers.map(L => L.map(f => ({ xp: f.xp || 0, trait: f.trait, trait2: f.trait2 }))), oldUp = Object.assign({}, s.upgrades);
  s.prestige = (s.prestige || 0) + 1; s.stats.prestiges++;
  s.coins = prestigeStartCoins(s.prestige) * Math.pow(10, psl(s, 'start')) + (psl(s, 'start') ? 50000 : 0);
  s.pp = (s.pp || 0) + (PP_PER_PRESTIGE[s.prestige] || 30);
  s.inventory = {}; s.locked = {}; s.items = {};
  for (const e in s.potions) s.potions[e] = 0;
  s.fishers = d.fishers; s.fishers.forEach((L, a) => L.forEach((f, i) => { if (keepEnchant[a] && keepEnchant[a][i]) f.enchant = keepEnchant[a][i]; const K = keepF[a] && keepF[a][i]; if (K) { f.xp = K.xp; f.trait = K.trait; f.trait2 = K.trait2; } }));
  const as = s.upgrades.autosell; s.upgrades = d.upgrades; s.upgrades.autosell = as;
  s.unlockedAreas = 1; s.currentArea = 0; s.areaCaught = d.areaCaught.slice(); s.upgNotified = {}; s.exped = []; s.orders = []; s.market = null;
  pshopApply(s, oldUp);
  return true;
}


// ============================================================
//  v3.3 Logik
// ============================================================
// ---------- Wetter & Tageszeit ----------
function hash01(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function weatherAt(ms) {
  const idx = Math.floor(ms / WEATHER_SLOT), tot = WEATHER.reduce((t, w) => t + w.w, 0);
  let r = hash01(idx) * tot, W = WEATHER[0];
  for (const w of WEATHER) { if ((r -= w.w) < 0) { W = w; break; } }
  return { W, idx, start: idx * WEATHER_SLOT, end: (idx + 1) * WEATHER_SLOT };
}
function weatherName(W, area) { const t = AREAS[area] && AREAS[area].theme; return (WEATHER_AREA_NAME[t] && WEATHER_AREA_NAME[t][W.id]) || W.name; }
function dayPhase(ms) { return ((ms || Date.now()) % DAY_LEN) / DAY_LEN; }
function daytimeNow(ms) { const p = dayPhase(ms); return DAYTIME.find(d => p >= d.from && p < d.to) || DAYTIME[1]; }
// ---------- Sammel-Bonus aller neuen Systeme ----------
let _xbCache = { k: -1, s: null, v: null };
function xb(s, stat) {
  if (!s) return 0;
  const k = Math.floor(Date.now() / 500);
  if (_xbCache.k !== k || _xbCache.s !== s) _xbCache = { k, s, v: xbCalc(s) };
  return _xbCache.v[stat] || 0;
}
function xbInvalidate() { _xbCache.k = -1; }
function xbCalc(s) {
  const v = {}, add = (st, x) => { if (x) v[st] = (v[st] || 0) + x; };
  const now = Date.now();
  const W = weatherAt(now).W; for (const k in W.eff) add(k, W.eff[k]);
  const D = daytimeNow(now); for (const k in D.eff) add(k, D.eff[k]);
  const WE = wEventAt(now); if (WE) for (const k in WE.E.eff) add(k, WE.E.eff[k]);
  for (const id in (s.dishes || {})) if (s.dishes[id] > now) { const d = DISHES.find(x => x.id === id); if (d) for (const k in d.eff) add(k, d.eff[k]); }
  for (const id in (s.skills || {})) { const K = SKILLS[id]; if (K) add(K.stat, K.per * s.skills[id]); }
  (s.petsOn || []).forEach(id => { if (s.pets && s.pets[id] !== undefined) { const P = PETS.find(p => p.id === id), st = (s.petEvo && s.petEvo[id]) || 0; if (P && P.stat) add(P.stat, (P.base + P.per * s.pets[id]) * PET_EVO_MULT[st]); const E = PET_EVO[id] && PET_EVO[id].evo2; if (E && E.v[st]) add(E.stat, E.v[st]); } });
  for (const id in (s.abBuff || {})) if (s.abBuff[id] > now && typeof ABIL !== 'undefined' && ABIL[id] && ABIL[id].eff) { const m = abilMult(s, id); for (const k in ABIL[id].eff) add(k, ABIL[id].eff[k] * m); }
  (s.trophies || []).forEach(t => { if (t) { const pk = parseKey(t); if (pk.f) add('luck', trophyBonus(pk.f, pk.v)); } });
  return v;
}
// ---------- Expeditionen ----------
function fisherAway(s, a, i) { return !!(s.exped && s.exped.some(e => e.a === a && e.i === i)); }
function expedSlots(s) { const l = (s.skills && s.skills.explorer) || 0; return EXPED_SLOTS + (l >= 3 ? 1 : 0) + (l >= 5 ? 1 : 0); }
function fisherCoinRate(s, a, i) {
  return (1 + doubleChance(s) + fisherClone(s, a, i)) / fisherInterval(s, a, i) * expectedFishValue(s, a, fisherLuck(s, a, i)) * (1 + fisherCoinBonus(s, a, i));
}
function startExped(s, a, i, eid) {
  const E = EXPEDITIONS.find(x => x.id === eid), fs = s.fishers[a] && s.fishers[a][i];
  if (!E || !fs || !fs.hired || fisherAway(s, a, i) || s.exped.length >= expedSlots(s) || s.unlockedAreas <= E.needArea) return false;
  s.exped.push({ a, i, e: eid, start: Date.now(), end: Date.now() + E.time * 1000, rate: fisherCoinRate(s, a, i) });
  return true;
}
function claimExped(s, k) {
  const X = s.exped[k]; if (!X || X.end > Date.now()) return null;
  const E = EXPEDITIONS.find(x => x.id === X.e), m = 1 + xb(s, 'exped');
  const coins = Math.round(X.rate * E.time * E.coins * m);
  const items = {}, fish = {};
  for (let n = 0; n < E.rolls; n++) rollItems(s, X.a, 6 * m).forEach(id => items[id] = (items[id] || 0) + 1);
  for (let n = 0; n < E.fishRolls; n++) { const f = rollFish(X.a, areaLuck(s, X.a) * 4 * m), v = rollVariant(s); const k2 = invKey(f.id, v); fish[k2] = (fish[k2] || 0) + 1; }
  const cr = E.crystals ? Math.round(E.crystals * (0.6 + Math.random() * 0.8) * m) : 0;
  earn(s, coins); for (const id in items) addItem(s, id, items[id]);
  for (const k2 in fish) { const pk = parseKey(k2); addFish(s, pk.f, fish[k2], pk.v); }
  s.crystals = (s.crystals || 0) + cr; if (cr) s.stats.crystalsTotal += cr;
  s.exped.splice(k, 1); s.stats.expeditions++;
  const dk = { river: 0, reef: 1, isle: 2 }[X.e] || 0; if (dk && typeof dgAddKeys === 'function') dgAddKeys(s, dk);
  return { coins, items, fish, cr, E };
}
// ---------- Begleiter ----------
function buyPet(s, id) { const P = PETS.find(p => p.id === id); if (!P || s.pets[id] !== undefined || s.unlockedAreas <= P.needArea || s.coins < P.cost) return false; s.coins -= P.cost; s.pets[id] = 0; if (!s.petsOn) s.petsOn = []; if (s.petsOn.length < petSlots(s)) s.petsOn.push(id); s.pet = s.petsOn[0] || ''; xbInvalidate(); return true; }
function levelPet(s, id) { const P = PETS.find(p => p.id === id); const l = s.pets[id]; if (!P || l === undefined || l >= PET_MAX) return false; const c = petLevelCost(P, l); if (s.coins < c) return false; s.coins -= c; s.pets[id] = l + 1; xbInvalidate(); return true; }
// ---------- Login-Bonus ----------
function loginReady(s) { return s.login.last !== dayKey(); }
function loginReward(s, n) {   // n = Tag 1…28
  const base = QUEST_REWARD[Math.min(QUEST_REWARD.length - 1, s.unlockedAreas - 1)];
  if (n % 7 === 0) return { coins: base * (4 + n / 7 * 2), items: { pot_mega: n / 7, [eventDice(s)]: n / 7 }, crystals: 10 * n / 7 };
  if (n % 7 === 3) return { coins: base * 1.5, items: { pot_luck: 2, pot_coin: 2 }, crystals: 0 };
  if (n % 7 === 5) return { coins: base * 1.5, items: { pot_speed: 2, ['mat_' + Math.min(AREAS.length - 1, s.unlockedAreas - 1)]: 3 }, crystals: 0 };
  return { coins: base * (0.6 + n * 0.05), items: {}, crystals: n % 2 ? 0 : 2 };
}
function claimLogin(s) {
  if (!loginReady(s)) return null;
  const y = new Date(); y.setDate(y.getDate() - 1);
  const yk = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate();
  s.login.streak = s.login.last === yk ? (s.login.streak || 0) + 1 : 1;
  const day = (s.login.n % LOGIN_DAYS) + 1, r = loginReward(s, day);
  earn(s, r.coins); for (const id in r.items) addItem(s, id, r.items[id]);
  if (r.crystals) { s.crystals += r.crystals; s.stats.crystalsTotal += r.crystals; }
  s.login.n++; s.login.last = dayKey(); s.stats.loginClaims++;
  return Object.assign({ day }, r);
}
// ---------- Aquarium ----------
function placeTrophy(s, slot, key) {
  if (slot >= trophySlots(s) || !(s.inventory[key] > 0)) return false;
  if (s.trophies[slot]) removeTrophy(s, slot);
  s.inventory[key]--; if (s.inventory[key] <= 0) { delete s.inventory[key]; delete s.locked[key]; }
  s.trophies[slot] = key; xbInvalidate(); return true;
}
function removeTrophy(s, slot) { const k = s.trophies[slot]; if (!k) return; s.inventory[k] = (s.inventory[k] || 0) + 1; s.trophies[slot] = null; xbInvalidate(); }
function trophyLuck(s) { return (s.trophies || []).reduce((t, k) => { if (!k) return t; const pk = parseKey(k); return t + (pk.f ? trophyBonus(pk.f, pk.v) : 0); }, 0); }
// ---------- Fähigkeiten ----------
function anglerLevel(s) { let l = 0, x = s.xp || 0; while (l < SKILL_MAX_LEVEL && x >= xpNeed(l)) { x -= xpNeed(l); l++; } return l; }
function levelProgress(s) { let l = 0, x = s.xp || 0; while (l < SKILL_MAX_LEVEL && x >= xpNeed(l)) { x -= xpNeed(l); l++; } return { l, x, need: xpNeed(l) }; }
function skillPoints(s) { return anglerLevel(s) + (s.prestige || 0) * 5; }
function skillSpent(s) { return Object.values(s.skills || {}).reduce((t, x) => t + x, 0); }
function skillUnlocked(s, K) { if (K.idx === 0) return true; const b = SKILL_BRANCHES.find(x => x.id === K.branch); return (s.skills[b.skills[K.idx - 1].id] || 0) >= 2; }
function buySkill(s, id) { const K = SKILLS[id]; if (!K) return false; const l = s.skills[id] || 0; if (l >= K.max || skillSpent(s) >= skillPoints(s) || !skillUnlocked(s, K)) return false; s.skills[id] = l + 1; xbInvalidate(); return true; }
function gainXP(s, f, manual, perfect) { s.xp = (s.xp || 0) + (manual ? 4 * Math.pow(f.r + 1, 1.6) * (perfect ? 1.5 : 1) : 0.15 * (f.r + 1)) * (1 + psl(s, 'wisdom') * 0.2); }
// ---------- Fischmarkt & Aufträge ----------
function rngSeed(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function ensureMarket(s) {
  const d = dayKey();
  if (s.market && s.market.day === d && s.market.areas === s.unlockedAreas) return s.market;
  const r = rngSeed(d.split('-').reduce((t, x) => t * 37 + (+x), 7) + s.unlockedAreas * 1013);
  const pool = []; for (let a = 0; a < s.unlockedAreas; a++) AREAS[a].fish.forEach(f => { if (f.r <= 4) pool.push(f.id); });
  const demand = [];
  while (demand.length < 4 && pool.length) { const k = Math.floor(r() * pool.length); demand.push({ id: pool.splice(k, 1)[0], m: +(1.8 + r() * 1.7).toFixed(1) }); }
  s.market = { day: d, areas: s.unlockedAreas, demand };
  return s.market;
}
function demandMult(s, id) { const M = s && s.market; if (!M || M.day !== dayKey()) return 1; const x = M.demand.find(q => q.id === id); return x ? x.m : 1; }
function newOrder(s) {
  const pool = []; for (let a = 0; a < s.unlockedAreas; a++) AREAS[a].fish.forEach(f => { if (f.r <= 3) pool.push(f); });
  const f = pool[Math.floor(Math.random() * pool.length)];
  const n = Math.max(2, Math.round([60, 35, 18, 8][f.r] * (0.6 + Math.random() * 0.8)));
  const coins = Math.round(fishValue(s, f, 0) * n * (3 + Math.random() * 2));
  const items = [{ pot_luck: 1 }, { pot_coin: 1 }, { pot_speed: 1 }, { ['mat_' + f.area]: 2 }, { ['tmat_' + f.area]: 1 }, { [DICE[Math.min(DICE.length - 1, f.area)].id]: 1 }][Math.floor(Math.random() * 6)];
  return { id: Math.random().toString(36).slice(2, 8), npc: NPCS[Math.floor(Math.random() * NPCS.length)], fish: f.id, n, coins, items, t: Date.now() };
}
function ensureOrders(s) {
  if (!Array.isArray(s.orders)) s.orders = [];
  for (let k = 0; k < ORDER_SLOTS; k++) { const o = s.orders[k]; if (!o || (o.wait && o.wait <= Date.now())) s.orders[k] = newOrder(s); }
  return s.orders;
}
function deliverOrder(s, k) {
  const o = s.orders[k]; if (!o || o.wait) return null;
  if ((s.inventory[o.fish] || 0) < o.n) return null;
  s.inventory[o.fish] -= o.n; if (s.inventory[o.fish] <= 0) { delete s.inventory[o.fish]; delete s.locked[o.fish]; }
  earn(s, o.coins); for (const id in o.items) addItem(s, id, o.items[id]);
  s.stats.ordersDone++;
  if (Math.random() < 0.12 && typeof dgAddKeys === 'function') dgAddKeys(s, 1);
  s.orders[k] = { wait: Date.now() + ORDER_COOLDOWN };
  return o;
}
// ---------- Küche ----------
function dishPick(s, need) {   // nimmt die günstigsten passenden Fische (nicht gesperrt, zuerst normale)
  const take = {};
  for (const [r, n] of need) {
    let left = n;
    const keys = Object.keys(s.inventory).filter(k => { const pk = parseKey(k); return pk.f && pk.f.r === r && !s.locked[k] && !take[k]; })
      .sort((a, b) => keyValue(s, a) - keyValue(s, b));
    for (const k of keys) { if (left <= 0) break; const x = Math.min(left, s.inventory[k]); take[k] = x; left -= x; }
    if (left > 0) return null;
  }
  return take;
}
function dishLeft(s, id) { return Math.max(0, ((s.dishes && s.dishes[id]) || 0) - Date.now()); }
function dishFull(s, id) { return dishLeft(s, id) >= DISH_MAX - 1000; }
function cook(s, id) {
  const D = DISHES.find(x => x.id === id); if (!D || dishFull(s, id)) return false;
  const take = dishPick(s, D.need); if (!take) return false;
  for (const k in take) { s.inventory[k] -= take[k]; if (s.inventory[k] <= 0) delete s.inventory[k]; }
  const dur = D.time * 1000 * (1 + xb(s, 'dish')), now = Date.now();
  if (!s.dishes) s.dishes = {};
  s.dishes[id] = Math.min(now + DISH_MAX, now + dishLeft(s, id) + dur);
  for (const k in s.dishes) if (s.dishes[k] <= now) delete s.dishes[k];
  s.stats.dishes++; xbInvalidate();
  return true;
}


// ============================================================
//  v3.4 Logik: Begleiter-Plätze, Artefakte & Spezialfähigkeiten
// ============================================================
function petSlots(s) { return s.petSlots || 1; }
function petSlotNext(s) { return PET_SLOTS[petSlots(s)] || null; }
function canBuyPetSlot(s) {
  const c = petSlotNext(s); if (!c || s.unlockedAreas <= c.needArea || s.coins < c.coins) return false;
  for (const id in c.items) if ((s.items[id] || 0) < c.items[id]) return false;
  return true;
}
function buyPetSlot(s) {
  if (!canBuyPetSlot(s)) return false;
  const c = petSlotNext(s); s.coins -= c.coins; for (const id in c.items) removeItem(s, id, c.items[id]);
  s.petSlots = petSlots(s) + 1; return true;
}
function petOn(s, id) { return (s.petsOn || []).includes(id); }
function togglePet(s, id) {
  if (s.pets[id] === undefined) return false;
  const k = s.petsOn.indexOf(id);
  if (k >= 0) s.petsOn.splice(k, 1);
  else { if (s.petsOn.length >= petSlots(s)) s.petsOn.shift(); s.petsOn.push(id); }   // volle Plätze: der älteste macht Platz
  s.pet = s.petsOn[0] || ''; xbInvalidate(); return true;
}
// --- Spezialfähigkeiten ---
function skillStat(s, stat) { let v = 0; for (const id in (s.skills || {})) { const K = SKILLS[id]; if (K && K.stat === stat) v += K.per * s.skills[id]; } return v; }
function abilSlots(s) { return ABIL_SLOTS + (((s.skills && s.skills.relic) || 0) >= 3 ? 1 : 0); }
function abilLvlMult(l) { return 1 + 0.12 * ((l || 1) - 1); }
function abilMult(s, id) { return abilLvlMult(s.abil[id]) * (1 + skillStat(s, 'abpow')); }        // Stärke (Stufe × Urkraft)
function abilCd(s, id) { return ABIL[id].cd * 1000 * (1 - Math.min(0.4, skillStat(s, 'abcd'))) * (typeof Dungeon !== 'undefined' ? Dungeon.cdMult() : 1); }
function abilDur(s, id) { return (ABIL[id].dur || 0) * 1000 * (1 + skillStat(s, 'abdur')); }
function abilCount(s, id) { const A = ABIL[id]; return Math.max(1, Math.round((A.n + A.nl * ((s.abil[id] || 1) - 1)) * (1 + skillStat(s, 'abpow')))); }
function artLuck(s, id) { return ITEMS[id].luck * (1 + skillStat(s, 'artluck')); }
function abilWeights(luck) { return ABIL_RARITIES.map((r, i) => r.w * Math.pow(luck, i * ABIL_LUCK_EXP)); }
function abilChances(luck) { const w = abilWeights(luck), t = w.reduce((a, b) => a + b, 0); return w.map(x => x / t); }
function pickArtifact(area, r) {
  const w = ART_AREA_WEIGHTS[area]; let t = w.reduce((a, b) => a + b, 0) * r;
  for (let i = 0; i < w.length; i++) { t -= w[i]; if (t < 0) return ARTIFACTS[i].id; }
  return ARTIFACTS[0].id;
}
function rollAbility(s, artId) {
  if (!ITEMS[artId] || ITEMS[artId].kind !== 'artifact' || !(s.items[artId] > 0)) return null;
  removeItem(s, artId, 1);
  const w = abilWeights(artLuck(s, artId)); let t = w.reduce((a, b) => a + b, 0) * Math.random(), r = 0;
  for (; r < w.length - 1; r++) { t -= w[r]; if (t < 0) break; }
  const pool = ABILITIES.filter(A => A.r === r), A = pool[Math.floor(Math.random() * pool.length)];
  const had = s.abil[A.id] || 0; let cr = 0;
  if (had >= ABIL_MAX_LVL) { cr = 5 * (r + 1) * (r + 1); s.crystals = (s.crystals || 0) + cr; s.stats.crystalsTotal += cr; }   // schon maximal → Kristalle
  else s.abil[A.id] = had + 1;
  if (!had && s.abEq.length < abilSlots(s)) s.abEq.push(A.id);
  s.stats.abilRolls++;
  return { id: A.id, r, lvl: s.abil[A.id], isNew: !had, cr, art: artId };
}
function abilReady(s, id) { return (s.abCd[id] || 0) <= Date.now(); }
function equipAbil(s, id) {
  if (!s.abil[id]) return false;
  const k = s.abEq.indexOf(id); if (k >= 0) { s.abEq.splice(k, 1); return true; }
  if (s.abEq.length >= abilSlots(s)) s.abEq.pop();
  s.abEq.push(id); return true;
}


// ============================================================
//  v3.9 Logik: Persönlichkeiten & Begleiter-Evolution
// ============================================================
function randomTrait() { return FISHER_TRAITS[Math.floor(Math.random() * FISHER_TRAITS.length)].id; }
let _traitEnv = { t: 0, w: '', d: '' };
function traitEnv() { const n = Date.now(); if (n - _traitEnv.t > 2000) { _traitEnv = { t: n, w: weatherAt(n).W.id, d: daytimeNow().id }; } return _traitEnv; }
function traitActive(T) { if (!T) return false; const E = traitEnv(); return (!T.w || T.w === E.w) && (!T.day || T.day === E.d); }
function traitBonus(id, stat) { const T = TRAIT[id]; return T && T.eff[stat] && traitActive(T) ? T.eff[stat] : 0; }
function petStage(s, id) { return (s.petEvo && s.petEvo[id]) || 0; }
function canEvolvePet(s, id) {
  const P = PETS.find(p => p.id === id), st = petStage(s, id); if (!P || s.pets[id] === undefined || s.pets[id] < PET_MAX || st >= PET_EVO_MAX) return false;
  const C = petEvoCost(P, st); if (s.unlockedAreas <= C.area || s.coins < C.coins) return false;
  for (const k in C.items) if ((s.items[k] || 0) < C.items[k]) return false;
  return true;
}
function evolvePet(s, id) {
  if (!canEvolvePet(s, id)) return false;
  const P = PETS.find(p => p.id === id), C = petEvoCost(P, petStage(s, id));
  s.coins -= C.coins; for (const k in C.items) removeItem(s, k, C.items[k]);
  s.petEvo[id] = petStage(s, id) + 1; s.pets[id] = 0; xbInvalidate(); return true;
}


// ============================================================
//  v4.0 Logik
// ============================================================
// --- Fischer-Stufen ---
function fisherLvl(f) { let l = 1, x = (f && f.xp) || 0; while (l < FISHER_MAX_LVL && x >= fisherXpNeed(l)) { x -= fisherXpNeed(l); l++; } return l; }
function fisherLvlProg(f) { let l = 1, x = (f && f.xp) || 0; while (l < FISHER_MAX_LVL && x >= fisherXpNeed(l)) { x -= fisherXpNeed(l); l++; } return { l, x, need: fisherXpNeed(l) }; }
function fisherGainXp(f, n) {
  if (!f || !f.hired) return false;
  const before = fisherLvl(f); f.xp = (f.xp || 0) + n; const after = fisherLvl(f);
  if (after >= FISHER_MAX_LVL && before < FISHER_MAX_LVL && !f.trait2) { let t; do t = randomTrait(); while (t === f.trait); f.trait2 = t; }
  return after > before ? after : false;
}
// --- Wetter-Ereignisse (für alle gleich, aus der Uhrzeit berechnet) ---
function wEventSlot(idx) {
  if (hash01(idx * 7.77 + 1.3) >= WEVENT_CHANCE) return null;
  const start = idx * WEVENT_SLOT + WEVENT_OFFSET;
  return { id: 'E' + idx, start, end: start + WEVENT_DUR, E: WEVENTS[Math.floor(hash01(idx * 3.31 + 9.1) * WEVENTS.length)] };
}
function wEventAt(ms) { const e = wEventSlot(Math.floor(ms / WEVENT_SLOT)); return e && ms >= e.start && ms < e.end ? e : null; }
function wEventNext(ms, n) { const out = []; let idx = Math.floor(ms / WEVENT_SLOT); while (out.length < (n || 1) && idx < Math.floor(ms / WEVENT_SLOT) + 200) { const e = wEventSlot(idx); if (e && e.end > ms) out.push(e); idx++; } return out; }
// --- Händler-Karawane ---
function merchantAt(ms) { const idx = Math.floor(ms / MERCHANT_SLOT), start = idx * MERCHANT_SLOT; return ms < start + MERCHANT_STAY ? { idx, id: 'M' + idx, start, end: start + MERCHANT_STAY } : null; }
function merchantNext(ms) { const idx = Math.floor(ms / MERCHANT_SLOT) + 1; return idx * MERCHANT_SLOT; }
// --- Prestige-Shop ---
function psl(s, id) { return (s.pshop && s.pshop[id]) || 0; }
function presM(s) { return (s.prestige || 0) * (1 + 0.1 * psl(s, 'boost')); }
function buyPshop(s, id) { const U = PSHOP.find(u => u.id === id), l = psl(s, id); if (!U || l >= U.max || (s.pp || 0) < U.cost(l)) return false; s.pp -= U.cost(l); s.pshop[id] = l + 1; xbInvalidate(); return true; }
function pshopApply(s, oldUp) {
  const k = psl(s, 'keep') * 0.1; if (k > 0) for (const id in oldUp) if (id !== 'autosell' && s.upgrades[id] !== undefined) s.upgrades[id] = Math.floor(oldUp[id] * k);
  const j = psl(s, 'jump'); if (j > 0) s.unlockedAreas = Math.min(AREAS.length, 1 + j);
  const c = psl(s, 'crew'); if (c > 0) for (let a = 0; a < s.unlockedAreas; a++) for (let i = 0; i < Math.min(6, c * 2); i++) { const f = s.fishers[a][i]; f.hired = true; if (!f.trait) f.trait = randomTrait(); }
  const st = psl(s, 'stock'); if (st > 0) ['pot_coin', 'pot_luck', 'pot_speed'].forEach(id => addItem(s, id, 5 * st));
}
