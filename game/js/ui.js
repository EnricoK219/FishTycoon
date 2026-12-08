// ============================================================
//  ANGEL TYCOON – Benutzeroberfläche (HTML-Overlay)
// ============================================================

// Icons im neuen Design: Linien + leichte Füllung in einer Akzentfarbe (currentColor), leuchtend
const _D = 'fill="currentColor" fill-opacity=".22"';
const _I = (c, b) => '<svg viewBox="0 0 48 48"' + (c ? ' style="color:' + c + '"' : '') + ' fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' + b + '</svg>';
const ICONS = {
  coin: _I('#ffd23a', '<circle cx="24" cy="24" r="17" ' + _D + '/><circle cx="24" cy="24" r="10.5"/><path d="M24 19.5v9"/>'),
  fish: _I('#5ac8ff', '<path d="M12 24c6-9 17-11 26-6 2.5 1.5 4.5 3.5 6 6-1.5 2.5-3.5 4.5-6 6-9 5-20 3-26-6z" ' + _D + '/><path d="M12 24 4 16v16z" ' + _D + '/><path d="M30 18c2 4 2 8 0 12"/><circle cx="37" cy="22.5" r="1.2" fill="currentColor"/>'),
  fishbig: _I('#5ac8ff', '<path d="M12 24c6-9 17-11 26-6 2.5 1.5 4.5 3.5 6 6-1.5 2.5-3.5 4.5-6 6-9 5-20 3-26-6z" ' + _D + '/><path d="M12 24 4 16v16z" ' + _D + '/><path d="M23 14.5c2-4 6-6 10-5"/><path d="M30 18c2 4 2 8 0 12"/><circle cx="37" cy="22.5" r="1.2" fill="currentColor"/>'),
  trophy: _I('#ffd23a', '<path d="M15 8h18v10a9 9 0 0 1-18 0z" ' + _D + '/><path d="M15 11H9.5a5.5 5.5 0 0 0 6.5 8.5M33 11h5.5a5.5 5.5 0 0 1-6.5 8.5"/><path d="M24 27v7"/><path d="M17 34h14v6H17z" ' + _D + '/>'),
  book: _I('#ff9a4a', '<path d="M24 13c-5-4-12-4.5-17-2.5v28c5-2 12-1.5 17 2.5 5-4 12-4.5 17-2.5v-28c-5-2-12-1.5-17 2.5z" ' + _D + '/><path d="M24 13v28"/><path d="M12 18c3-.7 6-.5 8 .5M12 24c3-.7 6-.5 8 .5"/>'),
  bag: _I('#e8b06a', '<path d="M18 14 15 7h18l-3 7"/><path d="M18 14c-8 5-11 12-10 18 1 7 7 10 16 10s15-3 16-10c1-6-2-13-10-18z" ' + _D + '/><path d="M17 14h14"/><path d="M24 23v12M20.5 26.5c0-2 1.5-3 3.5-3s3.5 1 3.5 2.5-1.5 2-3.5 2.5-3.5 1-3.5 2.5 1.5 2.5 3.5 2.5 3.5-1 3.5-3"/>'),
  up: _I('#6aff7a', '<path d="M11 25 24 12l13 13" /><path d="M11 37 24 24l13 13" opacity=".55"/>'),
  gear: _I('#c8cee0', '<circle cx="24" cy="24" r="14.5" stroke-width="6.5" stroke-dasharray="5.7 5.7" stroke-linecap="butt"/><circle cx="24" cy="24" r="11" ' + _D + '/><circle cx="24" cy="24" r="4.5"/>'),
  podium: _I('#6aff7a', '<path d="M18 20h12v22H18z" ' + _D + '/><path d="M6 28h12v14H6zM30 33h12v9H30z"/><path d="m24 5 2 4 4.4.6-3.2 3 .8 4.4-4-2.1-4 2.1.8-4.4-3.2-3L22 9z" fill="currentColor"/>'),
  rod: _I('#ffb03a', '<path d="M8 42 38 7"/><path d="M38 7c5 7 6 15 3 23"/><circle cx="41" cy="34" r="4" ' + _D + '/><circle cx="14" cy="35" r="3.5" ' + _D + '/>'),
  lock: _I('#ffd23a', '<path d="M16 22v-6a8 8 0 0 1 16 0v6"/><rect x="11" y="22" width="26" height="19" rx="3" ' + _D + '/><path d="M24 29v5"/>'),
  unlock: _I('#c8cee0', '<path d="M16 22v-6a8 8 0 0 1 15.5-2.8"/><rect x="11" y="22" width="26" height="19" rx="3" ' + _D + '/><path d="M24 29v5"/>'),
  clover: _I('#6aff7a', '<g ' + _D + '><circle cx="17" cy="17" r="6.5"/><circle cx="31" cy="17" r="6.5"/><circle cx="17" cy="31" r="6.5"/><circle cx="31" cy="31" r="6.5"/></g><path d="M24 24c3 6 7 11 13 17"/>'),
  clock: _I('#6ac8ff', '<circle cx="24" cy="24" r="17" ' + _D + '/><path d="M24 14v10l7 4"/>'),
  scroll: _I('#6ab8ff', '<rect x="10" y="7" width="26" height="34" rx="3" ' + _D + '/><path d="M16 16h14M16 23h14M16 30h7"/><path d="m28 34 3.5 3.5L39 30" stroke="#6aff7a"/>'),
  scroll2: _I('#c87aff', '<rect x="10" y="7" width="26" height="34" rx="3" ' + _D + '/><path d="M16 16h14M16 23h14M16 30h7"/><path d="m34 27 2 4 4.4.6-3.2 3 .8 4.4-4-2.1-4 2.1.8-4.4-3.2-3L32 31z" fill="#ffd23a" stroke="#ffd23a" stroke-width="2"/>'),
  dice: _I('#c87aff', '<rect x="9" y="9" width="30" height="30" rx="6" ' + _D + '/><g fill="currentColor" stroke="none"><circle cx="17" cy="17" r="2.6"/><circle cx="31" cy="17" r="2.6"/><circle cx="24" cy="24" r="2.6"/><circle cx="17" cy="31" r="2.6"/><circle cx="31" cy="31" r="2.6"/></g>'),
  close: _I('#ffffff', '<path d="M14 14 34 34M34 14 14 34" stroke-width="4.5"/>'),
  person: _I('#ffb03a', '<circle cx="24" cy="17" r="6.5" ' + _D + '/><path d="M14 11h20M18 11V6h12v5"/><path d="M11 42c0-8 5.5-13 13-13s13 5 13 13z" ' + _D + '/><path d="M37 30 44 9"/>'),
  portal: _I(null, '<ellipse cx="24" cy="23" rx="11" ry="16" ' + _D + '/><ellipse cx="24" cy="23" rx="5.5" ry="9" opacity=".7"/><path d="M8 43h32"/><path d="M5 12l2 2M41 10l2-2M42 30l2 1M4 31l2-1" stroke-width="2.6"/>'),
  flame: _I('#ff6a1a', '<path d="M24 5c2 7 10 11 10 21a10 10 0 0 1-20 0c0-5 3-8 5-10 0 4 2 6 4 6-1-6 1-12 1-17z" ' + _D + '/><path d="M24 33c-2.5 0-4-2-4-4 0-2.5 2.5-4 4-6.5 1.5 2.5 4 4 4 6.5 0 2-1.5 4-4 4z" fill="currentColor"/>'),
  sparkle: _I('#ff9ae8', '<path d="M22 6c1.5 8 4 10.5 12 12-8 1.5-10.5 4-12 12-1.5-8-4-10.5-12-12 8-1.5 10.5-4 12-12z" ' + _D + '/><path d="M36 28c.8 4 2 5.2 6 6-4 .8-5.2 2-6 6-.8-4-2-5.2-6-6 4-.8 5.2-2 6-6z" fill="currentColor"/>'),
  target: _I('#ff6a8a', '<circle cx="24" cy="24" r="17" ' + _D + '/><circle cx="24" cy="24" r="10"/><circle cx="24" cy="24" r="3" fill="currentColor"/><path d="M24 3v6M24 39v6M3 24h6M39 24h6"/>'),
  trident: _I('#5ae8e0', '<path d="M24 44V12"/><path d="M12 6v8a12 12 0 0 0 24 0V6" ' + _D + '/><path d="M24 4l-3 6h6z" fill="currentColor"/><path d="M12 6 9.5 10M12 6l2.5 4M36 6l-2.5 4M36 6l2.5 4"/>'),
  anchor: _I('#6a9aff', '<circle cx="24" cy="9" r="4.5" ' + _D + '/><path d="M24 14v28M16 20h16"/><path d="M7 27c1 9 8 15 17 15s16-6 17-15" /><path d="m4 30 3-4 4 3M44 30l-3-4-4 3"/>'),
  moon: _I('#b8a8ff', '<path d="M30 7a17 17 0 1 0 11 27A14 14 0 0 1 30 7z" ' + _D + '/><path d="M36 11v6M33 14h6" stroke-width="2.6"/>'),
  tip: _I('#ffd23a', '<circle cx="18" cy="30" r="11" ' + _D + '/><path d="M18 25.5v9"/><circle cx="33" cy="15" r="8" ' + _D + '/><path d="M33 12v6"/><path d="M40 30l3-3M42 37h4" stroke-width="2.6"/>'),
  gem: _I('#ff9ae8', '<path d="M14 8h20l8 11-18 22L6 19z" ' + _D + '/><path d="M6 19h36M18 8l-4 11 10 22 10-22-4-11"/>'),
  flask: _I('#6aff9a', '<path d="M19 6h10M20 6v12L9 37a4 4 0 0 0 3.5 6h23a4 4 0 0 0 3.5-6L28 18V6"/><path d="M13 31h22l3.6 6.5A3 3 0 0 1 36 41H12a3 3 0 0 1-2.6-3.5z" fill="currentColor" fill-opacity=".35" stroke="none"/><circle cx="21" cy="35" r="1.6" fill="currentColor"/><circle cx="27" cy="31" r="1.2" fill="currentColor"/>'),
  ore: _I('#ff9a4a', '<path d="M8 34 14 16l12-6 14 10 2 16-14 6z" ' + _D + '/><path d="m14 16 10 8 16-4M24 24l4 18M24 24 8 34"/>'),
  anvil: _I('#c8cee0', '<path d="M6 14h28c0 6 4 9 10 9H34l-4 6H16l-4-6c-4 0-6-4-6-9z" ' + _D + '/><path d="M18 29v6h12v-6M12 42h24l-6-7H18z"/>'),
  copy: _I('#6ac8ff', '<rect x="16" y="16" width="24" height="24" rx="4" ' + _D + '/><path d="M32 16V11a3 3 0 0 0-3-3H11a3 3 0 0 0-3 3v18a3 3 0 0 0 3 3h5"/><path d="M28 23v10M23 28h10"/>'),
  globe: _I('#5affb0', '<circle cx="24" cy="24" r="17" ' + _D + '/><path d="M7 24h34M24 7c-6 5-6 29 0 34M24 7c6 5 6 29 0 34"/><path d="M10 15h28M10 33h28" opacity=".6"/>'),
  users: _I('#6ac8ff', '<circle cx="18" cy="17" r="6" ' + _D + '/><path d="M6 40c0-7 5-12 12-12s12 5 12 12z" ' + _D + '/><circle cx="33" cy="15" r="5"/><path d="M33 25c6 0 10 4 10 11h-9"/>'),
  userplus: _I('#6aff7a', '<circle cx="20" cy="16" r="7" ' + _D + '/><path d="M6 41c0-8 6-13 14-13s14 5 14 13z" ' + _D + '/><path d="M38 14v12M32 20h12"/>'),
  calendar: _I('#ffb03a', '<rect x="7" y="10" width="34" height="31" rx="3" ' + _D + '/><path d="M7 19h34M16 6v8M32 6v8"/><path d="M15 27h4M22 27h4M29 27h4M15 33h4M22 33h4" stroke-width="2.6"/>'),
  heart: _I('#ff6a8a', '<path d="M24 41S6 30 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 12-18 23-18 23z" ' + _D + '/>'),
  trade: _I('#ffb03a', '<path d="M8 17h28l-7-7M40 31H12l7 7"/><circle cx="40" cy="17" r="3" fill="currentColor"/><circle cx="8" cy="31" r="3" fill="currentColor"/>'),
  swords: _I('#ff6a8a', '<path d="M8 8l18 18M8 8v6l15 15M8 8h6l15 15" ' + _D + '/><path d="M40 8 22 26M40 8v6L25 29M40 8h-6L19 23" ' + _D + '/><path d="m14 34-6 6M34 34l6 6M11 31l6 6M37 31l-6 6"/>'),
  crystal: _I('#7af0ff', '<path d="M24 4 36 16 30 44H18L12 16z" ' + _D + '/><path d="M12 16h24M24 4l-5 12 5 28 5-28z"/><path d="M40 6l1.5 3 3 1.5-3 1.5L40 15l-1.5-3-3-1.5 3-1.5z" fill="currentColor" stroke-width="1.5"/>'),
  star: _I('#ff9ae8', '<path d="m24 5 5.6 11.4 12.6 1.8-9.1 8.9 2.1 12.5L24 33.7l-11.2 5.9 2.1-12.5-9.1-8.9 12.6-1.8z" ' + _D + '/>'),
  w_sun: _I('#ffd23a', '<circle cx="24" cy="24" r="9" ' + _D + '/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.5 10.5l4.2 4.2M33.3 33.3l4.2 4.2M10.5 37.5l4.2-4.2M33.3 14.7l4.2-4.2"/>'),
  w_cloud: _I('#d8e0ea', '<path d="M14 36a8 8 0 0 1 0-16 11 11 0 0 1 21-3 8 8 0 0 1 1 19z" ' + _D + '/>'),
  w_rain: _I('#7ac8ff', '<path d="M14 28a7 7 0 0 1 0-14 10 10 0 0 1 19-3 7 7 0 0 1 1 17z" ' + _D + '/><path d="M16 34l-2 6M24 34l-2 6M32 34l-2 6"/>'),
  w_storm: _I('#ffe06a', '<path d="M14 26a7 7 0 0 1 0-14 10 10 0 0 1 19-3 7 7 0 0 1 1 17z" ' + _D + '/><path d="M25 26l-5 9h6l-4 9" stroke-width="3.6"/>'),
  w_fog: _I('#c8d0d8', '<path d="M8 16h26M12 24h30M6 32h28M14 40h22"/>'),
  compass: _I('#ffb03a', '<circle cx="24" cy="24" r="17" ' + _D + '/><path d="m30 18-4 10-8 2 4-10z" fill="currentColor"/><path d="M24 7v4M24 37v4M7 24h4M37 24h4" stroke-width="2.6"/>'),
  paw: _I('#ffb03a', '<ellipse cx="24" cy="31" rx="9" ry="8" ' + _D + '/><circle cx="12" cy="20" r="4" fill="currentColor"/><circle cx="19" cy="12" r="4" fill="currentColor"/><circle cx="29" cy="12" r="4" fill="currentColor"/><circle cx="36" cy="20" r="4" fill="currentColor"/>'),
  pot: _I('#ff9a4a', '<path d="M8 20h32v10a10 10 0 0 1-10 10H18A10 10 0 0 1 8 30z" ' + _D + '/><path d="M4 20h40M18 14c0-3 3-3 3-6M27 14c0-3 3-3 3-6"/>'),
  skill: _I('#6ac8ff', '<circle cx="24" cy="10" r="5" ' + _D + '/><circle cx="12" cy="36" r="5" ' + _D + '/><circle cx="36" cy="36" r="5" ' + _D + '/><path d="M22 15 14 31M26 15l8 16M17 36h14"/>'),
  market: _I('#ffd23a', '<path d="M6 18 10 8h28l4 10" ' + _D + '/><path d="M6 18c0 4 4 6 6 6s6-2 6-6c0 4 4 6 6 6s6-2 6-6c0 4 4 6 6 6s6-2 6-6M10 24v16h28V24"/><path d="M20 40v-9h8v9"/>'),
  aqua: _I('#5ac8ff', '<rect x="6" y="10" width="36" height="28" rx="3" ' + _D + '/><path d="M14 26c3-4 8-5 12-2 2 1 3 2 4 2-1 1-2 2-4 3-4 2-9 1-12-3z" fill="currentColor"/><path d="M14 26l-4-3v6z" fill="currentColor"/><circle cx="34" cy="18" r="1.5"/><circle cx="31" cy="14" r="1"/>'),
  // Gebiets-Symbole (Farbe kommt vom Gebiet)
  a_forest: _I(null, '<path d="M24 5 12 22h6l-8 11h28l-8-11h6z" ' + _D + '/><path d="M24 33v9"/>'),
  a_mountain: _I(null, '<path d="M3 40 17 14l7 11 5-6 16 21z" ' + _D + '/><path d="m12 23 5-9 5 8-3-1-2 3-2-3z" fill="currentColor"/>'),
  a_lagoon: _I(null, '<path d="M24 42V20" /><path d="M24 20c-4-6-11-7-16-4 6 0 10 2 11 6M24 20c4-6 11-7 16-4-6 0-10 2-11 6M24 20c-1-6-6-10-11-10 4 2 6 5 7 8M24 20c1-6 6-10 11-10-4 2-6 5-7 8" ' + _D + '/><path d="M6 42c4-3 8-3 12 0s8 3 12 0 8-3 12 0"/>'),
  a_moon: _I(null, '<path d="M30 7a17 17 0 1 0 11 27A14 14 0 0 1 30 7z" ' + _D + '/><path d="m12 9 1.2 2.6 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z" fill="currentColor" stroke-width="1.5"/>'),
  a_crystal: _I(null, '<path d="M14 42 8 24l8-14 6 10z" ' + _D + '/><path d="M22 42 20 18l8-14 8 14-4 24z" ' + _D + '/><path d="M32 42l2-14 6-6 4 10-4 10z" ' + _D + '/><path d="M28 4v38M16 10l6 10" stroke-width="2" opacity=".6"/><path d="M4 42h40"/>'),
  a_sky: _I(null, '<path d="M10 30a7 7 0 0 1 2-13.6A10 10 0 0 1 31 14a8 8 0 0 1 7 16z" ' + _D + '/><circle cx="36" cy="10" r="5"/><path d="M36 1v2M44 10h2M42 4l1.4-1.4" stroke-width="2.4"/><path d="M8 38h8M20 42h12M30 37h10" stroke-width="2.6" opacity=".7"/>'),
  a_desert: _I(null, '<path d="M4 40 18 14l14 26z" ' + _D + '/><path d="M18 14l6 26"/><path d="M28 40 36 26l10 14" ' + _D + '/><circle cx="38" cy="10" r="4"/><path d="M2 42h44"/>'),
  a_swamp: _I(null, '<path d="M12 42V22M12 22c-6-2-8-8-4-12 2 4 6 4 8 0 4 4 2 10-4 12z" ' + _D + '/><path d="M30 42V14M27 12h6v8h-6z" ' + _D + '/><path d="M38 42V20M35 18h6v8h-6z" ' + _D + '/><path d="M2 42c4-2 8-2 12 0s8 2 12 0 8-2 12 0 6 2 8 1" stroke-width="2.4"/>'),
  a_void: _I(null, '<circle cx="24" cy="24" r="6" ' + _D + '/><path d="M24 24c0-10 8-16 16-12M24 24c10 0 16 8 12 16M24 24c0 10-8 16-16 12M24 24c-10 0-16-8-12-16"/><circle cx="40" cy="8" r="1.6" fill="currentColor"/><circle cx="8" cy="40" r="1.6" fill="currentColor"/>'),
  a_volcano: _I(null, '<path d="M4 42 17 18h14l13 24z" ' + _D + '/><path d="M17 18c3 3 4 8 2 13M31 18c-2 3-2 6 0 9"/><path d="M20 12c-1-3 1-5 3-6M27 12c1-2 3-3 5-3M24 10V4" stroke-width="2.6"/>'),
};

// Fenster-Gruppen: zusammengehörige Fenster teilen sich eine Navigation oben
const UI_GROUPS = {
  // Fischer: alles rund um deine angestellten Fischer
  fisher:     { name: 'Fischer',      icon: 'person', items: [['fishers', 'Fischer', 'person'], ['enchant', 'Verzaubern', 'dice'], ['expedition', 'Expeditionen', 'compass']] },
  // Angler: du selbst – Begleiter, Fähigkeitenbaum, Spezialfähigkeiten, Aussehen
  angler:     { name: 'Angler',       icon: 'rod',    items: [['pets', 'Begleiter', 'paw'], ['skills', 'Fähigkeiten', 'skill'], ['artifacts', 'Artefakte', 'relic'], ['cosmetics', 'Kosmetik', 'brush']] },
  // Fortschritt: Upgrades, Automatik, Prestige
  upgrade:    { name: 'Upgrades',     icon: 'up',     items: [['upgrades', 'Upgrades', 'up'], ['automation', 'Automatik', 'gear'], ['prestige', 'Prestige', 'star']] },
  // Inventar & Markt: Fische, Items, Küche, Verkauf
  inventory:  { name: 'Inventar',     icon: 'bag',    items: [['inventory', 'Fische', 'fishbig'], ['items', 'Items', 'bag'], ['kitchen', 'Küche', 'pot'], ['market', 'Fischmarkt', 'market'], ['merchant', 'Händler', 'cart'], ['orders', 'Aufträge', 'scroll']] },
  collection: { name: 'Sammlung',     icon: 'book',   items: [['index', 'Index', 'book'], ['trophy', 'Aquarium', 'aqua'], ['ach', 'Erfolge', 'trophy']] },
  quests:     { name: 'Aufgaben',     icon: 'scroll', items: [['quests', 'Aufgaben', 'scroll'], ['login', 'Login-Bonus', 'calendar']] },
  // Abenteuer: zeitbegrenzte Herausforderungen
  adventure:  { name: 'Abenteuer',    icon: 'swords', items: [['boss', 'Weltboss', 'crystal'], ['dungeon', 'Die Tiefe', 'anchor']] },
  social:     { name: 'Gemeinschaft', icon: 'users',  items: [['social', 'Gemeinschaft', 'users'], ['leader', 'Rangliste', 'podium']] },
};
const UI_GROUP_OF = {}; for (const g in UI_GROUPS) UI_GROUPS[g].items.forEach(it => UI_GROUP_OF[it[0]] = g);

const UI = {
  modal: null,          // { type, tab }
  lastHtml: { tabs: '', body: '' },
  resetStep: 0,
  els: {},

  init() {
    const $ = id => document.getElementById(id);
    this.els = { coins: $('hud-coins'), income: $('hud-income'), fishCount: $('hud-fish'), fishVal: $('hud-fishval'),
      modalRoot: $('modal-root'), toasts: $('toasts') };
    if (!S.upgNotified) this.checkUpgrades(true);
    this.injectEnchantCss();
    this.injectTitleCss();
    document.getElementById('feed').classList.toggle('closed', !!S.settings.feedClosed);
    // Icons einsetzen
    document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = ICONS[el.dataset.icon] || '');
    $('icon-fishers').innerHTML = ICONS.person;
    // Klick-Handling (pointerdown, damit Live-Updates keine Klicks schlucken)
    document.getElementById('ui').addEventListener('click', e => { if (this.rolling && e.target.closest('#ench-reel') && this._skipRoll) this._skipRoll(); });
    document.getElementById('ui').addEventListener('contextmenu', e => {
      e.preventDefault();
      const it = e.target.closest('[data-item]');
      if (it) this.showCtx(it.dataset.item, e.clientX, e.clientY); else this.hideCtx();
    });
    document.addEventListener('pointerdown', e => { if (!e.target.closest('#ctx-menu') && e.button === 0) this.hideCtx(); }, true);
    document.getElementById('ui').addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      const el = e.target.closest('[data-act]');
      if (!el) { if (e.target.classList.contains('backdrop')) this.close(); return; }
      e.preventDefault(); e.stopPropagation(); Sfx.init();
      this._lastBtnRect = el.getBoundingClientRect();
      this.action(el.dataset.act, el.dataset);
    });
    document.getElementById('ui').addEventListener('keydown', e => { if (e.target.id === 'inp-search' && e.key === 'Enter') this.action('doSearch', {}); });
    document.getElementById('ui').addEventListener('input', e => {
      if (e.target.classList.contains('vol')) { S.settings[e.target.dataset.k] = e.target.value / 100; if (e.target.dataset.k === 'musicVol') Music.applyVolume(true); }
    });
    document.getElementById('ui').addEventListener('change', e => {
      if (e.target.id === 'ar-target' && this.modal) this.modal.autoTarget = +e.target.value;
      if (e.target.id === 'sel-anim') { S.settings.animFrom = +e.target.value; saveGame(); Sfx.play('click'); }
      if (e.target.id === 'ar-keep' && this.modal) this.modal.autoKeep = e.target.checked;
      if (e.target.classList.contains('vol')) { saveGame(); if (e.target.dataset.k === 'sfxVol') Sfx.play('coin'); if (e.target.dataset.k === 'fisherVol') fisherSound(4, true); }
      if (e.target.id === 'inp-name') { S.playerName = e.target.value.trim().slice(0, 16); saveGame(); Online.submit(); }
    });
    this.refreshAll();
    setInterval(() => this.tick(), 250);
    setInterval(() => this.recentTick(), 200);
    setInterval(() => this.checkAchievements(), 1000);
    this.achNotified = {};
    ACHIEVEMENTS.forEach(a => { if (achDone(S, a)) this.achNotified[a.id] = true; });
  },

  // ---------- Aktionen ----------
  action(act, d) {
    if (act === 'b_buy') { Boss.buy(d.id); this.refreshAll(); return; }
    if (act.startsWith('y_')) { X2.action(act.slice(2), d); this.refreshAll(); return; }
    if (act.startsWith('x_')) { Extras.action(act.slice(2), d); this.refreshAll(); return; }
    if (act.startsWith('d_')) { Dungeon.action(act.slice(2), d); this.refreshAll(); return; }
    if (act.startsWith('a_')) { Abil.action(act.slice(2), d); this.refreshAll(); return; }
    if (act.startsWith('f_')) { Features.action(act.slice(2), d); this.refreshAll(); return; }
    if (act.startsWith('s_')) { Social.action(act.slice(2), d); this.refreshAll(); return; }
    const a = +d.a, i = +d.i;
    switch (act) {
      case 'open': this.open(d.p, d.t !== undefined ? +d.t : d.a !== undefined ? a : undefined); Sfx.play('click'); return;
      case 'close': this.close(); return;
      case 'tab': if (this.auto) this.stopAutoRoll('Gebiet gewechselt'); this.modal.tab = +d.t; this.hideCtx(); this.renderModal(true); Sfx.play('click'); return;
      case 'cast': playerAction(); return;
      case 'appSet': if (this.draft) { this.draft[d.k] = d.v; this.renderCreator(); Sfx.play('click'); } return;
      case 'appRandom': if (this.draft) { const pick = a => a[Math.floor(Math.random() * a.length)];
        Object.assign(this.draft, { skin: pick(APPEARANCE.skin), hair: pick(APPEARANCE.hair), hat: pick(APPEARANCE.hat)[0], hatC: pick(APPEARANCE.colors), top: pick(APPEARANCE.top)[0], topC: pick(APPEARANCE.colors),
          print: pick(APPEARANCE.print)[0], printC: pick(APPEARANCE.colors), pants: pick(APPEARANCE.pants)[0], pantsC: pick(APPEARANCE.colors), shoes: pick(APPEARANCE.shoes)[0], shoesC: pick(APPEARANCE.colors) });
        this.renderCreator(); Sfx.play('buy'); } return;
      case 'appReset': if (this.draft) { this.draft = Object.assign({}, DEFAULT_APPEARANCE); this.renderCreator(); Sfx.play('click'); } return;
      case 'appDone': {
        S.appearance = Object.assign({}, this.draft); S.appearanceSet = true; saveGame(); Online.submit(); Sfx.play('unlock');
        const cb = this._creDone; this._creDone = null; this.modal = null; this.els.modalRoot.classList.remove('open'); this.els.modalRoot.innerHTML = '';
        this._pcHtml = ''; cb && cb(); return;
      }
      case 'openCreator': this.openCreator(false); return;
      case 'reconnect': Online.submit().then(() => { this.renderModal(true); this.toast(ICONS.podium, Online.status === 'online' ? 'Verbunden!' : 'Noch nicht verbunden', Online.status === 'online' ? 'Du bist online' : Online.lastError, Online.status === 'online' ? '#62d66a' : '#ff4f72'); }); return;
      case 'setTitle': if (setTitle(S, d.id)) { Sfx.play('buy'); saveGame(); Online.submit(); } break;
      case 'saveDb': { const v = (document.getElementById('inp-db') || {}).value || ''; S.settings.dbUrl = v.trim(); saveGame(); Online.submit().then(() => this.renderModal(true)); this.toast(ICONS.podium, 'Gespeichert', Online.enabled ? 'Verbinde mit Datenbank…' : 'Online deaktiviert', '#43a8ff'); this.renderModal(true); return; }
      case 'doSearch': {
        this.searchQ = (document.getElementById('inp-search') || {}).value || ''; this.viewP = null; this.searchRes = 'loading'; this.renderModal(true);
        Online.search(this.searchQ).then(r => { this.searchRes = r; }).catch(e => { this.searchRes = { err: e.message }; }).finally(() => this.renderModal(true)); return;
      }
      case 'viewPlayer': {
        const fromList = Array.isArray(this.searchRes) ? this.searchRes.find(p => p.id === d.id) : null;
        const go = p => { if (!p) return; if (!this.modal || this.modal.type !== 'profile') this.open('profile', 2); else this.modal.tab = 2; this.viewP = p; this.renderModal(true); };
        if (fromList) go(fromList); else Online.get(d.id).then(go).catch(e => this.toast(ICONS.close, 'Fehler', e.message, '#ff4f72'));
        return;
      }
      case 'doPrestige': {
        if (!prestigeCheck(S).ok) { Sfx.play('error'); return; }
        if (!this.prConfirm) { this.prConfirm = true; Sfx.play('click'); this.renderModal(true); setTimeout(() => { this.prConfirm = false; }, 6000); return; }
        this.prConfirm = false;
        if (doPrestige(S)) { this.close(); bgKey = ''; fx.flash = 0.9; fx.flashColor = '#ff9ae8'; fx.shake = 12; Sfx.play('unlock'); setTimeout(() => Sfx.play('legendary'), 300);
          this.toast(ICONS.star, 'PRESTIGE ' + S.prestige + '!', 'Neustart mit dauerhaften Boni – viel Erfolg!', '#ff9ae8'); saveGame(); }
        return; }
      case 'adminReset': {
        const pw = ((document.getElementById('inp-admin') || {}).value || '').trim();
        if (!Online.enabled) { this.adminMsg = 'Online ist nicht eingerichtet.'; this.renderModal(true); return; }
        if (!pw) { this.adminMsg = 'Bitte zuerst das Admin-Passwort eingeben.'; Sfx.play('error'); this.renderModal(true); return; }
        if (!this.adminStep) { this.adminStep = true; this.adminMsg = 'Zur Sicherheit nochmal klicken (10 Sek.).'; this.renderModal(true); setTimeout(() => { this.adminStep = false; this.adminMsg = ''; if (this.modal) this.renderModal(true); }, 10000); return; }
        this.adminStep = false; this.adminMsg = 'Lösche alle Online-Daten…'; this.renderModal(true);
        Online.adminReset(pw, n => { this.adminMsg = 'Lösche alle Online-Daten… ' + n + ' Einträge'; if (this.modal) this.renderModal(true); })
          .then(r => { this.adminMsg = 'Fertig: ' + r.n + ' Einträge gelöscht. Spiel startet neu…'; this.renderModal(true); setTimeout(() => globalResetLocal(r.epoch, true), 1200); })
          .catch(e => { this.adminMsg = e.message; Sfx.play('error'); this.renderModal(true); });
        return; }
      case 'backSearch': this.viewP = null; this.renderModal(true); return;
      case 'addFriend': if (d.id && d.id !== S.playerId) { S.friends[d.id] = { name: d.name || 'Angler', added: Date.now() }; this.friendCache = null; Sfx.play('buy'); this.toast(ICONS.userplus, 'Freund hinzugefügt', esc(d.name || ''), '#6aff7a'); } if (this.modal) this.renderModal(true); return;
      case 'removeFriend': delete S.friends[d.id]; this.friendCache = null; Sfx.play('click'); if (this.modal) this.renderModal(true); return;
      case 'feedTab': {
        this.feedMode = d.t; document.querySelectorAll('.feed-tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === d.t));
        document.getElementById('recent').style.display = d.t === 'me' ? '' : 'none'; document.getElementById('gfeed').style.display = d.t === 'world' ? '' : 'none';
        if (d.t === 'world') { Online.pollFeed(); this.renderWorldFeed(); } Sfx.play('click'); return; }
      case 'claimEvent': {
        const E = Online.ev && (d.w === 'prev' ? Online.ev.prev : Online.ev.cur); if (!E) return;
        const G = E.goals.find(g => g.type.id === d.g); if (!G) return;
        const mine = E.wid === S.ev.id ? S.ev.n : (S.evHist[E.wid] || {});
        const r = claimEvent(S, E.wid, G, +d.k, mine[G.type.id] || 0);
        if (r) { Sfx.play('legendary'); this.toast(ICONS.globe, 'Event-Belohnung!', G.type.name + ' ' + Math.round(EVENT_TIERS[+d.k] * 100) + '% · +' + fmt(r.coins) + ' Coins + Items', '#5affb0'); } else Sfx.play('error');
        break; }
      case 'friendsReload': this.friendCache = null; this.renderModal(true); return;
      case 'visit': {
        const cand = (this.viewP && this.viewP.id === d.id) ? this.viewP : Array.isArray(this.searchRes) ? this.searchRes.find(p => p.id === d.id) : null;
        if (cand) this.startVisit(cand); else Online.get(d.id).then(p => this.startVisit(p)).catch(e => this.toast(ICONS.close, 'Fehler', e.message, '#ff4f72'));
        return;
      }
      case 'visitArea': if (VISIT) { VISIT.area = a; bgKey = ''; this.renderVisitBar(); } return;
      case 'endVisit': this.endVisit(); return;
      case 'feedToggle': S.settings.feedClosed = !S.settings.feedClosed; document.getElementById('feed').classList.toggle('closed', S.settings.feedClosed); Sfx.play('click'); return;
      case 'enchSel': if (this.auto) return; this.modal.fi = i; this.renderModal(true); Sfx.play('click'); return;
      case 'enchDice': this.modal.dice = d.id; this.renderModal(true); Sfx.play('click'); return;
      case 'enchGo': { const P = S.pendingEnchant; if (P) { this.modal.tab = P.a; this.modal.fi = P.i; this.renderModal(true); } return; }
      case 'enchRoll': {
        if (this.rolling) return;
        const e = rollEnchant(S, this.modal.tab, this.modal.fi, this.modal.dice);
        if (!e) { Sfx.play('error'); return; }
        this.renderModal(true); this.rollAnim(e); saveGame(); return;
      }
      case 'autoRoll': this.startAutoRoll(); return;
      case 'autoStop': this.stopAutoRoll('Gestoppt'); return;
      case 'enchKeep': { if (resolveEnchant(S, d.v === '1')) { Sfx.play(d.v === '1' ? 'buy' : 'click'); saveGame(); } this.renderModal(true); return; }
      case 'enchOpen': this.open('enchant', a, i); return;
      case 'gear': this.openGear(a, i); Sfx.play('click'); return;
      case 'gearUp': {
        const k = upgradeGear(S, a, i, +d.s);
        if (k) { Sfx.play(k === 'tier' ? 'legendary' : 'buy'); if (k === 'tier') { const g = GEAR[+d.s], x = S.fishers[a][i].gear[g.id]; this.toast(gearIcon(g.id, x.t, 48), TIER_NAMES[x.t] + '!', AREAS[a].fishers[i].name + ': ' + gearName(a, +d.s, x.t), TIER_COLORS[x.t]); } }
        else Sfx.play('error');
        break;
      }
      case 'gearAll': { let n = 0, t = 0; GEAR.forEach((g, si) => { const k = gearNextCost(S, a, i, si) && upgradeGear(S, a, i, si); if (k) { n++; if (k !== 'level') t++; } }); Sfx.play(n ? (t ? 'unlock' : 'buy') : 'error'); if (t) this.toast(ICONS.star, 'Stufe erhöht!', t + ' Ausrüstungsteil' + (t > 1 ? 'e' : '') + ' auf die nächste Stufe gebracht', '#ffd23a'); break; }
      case 'useMenu': { const r = (d.el || null); const b = this._lastBtnRect; this.showCtx(d.id, b ? b.left : window.innerWidth / 2, b ? b.bottom + 4 : window.innerHeight / 2); return; }
      case 'use': {
        const have = S.items[d.id] || 0; const n = d.n === 'max' ? have : +d.n;
        const used = usePotion(S, d.id, n);
        this.hideCtx();
        if (used) { Sfx.play('epic'); this.toast(itemIcon(d.id, 48), ITEMS[d.id].name + ' ×' + used, '+' + fmtTime(used * potionDuration(S)) + ' ' + ITEMS[d.id].desc, ITEMS[d.id].color); fx.flash = 0.25; fx.flashColor = ITEMS[d.id].color; }
        else Sfx.play('error');
        break;
      }
      case 'claimAllQuests': { let c = 0, n = 0; (S.quests[d.k] ? S.quests[d.k].list : []).forEach((q, idx) => { const r = claimQuest(S, d.k, idx); if (r) { c += r.coins; n++; } }); if (n) { Sfx.play('legendary'); this.toast(ICONS.scroll, n + ' Aufgaben abgeholt!', '+' + fmt(c) + ' Coins + Items', '#62d66a'); } break; }
      case 'claimQuest': { const q = claimQuest(S, d.k, i); if (q) { Sfx.play('legendary'); this.toast(ICONS.scroll, 'Aufgabe erledigt!', '+' + fmt(questCoins(S, q)) + ' Coins + Items', '#62d66a'); } break; }
      case 'area': {
        if (a < S.unlockedAreas) { switchArea(a); Sfx.play('click'); }
        else this.open('area');
        return;
      }
      case 'hire': if (hireFisher(S, a, i)) { Sfx.play('buy'); this.toast(charIcon(fisherLook(a, i), 60), 'Angeheuert!', AREAS[a].fishers[i].name + ' fischt jetzt für dich', '#62d66a'); } else Sfx.play('error'); break;
      case 'up': if (buyUpgrade(S, d.id)) Sfx.play('buy'); else Sfx.play('error'); break;
      case 'upMax': { let n = 0; while (n < 100 && buyUpgrade(S, d.id)) n++; if (n) { Sfx.play('buy'); this.toast(ICONS[UPG[d.id].icon], UPG[d.id].name, '+' + n + ' Stufe' + (n > 1 ? 'n' : '') + ' gekauft', '#62d66a'); } else Sfx.play('error'); break; }
      case 'upAll': { let n = 0, go = true;
        while (go && n < 500) { go = false; const c = UPGRADES.filter(u => u.id !== 'autosell' && S.upgrades[u.id] < u.max && !(u.needArea && S.unlockedAreas <= u.needArea))
          .sort((x, y) => upgradeCost(x, S.upgrades[x.id]) - upgradeCost(y, S.upgrades[y.id]))[0];
          if (c && buyUpgrade(S, c.id)) { n++; go = true; } }
        if (n) { Sfx.play('buy'); this.toast(ICONS.up, 'Upgrades gekauft', n + ' Stufe' + (n > 1 ? 'n' : '') + ' – immer das günstigste zuerst', '#62d66a'); } else Sfx.play('error'); break; }
      case 'autosell': S.autoSell[+d.r] = !S.autoSell[+d.r]; Sfx.play('click'); break;
      case 'autosellPreset': S.autoSell = RARITIES.map((r, k) => d.v === 'low' && k <= 2); Sfx.play('click'); break;
      case 'sell1': if (sellFish(S, d.id, 1)) Sfx.play('coin'); break;
      case 'sellall': if (sellFish(S, d.id, S.inventory[d.id] || 0)) Sfx.play('coin'); break;
      case 'sellEverything': { const v = sellAll(S, this.modal ? this.modal.tab : -1); if (v) { Sfx.play('coin'); this.toast(ICONS.coin, 'Verkauft!', '+' + fmt(v) + ' Coins', '#ffd23a'); } break; }
      case 'lock': S.locked[d.id] = !S.locked[d.id]; if (!S.locked[d.id]) delete S.locked[d.id]; Sfx.play('click'); break;
      case 'claimAllIdx': {
        let c = 0, sets = 0;
        for (let ar = 0; ar < S.unlockedAreas; ar++) {
          INDEX_MILESTONES.forEach((m, mi) => { c += claimIndex(S, ar, mi); });
          if (claimDiscovery(S, ar)) sets++; if (claimSet(S, ar, 1)) sets++; if (claimSet(S, ar, 2)) sets++;
        }
        if (c || sets) { Sfx.play('legendary'); this.toast(ICONS.book, 'Index-Belohnungen', (c ? '+' + fmt(c) + ' Coins' : '') + (c && sets ? ' & ' : '') + (sets ? sets + ' Sammlungs-Bonus' + (sets > 1 ? 'e' : '') : ''), '#43a8ff'); } else Sfx.play('error');
        break; }
      case 'itemF': this.itemF = d.f; this.renderModal(true); Sfx.play('click'); return;
      case 'claimIdx': { const c = claimIndex(S, a, +d.m); if (c) { Sfx.play('coin'); this.toast(ICONS.book, 'Index-Belohnung', '+' + fmt(c) + ' Coins & +5% Fischwert', '#43a8ff'); } break; }
      case 'idxVar': this.modal.var = +d.v; this.renderModal(true); Sfx.play('click'); return;
      case 'claimGold': if (claimSet(S, a, 1)) { Sfx.play('legendary'); this.toast(ICONS.coin, 'Goldene Sammlung!', '+25% Fischwert in ' + AREAS[a].name, '#ffd23a'); } break;
      case 'claimRainbow': if (claimSet(S, a, 2)) { Sfx.play('rare'); this.toast(ICONS.clover, 'Regenbogen-Sammlung!', '+25% Glück in ' + AREAS[a].name, '#ff66d9'); } break;
      case 'claimDisc': if (claimDiscovery(S, a)) { Sfx.play('legendary'); this.toast(ICONS.clover, 'Index komplett!', '+15% Glück in ' + AREAS[a].name, '#62d66a'); } break;
      case 'claimAch': { const r = claimAch(S, d.id); if (r) Sfx.play('coin'); break; }
      case 'claimAllAch': { let t = 0; ACHIEVEMENTS.forEach(x => t += claimAch(S, x.id)); if (t) { Sfx.play('coin'); this.toast(ICONS.trophy, 'Belohnungen', '+' + fmt(t) + ' Coins', '#ffd23a'); } break; }
      case 'unlock': if (unlockArea(S, a)) { Sfx.play('unlock'); this.close(); switchArea(a); this.toast(ICONS.unlock, 'Neues Gebiet!', AREAS[a].name + ' freigeschaltet', '#ff66d9'); fx.flash = 0.5; fx.flashColor = '#fff'; } else Sfx.play('error'); break;
      case 'updCheck': Upd.check(false); break;
      case 'gfxTog': Upd.gfxToggle(); Sfx.play('click'); break;
      case 'gfxRestart': Upd.gfxRestart(); break;
      case 'updInstall': Upd.install(); break;
      case 'set': S.settings[d.k] = !S.settings[d.k]; if (d.k === 'toasts' && !S.settings.toasts) document.getElementById('toasts').innerHTML = ''; Sfx.play('click'); if (d.k === 'music') Music.start(); if (d.k === 'potato') { fx.particles.length = 0; fx.flights.length = 0; resize(); } break;
      case 'setFps': S.settings.fps = +d.v; Sfx.play('click'); break;
      case 'setFlash': S.settings.flash = S.settings.flash === false; fx.flash = 0; Sfx.play('click'); break;
      case 'fullscreen': this.toggleFullscreen(); break;
      case 'export': {
        const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
        const ta = document.getElementById('save-code'); if (ta) { ta.value = code; ta.select(); try { navigator.clipboard.writeText(code); } catch (e) {} }
        this.toast(ICONS.book, 'Exportiert', 'Code in die Zwischenablage kopiert', '#43a8ff'); return;
      }
      case 'import': {
        const ta = document.getElementById('save-code');
        try { const obj = JSON.parse(decodeURIComponent(escape(atob(ta.value.trim())))); S = migrateState(obj); saveGame(); bgKey = ''; this.toast(ICONS.book, 'Importiert', 'Spielstand geladen', '#62d66a'); this.close(); }
        catch (e) { this.toast(ICONS.close, 'Fehler', 'Ungültiger Code', '#ff4f72'); }
        return;
      }
      case 'reset':
        if (this.resetStep === 0) { this.resetStep = 1; break; }
        localStorage.removeItem(SAVE_KEY); S = newState(); this.resetStep = 0; bgKey = ''; this.close(); saveGame(); return;
    }
    this.refreshAll();
  },

  toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen();
  },

  // ---------- Modal ----------
  open(type, tab, fi) {
    this.resetStep = 0;
    if (type && type.startsWith('grp:')) { const g = type.slice(4); type = (this.lastInGroup && this.lastInGroup[g]) || UI_GROUPS[g].items[0][0]; }
    if (UI_GROUP_OF[type]) (this.lastInGroup = this.lastInGroup || {})[UI_GROUP_OF[type]] = type;
    if (type === 'inventory' && tab === -2) type = 'items';
    if (tab === undefined || isNaN(tab)) tab = (type === 'inventory') ? -1 : type === 'quests' ? 0 : type === 'upgrades' ? (this.upgTab || 0) : type === 'social' ? (Social.tab || 0) : type === 'boss' ? 0 : S.currentArea;
    this.hideCtx();
    if (type === 'area') tab = S.unlockedAreas;
    this.modal = { type, tab, fi: fi || 0 };
    const root = this.els.modalRoot;
    root.innerHTML = '<div class="backdrop"></div><div class="panel panel-' + type + '"><div class="panel-head"><div class="panel-title"></div><button class="btn-close" data-act="close">' + ICONS.close + '</button></div><div class="panel-grp"></div><div class="panel-tabs"></div><div class="panel-body"></div></div>';
    root.classList.add('open');
    this.lastHtml = { tabs: null, body: null, title: null };
    this.renderModal(true);
  },
  close() { if (this.modal && this.modal.locked) return; if (this.auto) this.stopAutoRoll('Fenster geschlossen'); if (this.rolling && this._skipRoll) this._skipRoll(); this.modal = null; this.els.modalRoot.classList.remove('open'); this.els.modalRoot.innerHTML = ''; },

  panelBadge(p) { return (this._pb && this._pb[p]) || 0; },
  renderModal(force) {
    if (!this.modal || this.modal.type === 'offline' || this.modal.type === 'name' || this.modal.type === 'creator' || this.rolling) return;
    const r =this.panels[this.modal.type].call(this, this.modal.tab);
    const root = this.els.modalRoot;
    const tEl = root.querySelector('.panel-title'), tabsEl = root.querySelector('.panel-tabs'), bodyEl = root.querySelector('.panel-body');
    if (!bodyEl) return;
    if (force || r.title !== this.lastHtml.title) { tEl.innerHTML = r.title; this.lastHtml.title = r.title; }
    const gEl = root.querySelector('.panel-grp'), G = UI_GROUPS[UI_GROUP_OF[this.modal.type]];
    const gh = G ? G.items.map(([p, n, ic]) => { const b = this.panelBadge(p); return '<button class="grp-btn' + (p === this.modal.type ? ' on' : '') + '" data-act="open" data-p="' + p + '">' + ICONS[ic] + '<span>' + n + '</span>' + (b && p !== this.modal.type ? '<i class="grp-b">' + (b > 9 ? '9+' : '!') + '</i>' : '') + '</button>'; }).join('') : '';
    if (gEl && (force || gh !== this.lastHtml.grp)) { gEl.innerHTML = gh; gEl.style.display = gh ? '' : 'none'; this.lastHtml.grp = gh; }
    const tabs = r.tabs || '';
    if (force || tabs !== this.lastHtml.tabs) { tabsEl.innerHTML = tabs; tabsEl.style.display = tabs ? '' : 'none'; this.lastHtml.tabs = tabs; }
    if (force || r.body !== this.lastHtml.body) {
      const st = bodyEl.scrollTop;
      const focused = document.activeElement && document.activeElement.id;
      if (focused === 'inp-name' || focused === 'inp-admin' || focused === 'save-code' || focused === 'inp-search' || focused === 'inp-db' || (document.activeElement && (document.activeElement.classList.contains('vol') || document.activeElement.classList.contains('keepf') || document.activeElement.id === 'sel-anim'))) return; // Eingabe nicht stören
      bodyEl.innerHTML = r.body; bodyEl.scrollTop = st; this.lastHtml.body = r.body;
    }
  },

  areaTabs(sel, withAll) {
    let h = '';
    if (withAll) h += '<button class="tab ' + (sel === -1 ? 'active' : '') + '" data-act="tab" data-t="-1">Alle</button>';
    for (let a = 0; a < S.unlockedAreas; a++)
      h += '<button class="tab theme-' + AREAS[a].theme + ' ' + (sel === a ? 'active' : '') + '" data-act="tab" data-t="' + a + '">' + AREAS[a].name + '</button>';
    return h;
  },

  costHtml(coins, fishId, count) {
    let h = '<span class="cost ' + (S.coins >= coins ? '' : 'bad') + '"><i class="ic">' + ICONS.coin + '</i>' + fmt(coins) + '</span>';
    if (fishId) {
      const have = S.inventory[fishId] || 0, f = FISH[fishId];
      h += '<span class="cost ' + (have >= count ? '' : 'bad') + '" title="' + f.name + '"><img class="fi" src="' + fishIcon(f, 40, !S.caught[fishId]) + '">' + fmt(have) + '/' + count + ' ' + (S.caught[fishId] ? f.name : '???') + '</span>';
    }
    return h;
  },
  rarityTag(r) { return '<span class="rtag r-' + RARITIES[r].id + '">' + RARITIES[r].name + '</span>'; },

  panels: {
    // ---------------- FISCHER ----------------
    fishers(a) {
      const A = AREAS[a]; let body = '<div class="hint">Fischer angeln automatisch im <b>' + A.name + '</b>. Jeder Fischer hat 6 Ausrüstungsteile (+0 bis +9, danach Stufe 1 → 3). Materialien dafür findest du selten beim Angeln. Klicke auf <b>Ausrüstung</b> oder direkt auf den Fischer am Teich.</div><div class="grid-fishers">';
      S.fishers[a].forEach((fsr, i) => {
        const def = A.fishers[i];
        if (!fsr.hired) {
          const avail = i === 0 || S.fishers[a][i - 1].hired, c = fisherCost(a, i);
          body += '<div class="card fisher locked"><img class="portrait" src="' + charIcon(fisherLook(a, i), 110) + '"><div class="info"><div class="name">' + def.name + '</div>' +
            (avail ? '<div class="sub">Noch nicht angeheuert</div><div class="costs">' + this.costHtml(c) + '</div><button class="btn green ' + (S.coins >= c ? '' : 'disabled') + '" data-act="hire" data-a="' + a + '" data-i="' + i + '">Anheuern</button>'
                   : '<div class="sub">Erst ' + A.fishers[i - 1].name + ' anheuern</div>') + '</div></div>';
          return;
        }
        let ups = 0; GEAR.forEach((g, si) => { if (canPayGear(S, gearNextCost(S, a, i, si))) ups++; });
        body += '<div class="card fisher' + (fisherLvl(fsr) >= FISHER_MAX_LVL ? ' master' : '') + '"><img class="portrait" src="' + charIcon(fisherLook(a, i), 110) + '"><div class="info">' +
          '<div class="name">' + def.name + (fsr.hired && fisherLvl(fsr) >= FISHER_MAX_LVL ? ' <span class="mst-tag">★ Meister</span>' : '') + '</div>' + (fsr.hired ? X2.lvlHtml(fsr) : '') + (fsr.trait && TRAIT[fsr.trait] ? (() => { const T = TRAIT[fsr.trait], act = traitActive(T); return '<div class="trait' + (act ? ' on' : '') + '" title="' + T.text + (T.w || T.day ? (act ? ' – gerade aktiv!' : ' – gerade nicht aktiv') : '') + '"><i>' + ICONS[T.icon] + '</i><b>' + T.name + '</b><span>' + T.text + '</span><button class="tr-re" data-act="x_trait" data-a="' + a + '" data-i="' + i + '" title="Neue Persönlichkeit würfeln: ' + TRAIT_REROLL + ' Abgrundkristalle">' + ICONS.dice + '</button></div>'; })() : '') +
          '<div class="gear-mini">' + GEAR.map(g => { const x = fsr.gear[g.id]; return '<span class="gm t' + x.t + '" title="' + g.name + '"><img src="' + gearIcon(g.id, x.t, 40) + '"><b>+' + x.l + '</b></span>'; }).join('') + '</div>' +
          this.fisherStatsHtml(a, i) +
          '<button class="btn blue" data-act="gear" data-a="' + a + '" data-i="' + i + '">Ausrüstung' + (ups ? ' <span class="pillcount">' + ups + '</span>' : '') + '</button>' +
          '</div></div>';
      });
      body += '</div>';
      return { title: 'Fischer', tabs: this.areaTabs(a), body };
    },

    // ---------------- AUSRÜSTUNG EINES FISCHERS ----------------
    gear(a) {
      const i = this.modal.fi, A = AREAS[a], fsr = S.fishers[a][i], def = A.fishers[i];
      let tabs = '<button class="tab back" data-act="open" data-p="fishers" data-a="' + a + '">← Alle Fischer</button>';
      S.fishers[a].forEach((f, k) => { if (f.hired) tabs += '<button class="tab theme-' + A.theme + ' ' + (k === i ? 'active' : '') + '" data-act="gear" data-a="' + a + '" data-i="' + k + '">' + A.fishers[k].name + '</button>'; });
      let body = '<div class="gear-layout"><div class="gear-left"><img class="gear-portrait" src="' + charIcon(fisherLook(a, i), 200, true) + '"><div class="name big">' + def.name + '</div>' +
        this.fisherStatsHtml(a, i, true) +
        '<div class="mats">' + ['mat_' + a, 'tmat_' + a].map(id => '<div class="mat"><img src="' + itemIcon(id, 40) + '"><span>' + ITEMS[id].name + '</span><b>' + fmt(S.items[id] || 0) + '</b></div>').join('') + '</div>' +
        '<button class="btn gold" data-act="gearAll" data-a="' + a + '" data-i="' + i + '">Alles Mögliche verbessern</button>' +
        '<div class="ench-mini">' + (fsr.enchant ? this.enchTag(fsr.enchant.r) : '<span class="sub">Keine Verzauberung</span>') + '<button class="btn blue small" data-act="enchOpen" data-a="' + a + '" data-i="' + i + '">Verzaubern</button></div></div><div class="gear-slots">';
      GEAR.forEach((g, si) => {
        const x = fsr.gear[g.id], c = gearCost(a, si, x.t, x.l);
        const cur = gearValue(si, x.t, x.l);
        let nxt = null; if (c) nxt = c.kind === 'level' ? gearValue(si, x.t, x.l + 1) : gearValue(si, x.t + 1, 0);
        body += '<div class="gslot t' + x.t + '"><div class="gs-ic"><img src="' + gearIcon(g.id, x.t, 72) + '"><span class="gs-lvl">+' + x.l + '</span></div><div class="grow">' +
          '<div class="gs-type">' + g.name + '</div><div class="name">' + gearName(a, si, x.t) + ' <span class="tier t' + x.t + '">' + TIER_NAMES[x.t] + '</span></div>' +
          '<div class="pips">' + Array.from({ length: GEAR_MAX_LEVEL }, (_, k) => '<i class="' + (k < x.l ? 'on' : '') + '"></i>').join('') + '</div>' +
          '<div class="eff">' + g.label + ': <b>' + pctStr(cur) + '</b>' + (nxt !== null ? ' → <b class="up">' + pctStr(nxt) + '</b>' : '') + '</div>';
        if (!c) body += '</div><div class="maxed">MAX</div></div>';
        else {
          let costs = '<span class="cost ' + (S.coins >= c.coins ? '' : 'bad') + '"><i class="ic">' + ICONS.coin + '</i>' + fmt(c.coins) + '</span>';
          for (const id in c.items) costs += '<span class="cost ' + ((S.items[id] || 0) >= c.items[id] ? '' : 'bad') + '" title="' + ITEMS[id].name + '"><img class="fi" src="' + itemIcon(id, 40) + '">' + fmt(S.items[id] || 0) + '/' + c.items[id] + '</span>';
          if (c.fish) { const have = S.inventory[c.fish] || 0, f = FISH[c.fish]; costs += '<span class="cost ' + (have >= c.count ? '' : 'bad') + '" title="' + f.name + '"><img class="fi" src="' + fishIcon(f, 40, !S.caught[c.fish]) + '">' + have + '/' + c.count + '</span>'; }
          body += '<div class="costs">' + costs + '</div></div><button class="btn ' + (c.kind === 'tier' ? 'gold' : 'green') + ' ' + (canPayGear(S, c) ? '' : 'disabled') + '" data-act="gearUp" data-a="' + a + '" data-i="' + i + '" data-s="' + si + '">' + (c.kind === 'tier' ? 'Stufe ' + (x.t + 2) + '!' : '+1') + '</button></div>';
        }
      });
      body += '</div></div>';
      return { title: 'Ausrüstung – ' + def.name, tabs, body };
    },

    // ---------------- UPGRADES ----------------
    upgrades(tab) {
      tab = UPGRADE_CATS[tab] ? tab : 0; this.upgTab = tab;
      const cat = UPGRADE_CATS[tab].id;
      const avail = u => !(u.needArea && S.unlockedAreas <= u.needArea);
      const canBuy = u => avail(u) && S.upgrades[u.id] < u.max && S.coins >= upgradeCost(u, S.upgrades[u.id]);
      const list = UPGRADES.filter(u => u.id !== 'autosell');
      const tabs = UPGRADE_CATS.map((c, k) => { const n = list.filter(u => u.cat === c.id && canBuy(u)).length;
        return '<button class="tab ' + (tab === k ? 'active' : '') + '" data-act="tab" data-t="' + k + '">' + c.name + (n ? ' <span class="tab-n">' + n + '</span>' : '') + '</button>'; }).join('');
      const tot = list.reduce((t, u) => t + u.max, 0), have = upgradeLevels(S);
      let body = '<div class="upg-head"><div><b>' + have + '</b> / ' + tot + ' Stufen gekauft</div><div class="upg-prog"><div style="width:' + (have / tot * 100) + '%"></div></div>' +
        '<button class="btn gold small ' + (list.some(canBuy) ? '' : 'disabled') + '" data-act="upAll" data-c="' + cat + '">Alles Leistbare kaufen</button></div><div class="list">';
      list.filter(u => u.cat === cat).forEach(u => {
        const l = S.upgrades[u.id], max = l >= u.max, c = upgradeCost(u, l), locked = !avail(u);
        body += '<div class="row upg' + (locked ? ' locked' : '') + '"><div class="upg-ic">' + ICONS[u.icon || 'up'] + '</div>' +
          '<div class="grow"><div class="name">' + u.name + ' <span class="lvl">' + (u.max > 1 ? 'Lv ' + l + '/' + u.max : '') + '</span></div><div class="sub">' + u.desc + '</div>' +
          '<div class="upg-pips">' + (u.max <= 40 ? Array.from({ length: u.max }, (_, k) => '<i class="' + (k < l ? 'on' : '') + '"></i>').join('') : '') + '</div>' +
          '<div class="eff">Aktuell: ' + u.effect(l) + (max || locked ? '' : ' <span class="next">→ ' + u.effect(l + 1) + '</span>') + '</div></div>' +
          (locked ? '<div class="sub locktxt">' + ICONS.lock + ' ab ' + AREAS[u.needArea].name + '</div>' :
            max ? '<div class="maxed">MAX</div>' :
            '<div class="buy">' + this.costHtml(c) + '<div class="buy-btns"><button class="btn green ' + (S.coins >= c ? '' : 'disabled') + '" data-act="up" data-id="' + u.id + '">Kaufen</button>' +
            '<button class="btn blue small ' + (S.coins >= c ? '' : 'disabled') + '" data-act="upMax" data-id="' + u.id + '" title="So viele Stufen wie möglich">Max</button></div></div>') + '</div>';
      });
      body += '</div>';
      return { title: 'Upgrades', tabs, body };
    },

    // ---------------- INVENTAR ----------------
    inventory(tab) {
      let tabs = '<button class="tab ' + (tab === -1 ? 'active' : '') + '" data-act="tab" data-t="-1">Alle Fische</button>' +
        '';
      for (let a = 0; a < S.unlockedAreas; a++) tabs += '<button class="tab theme-' + AREAS[a].theme + ' ' + (tab === a ? 'active' : '') + '" data-act="tab" data-t="' + a + '">' + AREAS[a].name + '</button>';
      return { title: 'Fisch-Inventar', tabs, body: this.panels.fishInv.call(this, tab) };
    },
    fishInv(tab) {
      const P = id => parseKey(id);
      const ids = Object.keys(S.inventory).filter(id => P(id).f && (tab === -1 || P(id).f.area === tab))
        .sort((x, y) => P(y).v - P(x).v || P(y).f.r - P(x).f.r || P(x).f.area - P(y).f.area || P(x).f.idx - P(y).f.idx);
      let total = 0, cnt = 0; ids.forEach(id => { if (!S.locked[id]) { total += keyValue(S, id) * S.inventory[id]; cnt += S.inventory[id]; } });
      let body = this.autoSellBox() + '<div class="inv-head"><div><b>' + fmt(cnt) + '</b> Fische verkaufbar · Gesamtwert <span class="gold"><i class="ic">' + ICONS.coin + '</i>' + fmt(total) + '</span></div>' +
        '<button class="btn gold big ' + (total > 0 ? '' : 'disabled') + '" data-act="sellEverything">Alles verkaufen</button></div>';
      if (!ids.length) body += '<div class="empty">Noch keine Fische hier. Klicke auf den Teich oder drücke <b>Leertaste</b>, um zu angeln!</div>';
      body += '<div class="list inv">';
      ids.forEach(id => {
        const { f, v } = P(id), n = S.inventory[id], val = keyValue(S, id), lk = !!S.locked[id];
        body += '<div class="row invrow r-border-' + RARITIES[f.r].id + (v ? ' var-' + v : '') + '"><img class="fi big" src="' + fishIcon(f, 64, false, v) + '">' +
          '<div class="grow"><div class="name">' + f.name + ' ' + this.rarityTag(f.r) + (v ? ' ' + this.variantTag(v) : '') + '</div><div class="sub">' + AREAS[f.area].name + ' · <b>×' + fmt(n) + '</b></div></div>' +
          '<div class="val"><div class="sub">Wert/Stück</div><div class="gold"><i class="ic">' + ICONS.coin + '</i>' + fmt(val) + '</div></div>' +
          '<div class="val"><div class="sub">Gesamt</div><div class="gold">' + fmt(val * n) + '</div></div>' +
          '<button class="btn icon ' + (lk ? 'gold' : 'grey') + '" data-act="lock" data-id="' + id + '" title="Sperren (nicht verkaufen)">' + (lk ? ICONS.lock : ICONS.unlock) + '</button>' +
          '<button class="btn blue small ' + (lk ? 'disabled' : '') + '" data-act="sell1" data-id="' + id + '">1 verkaufen</button>' +
          '<button class="btn green small ' + (lk ? 'disabled' : '') + '" data-act="sellall" data-id="' + id + '">Alle</button></div>';
      });
      body += '</div>';
      return body;
    },

    // ---------------- ITEMS (eigenes Fenster) ----------------
    items() { return { title: 'Items', body: this.itemsBody() }; },

    // ---------------- INDEX ----------------
    index(a) {
      const A = AREAS[a], N = baseFish(a).length, NT = A.fish.length, found = baseDiscovered(S, a), foundAll = areaDiscovered(S, a);
      const sv = this.modal.var || 0;
      const chI = rarityChances(areaLuck(S, a) * MANUAL_LUCK);
      const vch = sv === 0 ? 1 - varChance(1) - varChance(2) : varChance(sv);
      let body = '<div class="var-switch">' + [0, 1, 2].map(v => '<button class="vs-btn v' + v + (sv === v ? ' active' : '') + '" data-act="idxVar" data-v="' + v + '"><img src="' + fishIcon(A.fish[0], 40, false, v) + '">' + VARIANTS[v].name + ' <span>×' + VARIANTS[v].mult + '</span></button>').join('') +
        '<div class="sub vs-note">Chance pro Fang beim selbst Angeln (mit deinem aktuellen Glück)</div></div>';
      body += '<div class="idx-top"><div>Entdeckt: <b>' + foundAll + '/' + NT + '</b> · <span class="gtxt">Golden ' + setCount(S, a, 1) + '/' + N + '</span> · <span class="rtxt">Regenbogen ' + setCount(S, a, 2) + '/' + N + '</span></div><div>Gefangen in ' + A.name + ': <b>' + fmt(S.areaCaught[a]) + '</b></div>' + (() => { let n = 0; for (let ar = 0; ar < S.unlockedAreas; ar++) { INDEX_MILESTONES.forEach(m => { if (indexClaimable(S, ar, m)) n++; }); if (discoveryClaimable(S, ar)) n++; if (setClaimable(S, ar, 1)) n++; if (setClaimable(S, ar, 2)) n++; } return '<button class="btn gold small ' + (n ? '' : 'disabled') + '" data-act="claimAllIdx">Alle Belohnungen abholen (' + n + ')</button>'; })() + '</div><div class="grid-index">';
      let sec = -1;
      A.fish.slice().sort((x, y) => x.r - y.r || x.idx - y.idx).forEach(f => {
        const secOf = x => x.r >= 14 ? 3 : x.r >= 11 ? 2 : x.r >= 8 ? 1 : 0, ns = secOf(f);
        if (ns !== sec) { sec = ns; const fs = A.fish.filter(x => secOf(x) === ns), fc = fs.filter(x => S.caught[x.id]).length;
          body += '<div class="idx-sep s' + ns + '"><b>' + ['Normale Fische', 'Ultra-Fische', 'Jenseits-Fische', 'Urzeit-Fische'][ns] + '</b><span>' + ['Common bis Exotisch', 'Uralt · Göttlich · Unmöglich', 'Kosmisch · Ewig · Jenseits – extrem selten', 'Urzeitlich · Unendlich – die seltensten Fische überhaupt'][ns] + '</span><span class="idx-sep-n">' + fc + '/' + fs.length + '</span></div>'; }
        const c = S.caught[f.id] || 0, g = S.caughtG[f.id] || 0, r = S.caughtR[f.id] || 0;
        const have = sv === 0 ? c : sv === 1 ? g : r;
        const pool = A.fish.filter(x => x.r === f.r).length, p = chI[f.r] / pool * vch;
        body += '<div class="card idx ' + (have ? 'r-border-' + RARITIES[f.r].id + (sv ? ' var-' + sv : '') : 'unknown') + '"><span class="odds-chip">' + oneIn(p) + '</span><img src="' + fishIcon(f, 80, !have, sv) + '"><div class="name">' + (c ? f.name : '???') + '</div>' + this.rarityTag(f.r) +
          '<div class="vpips">' + [0, 1, 2].map(v => { const k = v === 0 ? c : v === 1 ? g : r; return '<span class="vp v' + v + (k ? ' on' : '') + '" title="' + VARIANTS[v].name + ': ' + fmt(k) + ' · Wert ' + fmt(fishValue(S, f, v)) + '">' + (k ? fmt(k) : '–') + '</span>'; }).join('') + '</div>' +
          '<div class="sub">' + (have ? fmt(fishValue(S, f, sv)) + ' Wert' : c ? VARIANTS[sv].name + ' noch nicht gefangen' : 'Noch nicht gefangen') + '</div></div>';
      });
      body += '</div><div class="vlegend" style="display:none"><span class="vp v0 on">N</span> Normal ×1 &nbsp; <span class="vp v1 on">G</span> Golden ×' + VARIANTS[1].mult + ' (' + (+(varChance(1) * 100).toFixed(3)) + '%) &nbsp; <span class="vp v2 on">R</span> Regenbogen ×' + VARIANTS[2].mult + ' (' + (+(varChance(2) * 100).toFixed(3)) + '%)</div>';
      body += '<div class="section"><div class="section-title">Fang-Belohnungen</div><div class="list milestones">';
      INDEX_MILESTONES.forEach((m, mi) => {
        const done = S.indexClaimed[a + '-' + m], can = indexClaimable(S, a, m), prog = Math.min(1, S.areaCaught[a] / m);
        body += '<div class="row ms"><div class="grow"><div class="name">' + fmt(m) + ' Fische fangen</div><div class="bar"><div style="width:' + prog * 100 + '%"></div><span>' + fmt(Math.min(S.areaCaught[a], m)) + '/' + fmt(m) + '</span></div></div>' +
          '<div class="reward"><i class="ic">' + ICONS.coin + '</i>' + fmt(Math.round(INDEX_REWARD_COINS[mi] * A.valueMult)) + ' + 5% Wert</div>' +
          (done ? '<div class="claimed">✔</div>' : '<button class="btn green small ' + (can ? '' : 'disabled') + '" data-act="claimIdx" data-a="' + a + '" data-m="' + mi + '">Abholen</button>') + '</div>';
      });
      const setRow = (title, cnt, claimed, can, reward, act, cls) => '<div class="row ms special ' + cls + '"><div class="grow"><div class="name">' + title + '</div><div class="bar"><div style="width:' + cnt / N * 100 + '%"></div><span>' + cnt + '/' + N + '</span></div></div><div class="reward">' + reward + '</div>' +
        (claimed ? '<div class="claimed">✔</div>' : '<button class="btn gold small ' + (can ? '' : 'disabled') + '" data-act="' + act + '" data-a="' + a + '">Abholen</button>') + '</div>';
      body += setRow('Alle ' + N + ' Fischarten entdecken', found, S.discoveryClaimed[a], discoveryClaimable(S, a), '<i class="ic">' + ICONS.clover + '</i>+15% Glück hier', 'claimDisc', '');
      body += setRow('Alle ' + N + ' in Golden fangen', setCount(S, a, 1), S.goldClaimed[a], setClaimable(S, a, 1), '<i class="ic">' + ICONS.coin + '</i>+25% Fischwert hier', 'claimGold', 'gold-row');
      body += setRow('Alle ' + N + ' in Regenbogen fangen', setCount(S, a, 2), S.rainbowClaimed[a], setClaimable(S, a, 2), '<i class="ic">' + ICONS.clover + '</i>+25% Glück hier', 'claimRainbow', 'rainbow-row');
      body += '</div></div>';
      const ch = rarityChances(areaLuck(S, a) * MANUAL_LUCK), chp = rarityChances(areaLuck(S, a) * MANUAL_LUCK * PERFECT_LUCK);
      body += '<div class="section"><div class="section-title">Deine Chancen beim selbst Angeln</div><div class="chances">';
      RARITIES.forEach((r, i) => body += '<div class="chance">' + this.rarityTag(i) + '<b>' + pct(ch[i]) + '</b><span class="sub">perfekt: ' + pct(chp[i]) + '</span></div>');
      body += '</div></div>';
      return { title: 'Fisch-Index', tabs: this.areaTabs(a), body };
    },


    // ---------------- AUFGABEN ----------------
    quests(tab) {
      tab = tab === 1 || tab === 2 ? tab : 0;
      const evCan = this.eventClaimable();
      const tabs = '<button class="tab ' + (tab === 0 ? 'active' : '') + '" data-act="tab" data-t="0">Täglich</button><button class="tab ' + (tab === 1 ? 'active' : '') + '" data-act="tab" data-t="1">Wöchentlich</button>' +
        '<button class="tab tab-event ' + (tab === 2 ? 'active' : '') + '" data-act="tab" data-t="2">' + ICONS.globe + ' Wochen-Event' + (evCan ? ' <span class="tab-n">!</span>' : '') + '</button>';
      if (tab === 2) return { title: 'Aufgaben', tabs, body: this.panels.event.call(this).body };
      const k = tab === 1 ? 'weekly' : 'daily', Q = S.quests[k];
      const now = new Date(), next = new Date(now);
      if (k === 'daily') { next.setHours(24, 0, 0, 0); } else { next.setDate(now.getDate() + (7 - (now.getDay() + 6) % 7)); next.setHours(0, 0, 0, 0); }
      const list = Q ? Q.list : [];
      const ready = list.filter(q => !q.claimed && q.prog >= q.target).length, doneN = list.filter(q => q.claimed).length;
      let body = '<div class="inv-head"><div>' + (k === 'daily' ? 'Neue Aufgaben in' : 'Neue Wochenaufgaben in') + ' <b>' + fmtTime((next - now) / 1000) + '</b> · Abgeholt: <b>' + doneN + '/' + list.length + '</b></div>' +
        '<button class="btn gold ' + (ready ? '' : 'disabled') + '" data-act="claimAllQuests" data-k="' + k + '">Alle abholen (' + ready + ')</button></div><div class="list">';
      // fertige zuerst, dann nach Fortschritt, abgeholte ans Ende
      const order = list.map((q, idx) => ({ q, idx })).sort((x, y) => (x.q.claimed - y.q.claimed) || ((y.q.prog >= y.q.target) - (x.q.prog >= x.q.target)) || (y.q.prog / y.q.target - x.q.prog / x.q.target));
      order.forEach(({ q, idx }) => {
        const T = QUEST_TYPES.find(x => x.id === q.type), done = q.prog >= q.target;
        body += '<div class="row ach quest ' + (q.claimed ? 'claimed-row' : done ? 'ready' : '') + '"><div class="upg-ic">' + (k === 'daily' ? ICONS.scroll : ICONS.scroll2) + '</div><div class="grow"><div class="name">' + T.text(q.target) + '</div>' +
          '<div class="bar"><div style="width:' + Math.min(100, q.prog / q.target * 100) + '%"></div><span>' + fmt(q.prog) + '/' + fmt(q.target) + '</span></div></div>' +
          '<div class="reward col"><span><i class="ic">' + ICONS.coin + '</i>' + fmt(questCoins(S, q)) + '</span>' + this.itemRewardHtml(q.items) + '</div>' +
          (q.claimed ? '<div class="claimed">✔</div>' : '<button class="btn green small ' + (done ? '' : 'disabled') + '" data-act="claimQuest" data-k="' + k + '" data-i="' + idx + '">Abholen</button>') + '</div>';
      });
      body += '</div><div class="hint small">Alle Aufgaben passen sich deinem Fortschritt an. Wöchentliche Aufgaben geben seltenes Material, bessere Würfel und manchmal ein Regenbogen-Elixier.</div>';
      return { title: 'Aufgaben', tabs, body };
    },

    // ---------------- VERZAUBERUNG ----------------
    enchant(a) {
      const A = AREAS[a], hired = S.fishers[a].map((f, k) => f.hired ? k : -1).filter(k => k >= 0);
      if (!hired.includes(this.modal.fi)) this.modal.fi = hired.length ? hired[0] : 0;
      const i = this.modal.fi, fsr = S.fishers[a][i];
      if (!this.modal.dice || !(S.items[this.modal.dice] > 0)) { const d = DICE.find(x => S.items[x.id] > 0); this.modal.dice = d ? d.id : DICE[0].id; }
      const tabs = this.areaTabs(a);
      if (!hired.length) return { title: 'Verzauberung', tabs, body: '<div class="empty">Heuere zuerst einen Fischer in ' + A.name + ' an, um seine Angel zu verzaubern.</div>' };
      let body = '<div class="ench-layout"><div class="ench-list">';
      hired.forEach(k => {
        const e = S.fishers[a][k].enchant;
        body += '<button class="ench-fisher ' + (k === i ? 'active' : '') + '" data-act="enchSel" data-i="' + k + '"><img src="' + charIcon(fisherLook(a, k), 110) + '"><div><div class="name">' + A.fishers[k].name + '</div>' +
          (e ? this.enchTag(e.r) : '<span class="sub">Keine Verzauberung</span>') + '</div></button>';
      });
      body += '</div><div class="ench-main">';
      const cur = fsr.enchant, P = S.pendingEnchant;
      body += '<div class="ench-top"><div class="ench-rod ' + (cur ? 'er-glow er-' + cur.r : '') + '"><img src="' + gearIcon('rod', fsr.gear.rod.t, 120) + '"></div><div class="grow">' +
        '<div class="gs-type">' + A.fishers[i].name + 's Angel</div><div class="name big">' + gearName(a, 0, fsr.gear.rod.t) + ' +' + fsr.gear.rod.l + '</div>' +
        (cur ? this.enchCard(cur, 'Aktuelle Verzauberung') : '<div class="hint">Noch keine Verzauberung. Würfle unten, um Boni und eine Aura für diese Angel zu bekommen!</div>') + '</div></div>';
      body += '<div id="ench-reel" class="ench-reel"></div>';
      if (P && (P.a !== a || P.i !== i)) {
        body += '<div class="hint big">Du hast noch ein offenes Ergebnis für <b>' + AREAS[P.a].fishers[P.i].name + '</b>. <button class="btn blue small" data-act="enchGo">Dorthin</button></div>';
      } else if (P) {
        body += '<div class="ench-result"><div class="ench-vs">' + this.enchCard(P.e, 'NEU', true, cur) + '<div class="vs">VS</div>' + (cur ? this.enchCard(cur, 'Aktuell') : '<div class="ench-card empty-card">Keine</div>') + '</div>' +
          '<div class="btnrow center"><button class="btn green big" data-act="enchKeep" data-v="1">Übernehmen</button><button class="btn red big" data-act="enchKeep" data-v="0">' + (cur ? 'Alte behalten' : 'Verwerfen') + '</button></div></div>';
      } else {
        body += '<div class="section-title">Würfel wählen</div><div class="dice-row">';
        DICE.forEach(d => {
          const n = S.items[d.id] || 0;
          body += '<button class="dice-card ' + (this.modal.dice === d.id ? 'sel' : '') + (n ? '' : ' none') + '" data-act="enchDice" data-id="' + d.id + '"><img src="' + itemIcon(d.id, 64) + '"><div class="name">' + d.name + '</div><div class="sub">Glück ×' + d.luck + '</div><b class="cnt">×' + fmt(n) + '</b></button>';
        });
        const have = S.items[this.modal.dice] || 0;
        const tgt = this.modal.autoTarget !== undefined ? this.modal.autoTarget : Math.min(19, Math.max(4, (cur ? cur.r + 1 : 4)));
        this.modal.autoTarget = tgt;
        body += '</div><div class="btnrow center"><button class="btn gold big roll-btn ' + (have ? '' : 'disabled') + '" data-act="enchRoll">WÜRFELN</button></div>' +
          '<div class="autoroll"><div class="ar-title">' + ICONS.dice + ' Auto-Roll</div><div class="ar-opts"><label>Stoppen ab <select id="ar-target">' +
          ENCHANT_RARITIES.map((R, k) => '<option value="' + k + '"' + (k === tgt ? ' selected' : '') + '>' + R.name + '</option>').join('') + '</select></label>' +
          '<label class="chk"><input type="checkbox" id="ar-keep"' + (this.modal.autoKeep !== false ? ' checked' : '') + '> Bessere Zwischen-Ergebnisse übernehmen</label></div>' +
          '<button class="btn blue ' + (have ? '' : 'disabled') + '" data-act="autoRoll">AUTO-ROLL STARTEN</button></div>' +
          (have ? '' : '<div class="hint small">Würfel findest du selten beim Angeln – bessere Würfel häufiger in späteren Gebieten.</div>');
      }
      // Chancen
      const ch = enchantChances(diceLuck(S, this.modal.dice));
      body += '<div class="section-title">Chancen mit ' + ITEMS[this.modal.dice].name + '</div><div class="ench-odds">';
      ENCHANT_RARITIES.forEach((R, k) => {
        const n = enchantLines(k), m = Math.pow(ENCHANT_POWER, k);
        body += '<div class="odd er-border-' + k + '"><div class="odd-head">' + this.enchTag(k) + '<span>' + oddsStr(ch[k]) + '</span></div>' +
          '<div class="odd-pick">' + (n === 1 ? '1 zufälliger Bonus' : n + ' zufällige Boni') + ' aus:</div>' +
          ENCHANT_STATS.map(st => '<div class="odd-line"><span>' + st.name + '</span><b>+' + pctRange(st.base * m * 0.8, st.base * m * 1.2) + '</b></div>').join('') + '</div>';
      });
      body += '</div></div></div>';
      return { title: 'Verzauberung', tabs, body };
    },

    // ---------------- PROFIL ----------------
    profile(tab) {
      tab = tab >= 1 && tab <= 3 ? tab : 0;
      const nf = Object.keys(S.friends).length;
      const tabs = ['Profil', 'Titel', 'Spieler suchen', 'Freunde' + (nf ? ' (' + nf + ')' : '')].map((n, k) => '<button class="tab ' + (tab === k ? 'active' : '') + '" data-act="tab" data-t="' + k + '">' + n + '</button>').join('');
      let body = '';
      if (tab === 0) {
        body = this.profileCard({ name: S.playerName || 'Angler', title: S.title, stats: profileStats(S) }, true);
      } else if (tab === 1) {
        const un = TITLES.filter(t => titleUnlocked(S, t)).length;
        body = '<div class="inv-head"><div>Freigeschaltet: <b>' + un + '/' + TITLES.length + '</b></div><div class="sub">Der gewählte Titel schwebt über deinem Angler.</div></div><div class="grid-titles">';
        TITLES.forEach((t, k) => {
          if (k === 0) body += '<div class="ttl-sep">Titel 1–20</div>';
          if (k === 20) body += '<div class="ttl-sep master">Meister-Titel 21–50 · deutlich schwerer</div>';
          if (k === 50) body += '<div class="ttl-sep">Gemeinschafts-Titel · nur online, zählen nicht für „Lebende Legende“</div>';
          const ok = titleUnlocked(S, t), cur = S.title === t.id, v = Math.min(t.goal, t.stat(S));
          body += '<div class="card ttl-card ' + (ok ? '' : 'locked') + (cur ? ' current' : '') + '"><div class="ttl-show">' + (ok ? this.titleHtml(t.id) : '<span class="ttl-locked">' + ICONS.lock + ' ' + t.name + '</span>') + '</div>' +
            '<div class="sub">' + t.desc + '</div><div class="ttl-bonus">' + bonusText(t.bonus) + '</div>' + (ok ? '' : '<div class="bar"><div style="width:' + (v / t.goal * 100) + '%"></div><span>' + fmt(v) + '/' + fmt(t.goal) + '</span></div>') +
            (cur ? '<div class="claimed">Ausgewählt</div>' : '<button class="btn small ' + (ok ? 'blue' : 'grey disabled') + '" data-act="setTitle" data-id="' + t.id + '">Auswählen</button>') + '<span class="ttl-rank">' + (k + 1) + '</span></div>';
        });
        body += '</div>';
      } else if (tab === 2) {
        body = this.searchBody();
      } else body = this.friendsBody();
      return { title: 'Profil', tabs, body };
    },

    // ---------------- ERFOLGE ----------------
    ach() {
      const list = ACHIEVEMENTS.map(a => ({ a, v: a.stat(S), done: achDone(S, a), claimed: !!S.achClaimed[a.id] }))
        .sort((x, y) => (x.claimed - y.claimed) || ((y.done && !y.claimed) - (x.done && !x.claimed)) || (y.v / y.a.goal - x.v / x.a.goal));
      const claimable = list.filter(x => x.done && !x.claimed).length;
      let body = '<div class="inv-head"><div>Erreicht: <b>' + list.filter(x => x.done).length + '/' + list.length + '</b></div><button class="btn gold ' + (claimable ? '' : 'disabled') + '" data-act="claimAllAch">Alle abholen (' + claimable + ')</button></div><div class="list">';
      list.forEach(({ a, v, done, claimed }) => {
        body += '<div class="row ach ' + (claimed ? 'claimed-row' : done ? 'ready' : '') + '"><div class="upg-ic">' + ICONS.trophy + '</div><div class="grow"><div class="name">' + a.name + '</div><div class="sub">' + a.desc + '</div>' +
          '<div class="bar"><div style="width:' + Math.min(100, v / a.goal * 100) + '%"></div><span>' + fmt(Math.min(v, a.goal)) + '/' + fmt(a.goal) + '</span></div></div>' +
          '<div class="reward col"><span><i class="ic">' + ICONS.coin + '</i>' + fmt(a.reward) + '</span>' + (a.items ? this.itemRewardHtml(a.items) : '') + '</div>' +
          (claimed ? '<div class="claimed">✔</div>' : '<button class="btn green small ' + (done ? '' : 'disabled') + '" data-act="claimAch" data-id="' + a.id + '">Abholen</button>') + '</div>';
      });
      body += '</div>';
      return { title: 'Erfolge', body };
    },

    // ---------------- GEBIET FREISCHALTEN ----------------
    area() {
      const n = S.unlockedAreas;
      let body = '<div class="list areas">';
      AREAS.forEach((A, i) => {
        const unlocked = i < n;
        body += '<div class="row area-row theme-' + A.theme + ' ' + (i === S.currentArea ? 'current' : '') + '"><div class="area-thumb theme-' + A.theme + '">' + ICONS['a_' + A.theme] + '<span class="an">' + (i + 1) + '</span></div><div class="grow"><div class="name">' + A.name + '</div>';
        if (unlocked) body += '<div class="sub">Fische ×' + fmt(A.valueMult) + ' Wert · ' + areaDiscovered(S, i) + '/' + AREAS[i].fish.length + ' entdeckt</div></div>' + (i === S.currentArea ? '<div class="claimed">Hier</div>' : '<button class="btn blue small" data-act="area" data-a="' + i + '">Reisen</button>');
        else if (i === n) {
          const u = A.unlock, pf = S.areaCaught[i - 1];
          body += '<div class="req"><span>Coins</span><div class="bar"><div style="width:' + Math.min(100, S.coins / u.coins * 100) + '%"></div><span>' + fmt(S.coins) + '/' + fmt(u.coins) + '</span></div></div>' +
            '<div class="req"><span>Fische in ' + AREAS[i - 1].name + ' gefangen</span><div class="bar"><div style="width:' + Math.min(100, pf / u.fishFromPrev * 100) + '%"></div><span>' + fmt(pf) + '/' + fmt(u.fishFromPrev) + '</span></div></div></div>' +
            '<button class="btn gold ' + (canUnlockArea(S, i) ? '' : 'disabled') + '" data-act="unlock" data-a="' + i + '">Freischalten</button>';
        } else body += '<div class="sub">' + ICONS.lock + ' Erst ' + AREAS[i - 1].name + ' freischalten</div></div>';
        body += '</div>';
      });
      body += '</div><div class="hint">Jedes Gebiet hat eigene, wertvollere Fische, neue Fischer und neue Angeln. Fischer in alten Gebieten arbeiten weiter!</div>';
      return { title: 'Gebiete', body };
    },

    // ---------------- PRESTIGE ----------------
    prestige() {
      const p = S.prestige || 0, C = prestigeCheck(S), R = C.R, B = PRESTIGE_BOOST;
      if (C.max) {
        const bl = [['Fischwert', '+' + Math.round(presM(S) * B.value * 100) + '%'], ['Glück', '+' + Math.round(presM(S) * B.luck * 100) + '%'], ['Tempo', '+' + Math.round(presM(S) * B.speed * 100) + '%'], ['Item-Fund', '+' + Math.round(presM(S) * B.items * 100) + '%']];
        return { title: 'Prestige', body: '<div class="pr-head"><div class="pr-stars">' + ICONS.star + '<b>' + p + '</b></div><div class="grow"><div class="pr-title">Prestige ' + p + ' erreicht!</div><div class="sub">Du hast die höchste Prestige-Stufe erreicht – Glückwunsch, Meister der Welten!</div></div></div>' +
          '<div class="pr-box next"><div class="section-title" style="margin-top:0">Deine dauerhaften Boni</div>' + bl.map(r => '<div class="pr-row"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>').join('') + '</div>' };
      }
      const boost = q => [['Fischwert', '+' + Math.round(q * (1 + 0.1 * psl(S, 'boost')) * B.value * 100) + '%'], ['Glück', '+' + Math.round(q * (1 + 0.1 * psl(S, 'boost')) * B.luck * 100) + '%'], ['Tempo', '+' + Math.round(q * (1 + 0.1 * psl(S, 'boost')) * B.speed * 100) + '%'], ['Item-Fund', '+' + Math.round(q * (1 + 0.1 * psl(S, 'boost')) * B.items * 100) + '%']];
      let body = '<div class="pr-head"><div class="pr-stars">' + ICONS.star + '<b>' + p + '</b></div><div class="grow"><div class="pr-title">Prestige ' + p + '</div><div class="sub">Setze deinen Fortschritt zurück und starte mit dauerhaften Boni neu. Jede Stufe wird teurer – und stärker.</div></div></div>';
      body += '<div class="pr-cols"><div class="pr-box"><div class="section-title" style="margin-top:0">Aktuelle Boni</div>' + boost(p).map(r => '<div class="pr-row"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>').join('') + '</div>' +
        '<div class="pr-box next"><div class="section-title" style="margin-top:0">Nach Prestige ' + (p + 1) + '</div>' + boost(p + 1).map(r => '<div class="pr-row"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>').join('') + '<div class="pr-row"><span>Startkapital</span><b>' + fmt(prestigeStartCoins(p + 1)) + ' Coins</b></div></div></div>';
      const req = (ok, label, cur, need, icon) => '<div class="pr-req ' + (ok ? 'ok' : '') + '"><span class="pr-ic">' + icon + '</span><span class="grow">' + label + '</span>' + (need !== undefined ? '<div class="bar"><div style="width:' + Math.min(100, cur / need * 100) + '%"></div><span>' + fmt(Math.min(cur, need)) + '/' + fmt(need) + '</span></div>' : '') + '<b>' + (ok ? '✔' : '✕') + '</b></div>';
      body += '<div class="section-title">Voraussetzungen</div>' +
        req(S.unlockedAreas >= prestigeArea(p), AREAS[prestigeArea(p) - 1].name + ' freigeschaltet (Gebiet ' + prestigeArea(p) + ')', undefined, undefined, ICONS['a_' + AREAS[prestigeArea(p) - 1].theme]) +
        req(S.coins >= R.coins, 'Coins', S.coins, R.coins, ICONS.coin) +
        Object.keys(R.items).map(id => req((S.items[id] || 0) >= R.items[id], ITEMS[id].name, S.items[id] || 0, R.items[id], '<img src="' + itemIcon(id, 32) + '">')).join('');
      body += '<div class="pr-cols"><div class="pr-box lose"><div class="section-title" style="margin-top:0">Wird zurückgesetzt</div><div class="sub">Coins, Fisch-Inventar, alle Items & Tränke, Fischer & Ausrüstung, normale Upgrades (Auto-Verkauf bleibt), Gebiete (zurück zum Waldteich)</div></div>' +
        '<div class="pr-box keep"><div class="section-title" style="margin-top:0">Bleibt erhalten</div><div class="sub">Index & entdeckte Fische, Sammlungs-Boni, Erfolge & Titel, Statistiken, <b>Verzauberungen der Angeln</b>, Abgrundkristalle & Kristall-Upgrades, <b>Fischer-Stufen & Persönlichkeiten</b>, Prestige-Shop, Freunde, Verein, Aufgaben</div></div></div>';
      body += '<div class="pr-go">' + (C.ok ? '<button class="btn ' + (this.prConfirm ? 'red' : 'gold') + ' big" data-act="doPrestige">' + (this.prConfirm ? 'Wirklich zurücksetzen? Nochmal klicken!' : ICONS.star + ' Prestige ' + (p + 1) + ' durchführen') + '</button>' : '<button class="btn grey big disabled">Voraussetzungen noch nicht erfüllt</button>') + '</div>';
      return { title: 'Prestige', body };
    },

    // ---------------- RANGLISTE ----------------
    leader(tab) {
      tab = tab >= 0 && tab <= 3 ? tab : 0;
      const tabs = ['Verdiente Coins', 'Gefangene Fische', 'Woche: Fänge', 'Woche: Seltenster Fang'].map((n, k) => '<button class="tab ' + (tab === k ? 'active' : '') + (k >= 2 ? ' tab-week' : '') + '" data-act="tab" data-t="' + k + '">' + n + '</button>').join('');
      if (!Online.enabled) return { title: 'Rangliste', tabs, body: this.onlineSetupHtml() };
      if (tab >= 2) return { title: 'Rangliste', tabs, body: this.weekBoard(tab === 2 ? 'c' : 'b') };
      const field = tab === 1 ? 'totalCaught' : 'coinsEarned';
      const L = this.lbCache && this.lbCache.field === field ? this.lbCache : null;
      if (!L || Date.now() - L.t > 30000) { if (!this.lbLoading) { this.lbLoading = true; Online.top(field).then(list => { this.lbCache = { field, list, t: Date.now() }; }).catch(e => { this.lbCache = { field, list: [], err: e.message, t: Date.now() }; }).finally(() => { this.lbLoading = false; if (this.modal && this.modal.type === 'leader') this.renderModal(true); }); } }
      let body = '<div class="inv-head"><div>Online-Rangliste · Status: <b>' + Online.status + '</b></div><div class="sub">Aktualisiert alle 30 Sek.</div></div>';
      if (!L) return { title: 'Rangliste', tabs, body: body + '<div class="empty">Lade…</div>' };
      if (L.err) return { title: 'Rangliste', tabs, body: body + '<div class="empty">Fehler: ' + esc(L.err) + '</div>' };
      body += '<div class="list">' + L.list.map((p, k) => '<div class="row lb-row ' + (p.id === S.playerId ? 'me' : '') + (S.friends[p.id] ? ' friend' : '') + '"><div class="lb-rank">' + (k + 1) + '</div><img class="lb-av" src="' + charIcon(lookFromApp(p.look), 60) + '"><div class="grow"><div class="name">' + esc(p.name) + (p.prestige ? ' <span class="pr-tag">★' + p.prestige + '</span>' : '') + ' ' + Social.crewBadge(p.crew) + (S.friends[p.id] ? ' <span class="fr-tag">Freund</span>' : '') + '</div>' + this.titleHtml(p.title) + '</div>' +
        '<div class="lb-val">' + fmt(p[field] || 0) + '<span class="sub">' + (field === 'coinsEarned' ? ' Coins' : ' Fische') + '</span></div>' +
        (p.id === S.playerId ? '' : this.friendBtn(p) + '<button class="btn small blue" data-act="viewPlayer" data-id="' + esc(p.id) + '">Ansehen</button>') + '</div>').join('') + '</div>';
      return { title: 'Rangliste', tabs, body };
    },

    // ---------------- WOCHEN-EVENT ----------------
    event() {
      if (!Online.enabled) return { title: 'Wochen-Event', body: this.onlineSetupHtml() };
      socialRoll(S);
      const E = Online.ev;
      if (!E) return { title: 'Wochen-Event', body: (Online.socialErr ? this.rulesHint() : '<div class="empty">Lade Event…</div>') };
      const block = (X, w, mine) => {
        const done = X.goals.filter(g => g.total >= g.target).length;
        let h = '<div class="ev-card"><div class="ev-top"><div class="ev-ic">' + ICONS.globe + '</div><div class="grow"><div class="ev-name">Wochen-Event · ' + done + '/' + X.goals.length + ' Ziele</div><div class="sub">5 gemeinsame Ziele gleichzeitig. Jedes Ziel wächst mit seinen Teilnehmern (mind. ' + EVENT_MIN_PLAYERS + '). Für Belohnungen brauchst du pro Ziel mind. 1% Eigenanteil.</div></div>' +
          '<div class="ev-time">' + (w === 'cur' ? ICONS.clock + fmtDur(weekEndsIn()) : 'Letzte Woche') + '</div></div>' +
          '<div class="ev-info"><span>' + ICONS.users + '<b>' + X.players + '</b> Teilnehmer insgesamt</span></div><div class="ev-goals">';
        X.goals.forEach(G => {
          const T = G.type, pc = Math.min(1, G.total / G.target), my = mine[T.id] || 0, minN = Math.ceil(T.per * EVENT_MIN_SHARE);
          h += '<div class="ev-goal' + (pc >= 1 ? ' full' : '') + '"><div class="eg-head"><b>' + T.name + '</b><span class="sub">' + T.desc + '</span><span class="eg-my">Du: <b>' + fmt(my) + '</b>' + (my < minN ? ' <span class="warn">(mind. ' + fmt(minN) + ')</span>' : '') + ' · ' + G.players + ' dabei</span></div>' +
            '<div class="ev-bar sm"><div class="ev-fill" style="width:' + (pc * 100) + '%"></div>' + EVENT_TIERS.map(t => '<i class="ev-mark' + (pc >= t ? ' ok' : '') + '" style="left:' + (t * 100) + '%"></i>').join('') + '<span>' + fmt(G.total) + ' / ' + fmt(G.target) + ' ' + T.unit + ' · ' + Math.floor(pc * 100) + '%</span></div><div class="eg-tiers">' +
            EVENT_TIERS.map((t, k) => { const r = eventReward(S, k), dn = evClaimedArr(S, X.wid, T.id)[k], can = canClaimEvent(S, X.wid, G, k, my), reached = G.total >= G.target * t;
              return '<div class="eg-tier' + (reached ? ' reached' : '') + (dn ? ' done' : '') + '"><b>' + Math.round(t * 100) + '%</b><span><i class="ic">' + ICONS.coin + '</i>' + fmt(r.coins) + '</span>' + this.itemRewardHtml(r.items) +
                (dn ? '<span class="claimed">✔</span>' : '<button class="btn tiny ' + (can ? 'green' : 'grey disabled') + '" data-act="claimEvent" data-w="' + w + '" data-g="' + T.id + '" data-k="' + k + '">' + (reached ? 'Abholen' : '–') + '</button>') + '</div>'; }).join('') + '</div></div>';
        });
        h += '</div>';
        const top = {}; X.goals.forEach(G => G.list.forEach(p => { top[p.id] = top[p.id] || { name: p.name, s: 0 }; top[p.id].s += p.n / G.type.per; }));
        const tl = Object.entries(top).map(([id, v]) => ({ id, name: v.name, s: v.s })).sort((a, b) => b.s - a.s).slice(0, 10);
        if (tl.length) h += '<div class="section-title">Top-Beiträge (alle Ziele)</div><div class="ev-top-list">' + tl.map((p, k) => '<div class="ev-row' + (p.id === S.playerId ? ' me' : '') + '"><b>' + (k + 1) + '.</b><span class="grow">' + esc(p.name) + '</span><b>' + Math.round(p.s * 100) + '%</b></div>').join('') + '</div>';
        return h + '</div>';
      };
      let body = block(E.cur, 'cur', S.ev.n);
      const pm = S.evHist[E.prev.wid];
      if (pm && E.prev.goals.some(G => EVENT_TIERS.some((t, k) => canClaimEvent(S, E.prev.wid, G, k, pm[G.type.id] || 0)))) body += '<div class="section-title">Noch offene Belohnungen der letzten Woche</div>' + block(E.prev, 'prev', pm);
      if (Online.socialErr) body += this.rulesHint();
      return { title: 'Wochen-Event', body };
    },

    // ---------------- EINSTELLUNGEN ----------------
    settings() {
      const tg = (k, label) => '<div class="row"><div class="grow name">' + label + '</div><button class="btn small ' + (S.settings[k] ? 'green' : 'grey') + '" data-act="set" data-k="' + k + '">' + (S.settings[k] ? 'An' : 'Aus') + '</button></div>';
      let body = '<div class="list">' +
        '<div class="row"><div class="grow name">Spielername</div><input id="inp-name" maxlength="16" value="' + esc(S.playerName) + '" placeholder="Dein Name"></div>' +
        tg('music', 'Musik') +
        '<div class="row"><div class="grow name">Musik-Lautstärke</div><input type="range" class="vol" data-k="musicVol" min="0" max="100" value="' + Math.round((S.settings.musicVol ?? 0.5) * 100) + '"></div>' +
        tg('sound', 'Soundeffekte') +
        '<div class="row"><div class="grow name">Fang-Sound der Fischer</div><input type="range" class="vol" data-k="fisherVol" min="0" max="100" value="' + Math.round((S.settings.fisherVol ?? 0.4) * 100) + '"></div>' +
        '<div class="row"><div class="grow name">Effekt-Lautstärke</div><input type="range" class="vol" data-k="sfxVol" min="0" max="100" value="' + Math.round((S.settings.sfxVol ?? 0.8) * 100) + '"></div>' +
        '<div class="row"><div class="grow"><div class="name">Fang-Animation ab Rarität</div><div class="sub">Darunter gibt es weder Animation noch Meldung. Unter Legendary nur bei eigenen Fängen. Bei „Aus“ kommt ab Secret nur eine kurze Meldung.</div></div><select id="sel-anim">' +
          RARITIES.map((r, k) => '<option value="' + k + '"' + (S.settings.animFrom === k ? ' selected' : '') + '>ab ' + r.name + '</option>').join('') +
          '<option value="99"' + (S.settings.animFrom >= 99 ? ' selected' : '') + '>Aus</option></select></div>' +
        tg('shake', 'Bildschirm-Wackeln') +
        '<div class="row"><div class="grow"><div class="name">Benachrichtigungen oben in der Mitte</div><div class="sub">Meldungen zu Erfolgen, Aufgaben, Funden, Weltboss, Updates usw. Belohnungen musst du weiterhin selbst abholen (oder mit Auto-Abholen).</div></div><button class="btn small ' + (S.settings.toasts !== false ? 'green' : 'grey') + '" data-act="set" data-k="toasts">' + (S.settings.toasts !== false ? 'An' : 'Aus') + '</button></div>' +
        '<div class="row"><div class="grow"><div class="name">Potato-Modus</div><div class="sub">Für schwächere PCs: schaltet Fang-Effekte (fliegende Fische, Spritzer, Partikel, Kosmetik-Effekte), Verzauberungs-Auren, Leuchten/Schatten, Bildschirm-Blitze & Wackeln, Wetter-Optik und alle Menü-Animationen ab, begrenzt auf 30 Bilder/Sek. und rendert auf großen Monitoren in geringerer Auflösung. Alle Boni bleiben gleich.</div></div><button class="btn small ' + (S.settings.potato ? 'green' : 'grey') + '" data-act="set" data-k="potato">' + (S.settings.potato ? 'An' : 'Aus') + '</button></div>' +
        '<div class="row"><div class="grow"><div class="name">Bildrate begrenzen</div><div class="sub">Weniger Bilder pro Sekunde = deutlich weniger Last, vor allem auf großen oder 144-Hz-Monitoren. Im Potato-Modus immer 30.</div></div>' + [30, 60, 999].map(v => '<button class="btn small ' + (((S.settings.fps || 60) === v) ? 'green' : 'grey') + '" data-act="setFps" data-v="' + v + '">' + (v === 999 ? 'Max' : v) + '</button>').join(' ') + '</div>' +
        '<div class="row"><div class="grow"><div class="name">Bildschirm-Blitze</div><div class="sub">Das kurze Aufleuchten des Bildschirms bei seltenen Fängen, Explosionen, Bossen usw. Im Potato-Modus immer aus.</div></div><button class="btn small ' + (S.settings.flash !== false ? 'green' : 'grey') + '" data-act="setFlash">' + (S.settings.flash !== false ? 'An' : 'Aus') + '</button></div>' +
        '<div class="row"><div class="grow"><div class="name">Wetter- & Tageszeit-Effekte</div><div class="sub">Regen, Schnee, Nebel, Wolken, Sonnenstrahlen, Nacht-Tönung, Sterne. Die Wetter-Boni gelten auch, wenn die Effekte aus sind.</div></div><button class="btn small ' + (S.settings.weatherFx !== false ? 'green' : 'grey') + '" data-act="set" data-k="weatherFx">' + (S.settings.weatherFx !== false ? 'An' : 'Aus') + '</button></div>' +
        '<div class="row"><div class="grow name">Vollbild (F11)</div><button class="btn small blue" data-act="fullscreen">Umschalten</button></div></div>' +
        Upd.gfxHtml() + Upd.html() +
        '<div class="section"><div class="section-title">Spielstand</div><div class="hint">Wird automatisch alle 10 Sekunden gespeichert. Mit Export/Import kannst du ihn auf einen anderen PC mitnehmen.</div>' +
        '<textarea id="save-code" placeholder="Hier erscheint der Export-Code bzw. Code zum Importieren einfügen"></textarea>' +
        '<div class="btnrow"><button class="btn blue" data-act="export">Exportieren</button><button class="btn green" data-act="import">Importieren</button>' +
        '<button class="btn red" data-act="reset">' + (this.resetStep ? 'Wirklich ALLES löschen?' : 'Spielstand zurücksetzen') + '</button></div></div>' +
        '<div class="section admin-sec"><div class="section-title">Admin: Globaler Reset</div><div class="hint warn-box">Setzt <b>alles für ALLE Spieler</b> zurück: Ranglisten, Wochen-Events, Wochen-Ranglisten, Vereine, Handel, Duelle, Weltboss, Welt-Feed – und jeder Spieler startet beim nächsten Online-Kontakt mit einem neuen Spielstand. Nicht rückgängig zu machen! Braucht das Admin-Passwort aus den Firebase-Regeln.</div>' +
        '<div class="btnrow"><input id="inp-admin" class="keepf" type="password" placeholder="Admin-Passwort" autocomplete="off">' +
        '<button class="btn red" data-act="adminReset">' + (this.adminStep ? 'WIRKLICH ALLES FÜR ALLE LÖSCHEN?' : 'Alles zurücksetzen (alle Spieler)') + '</button></div>' + (this.adminMsg ? '<div class="sub admin-msg">' + esc(this.adminMsg) + '</div>' : '') + '</div>' +
        '<div class="hint small">Angel Tycoon v3.9.1 · Leertaste = Angeln · Esc = Menü schließen</div>';
      return { title: 'Einstellungen', body };
    },
  },

  // ---------- Live-Fangliste (letzte 15 Sekunden) ----------
  recent: {},
  recentAdd(key, name, icon, color, n, prio) {
    const box = document.getElementById('recent'); if (!box) return;
    let e = this.recent[key];
    if (!e) {
      const el = document.createElement('div'); el.className = 'rc-row in';
      el.innerHTML = '<img src="' + icon + '"><span class="rc-name" style="color:' + color + '">' + name + '</span><b class="rc-n"></b>';
      el.style.order = String(-prio);
      box.appendChild(el);
      e = this.recent[key] = { el, hits: [], total: 0, prio, shown: 0 };
      setTimeout(() => el.classList.remove('in'), 400);
    }
    e.hits.push({ t: performance.now(), n }); e.total += n;
    this.recentShow(e, 'up');
  },
  // Zähler-Update gesammelt einmal pro Bild statt bei jedem Fang (vorher erzwang jeder Fang ein komplettes Neu-Layout der Seite)
  recentShow(e, dir) {
    if (e.shown === e.total) return;
    e.dir = dir; (this._rcDirty || (this._rcDirty = new Set())).add(e);
    if (this._rcRaf) return;
    this._rcRaf = requestAnimationFrame(() => {
      this._rcRaf = 0; const list = [...this._rcDirty]; this._rcDirty.clear();
      list.forEach(e => { const nEl = e.el.querySelector('.rc-n'); e.shown = e.total; nEl.textContent = '×' + fmt(e.total); nEl.classList.remove('up', 'down'); });
      if (potato()) return;
      requestAnimationFrame(() => list.forEach(e => e.el.querySelector('.rc-n').classList.add(e.dir)));
    });
  },
  recentTick() {
    const now = performance.now();
    Object.keys(this.recent).forEach(k => {
      const e = this.recent[k];
      let changed = false;
      while (e.hits.length && now - e.hits[0].t > 15000) { e.total -= e.hits.shift().n; changed = true; }
      if (e.total <= 0) { e.el.classList.add('out'); const el = e.el; setTimeout(() => el.remove(), 450); delete this.recent[k]; return; }
      if (changed) this.recentShow(e, 'down');
    });

  },

  // ---------- Profil / Titel / Suche ----------
  titleHtml(id) {
    const t = titleById(id), st = t.style;
    const inner = st.wave ? t.name.split('').map((ch, k) => '<i style="animation-delay:' + (k * 0.07).toFixed(2) + 's">' + (ch === ' ' ? '&nbsp;' : esc(ch)) + '</i>').join('') : esc(t.name);
    return '<span class="ttl ttl-' + t.id + (st.wave ? ' wave' : '') + '">' + inner + '</span>';
  },
  profileCard(p, own) {
    const st = p.stats || {};
    const rows = [['Gefangene Fische', fmt(st.totalCaught)], ['Verdiente Coins', fmt(st.coinsEarned)], ['Spielzeit', fmtTime(st.playTime || 0)],
      ['Entdeckte Arten', (st.species || 0) + '/' + Object.keys(FISH).length], ['Gebiete', (st.unlockedAreas || 1) + '/' + AREAS.length], ['Fischer', (st.hired || 0) + '/' + AREAS.length * 6],
      ['Golden-Fische', fmt(st.golden)], ['Regenbogen-Fische', fmt(st.rainbow)], ['Secret / Exotisch', fmt(st.secret) + ' / ' + fmt(st.exotic)],
      ['Prestige', fmt(own ? (S.prestige || 0) : p.prestige || 0)], ['Angler-Level', fmt(own ? anglerLevel(S) : p.level || 0)], ['Perfekte Fänge', fmt(st.perfect)], ['Likes', fmt(own ? S.stats.likes : st.likes || 0)], ['Duell-Siege', fmt(own ? S.stats.duelsWon : st.duelsWon || 0)], ['Erfolge', (st.achievements || 0) + '/' + ACHIEVEMENTS.length], ['Beste Verzauberung', st.bestEnchant >= 0 ? this.enchTag(st.bestEnchant) : '–']];
    return '<div class="prof"><div class="prof-head"><img class="prof-avatar" src="' + charIcon(own ? getPlayerLook() : lookFromApp(p.look), 140) + '"><div class="grow">' +
      (own ? '<input id="inp-name" maxlength="16" value="' + esc(S.playerName) + '" placeholder="Dein Name">' : '<div class="name big">' + esc(p.name) + '</div>') +
      '<div class="prof-title">' + this.titleHtml(p.title) + ' ' + Social.crewBadge(own ? S.crew : p.crew, true) + '</div>' + (own ? '<div class="sub">ID: ' + esc(S.playerId) + ' · Online: <b class="' + (Online.status === 'online' ? 'on-ok' : 'on-bad') + '">' + Online.status + '</b>' + (Online.lastError ? '<div class="on-err">' + esc(Online.lastError) + '</div>' : '') + (Online.status !== 'online' ? ' <button class="btn small blue" data-act="reconnect">Erneut verbinden</button>' : '') + '</div>' : '<div class="sub">Zuletzt online: ' + (p.updated ? new Date(p.updated).toLocaleString('de-DE') : '?') + '</div>') +
      '</div>' + (own ? '<div class="prof-btns"><button class="btn gold" data-act="tab" data-t="1">Titel wählen</button><button class="btn blue" data-act="openCreator">Aussehen ändern</button></div>' : '<div class="prof-btns"><button class="btn green big" data-act="visit" data-id="' + esc(p.id) + '">Welt besuchen</button><button class="btn gold" data-act="s_trade" data-id="' + esc(p.id) + '">' + ICONS.trade + ' Handeln</button><button class="btn red" data-act="s_duel" data-id="' + esc(p.id) + '">' + ICONS.swords + ' Duell</button></div>') + '</div>' +
      (function () { const tr = own ? (S.trophies || []).filter(Boolean) : (p.trophies || []); return tr.length ? '<div class="section-title" style="margin-top:0.6rem">Aquarium</div><div class="aq-mini">' + tr.map(k => { const pk = parseKey(k); return pk.f ? '<img title="' + pk.f.name + '" src="' + fishIcon(pk.f, 48, false, pk.v) + '">' : ''; }).join('') + '</div>' : ''; })() +
      '<div class="section-title" style="margin-top:0.9rem">Vitrine – seltenste Fänge</div><div class="showcase">' +
      [0, 1, 2, 3, 4].map(k => { const sc = (st.showcase || [])[k]; const f = sc && FISH[sc.id];
        if (!f) return '<div class="sc-card empty"><span class="sub">Leerer Platz</span></div>';
        return '<div class="sc-card r-border-' + RARITIES[f.r].id + (sc.v ? ' var-' + sc.v : '') + '"><span class="sc-rank">#' + (k + 1) + '</span><img src="' + fishIcon(f, 80, false, sc.v) + '"><div class="name">' + f.name + '</div><div>' + this.rarityTag(f.r) + (sc.v ? ' ' + this.variantTag(sc.v) : '') + '</div><div class="sc-odds">' + oneIn(fishBaseChance(f, sc.v)) + '</div></div>'; }).join('') + '</div>' +
      (own ? '<div class="hint">Aktiver Titel-Bonus: <b>' + (bonusText(titleById(S.title).bonus) || 'keiner') + '</b></div>' : '') +
      '<div class="prof-stats">' + rows.map(r => '<div class="ps"><span class="sub">' + r[0] + '</span><b>' + r[1] + '</b></div>').join('') + '</div></div>';
  },
  onlineSetupHtml() {
    return '<div class="hint big">Für Spielersuche und Rangliste braucht das Spiel eine Online-Datenbank (Firebase Realtime Database). Trage hier einmal die Adresse ein – alle Spieler mit derselben Adresse sehen sich gegenseitig.</div>' +
      '<div class="row"><div class="grow name">Datenbank-URL</div><input id="inp-db" placeholder="https://dein-projekt-default-rtdb.europe-west1.firebasedatabase.app" value="' + esc(S.settings.dbUrl || '') + '"><button class="btn green small" data-act="saveDb">Speichern</button></div>' +
      '<div class="hint small">Firebase Konsole → Projekt → Realtime Database → Datenbank erstellen → URL kopieren. Regeln siehe online.js.</div>';
  },
  friendBtn(p, big) {
    if (!p || !p.id || p.id === S.playerId) return '';
    return S.friends[p.id] ? '<button class="btn small grey" data-act="removeFriend" data-id="' + esc(p.id) + '" title="Freund entfernen">' + (big ? 'Freund entfernen' : '✕ Freund') + '</button>'
      : '<button class="btn small green" data-act="addFriend" data-id="' + esc(p.id) + '" data-name="' + esc(p.name || '') + '">' + ICONS.userplus + (big ? ' Als Freund hinzufügen' : ' Freund') + '</button>';
  },
  rulesHint() {
    return '<div class="hint warn-box"><b>Online-Funktion nicht verfügbar:</b> ' + esc(Online.socialErr || '') + '<br>Für Events, Wochen-Rangliste und Welt-Feed müssen die Firebase-Regeln einmal erweitert werden ' +
      '(Firebase Konsole → Realtime Database → Regeln → die drei neuen Zeilen „at_events“, „at_season“, „at_feed“ ergänzen → Veröffentlichen. Bestehende Regeln, z. B. vom Coin Clicker, unbedingt drin lassen):<pre class="rules">' + esc(ONLINE_RULES) + '</pre></div>';
  },
  friendsBody() {
    if (!Online.enabled) return this.onlineSetupHtml();
    const ids = Object.keys(S.friends);
    if (!ids.length) return '<div class="empty big">Noch keine Freunde.<br><span class="sub">Suche Spieler unter „Spieler suchen“ oder in der Rangliste und klicke auf „Freund“.</span></div>';
    const C = this.friendCache;
    if (!C || Date.now() - C.t > 30000) {
      if (!this.friendLoading) { this.friendLoading = true;
        Promise.all(ids.map(id => Online.get(id).catch(() => null))).then(list => { this.friendCache = { list: list.map((p, k) => p || { id: ids[k], name: S.friends[ids[k]].name, missing: true }), t: Date.now() }; })
          .finally(() => { this.friendLoading = false; if (this.modal && this.modal.type === 'profile') this.renderModal(true); }); }
      if (!C) return '<div class="empty">Lade Freunde…</div>';
    }
    const me = profileStats(S);
    const cmp = (label, a, b, f) => { const cls = a > b ? 'win' : a < b ? 'lose' : ''; return '<div class="fr-cmp ' + cls + '"><span class="sub">' + label + '</span><b>' + (f ? f(a) : fmt(a)) + '</b><span class="vs">du: ' + (f ? f(b) : fmt(b)) + '</span></div>'; };
    let body = '<div class="inv-head"><div><b>' + ids.length + '</b> Freund' + (ids.length > 1 ? 'e' : '') + '</div><button class="btn small blue" data-act="friendsReload">Aktualisieren</button></div><div class="list">';
    C.list.sort((a, b) => ((b.updated || 0) - (a.updated || 0))).forEach(p => {
      if (p.missing) { body += '<div class="row fr-row"><div class="grow"><div class="name">' + esc(p.name) + '</div><div class="sub">Nicht gefunden</div></div><button class="btn small grey" data-act="removeFriend" data-id="' + esc(p.id) + '">Entfernen</button></div>'; return; }
      S.friends[p.id].name = p.name;
      const st = p.stats || {}, ago = (Date.now() - (p.updated || 0)) / 1000, on = ago < 180;
      const sc = (st.showcase || [])[0], f = sc && FISH[sc.id];
      body += '<div class="row fr-row"><img class="lb-av" src="' + charIcon(lookFromApp(p.look), 70) + '"><div class="fr-main"><div class="name">' + esc(p.name) + (p.prestige ? ' <span class="pr-tag">★' + p.prestige + '</span>' : '') + ' ' + Social.crewBadge(p.crew) + ' <span class="fr-on ' + (on ? 'on' : '') + '">' + (on ? '● online' : 'zuletzt vor ' + fmtDur(ago)) + '</span></div>' + this.titleHtml(p.title) +
        (f ? '<div class="fr-best"><img src="' + fishIcon(f, 36, false, sc.v) + '"><span style="color:' + RARITIES[f.r].color + '">' + (sc.v ? VARIANTS[sc.v].name + ' ' : '') + f.name + '</span></div>' : '') + '</div>' +
        '<div class="fr-cmps">' + cmp('Coins verdient', st.coinsEarned || 0, me.coinsEarned) + cmp('Fische', st.totalCaught || 0, me.totalCaught) + cmp('Arten', st.species || 0, me.species) + cmp('Gebiete', st.unlockedAreas || 1, me.unlockedAreas) + '</div>' +
        '<div class="fr-btns"><button class="btn small gold" data-act="s_trade" data-id="' + esc(p.id) + '" title="Handeln">' + ICONS.trade + '</button><button class="btn small red" data-act="s_duel" data-id="' + esc(p.id) + '" title="Duell">' + ICONS.swords + '</button><button class="btn small blue" data-act="viewPlayer" data-id="' + esc(p.id) + '">Profil</button><button class="btn small green" data-act="visit" data-id="' + esc(p.id) + '">Besuchen</button><button class="btn small grey" data-act="removeFriend" data-id="' + esc(p.id) + '">✕</button></div></div>';
    });
    return body + '</div>';
  },
  weekBoard(field) {
    const wid = weekId(), key = 'w' + field;
    const L = this.wkCache && this.wkCache.wid === wid ? this.wkCache : null;
    if (!L || Date.now() - L.t > 30000) { if (!this.wkLoading) { this.wkLoading = true; Online.season(wid).then(list => { this.wkCache = { wid, list, t: Date.now() }; }).catch(e => { this.wkCache = { wid, list: [], err: e.message, t: Date.now() }; }).finally(() => { this.wkLoading = false; if (this.modal && this.modal.type === 'leader') this.renderModal(true); }); } }
    socialRoll(S);
    let body = '<div class="wk-head"><div class="wk-ic">' + ICONS.calendar + '</div><div class="grow"><div class="name">Wochen-Rangliste · ' + (field === 'c' ? 'Meiste Fänge' : 'Seltenster Fang') + '</div><div class="sub">Startet jeden Montag neu. Neue Woche in <b>' + fmtDur(weekEndsIn()) + '</b>. ' +
      (field === 'b' ? 'Gewertet wird die Grundchance deines seltensten Fangs dieser Woche (Golden/Regenbogen zählen mit).' : 'Alle Fänge zählen – auch die deiner Fischer und offline.') + '</div></div>' +
      '<div class="wk-rew">' + SEASON_REWARDS.map(r => { const x = seasonReward(S, r.rank); return '<div><b>' + r.name + '</b><span><i class="ic">' + ICONS.coin + '</i>' + fmt(x.coins) + '</span>' + this.itemRewardHtml(x.items) + '</div>'; }).join('') + '</div></div>';
    if (!L) return body + '<div class="empty">Lade…</div>';
    if (L.err) return body + this.rulesHint();
    const list = L.list.filter(p => p.id !== S.playerId).concat([{ id: S.playerId, name: S.playerName || 'Angler', title: S.title, look: S.appearance, c: S.season.c, b: S.season.b, bf: S.season.bf, bv: S.season.bv }]).filter(p => p[field] > 0)
      .sort((a, b) => b[field] - a[field]);
    if (!list.length) return body + '<div class="empty">Diese Woche hat noch niemand gefangen.</div>';
    body += '<div class="list">' + list.slice(0, 50).map((p, k) => {
      const f = FISH[p.bf], val = field === 'c' ? fmt(p.c) + '<span class="sub"> Fische</span>' : (f ? '<img class="wk-fish" src="' + fishIcon(f, 36, false, p.bv) + '"><span style="color:' + RARITIES[f.r].color + '">' + (p.bv ? VARIANTS[p.bv].name + ' ' : '') + f.name + '</span><span class="sub"> 1/' + fmt(p.b) + '</span>' : '–');
      const medal = k < 3 ? ' medal m' + (k + 1) : k < 10 ? ' top10' : '';
      return '<div class="row lb-row' + (p.id === S.playerId ? ' me' : '') + (S.friends[p.id] ? ' friend' : '') + '"><div class="lb-rank' + medal + '">' + (k + 1) + '</div><img class="lb-av" src="' + charIcon(lookFromApp(p.look), 60) + '"><div class="grow"><div class="name">' + esc(p.name) + (p.prestige ? ' <span class="pr-tag">★' + p.prestige + '</span>' : '') + ' ' + Social.crewBadge(p.crew) + (S.friends[p.id] ? ' <span class="fr-tag">Freund</span>' : '') + '</div>' + this.titleHtml(p.title) + '</div><div class="lb-val">' + val + '</div>' +
        (p.id === S.playerId ? '' : this.friendBtn(p) + '<button class="btn small blue" data-act="viewPlayer" data-id="' + esc(p.id) + '">Ansehen</button>') + '</div>';
    }).join('') + '</div>';
    const myRank = list.findIndex(p => p.id === S.playerId);
    if (myRank >= 50) body += '<div class="hint">Dein Platz: <b>' + (myRank + 1) + '</b></div>';
    return body;
  },
  renderWorldFeed() {
    const box = document.getElementById('gfeed'); if (!box) return;
    let h = '';
    if (!Online.enabled) h = '<div class="gf-empty">Online nicht eingerichtet</div>';
    else if (!Online.feed.length) h = '<div class="gf-empty">' + (Online.socialErr ? 'Welt-Feed nicht verfügbar (Firebase-Regeln?)' : 'Noch keine seltenen Fänge…<br>Hier erscheinen Fänge aller Spieler ab Secret.') + '</div>';
    else h = Online.feed.map(e => { const f = FISH[e.f], c = e.v === 2 ? '#ff9ae8' : e.v === 1 ? '#ffd23a' : e.r === 6 ? '#c9a8ff' : RARITIES[f.r].color;
      return '<div class="gf-row' + (e.id === S.playerId ? ' me' : '') + '" data-act="viewPlayer" data-id="' + esc(e.id) + '"><img src="' + fishIcon(f, 34, false, e.v) + '"><div class="gf-txt"><div><b class="gf-name">' + esc(e.name) + '</b><span class="gf-ago">' + this.ago(e.t) + '</span></div><div style="color:' + c + '">' + (e.v ? VARIANTS[e.v].name + ' ' : '') + f.name + ' <span class="gf-r">1/' + fmt(e.s) + '</span></div></div></div>'; }).join('');
    if (h !== this._gfHtml) { box.innerHTML = h; this._gfHtml = h; }
  },
  ago(t) { const s = Math.max(0, (Date.now() - t) / 1000); return s < 60 ? 'gerade' : s < 3600 ? Math.floor(s / 60) + ' Min.' : s < 86400 ? Math.floor(s / 3600) + ' Std.' : Math.floor(s / 86400) + ' T.'; },
  worldToast(e) {
    const f = FISH[e.f]; if (!f) return;
    this.toast(fishIcon(f, 48, false, e.v), 'Welt: ' + esc(e.name) + ' fing', (e.v ? VARIANTS[e.v].name + ' ' : '') + f.name + ' (' + RARITIES[f.r].name + ', 1/' + fmt(e.s) + ')', RARITIES[f.r].color);
  },
  seasonReport(res, n) {
    res.forEach((x, k) => setTimeout(() => { Sfx.play('legendary'); this.toast(ICONS.calendar, 'Wochen-Rangliste: ' + x.r.name + '!', x.cat + ' · Platz ' + x.rank + ' von ' + n + ' · +' + fmt(x.r.coins) + ' Coins + Items', '#ffd23a'); }, 1500 + k * 3500));
  },
  eventClaimable() {
    const E = Online.enabled && Online.ev; if (!E) return false;
    const chk = (X, mine) => mine && X.goals.some(G => EVENT_TIERS.some((t, k) => canClaimEvent(S, X.wid, G, k, mine[G.type.id] || 0)));
    return chk(E.cur, S.ev.n) || chk(E.prev, S.evHist[E.prev.wid]);
  },
  renderEventBar() {
    const el = document.getElementById('event-bar'); if (!el) return;
    const E = Online.enabled && Online.ev && Online.ev.cur;
    if (!E || VISIT) { if (el.style.display !== 'none') el.style.display = 'none'; return; }
    const pc = E.goals.reduce((t, G) => t + Math.min(1, G.total / G.target), 0) / E.goals.length, nd = E.goals.filter(G => G.total >= G.target).length;
    const can = this.eventClaimable();
    const k = Math.floor(pc * 100) + '|' + nd + '|' + can + '|' + Math.floor(weekEndsIn() / 3600);
    if (k === this._evKey) return; this._evKey = k;
    el.style.display = '';
    document.getElementById('ev-val').textContent = Math.floor(pc * 100) + '%';
    document.getElementById('ev-sub').textContent = 'Event · ' + nd + '/5 Ziele · ' + fmtDur(weekEndsIn());
    document.getElementById('ev-fill').style.width = (pc * 100) + '%';
    document.getElementById('badge-event').style.display = can ? '' : 'none';
  },
  searchBody() {
    if (!Online.enabled) return this.onlineSetupHtml();
    const R = this.searchRes;
    let body = '<div class="search-row"><input id="inp-search" placeholder="Spielername suchen…" value="' + esc(this.searchQ || '') + '"><button class="btn blue" data-act="doSearch">Suchen</button></div>' +
      '<div class="sub">Status: <b>' + Online.status + '</b>' + (Online.lastError ? ' – ' + esc(Online.lastError) : '') + ' · Leer suchen zeigt alle Spieler</div>';
    if (this.viewP) {
      body += '<div class="btnrow"><button class="btn small grey" data-act="backSearch">← Zurück zur Liste</button>' + this.friendBtn(this.viewP, true) + '</div>' + this.profileCard(this.viewP, false);
    } else if (R === 'loading') body += '<div class="empty">Suche…</div>';
    else if (R && R.err) body += '<div class="empty">Fehler: ' + esc(R.err) + '</div>';
    else if (R) {
      body += R.length ? '<div class="list">' + R.map(p => '<div class="row lb-row"><img class="lb-av" src="' + charIcon(lookFromApp(p.look), 60) + '"><div class="grow"><div class="name">' + esc(p.name) + '</div>' + this.titleHtml(p.title) + '</div><div class="sub">' + fmt(p.coinsEarned || 0) + ' Coins</div>' +
        this.friendBtn(p) + '<button class="btn small blue" data-act="viewPlayer" data-id="' + esc(p.id) + '">Profil</button><button class="btn small green" data-act="visit" data-id="' + esc(p.id) + '">Besuchen</button></div>').join('') + '</div>' : '<div class="empty">Keine Spieler gefunden.</div>';
    }
    return body;
  },
  renderProfileCard() {
    const html = '<img src="' + charIcon(getPlayerLook(), 80) + '"><div class="pc-info"><div class="pc-name">' + esc(S.playerName || 'Angler') + (S.prestige ? ' <span class="pr-tag">★' + S.prestige + '</span>' : '') + '</div>' + this.titleHtml(S.title) + '</div>';
    if (html !== this._pcHtml) { document.getElementById('profile-card').innerHTML = html; this._pcHtml = html; }
  },
  injectTitleCss() {
    let css = '';
    TITLES.forEach(t => {
      const st = t.style, main = st.grad ? st.grad[1] : st.color || '#fff', anims = [];
      let fill;
      if (st.rainbow) fill = 'background:linear-gradient(90deg,#ff6a8a,#ffd23a,#6aff8a,#5ac8ff,#c86aff,#ff6a8a);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;';
      else if (st.grad || st.shine) { const g = st.grad || [main, '#ffffff', main]; fill = 'background:linear-gradient(110deg,' + g[2] + ' 0%,' + g[1] + ' 35%,' + (st.shine ? '#ffffff' : g[0]) + ' 50%,' + g[1] + ' 65%,' + g[2] + ' 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;'; }
      else fill = 'color:' + main + ';';
      if (st.rainbow || st.shine) anims.push('ttlShine ' + (st.rainbow ? 4 : 4.5) + 's linear infinite');
      if (st.pulse) anims.push('ttlPulse 2.4s ease-in-out infinite');
      if (st.float) anims.push('ttlFloat 3s ease-in-out infinite');
      if (st.flicker) anims.push('ttlFlicker 4s linear infinite');
      const glow = st.glow ? 'filter:drop-shadow(0 0 0.1rem #000) drop-shadow(0 0 0.22rem ' + main + '99);' : 'filter:drop-shadow(0 0 0.1rem #000) drop-shadow(0 0.06rem 0 #000);';
      const sel = '.ttl-' + t.id;
      if (st.wave) css += sel + '{' + glow + (anims.length ? 'animation:' + anims.filter(a => !a.startsWith('ttlShine')).join(',') + ';' : '') + '}' + sel + ' i{font-style:normal;display:inline-block;' + fill + 'animation:ttlWave 1.8s ease-in-out infinite' + (st.rainbow ? ',ttlShine 4s linear infinite' : '') + ';}';
      else css += sel + '{' + fill + glow + (anims.length ? 'animation:' + anims.join(',') + ';' : '') + '}';
      if (st.halo || st.crown) css += sel + '{position:relative;isolation:isolate;}';
      if (st.halo) css += sel + '::before{content:"";position:absolute;inset:-0.15em -0.5em;z-index:-1;border-radius:50%;background:radial-gradient(ellipse at center,' + main + '55 0%,' + main + '22 45%,transparent 72%);animation:ttlHalo 3s ease-in-out infinite;pointer-events:none;}';
      if (st.crown) css += sel + '::after{content:"";position:absolute;left:50%;top:-0.62em;width:0.95em;height:0.5em;margin-left:-0.475em;background:linear-gradient(#fff6c0,#ffc92e);clip-path:polygon(0 100%,0 25%,25% 60%,50% 0,75% 60%,100% 25%,100% 100%);filter:drop-shadow(0 0 0.15rem #ffc92e);pointer-events:none;}';
    });
    const el = document.createElement('style'); el.textContent = css; document.head.appendChild(el);
  },
  checkTitles() {
    TITLES.forEach(t => {
      if (!S.titlesSeen[t.id] && titleUnlocked(S, t)) { S.titlesSeen[t.id] = true; this.toast(ICONS.trophy, 'Neuer Titel!', t.name + ' – im Profil auswählbar', t.style.grad ? t.style.grad[1] : t.style.color || '#ff66d9'); Sfx.play('legendary'); }
    });
  },
  startVisit(p) {
    if (DUEL) { this.toast(ICONS.swords, 'Duell läuft', 'Erst das Duell beenden', '#ff6a8a'); return; }
    if (!p || !p.world) { this.toast(ICONS.close, 'Nicht möglich', 'Keine Welt-Daten vorhanden', '#ff4f72'); return; }
    VISIT = { p, area: Math.min(p.world.area || 0, (p.world.unlocked || 1) - 1) };
    bgKey = ''; fx.flights = []; fx.texts = []; this.close(); this.renderVisitBar(); Sfx.play('unlock');
  },
  endVisit() { VISIT = null; bgKey = ''; this.renderVisitBar(); },
  renderVisitBar() {
    const el = document.getElementById('visit-bar');
    document.body.classList.toggle('visiting', !!VISIT);
    if (!VISIT) { el.innerHTML = ''; return; }
    const p = VISIT.p, n = (p.world && p.world.unlocked) || 1;
    el.innerHTML = '<div class="vb-text">Du besuchst die Welt von <b>' + esc(p.name) + '</b> ' + this.titleHtml(p.title) + '</div><div class="vb-areas">' +
      AREAS.slice(0, n).map((A, i) => '<button class="tab theme-' + A.theme + (VISIT.area === i ? ' active' : '') + '" data-act="visitArea" data-a="' + i + '">' + A.name + '</button>').join('') +
      '</div>' + Social.visitBarHtml() + '<button class="btn red" data-act="endVisit">Zurück nach Hause</button>';
  },

  // ---------- Charakter-Editor ----------
  openCreator(locked, onDone) {
    this.draft = Object.assign({}, DEFAULT_APPEARANCE, S.appearance);
    this.modal = { type: 'creator', tab: 0, locked: !!locked };
    this._creDone = onDone;
    const root = this.els.modalRoot;
    root.innerHTML = '<div class="backdrop"></div><div class="panel panel-creator"><div class="panel-head"><div class="panel-title">Dein Aussehen</div>' + (locked ? '' : '<button class="btn-close" data-act="close">' + ICONS.close + '</button>') + '</div>' +
      '<div class="panel-body"><div class="cre-layout"><div class="cre-left"><canvas id="cre-canvas" width="520" height="600"></canvas>' +
      '<div class="btnrow center"><button class="btn blue" data-act="appRandom">Zufällig</button><button class="btn grey" data-act="appReset">Standard</button></div></div>' +
      '<div class="cre-right" id="cre-controls"></div></div>' +
      '<div class="btnrow center cre-foot"><button class="btn green big" data-act="appDone">' + (locked ? 'Spielen ▶' : 'Speichern') + '</button></div></div></div>';
    root.classList.add('open');
    this.renderCreator();
    const cv = document.getElementById('cre-canvas'), cx = cv.getContext('2d');
    const loop = () => {
      if (!this.modal || this.modal.type !== 'creator') return;
      cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height);
      const g = cx.createRadialGradient(260, 330, 20, 260, 330, 300); g.addColorStop(0, 'rgba(90,140,220,0.45)'); g.addColorStop(1, 'rgba(20,30,60,0)');
      cx.fillStyle = g; cx.fillRect(0, 0, cv.width, cv.height);
      const t = performance.now() / 1000, old = OL; OL = '#2b1d12';
      cx.save(); cx.globalAlpha = 0.25; cx.fillStyle = '#000'; cx.beginPath(); cx.ellipse(260, 545, 110, 26, 0, 0, Math.PI * 2); cx.fill(); cx.restore();
      drawChar(cx, 250, 540, lookFromApp(this.draft), { scale: 4.2, t, facing: Math.sin(t * 0.6) > 0.6 ? 0.5 : Math.sin(t * 0.6) < -0.6 ? -0.5 : 0, rod: { x: 470, y: 120 }, rodColor: this.draft.hatC });
      OL = old;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  },
  renderCreator() {
    const D = this.draft, el = document.getElementById('cre-controls'); if (!el) return;
    const opts = (k, list) => '<div class="cre-opts">' + list.map(([v, n]) => '<button class="cre-opt' + (D[k] === v ? ' on' : '') + '" data-act="appSet" data-k="' + k + '" data-v="' + v + '">' + n + '</button>').join('') + '</div>';
    const cols = (k, list) => '<div class="cre-cols">' + list.map(c => '<button class="cre-col' + (D[k] === c ? ' on' : '') + '" style="background:' + c + '" data-act="appSet" data-k="' + k + '" data-v="' + c + '"></button>').join('') + '</div>';
    const sec = (title, inner) => '<div class="cre-sec"><div class="cre-title">' + title + '</div>' + inner + '</div>';
    el.innerHTML =
      sec('Hautfarbe', cols('skin', APPEARANCE.skin)) +
      sec('Haarfarbe', cols('hair', APPEARANCE.hair)) +
      sec('Kopfbedeckung', opts('hat', APPEARANCE.hat) + (D.hat !== 'none' ? cols('hatC', APPEARANCE.colors) : '')) +
      sec('Oberteil', opts('top', APPEARANCE.top) + cols('topC', APPEARANCE.colors)) +
      sec('Aufdruck', opts('print', APPEARANCE.print) + (D.print !== 'none' ? cols('printC', APPEARANCE.colors) : '')) +
      sec('Hose', opts('pants', APPEARANCE.pants) + cols('pantsC', APPEARANCE.colors)) +
      sec('Schuhe', opts('shoes', APPEARANCE.shoes) + cols('shoesC', APPEARANCE.colors));
  },

  // ---------- Namenseingabe (erster Start) ----------
  askName(onDone) {
    this.modal = { type: 'name', tab: 0, locked: true };
    const root = this.els.modalRoot;
    root.innerHTML = '<div class="backdrop"></div><div class="panel panel-name"><div class="panel-head"><div class="panel-title">Willkommen bei Angel Tycoon!</div></div><div class="panel-body">' +
      '<div class="name-wrap"><img src="' + charIcon(getPlayerLook(), 140) + '"><div class="grow"><div class="name big">Wie heißt du?</div><div class="sub">Dein Name erscheint über deinem Angler, im Profil und in der Online-Rangliste. Du kannst ihn später im Profil ändern.</div>' +
      '<input id="inp-first-name" maxlength="16" placeholder="Dein Name (2–16 Zeichen)" autocomplete="off"><div id="name-err" class="on-err"></div>' +
      '<button class="btn green big" id="btn-first-name">Weiter →</button></div></div></div></div>';
    root.classList.add('open');
    const inp = document.getElementById('inp-first-name'), err = document.getElementById('name-err');
    setTimeout(() => inp.focus(), 50);
    const go = () => {
      const v = inp.value.trim().replace(/\s+/g, ' ');
      if (v.length < 2) { err.textContent = 'Bitte mindestens 2 Zeichen eingeben.'; Sfx.play('error'); return; }
      if (!/^[\p{L}\p{N} _.\-]+$/u.test(v)) { err.textContent = 'Erlaubt sind Buchstaben, Zahlen, Leerzeichen und _ . -'; Sfx.play('error'); return; }
      S.playerName = v.slice(0, 16); saveGame(); Online.submit();
      this.modal = null; root.classList.remove('open'); root.innerHTML = ''; Sfx.play('unlock');
      onDone && onDone();
    };
    document.getElementById('btn-first-name').addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); go(); });
    inp.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') go(); });
  },

  // ---------- Hilfen ----------
  autoSellBox() {
    const U = UPGRADES.find(x => x.id === 'autosell');
    if (!S.upgrades.autosell) {
      const locked = S.unlockedAreas <= U.needArea, c = upgradeCost(U, 0);
      return '<div class="autosell off"><div class="as-ic">' + ICONS.bag + '</div><div class="grow"><div class="name">Auto-Verkauf</div><div class="sub">Verkauft gewählte Raritäten sofort beim Fang – gesperrte Fische nie.</div></div>' +
        (locked ? '<div class="sub locktxt">' + ICONS.lock + ' ab ' + AREAS[U.needArea].name + '</div>' :
          '<div class="buy">' + this.costHtml(c) + '<button class="btn green small ' + (S.coins >= c ? '' : 'disabled') + '" data-act="up" data-id="autosell">Freischalten</button></div>') + '</div>';
    }
    let h = '<div class="autosell"><div class="as-ic">' + ICONS.bag + '</div><div class="grow"><div class="name">Auto-Verkauf <span class="sub">– gesperrte, goldene und Regenbogen-Fische werden nie verkauft</span></div><div class="chips">';
    RARITIES.forEach((r, i) => h += '<button class="chip r-' + r.id + ' ' + (S.autoSell[i] ? 'on' : '') + '" data-act="autosell" data-r="' + i + '">' + (S.autoSell[i] ? '✔ ' : '') + r.name + '</button>');
    return h + '</div></div><div class="as-btns"><button class="btn small blue" data-act="autosellPreset" data-v="low">Bis Rare</button><button class="btn small grey" data-act="autosellPreset" data-v="off">Aus</button></div></div>';
  },

  variantTag(v) { return '<span class="vtag v' + v + '">' + VARIANTS[v].name + '</span>'; },
  enchTag(r) { return '<span class="er-tag er-' + r + '">' + ENCHANT_RARITIES[r].name + '</span>'; },
  enchCard(e, label, isNew, cmp) {
    // cmp = aktuelle Verzauberung zum Vergleichen (grüner/roter Pfeil)
    let head = '', lines = '';
    if (isNew) {
      const better = enchantScore(e) > enchantScore(cmp);
      head = '<div class="ec-verdict ' + (better ? 'up' : 'down') + '">' + (better ? ARROW_UP : ARROW_DOWN) + (better ? 'Besser' : 'Schlechter') + '</div>';
    }
    lines = e.lines.map(L => {
      const st = ENCHANT_STATS.find(x => x.id === L.s);
      let ar = '';
      if (isNew) {
        const old = cmp ? (cmp.lines.find(x => x.s === L.s) || { v: 0 }).v : 0;
        ar = L.v > old ? '<i class="ar up" title="vorher ' + pctStr(old) + '">' + ARROW_UP + '</i>' : L.v < old ? '<i class="ar down" title="vorher ' + pctStr(old) + '">' + ARROW_DOWN + '</i>' : '<i class="ar eq">=</i>';
      }
      return '<div class="ec-line"><span>' + ar + st.name + '</span><b>' + pctStr(L.v) + '</b></div>';
    }).join('');
    if (isNew && cmp) cmp.lines.filter(L => !e.lines.some(x => x.s === L.s)).forEach(L => {
      const st = ENCHANT_STATS.find(x => x.id === L.s);
      lines += '<div class="ec-line lost"><span><i class="ar down">' + ARROW_DOWN + '</i>' + st.name + '</span><b>fällt weg (' + pctStr(L.v) + ')</b></div>';
    });
    return '<div class="ench-card er-border-' + e.r + (isNew ? ' new' : '') + '"><div class="ec-head"><span class="sub">' + label + '</span>' + this.enchTag(e.r) + '</div>' + head + lines + '</div>';
  },
  startAutoRoll() {
    if (this.rolling || this.auto || S.pendingEnchant) return;
    const a = this.modal.tab, i = this.modal.fi;
    this.auto = { a, i, count: 0, best: -1, target: this.modal.autoTarget, keep: this.modal.autoKeep !== false, dice: this.modal.dice };
    this.rolling = true; Sfx.play('click');
    const reel = document.getElementById('ench-reel'); reel.classList.add('on');
    const ar = document.querySelector('.autoroll');
    if (ar) ar.innerHTML = '<div class="ar-title">' + ICONS.dice + ' Auto-Roll läuft…</div><div id="ar-status" class="ar-status"></div><button class="btn red" data-act="autoStop">STOPP</button>';
    const step = () => {
      const A = this.auto; if (!A) return;
      if (!(S.items[A.dice] > 0)) return this.stopAutoRoll('Keine ' + ITEMS[A.dice].name + ' mehr');
      const e = rollEnchant(S, A.a, A.i, A.dice); if (!e) return this.stopAutoRoll('Fehler');
      A.count++; A.best = Math.max(A.best, e.r);
      const better = enchantScore(e) > enchantScore(S.fishers[A.a][A.i].enchant);
      reel.innerHTML = '<div class="reel-item er-text-' + e.r + '">' + ENCHANT_RARITIES[e.r].name + '</div><div class="reel-ar ' + (better ? 'up">' + ARROW_UP : 'down">' + ARROW_DOWN) + '</div>';
      Sfx.tone(450 + e.r * 40, 0.05, 'square', 0.03);
      const st = document.getElementById('ar-status');
      if (st) st.innerHTML = 'Würfe: <b>' + A.count + '</b> · Bestes: ' + this.enchTag(A.best) + ' · Ziel: ' + this.enchTag(A.target) + ' · Übrig: <b>' + fmt(S.items[A.dice] || 0) + '</b>';
      if (e.r >= A.target) { this.stopAutoRoll(null, e); return; }
      const cur = S.fishers[A.a][A.i].enchant;
      resolveEnchant(S, A.keep && enchantScore(e) > enchantScore(cur));
      this._autoT = setTimeout(step, e.r >= 5 ? 380 : 160);
    };
    step();
  },
  stopAutoRoll(msg, hit) {
    if (!this.auto) return;
    clearTimeout(this._autoT);
    const A = this.auto; this.auto = null; this.rolling = false;
    saveGame();
    if (hit) { this.enchFx(hit); this.toast(ICONS.dice, 'Auto-Roll: Ziel erreicht!', ENCHANT_RARITIES[hit.r].name + ' nach ' + A.count + ' Würfen', ENCHANT_RARITIES[hit.r].color); }
    else if (msg) this.toast(ICONS.dice, 'Auto-Roll beendet', msg + ' · ' + A.count + ' Würfe', '#43a8ff');
    this.renderModal(true);
  },
  rollAnim(e) {
    const reel = document.getElementById('ench-reel'); if (!reel) { this.rolling = false; this.renderModal(true); return; }
    this.rolling = true; reel.classList.add('on');
    const luck = ITEMS[this.modal.dice] ? diceLuck(S, this.modal.dice) : 1;
    const ch = enchantChances(luck);
    const pick = () => { if (Math.random() < 0.25) return Math.min(19, e.r + 1 + Math.floor(Math.random() * 4)); let t = Math.random(), k = 0; for (; k < 19; k++) { t -= ch[k]; if (t < 0) break; } return k; };
    const total = e.r >= 15 ? 4.2 : e.r >= 10 ? 3.4 : e.r >= 5 ? 2.6 : 2.0;
    let elapsed = 0, step = 0.045;
    const curE = S.fishers[this.modal.tab][this.modal.fi].enchant;
    const show = (k, final) => { reel.innerHTML = '<div class="reel-item er-text-' + k + (final ? ' final' : '') + '">' + ENCHANT_RARITIES[k].name + '</div>' +
      (final ? '<div class="reel-ar ' + (enchantScore(e) > enchantScore(curE) ? 'up">' + ARROW_UP : 'down">' + ARROW_DOWN) + '</div>' : ''); };
    const finish = () => {
      if (!this.rolling) return;
      this.rolling = false; clearTimeout(this._rollT); show(e.r, true);
      this.enchFx(e);
      setTimeout(() => this.renderModal(true), e.r >= 10 ? 900 : 450);
    };
    this._skipRoll = finish;
    const tick = () => {
      if (!this.rolling) return;
      if (elapsed >= total) return finish();
      show(pick()); Sfx.tone(500 + Math.random() * 400, 0.04, 'square', 0.03);
      elapsed += step; step *= 1.09;
      this._rollT = setTimeout(tick, step * 1000);
    };
    tick();
  },
  enchFx(e) {
    const R = ENCHANT_RARITIES[e.r];
    if (e.r >= 10) {
      Sfx.play('rare'); Music.duck(4); if (S.settings.shake) fx.shake = 8 + (e.r - 10); fx.flash = 0.6; fx.flashColor = R.color;
      const an = document.getElementById('ench-announce');
      an.className = 'show er-text-' + e.r + (R.aura.rainbow ? ' rainbow' : '');
      an.innerHTML = '<div class="ea-rays" style="--c:' + R.color + '"></div><div class="ea-label">VERZAUBERUNG</div><div class="ea-name">' + R.name.toUpperCase() + '!</div><div class="ea-sub">' + e.lines.map(L => ENCHANT_STATS.find(x => x.id === L.s).name + ' ' + pctStr(L.v)).join(' · ') + '</div><div class="ea-sub small">' + oddsStr(enchantChances(1)[e.r]) + ' mit Holzwürfel</div>';
      clearTimeout(this._annT); this._annT = setTimeout(() => an.className = '', e.r >= 15 ? 4200 : 3000);
    } else if (e.r >= 5) { Sfx.play('legendary'); fx.flash = 0.3; fx.flashColor = R.color; }
    else if (e.r >= 3) Sfx.play('epic'); else Sfx.play('catch');
    if (e.r >= 4) this.toast(ICONS.dice, R.name + '!', 'Neue Verzauberung gewürfelt', R.color);
  },
  injectEnchantCss() {
    let css = '';
    ENCHANT_RARITIES.forEach((R, k) => {
      const c = R.color, glow = Math.round(R.aura.glow * 10) / 10;
      let bg = 'background:' + c + ';';
      if (R.aura.rainbow) bg = 'background:linear-gradient(90deg,#ff7a9a,#ffd86a,#8aff9a,#7ad8ff,#c88aff,#ff7a9a);background-size:300% 100%;animation:rainbow 2.5s linear infinite;';
      if (R.aura.dark) bg = 'background:linear-gradient(90deg,#0a1a0a,#2a5a2a);color:#8aff9a;';
      if (R.aura.nebula && !R.aura.rainbow) bg = 'background:linear-gradient(90deg,#3a1a8a,#ff5ae0,#3a1a8a);background-size:200% 100%;animation:rainbow 3s linear infinite;';
      css += '.er-tag.er-' + k + '{' + bg + (k >= 10 ? 'box-shadow:0 0 ' + (0.3 + glow * 0.3) + 'rem ' + c + ';' : '') + '}';
      css += '.er-border-' + k + '{border-color:' + c + '!important;' + (k >= 5 ? 'box-shadow:0 0 ' + glow * 0.6 + 'rem ' + c + ';' : '') + '}';
      css += '.er-text-' + k + '{color:' + c + ';text-shadow:0 0 ' + glow * 0.5 + 'rem ' + c + ';}';
      css += '.er-glow.er-' + k + ' img{filter:drop-shadow(0 0 ' + (0.2 + glow * 0.4) + 'rem ' + c + ') drop-shadow(0 0 ' + glow * 0.3 + 'rem ' + c + ');}';
      if (R.aura.rainbow) css += '.er-text-' + k + '{background:linear-gradient(90deg,#ff7a9a,#ffd86a,#8aff9a,#7ad8ff,#c88aff,#ff7a9a);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;animation:rainbow 2s linear infinite;}';
    });
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  },

  fisherStatsHtml(a, i, big) {
    const iv = fisherInterval(S, a, i), lk = fisherLuck(S, a, i), cb = fisherCoinBonus(S, a, i), cl = fisherClone(S, a, i);
    return '<div class="stats' + (big ? ' big' : '') + '"><span title="Zeit pro Fang"><i class="ic">' + ICONS.clock + '</i>' + iv.toFixed(1) + 's</span>' +
      '<span title="Glück"><i class="ic">' + ICONS.clover + '</i>×' + lk.toFixed(2) + '</span>' +
      '<span title="Bonus-Coins beim Fang"><i class="ic">' + ICONS.coin + '</i>' + pctStr(cb) + '</span>' +
      '<span title="Chance den Fisch zu klonen"><i class="ic">' + ICONS.fish + '</i>' + (Math.round(cl * 1000) / 10) + '%</span></div>';
  },
  itemRewardHtml(items) {
    let h = ''; for (const id in items) h += '<span class="ir" title="' + ITEMS[id].name + '"><img src="' + itemIcon(id, 32) + '">×' + items[id] + '</span>';
    return h ? '<span class="irs">' + h + '</span>' : '';
  },
  itemsBody() {
    const order = id => (ITEMS[id].kind === 'potion' ? 0 : ITEMS[id].kind === 'dice' ? 1 + ITEMS[id].luck / 100 : ITEMS[id].kind === 'artifact' ? 5 + ITEMS[id].luck / 100 : ITEMS[id].kind === 'mat' ? 10 + ITEMS[id].area * 2 : 11 + ITEMS[id].area * 2);
    const F = this.itemF || 'potion', kindF = (id, f) => f === 'potion' ? ITEMS[id].kind === 'potion' : f === 'dice' ? ITEMS[id].kind === 'dice' : f === 'art' ? ITEMS[id].kind === 'artifact' : (ITEMS[id].kind === 'mat' || ITEMS[id].kind === 'tmat'), inF = id => kindF(id, F);
    const all = Object.keys(S.items).filter(id => S.items[id] > 0 && ITEMS[id]);
    const ids = all.filter(inF).sort((x, y) => order(x) - order(y));
    const cntF = f => all.filter(id => kindF(id, f)).reduce((t, id) => t + S.items[id], 0);
    const filt = '<div class="item-filter">' + [['potion', 'Tränke', 'flask'], ['dice', 'Würfel', 'dice'], ['mat', 'Upgrade-Items', 'anvil'], ['art', 'Artefakte', 'relic']].map(([f, n, ic]) => '<button class="if-btn' + (F === f ? ' on' : '') + '" data-act="itemF" data-f="' + f + '">' + (ICONS[ic] || '') + '<span>' + n + '</span><b>' + fmt(cntF(f)) + '</b></button>').join('') + '</div>';
    let body = '<div class="hint"><b>Rechtsklick</b> auf einen Trank → x1, x10 oder Max benutzen. Jeder Trank hält <b>' + fmtTime(potionDuration(S)) + '</b>, mehrere stapeln sich in der Dauer. Materialien brauchst du für die Ausrüstung deiner Fischer.</div>';
    body += filt;
    if (F === 'potion') body += '<div class="active-pots">' + Object.keys(POTION_EFFECTS).map(e => '<div class="apot ' + (S.potions[e] > 0 ? 'on' : '') + '"><img src="' + itemIcon(POTION_EFFECTS[e].item, 40) + '"><div><b>' + POTION_EFFECTS[e].name + ' +50%</b><div class="sub">' + (S.potions[e] > 0 ? 'noch ' + fmtClock(S.potions[e]) : 'inaktiv') + '</div></div></div>').join('') + '</div>';
    if (!ids.length) return body + '<div class="empty">' + (F === 'potion' ? 'Keine Tränke im Lager.' : F === 'dice' ? 'Keine Würfel im Lager.' : F === 'art' ? 'Keine Artefakte im Lager.' : 'Keine Upgrade-Items im Lager.') + ' Beim Angeln findest du ab und zu welche – selbst angeln erhöht die Chance!</div>';
    body += '<div class="grid-items">';
    ids.forEach(id => {
      const it = ITEMS[id], pot = it.kind === 'potion';
      body += '<div class="card item ' + it.kind + '" ' + (pot ? 'data-item="' + id + '"' : '') + '><img src="' + itemIcon(id, 80) + '"><span class="cnt">×' + fmt(S.items[id]) + '</span>' +
        '<div class="name">' + it.name + '</div><div class="sub">' + it.desc + (pot ? ' (' + fmtTime(potionDuration(S)) + ')' : '') + '</div>' +
        (pot ? '<button class="btn blue small" data-act="useMenu" data-id="' + id + '">Benutzen</button>' : it.kind === 'dice' ? '<button class="btn gold small" data-act="open" data-p="enchant">Verzaubern</button>' : it.kind === 'artifact' ? '<button class="btn gold small" data-act="open" data-p="artifacts">Rollen</button>' : '<div class="sub kind">' + (it.kind === 'tmat' ? 'Seltenes Material' : 'Material') + '</div>') + '</div>';
    });
    return body + '</div>';
  },
  openGear(a, i) { this.open('gear', a, i); },
  showCtx(id, x, y) {
    const have = S.items[id] || 0, el = document.getElementById('ctx-menu');
    el.innerHTML = '<div class="ctx-title"><img src="' + itemIcon(id, 32) + '">' + ITEMS[id].name + ' (' + fmt(have) + ')</div>' +
      [['1', 'x1 benutzen', 1], ['10', 'x10 benutzen', 10], ['max', 'Max benutzen (' + fmt(have) + ')', have]].map(([n, l, need]) =>
        '<button class="ctx-btn ' + (have >= need && have > 0 ? '' : 'disabled') + '" data-act="use" data-id="' + id + '" data-n="' + n + '">' + l + '</button>').join('');
    el.style.display = 'block';
    const w = el.offsetWidth, h = el.offsetHeight;
    el.style.left = Math.min(x, window.innerWidth - w - 8) + 'px'; el.style.top = Math.min(y, window.innerHeight - h - 8) + 'px';
  },
  hideCtx() { const el = document.getElementById('ctx-menu'); if (el) el.style.display = 'none'; },
  renderPotionHud() {
    let h = '';
    Object.keys(POTION_EFFECTS).forEach(e => { if (S.potions[e] > 0) h += '<div class="pot-chip" data-act="open" data-p="items" title="' + POTION_EFFECTS[e].name + ' +50%"><img src="' + itemIcon(POTION_EFFECTS[e].item, 36) + '"><span>' + fmtClock(S.potions[e]) + '</span></div>'; });
    for (const id in (S.abBuff || {})) { const l = S.abBuff[id] - Date.now(); if (l > 0 && ABIL[id]) h += '<div class="pot-chip abil" data-act="open" data-p="artifacts" title="' + ABIL[id].name + '" style="--rc:' + abilColor(id) + '"><i class="pc-ic">' + abilIcon(id) + '</i><span>' + fmtClock(l / 1000) + '</span></div>'; }
    if (S.dishes) DISHES.forEach(D => { const l = dishLeft(S, D.id); if (l > 0) h += '<div class="pot-chip dish" data-act="open" data-p="kitchen" title="' + D.name + ': ' + D.text + '"><i class="pc-ic">' + dishIcon(D.id) + '</i><span>' + fmtClock(l / 1000) + '</span></div>'; });
    if (S.bait > 0) h += '<div class="pot-chip bait" data-act="open" data-p="social" data-t="3" title="Köder von Besuchern: +10% Glück"><i class="pc-ic">' + ICONS.rod + '</i><span>' + fmtClock(S.bait) + '</span></div>';
    if (crewBonusActive(S)) h += '<div class="pot-chip crewb" data-act="open" data-p="social" data-t="2" title="Vereinsbonus: +' + Math.round(crewLuck(S) * 100) + '% Glück"><i class="pc-ic">' + ICONS.users + '</i><span>Verein</span></div>';
    if (h !== this._potHtml) { document.getElementById('hud-potions').innerHTML = h; this._potHtml = h; }
  },

  // ---------- HUD ----------
  tick() {
    const e = this.els;
    e.coins.textContent = fmt(S.coins);
    e.income.textContent = '+' + fmt(incomePerSecond(S)) + '/s';
    e.fishCount.textContent = fmt(inventoryCount(S));
    e.fishVal.textContent = fmt(inventoryValue(S, true));
    const cl = countClaimables(S);
    const fb = Features.badges();
    this._pb = { enchant: S.pendingEnchant ? 1 : 0, ach: cl.ach, index: cl.idx, quests: cl.quests + (this.eventClaimable() ? 1 : 0), social: Social.badgeCount(), prestige: prestigeCheck(S).ok ? 1 : 0,
      expedition: fb.expedition, login: fb.login, orders: fb.orders, skills: fb.skills, artifacts: Abil.badge(), dungeon: Dungeon.badge(), merchant: X2.badge(), pets: PETS.filter(P => canEvolvePet(S, P.id)).length };
    this.renderPotionHud();
    this.renderProfileCard();
    // kann man in diesem Gebiet etwas kaufen?
    let canFish = 0; const a = S.currentArea;
    S.fishers[a].forEach((fsr, i) => {
      if (!fsr.hired) { if ((i === 0 || S.fishers[a][i - 1].hired) && S.coins >= fisherCost(a, i)) canFish++; }
      else GEAR.forEach((g, si) => { if (canPayGear(S, gearNextCost(S, a, i, si))) canFish++; });
    });
    this._pb.fishers = canFish;
    let canUp = 0; UPGRADES.filter(u => u.id !== 'autosell').forEach(u => { if (S.upgrades[u.id] < u.max && !(u.needArea && S.unlockedAreas <= u.needArea) && S.coins >= upgradeCost(u, S.upgrades[u.id])) canUp++; });
    this._pb.upgrades = canUp;
    for (const g in UI_GROUPS) setBadge('badge-g-' + g, UI_GROUPS[g].items.reduce((t, it) => t + (this._pb[it[0]] || 0), 0));
    this.renderAreaNav();
    this.renderEventBar();
    const crv = document.getElementById('hud-crystals'); if (crv) { const t = fmt(S.crystals); if (crv.textContent !== t) crv.textContent = t; }
    if (this.modal) this.renderModal(false);
  },
  frame() {
    const ra = !!fx.rare; if (ra !== this._rare) { this._rare = ra; document.body.classList.toggle('rare-active', ra); }

  },
  refreshAll() { this.tick(); },

  renderAreaNav() {
    const a = S.currentArea, nx = S.unlockedAreas;
    const ready = nx < AREAS.length && canUnlockArea(S, nx);
    const k = a + '|' + ready;
    if (k === this._navHtml) return; this._navHtml = k;
    const b = document.getElementById('tele-btn'); if (!b) return;
    b.className = 'sq-btn tele theme-' + AREAS[a].theme;
    document.getElementById('tele-num').textContent = a + 1;
    document.getElementById('tele-lbl').textContent = 'Teleporter · ' + AREAS[a].name;
    document.getElementById('badge-tele').style.display = ready ? '' : 'none';
  },

  // Einmalige Meldung: "Upgrade leistbar" (pro Upgrade-Stufe nur 1×, wird gespeichert)
  checkUpgrades(silent) {
    if (!S.upgNotified) { S.upgNotified = {}; silent = true; }
    UPGRADES.forEach(u => {
      const l = S.upgrades[u.id];
      if (l >= u.max || (u.needArea && S.unlockedAreas <= u.needArea)) return;
      if (S.upgNotified[u.id] === l || S.coins < upgradeCost(u, l)) return;
      S.upgNotified[u.id] = l;
      if (!silent) { this.toast(ICONS.up, 'Upgrade verfügbar!', u.name + (u.max > 1 ? ' (Lv ' + (l + 1) + ')' : '') + ' – ' + fmt(upgradeCost(u, l)) + ' Coins', '#62d66a'); Sfx.play('click'); }
    });
  },
  checkAchievements() {
    this.checkTitles();
    this.checkUpgrades();
    this.questNotified = this.questNotified || {};
    ['daily', 'weekly'].forEach(k => { const Q = S.quests[k]; if (!Q) return; Q.list.forEach((q, i) => { const key = Q.key + k + i;
      if (q.prog >= q.target && !q.claimed && !this.questNotified[key]) { this.questNotified[key] = true; if (this._questInit) { this.toast(ICONS.scroll, 'Aufgabe geschafft!', QUEST_TYPES.find(x => x.id === q.type).text(q.target) + ' – abholen!', '#62d66a'); Sfx.play('epic'); } } }); });
    this._questInit = true;
    ACHIEVEMENTS.forEach(a => {
      if (!this.achNotified[a.id] && achDone(S, a)) { this.achNotified[a.id] = true; this.toast(ICONS.trophy, 'Erfolg: ' + a.name, a.desc + ' – Belohnung abholen!', '#ffb92e'); Sfx.play('epic'); }
    });
  },

  toast(icon, title, text, color) {
    if (S && S.settings && S.settings.toasts === false) return;   // Benachrichtigungen ausgeschaltet
    const el = document.createElement('div'); el.className = 'toast'; el.style.borderColor = color || '#fff';
    const ic = icon && icon.startsWith('<svg') ? '<div class="t-ic">' + icon + '</div>' : '<img class="t-ic" src="' + icon + '">';
    el.innerHTML = ic + '<div><div class="t-title" style="color:' + (color || '#fff') + '">' + title + '</div><div class="t-text">' + text + '</div></div>';
    this.els.toasts.appendChild(el);
    while (this.els.toasts.children.length > 4) this.els.toasts.firstChild.remove();
    setTimeout(() => el.classList.add('out'), 2800); setTimeout(() => el.remove(), 3300);
  },

  offlineReport(r, seconds) {
    const ids = Object.keys(r.fish).sort((x, y) => FISH[y].r - FISH[x].r).slice(0, 12);
    this.modal = { type: 'offline', tab: 0 };
    const root = this.els.modalRoot;
    let list = '<div class="offline-grid">' + ids.map(id => '<div class="card idx r-border-' + RARITIES[FISH[id].r].id + '"><img src="' + fishIcon(FISH[id], 60) + '"><div class="name">' + FISH[id].name + '</div><div class="sub">×' + fmt(r.fish[id]) + '</div></div>').join('') + '</div>';
    root.innerHTML = '<div class="backdrop"></div><div class="panel panel-offline"><div class="panel-head"><div class="panel-title">Willkommen zurück!</div><button class="btn-close" data-act="close">' + ICONS.close + '</button></div>' +
      '<div class="panel-body"><div class="hint big">Du warst <b>' + fmtTime(seconds) + '</b> weg. Deine Fischer haben <b>' + fmt(r.total) + '</b> Fische gefangen' +
      (seconds > offlineCap() ? ' (max. ' + fmtTime(offlineCap()) + ' – mehr mit dem Upgrade „Nachtschicht“)' : '') + '.' +
      (r.soldValue ? ' Auto-Verkauf: <b class="gold">+' + fmt(r.soldValue) + ' Coins</b>.' : '') + (r.bonusCoins ? ' Bonus-Coins (Oberteile): <b class="gold">+' + fmt(r.bonusCoins) + '</b>.' : '') + '</div>' + list +
      (r.items && Object.keys(r.items).length ? '<div class="section-title" style="margin-top:1rem">Gefundene Items</div><div class="irs big">' + this.itemRewardHtml(r.items) + '</div>' : '') +
      '<div class="btnrow center"><button class="btn green big" data-act="close">Super!</button></div></div></div>';
    root.classList.add('open');
    this.panels.offline = () => ({ title: 'Willkommen zurück!', body: root.querySelector('.panel-body').innerHTML });
  },
};

function setBadge(id, n) { const el = document.getElementById(id); if (!el) return; el.style.display = n > 0 ? '' : 'none'; el.textContent = n > 9 ? '9+' : '!'; }
function pct(x) { const p = x * 100; return p >= 10 ? p.toFixed(1) + '%' : p >= 1 ? p.toFixed(2) + '%' : p >= 0.01 ? p.toFixed(3) + '%' : p.toFixed(4) + '%'; }
function esc(s) { return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function oddsStr(p) { if (p >= 0.1) return (p * 100).toFixed(1) + '%'; const x = 1 / p; return '1 zu ' + (x < 1000 ? Math.round(x) : fmt(x)); }
function fmtMult(x) { return x < 10 ? x.toFixed(1) : fmt(x); }
function pctRange(a, b) { const f = x => { const p = x * 100; return p >= 100 ? Math.round(p) : p >= 10 ? p.toFixed(0) : p.toFixed(1); }; return f(a) + '–' + f(b) + '%'; }
const ARROW_UP = '<svg viewBox="0 0 24 24"><path d="M12 3 L21 13 H15.5 V21 H8.5 V13 H3 Z" fill="#3ad83a" stroke="#14501a" stroke-width="2" stroke-linejoin="round"/></svg>';
const ARROW_DOWN = '<svg viewBox="0 0 24 24"><path d="M12 21 L3 11 H8.5 V3 H15.5 V11 H21 Z" fill="#ff4a4a" stroke="#6a1010" stroke-width="2" stroke-linejoin="round"/></svg>';
function oneIn(p) { if (p <= 0) return '–'; const x = 1 / p; return '1/' + (x < 10 ? (Math.round(x * 10) / 10) : x < 1000 ? Math.round(x) : fmt(x)); }
function bonusText(b) { return Object.keys(b || {}).map(k => '+' + Math.round(b[k] * 100) + '% ' + BONUS_NAMES[k]).join(' · '); }

function fmtDur(sec) { sec = Math.max(0, sec); const d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600), m = Math.floor(sec % 3600 / 60); return d ? d + 'T ' + h + 'h' : h ? h + 'h ' + m + 'm' : m + 'm'; }
