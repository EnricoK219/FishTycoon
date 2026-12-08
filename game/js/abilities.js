// ============================================================
//  ANGEL TYCOON – Artefakte & Spezialfähigkeiten (v3.4)
//  Artefakte werden wie Würfel gerollt → zufällige Fähigkeit (20 Stück, 6 Raritäten).
//  Ausgerüstete Fähigkeiten liegen in der Leiste über der unteren Leiste (Tasten 1–4).
// ============================================================
const ABIL_ICONS = {
  granate:    _I('#8ad06a', '<circle cx="22" cy="29" r="13" ' + _D + '/><path d="M17 15h10v5H17z"/><path d="M27 16c5-1.5 9 .5 10.5 5"/><circle cx="36" cy="10" r="4"/><path d="M14 29h16M22 21v16" stroke-width="2" opacity=".55"/>'),
  koeder:     _I('#ffb08a', '<path d="M14 30a7 7 0 0 1 1-14 10 10 0 0 1 19-1 7.5 7.5 0 0 1 1 15z" ' + _D + '/><path d="M13 37c2 2 4 0 6 2M26 39c2 2 4 0 6 2M19 44c1.5 1.5 3 0 4.5 1.5" stroke-width="2.4"/>'),
  pilz:       _I('#ff6a7a', '<path d="M6 24C6 14 14 7 24 7s18 7 18 17z" ' + _D + '/><path d="M18 24v12a6 6 0 0 0 12 0V24"/><circle cx="16" cy="16" r="2.6" fill="currentColor"/><circle cx="29" cy="12.5" r="3" fill="currentColor"/><circle cx="34" cy="19.5" r="2" fill="currentColor"/>'),
  netz:       _I('#d8c8a0', '<path d="M8 10q16 8 32 0l-4 30q-12 6-24 0z" ' + _D + '/><path d="M15 13l3 29M24 15v29M33 13l-3 29M9 20q15 7 30 0M10 30q14 6 28 0" stroke-width="2"/>'),
  muenz:      _I('#ffd23a', '<circle cx="16" cy="31" r="8.5" ' + _D + '/><circle cx="32" cy="22" r="8.5" ' + _D + '/><path d="M16 27v8M32 18v8" stroke-width="2.4"/><path d="M24 3v6M11 7v5M38 5v6" stroke-width="2.2" opacity=".7"/>'),
  dynamit:    _I('#ff5a4a', '<path d="M10 22h8v20h-8zM20 20h8v22h-8zM30 22h8v20h-8z" ' + _D + '/><path d="M8 31h32"/><path d="M24 20c0-6 4-10 10-11"/><path d="M37 4l1.2 3 3 1.2-3 1.2L37 12.4l-1.2-3-3-1.2 3-1.2z" fill="#ffd23a" stroke="#ffd23a" stroke-width="1.4"/>'),
  gold:       _I('#ffd23a', '<path d="M10 26c6-9 17-11 26-6 2.5 1.5 4.5 3.5 6 6-1.5 2.5-3.5 4.5-6 6-9 5-20 3-26-6z" ' + _D + '/><path d="M10 26 3 19v14z" ' + _D + '/><circle cx="35" cy="24.5" r="1.3" fill="currentColor"/><path d="M14 5l1.4 3.6L19 10l-3.6 1.4L14 15l-1.4-3.6L9 10l3.6-1.4zM36 6l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" fill="currentColor" stroke-width="1.2"/>'),
  strudel:    _I('#5ac8ff', '<path d="M25 24c0-2 2-3 4-2s3 4 1 6-6 3-9 0-3-8 1-11 10-3 13 1 3 11-2 14-13 3-16-3-2-15 4-18"/><path d="M6 40c4-2 8-2 12 0s8 2 12 0 8-2 12 0" stroke-width="2.4" opacity=".6"/>'),
  taucher:    _I('#e8b06a', '<circle cx="24" cy="21" r="14" ' + _D + '/><circle cx="24" cy="21" r="7"/><path d="M12 37h24v7H12z" ' + _D + '/><path d="M38 12c3 0 5 2 5 5" stroke-width="2.4"/><circle cx="41" cy="7" r="2"/>'),
  boerse:     _I('#6aff7a', '<path d="M6 41h36"/><path d="M8 34l10-10 7 6 13-15"/><path d="M30 14h9v9"/><path d="M11 41v-5M18 41V29M25 41v-7M33 41V24" stroke-width="2" opacity=".5"/>'),
  blitz:      _I('#fff07a', '<path d="M27 3 10 27h12l-4 18 19-26H25z" ' + _D + '/>'),
  klon:       _I('#7affe0', '<path d="M6 20c5-7 13-8 20-4 2 1 3.4 2.6 4.4 4.4-1 1.8-2.4 3.4-4.4 4.4-7 4-15 3-20-4.8z" ' + _D + '/><path d="M16 31c5-7 13-8 20-4 2 1 3.4 2.6 4.4 4.4-1 1.8-2.4 3.4-4.4 4.4-7 4-15 3-20-4.8z" ' + _D + '/><path d="M6 20l-3-4v8zM16 31l-3-4v8z"/>'),
  zeit:       _I('#b8a8ff', '<path d="M12 5h24M12 43h24"/><path d="M15 5c0 10 9 13 9 19s-9 9-9 19h18c0-10-9-13-9-19s9-9 9-19z" ' + _D + '/><path d="M19 38h10" stroke-width="2.4"/>'),
  harpune:    _I('#a8d8ff', '<path d="M9 39 35 13"/><path d="M29 8l13-2-2 13z" ' + _D + '/><path d="M9 39l-3 5M13 35l-7-1M15 41l-2-7" stroke-width="2.4"/>'),
  tsunami:    _I('#3aa8ff', '<path d="M4 40c6 0 8-4 12-4s6 4 12 4 8-4 12-4 4 2 4 2"/><path d="M6 31c0-12 10-22 22-22 6 0 11 3 14 8-6-2-12 0-14 6-1 4 1 8 5 8H6z" ' + _D + '/>'),
  midas:      _I('#ffc92e', '<path d="M17 43c-4-3-9-9-9-14l3-3 5 5V12a2.5 2.5 0 0 1 5 0v10V8a2.5 2.5 0 0 1 5 0v14V10a2.5 2.5 0 0 1 5 0v14-8a2.5 2.5 0 0 1 5 0v15c0 6-3 12-8 12z" ' + _D + '/>'),
  stern:      _I('#ffe07a', '<path d="M31 5l3.5 7 7.5 1-5.5 5.2 1.3 7.6L31 22.3l-6.8 3.5 1.3-7.6L20 13l7.5-1z" ' + _D + '/><path d="M21 26 6 41M25 32l-8 9M15 22l-9 8" stroke-width="2.4" opacity=".7"/>'),
  regenbogen: _I('#ff66d9', '<path d="M4 38a20 20 0 0 1 40 0" stroke="#ff5a5a"/><path d="M9.5 38a14.5 14.5 0 0 1 29 0" stroke="#ffd23a"/><path d="M15 38a9 9 0 0 1 18 0" stroke="#5aff8a"/><path d="M20 38a4 4 0 0 1 8 0" stroke="#5ac8ff"/>'),
  leviathan:  _I('#5ae8b0', '<path d="M3 39c4-6 8-6 12 0s8 6 12 0 8-6 12 0"/><path d="M27 32c0-12 4-23 12-23 3 0 5 2 5 5 0 2-2 3-4 3-3 0-4 3-4 6v9" ' + _D + '/><circle cx="40" cy="13" r="1.4" fill="currentColor"/>'),
  zorn:       _I('#fff07a', '<circle cx="24" cy="24" r="9" ' + _D + '/><path d="M24 3v7M24 38v7M3 24h7M38 24h7M9 9l5 5M34 34l5 5M39 9l-5 5M14 34l-5 5"/><path d="M25.5 18l-4 6.5h5l-3 6" stroke-width="2.4"/>'),
};
ICONS.relic = _I('#c87aff', '<path d="M14 42 10 14 24 5l14 9-4 28z" ' + _D + '/><path d="M24 14v20M18 20l6 5 6-5M19 31h10" stroke-width="2.6"/>');
function abilIcon(id) { return ABIL_ICONS[id] || ICONS.relic; }
function abilColor(id) { const m = /color:(#[0-9a-f]+)/i.exec(abilIcon(id)); return m ? m[1] : '#fff'; }
function abilRar(id) { return ABIL_RARITIES[ABIL[id].r]; }
// Beschreibung mit aktuellen Zahlen
function abilEffectText(id, lvl) {
  const A = ABIL[id], l = lvl || S.abil[id] || 1, m = abilLvlMult(l) * (1 + skillStat(S, 'abpow'));
  const effT = e => Object.keys(e).map(k => {
    const v = e[k] * m;
    return k === 'speed' ? '+' + Math.round(v * 100) + '% Tempo' : k === 'luck' ? '+' + Math.round(v * 100) + '% Glück' : k === 'value' ? '+' + Math.round(v * 100) + '% Fischwert'
      : k === 'variant' ? '×' + (1 + v).toFixed(1).replace('.', ',') + ' Golden/Regenbogen' : k === 'clone' ? '+' + Math.round(v * 100) + '% Klonen' : k === 'mwait' ? '−50% Wartezeit' : k === 'perfect' ? '+' + v.toFixed(2).replace('.', ',') + ' s Perfekt' : k;
  }).join(', ');
  const cnt = Math.max(1, Math.round((A.n + A.nl * (l - 1)) * (1 + skillStat(S, 'abpow'))));
  const dur = Math.round((A.dur || 0) * (1 + skillStat(S, 'abdur')));
  switch (A.kind) {
    case 'burst': return cnt + (A.vr === 2 ? ' Regenbogen-Fisch' + (cnt > 1 ? 'e' : '') : ' Fische') + ' (Glück ×' + A.luck + ')' + (['grenade', 'dynamite', 'net', 'bolt'].includes(A.fx) ? ' + je ' + Math.max(1, Math.round(cnt * 0.5)) + ' pro Fischer' : ' · +15% pro Fischer') + (A.eff ? ' + ' + dur + ' s ' + effT(A.eff) : '');
    case 'buff': return dur + ' s: ' + effT(A.eff) + ' (auch für Fischer)';
    case 'coins': return Math.round(A.secs * m) + ' Sek. Einkommen sofort';
    case 'items': return Math.round((A.rolls + A.rl * (l - 1)) * (1 + skillStat(S, 'abpow'))) + ' Schatz-Würfe (Item-Chance ×10) · +25% pro Fischer';
    case 'reset': return 'Alle anderen Fähigkeiten sofort wieder bereit';
    case 'harpoon': return fmt(Math.round(A.dmg * m)) + ' Boss-Schaden (+20% pro Fischer) · sonst ' + cnt + ' Fische, je ' + Math.max(1, Math.round(cnt * 0.5)) + ' pro Fischer';
  }
  return '';
}

const Abil = {
  fx: [], lastT: 0, lastRoll: null, _bar: '',

  init() {
    setInterval(() => this.tick(), 250);
    for (const k in this.panels) UI.panels[k] = function (tab) { return Abil.panels[k].call(UI, tab); };
  },
  tick() {
    if (!S || !S.abEq) return;
    // abgelaufene Zeit-Boni aufräumen
    for (const id in S.abBuff) if (S.abBuff[id] <= Date.now()) { delete S.abBuff[id]; xbInvalidate(); }
    this.renderBar();
  },
  badge() { return ARTIFACTS.reduce((t, a) => t + (S.items[a.id] || 0), 0) > 0 ? 1 : 0; },

  // ---------------- Benutzen ----------------
  use(k) {
    if (!S || VISIT || document.getElementById('cutscene')) return;
    const id = S.abEq[k]; if (!id) { if (Object.keys(S.abil).length) UI.open('artifacts'); return; }
    Sfx.init();
    if (!abilReady(S, id)) { Sfx.play('error'); addText(PLAYER_POS.x, PLAYER_POS.y - 170, ABIL[id].name + ': noch ' + Math.ceil((S.abCd[id] - Date.now()) / 1000) + ' s', '#c8cee0', 20, 0.9); return; }
    const A = ABIL[id], col = abilColor(id);
    S.abCd[id] = Date.now() + abilCd(S, id); S.stats.abilUses++;
    const tgt = { x: POND.x + (Math.random() - 0.5) * POND.rx * 0.7, y: POND.y + (Math.random() - 0.5) * POND.ry * 0.5 };
    const hand = { x: PLAYER_POS.x + 18, y: PLAYER_POS.y - 60 };
    addText(PLAYER_POS.x, PLAYER_POS.y - 175, A.name + '!', col, 30, 1.3);
    switch (A.fx) {
      case 'grenade': case 'dynamite':
        Sfx.play('whoosh');
        this.fx.push({ type: 'throw', item: A.fx, t: 0, dur: 0.8, x0: hand.x, y0: hand.y, x1: tgt.x, y1: tgt.y, done: () => { this.boom(tgt, A.fx === 'dynamite' ? 1.6 : 1, col); this.burstCatch(A, tgt); } });
        this.crew(A, (F, ft, k) => this.fx.push({ type: 'throw', item: A.fx, t: 0, dur: 0.75, x0: F.hand.x, y0: F.hand.y, x1: ft.x, y1: ft.y, done: () => { this.boom(ft, A.fx === 'dynamite' ? 1.1 : 0.7, col, k > 0); this.burstCatch(A, ft, F); } }));
        break;
      case 'net':
        Sfx.play('whoosh');
        this.fx.push({ type: 'net', t: 0, dur: 1.1, x: tgt.x, y: tgt.y, done: () => { splash(tgt.x, tgt.y); this.burstCatch(A, tgt); } });
        this.crew(A, (F, ft) => this.fx.push({ type: 'net', t: 0, dur: 1.0, x: ft.x, y: ft.y, s: 0.6, done: () => { splash(ft.x, ft.y); this.burstCatch(A, ft, F); } }));
        break;
      case 'bolt':
        Sfx.play('zap'); fx.flash = 0.45; fx.flashColor = '#fffbe0'; fx.shake = Math.max(fx.shake || 0, 8);
        this.fx.push({ type: 'bolt', t: 0, dur: 0.6, x: tgt.x, y: tgt.y, pts: this.boltPts(tgt) });
        setTimeout(() => { burst(tgt.x, tgt.y, 30, ['#fffbe0', '#fff07a', '#7ad8ff'], 260, 'star'); this.burstCatch(A, tgt); }, 250);
        this.crew(A, (F, ft) => { this.fx.push({ type: 'bolt', t: 0, dur: 0.5, x: ft.x, y: ft.y, pts: this.boltPts(ft) }); setTimeout(() => { burst(ft.x, ft.y, 16, ['#fffbe0', '#fff07a', '#7ad8ff'], 200, 'star'); this.burstCatch(A, ft, F); }, 200); }, 160);
        break;
      case 'harpoon': {
        const bc = Boss.active(), at = bc ? { x: POND.x, y: POND.y - 10 } : tgt;
        Sfx.play('whoosh');
        this.fx.push({ type: 'throw', item: 'harpoon', t: 0, dur: 0.55, x0: hand.x, y0: hand.y, x1: at.x, y1: at.y, done: () => {
          this.boom(at, 0.8, col);
          if (bc) { const d = Boss.direct(A.dmg * abilMult(S, id)); addText(at.x, at.y - 120, '−' + fmt(d), '#ff5a6a', 40, 1.6); Sfx.play('legendary'); }
          else this.burstCatch(A, at);
        } });
        this.crew(A, (F, ft, k) => { const fa = bc ? { x: POND.x + (Math.random() - 0.5) * 120, y: POND.y - 10 + (Math.random() - 0.5) * 40 } : ft;
          this.fx.push({ type: 'throw', item: 'harpoon', t: 0, dur: 0.5, x0: F.hand.x, y0: F.hand.y, x1: fa.x, y1: fa.y, done: () => {
            this.boom(fa, 0.5, col, true);
            if (bc) { const d = Boss.direct(A.dmg * abilMult(S, id) * 0.2); if (d) addText(fa.x, fa.y - 90, '−' + fmt(d), '#ff8a9a', 26, 1.3); }
            else this.burstCatch(A, fa, F);
          } }); });
        break; }
      case 'wave':
        Sfx.play('whoosh'); setTimeout(() => Sfx.play('splash'), 300);
        this.fx.push({ type: 'wave', t: 0, dur: 1.4, done: () => { fx.shake = Math.max(fx.shake || 0, 10); this.burstCatch(A, { x: POND.x, y: POND.y + 40 }); } });
        break;
      case 'stars':
        Sfx.play('power');
        this.fx.push({ type: 'stars', t: 0, dur: 1.2, seeds: [0, 1, 2, 3, 4, 5].map(() => ({ x: POND.x + (Math.random() - 0.5) * POND.rx * 1.2, y: POND.y + (Math.random() - 0.5) * POND.ry * 0.7, d: Math.random() * 0.4 })), done: () => { burst(POND.x, POND.y, 40, ['#fff', '#ffe07a', '#c8b8ff'], 260, 'star'); this.burstCatch(A, { x: POND.x, y: POND.y }); } });
        break;
      case 'rainbow':
        Sfx.play('legendary');
        this.fx.push({ type: 'rainbow', t: 0, dur: 2.2 });
        setTimeout(() => this.burstCatch(A, { x: POND.x, y: POND.y }), 700);
        break;
      case 'divine':
        Sfx.play('legendary'); setTimeout(() => Sfx.play('boom'), 500); fx.flash = 0.6; fx.flashColor = '#fff3b0';
        this.fx.push({ type: 'divine', t: 0, dur: 2.4 });
        this.buff(id);
        setTimeout(() => { fx.shake = Math.max(fx.shake || 0, 14); this.burstCatch(A, { x: POND.x, y: POND.y }); }, 800);
        break;
      default:
        this.instant(A, id, col);
    }
    UI.renderPotionHud && UI.renderPotionHud();
    this.renderBar(true);
  },
  instant(A, id, col) {
    const a = S.currentArea;
    if (A.kind === 'buff') { this.buff(id); Sfx.play('power'); this.fx.push({ type: A.fx === 'whirl' ? 'whirl' : 'aura', t: 0, dur: A.fx === 'whirl' ? 2 : 1.3, col }); UI.toast(abilIcon(id), A.name + ' aktiv!', abilEffectText(id), col); return; }
    if (A.kind === 'coins') {
      const v = Math.max(100, Math.round(incomePerSecond(S) * A.secs * abilMult(S, id)));
      earn(S, v); Sfx.play('coin'); setTimeout(() => Sfx.play('coin'), 150);
      this.fx.push({ type: 'coins', t: 0, dur: 1.4, seeds: Array.from({ length: 26 }, () => ({ x: PLAYER_POS.x + (Math.random() - 0.5) * 260, d: Math.random() * 0.6, s: 0.7 + Math.random() * 0.6 })) });
      addText(PLAYER_POS.x, PLAYER_POS.y - 140, '+' + fmt(v) + ' Coins', '#ffd23a', 34, 1.8);
      return;
    }
    if (A.kind === 'items') {
      const n = Math.round((A.rolls + A.rl * ((S.abil[id] || 1) - 1)) * (1 + skillStat(S, 'abpow')) * (1 + 0.25 * this.crewList().length)), got = {};
      for (let k = 0; k < n; k++) rollItems(S, a, 10).forEach(x => got[x] = (got[x] || 0) + 1);
      Sfx.play('splash');
      this.fx.push({ type: 'bubbles', t: 0, dur: 1.6, x: POND.x, y: POND.y });
      const ids = Object.keys(got);
      ids.slice(0, 6).forEach((x, k) => { const it = ITEMS[x]; addText(POND.x, POND.y - 60 - k * 26, '+' + got[x] + ' ' + it.name, it.color || '#e8f0ff', 20, 2); UI.recentAdd('i:' + x, it.name, itemIcon(x, 40), it.color || '#e8f0ff', got[x], 10); });
      if (!ids.length) addText(POND.x, POND.y - 60, 'Nur Schlamm…', '#c8cee0', 22, 1.5);
      else setTimeout(() => Sfx.play('coin'), 300);
      return;
    }
    if (A.kind === 'reset') {
      let n = 0; for (const k in S.abCd) if (k !== id && S.abCd[k] > Date.now()) { delete S.abCd[k]; n++; }
      Sfx.play('power'); this.fx.push({ type: 'time', t: 0, dur: 1.5, col });
      addText(PLAYER_POS.x, PLAYER_POS.y - 140, n ? n + ' Fähigkeit' + (n > 1 ? 'en' : '') + ' wieder bereit!' : 'Alles schon bereit', col, 24, 1.6);
    }
  },
  buff(id) { S.abBuff[id] = Date.now() + abilDur(S, id); xbInvalidate(); },
  // sofort mehrere Fische fangen (Granate, Netz, Tsunami …)
  // Fischer im aktuellen Gebiet, die gerade am Teich sind
  crewList() { const a = S.currentArea, out = []; for (let i = 0; i < 6; i++) { const f = S.fishers[a][i]; if (f && f.hired && !fisherAway(S, a, i)) out.push(i); } return out; },
  // alle Fischer machen mit: Ziel im Teich vor dem jeweiligen Fischer
  crew(A, fn, step) {
    this.crewList().forEach((i, k) => setTimeout(() => {
      if (!S || VISIT) return;
      const p = fisherPos(i), q = 0.5 + Math.random() * 0.2;
      const ft = { x: p.x + (POND.x - p.x) * q + (Math.random() - 0.5) * 40, y: p.y + (POND.y - p.y) * q + (Math.random() - 0.5) * 24 };
      fisherSwing[S.currentArea][i] = SWING_TIME;
      fn({ i, pos: p, hand: { x: p.x + (p.x < POND.x ? 16 : -16), y: p.y - 55 } }, ft, k);
    }, 120 + k * (step || 110)));
  },
  burstCatch(A, pos, F) {
    if (!S || VISIT) return;
    if (Dungeon.run) { if (!F) Dungeon.abilityHit(A, abilCount(S, A.id) * (1 + 0.5 * this.crewList().length)); return; }
    const a = S.currentArea, crewN = this.crewList().length, wide = ['wave', 'stars', 'rainbow', 'divine'].includes(A.fx);
    const n = F ? Math.max(1, Math.round(abilCount(S, A.id) * 0.5)) : Math.round(abilCount(S, A.id) * (wide ? 1 + 0.15 * crewN : 1));
    const luck = (F ? fisherLuck(S, a, F.i) : areaLuck(S, a)) * A.luck, to = F ? F.pos : PLAYER_POS, agg = {};
    for (let k = 0; k < n; k++) { const f = rollFish(a, luck), vr = A.vr || rollVariant(S), key = f.id + '|' + vr; (agg[key] = agg[key] || { f, vr, n: 0 }).n++; }
    const drops = []; for (let k = 0; k < Math.ceil(n / 3); k++) drops.push(...rollItems(S, a, F ? 1 + fisherStat(S, a, F.i, 'items') : 1));
    const groups = Object.values(agg).sort((x, y) => y.f.r - x.f.r || y.vr - x.vr);
    groups.forEach((g, k) => {
      const res = addFish(S, g.f, g.n, g.vr), bob = { x: pos.x + (Math.random() - 0.5) * 140, y: pos.y + (Math.random() - 0.5) * 60 };
      setTimeout(() => onCatch(g.f, g.n, res, to, bob, false, false, { drops: k === 0 ? drops : [], vr: g.vr }), Math.min(k, 14) * 70);
    });
    const best = groups[0];
    addText(pos.x, pos.y - 40, n + (n === 1 ? ' Fisch!' : ' Fische!'), abilColor(A.id), F ? 22 : 32, 1.8);
    if (best && best.f.r >= 4) setTimeout(() => Sfx.play('legendary'), 200); else if (!F) Sfx.play('catch');
  },
  boom(p, size, col, quiet) {
    if (!quiet) Sfx.play('boom'); fx.shake = Math.max(fx.shake || 0, 7 * size); fx.flash = 0.2 * size; fx.flashColor = '#fff3d0';
    splash(p.x, p.y); burst(p.x, p.y, Math.round(26 * size), ['#ffffff', '#bfe8ff', '#7ac8ff', '#ffd27a'], 240 * size, 'dot'); burst(p.x, p.y - 10, Math.round(10 * size), ['#ffb03a', '#ff5a3a', '#fff07a'], 160 * size, 'star');
    this.fx.push({ type: 'ring', t: 0, dur: 0.8, x: p.x, y: p.y, s: size, col });
    this.fx.push({ type: 'column', t: 0, dur: 0.9, x: p.x, y: p.y, s: size });
  },
  boltPts(p) { const pts = [[p.x + (Math.random() - 0.5) * 80, -60]]; for (let k = 1; k <= 9; k++) pts.push([p.x + (Math.random() - 0.5) * 70 * (1 - k / 10), -60 + (p.y + 60) * k / 9]); pts[pts.length - 1] = [p.x, p.y]; return pts; },

  // ---------------- Zeichnen (Weltkoordinaten) ----------------
  draw(ctx, t) {
    const dt = Math.min(0.1, Math.max(0, t - (this.lastT || t))); this.lastT = t;
    // dauerhafter Schimmer bei aktiven Zeit-Boni
    const act = Object.keys(S.abBuff || {}).filter(id => S.abBuff[id] > Date.now());
    if (act.length) {
      ctx.save(); act.slice(0, 3).forEach((id, k) => {
        const c = abilColor(id), p = 0.5 + 0.5 * Math.sin(t * 3 + k * 2);
        ctx.globalAlpha = 0.28 + 0.2 * p; ctx.strokeStyle = c; ctx.lineWidth = 3; ctx.shadowColor = c; ctx.shadowBlur = 14;
        ell(ctx, PLAYER_POS.x, PLAYER_POS.y + 4, 46 + k * 10 + p * 4, 14 + k * 3 + p); ctx.stroke();
      }); ctx.restore();
    }
    for (let i = this.fx.length - 1; i >= 0; i--) {
      const e = this.fx[i]; e.t += dt; const k = Math.min(1, e.t / e.dur);
      ctx.save(); this.drawFx(ctx, e, k, t); ctx.restore();
      if (e.t >= e.dur) { this.fx.splice(i, 1); if (e.done) e.done(); }
    }
  },
  drawFx(ctx, e, k, t) {
    switch (e.type) {
      case 'throw': {
        const x = e.x0 + (e.x1 - e.x0) * k, y = e.y0 + (e.y1 - e.y0) * k - Math.sin(k * Math.PI) * (e.item === 'harpoon' ? 60 : 170);
        ctx.translate(x, y); if (e.item !== 'harpoon') ctx.scale(1.5, 1.5); ctx.lineWidth = 3; ctx.strokeStyle = OL;
        if (e.item === 'grenade') {
          ctx.rotate(t * 10); ctx.fillStyle = '#4a7a3a'; circ(ctx, 0, 0, 13); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#7a9a6a'; ctx.fillRect(-5, -19, 10, 7); ctx.strokeRect(-5, -19, 10, 7);
          ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.moveTo(0, -12); ctx.lineTo(0, 12); ctx.stroke();
        } else if (e.item === 'dynamite') {
          ctx.rotate(t * 8); ['#e83a2a', '#ff5a3a', '#e83a2a'].forEach((c, j) => { ctx.fillStyle = c; ctx.fillRect(-15 + j * 10, -16, 9, 32); ctx.strokeRect(-15 + j * 10, -16, 9, 32); });
          ctx.strokeStyle = '#2b1d12'; ctx.beginPath(); ctx.moveTo(0, -16); ctx.quadraticCurveTo(6, -26, 14, -26); ctx.stroke();
          ctx.fillStyle = '#ffd23a'; ctx.shadowColor = '#ffb03a'; ctx.shadowBlur = 14; star5(ctx, 15, -27, 6 + Math.sin(t * 30) * 2, t * 9); ctx.fill();
        } else {
          const ang = Math.atan2(e.y1 - e.y0, e.x1 - e.x0) - Math.cos(k * Math.PI) * 0.5;
          ctx.rotate(ang); ctx.strokeStyle = '#c8d8e8'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(10, 0); ctx.stroke();
          ctx.fillStyle = '#a8d8ff'; ctx.shadowColor = '#a8d8ff'; ctx.shadowBlur = 16; ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(8, -10); ctx.lineTo(12, 0); ctx.lineTo(8, 10); ctx.closePath(); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = OL; ctx.stroke();
        }
        break; }
      case 'ring':
        ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 8 * (1 - k) + 2; ctx.shadowColor = e.col; ctx.shadowBlur = 20;
        ell(ctx, e.x, e.y, 30 + k * 150 * e.s, 10 + k * 50 * e.s); ctx.stroke();
        ctx.globalAlpha = (1 - k) * 0.6; ctx.lineWidth = 4; ell(ctx, e.x, e.y, 20 + k * 90 * e.s, 7 + k * 30 * e.s); ctx.stroke();
        break;
      case 'column': {
        const h = Math.sin(k * Math.PI) * 140 * e.s, w = 26 * e.s * (1 - k * 0.4);
        const g = ctx.createLinearGradient(0, e.y - h, 0, e.y); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.3, 'rgba(220,245,255,0.85)'); g.addColorStop(1, 'rgba(120,200,255,0.9)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(e.x - w, e.y); ctx.quadraticCurveTo(e.x - w * 0.4, e.y - h * 0.6, e.x, e.y - h); ctx.quadraticCurveTo(e.x + w * 0.4, e.y - h * 0.6, e.x + w, e.y); ctx.closePath(); ctx.fill();
        break; }
      case 'net': {
        const s = 0.2 + easeOutBack(Math.min(1, k * 1.4)) * 0.8, R = 120 * s * (e.s || 1), lift = k > 0.75 ? (k - 0.75) * 4 : 0;
        ctx.translate(e.x, e.y - lift * 40); ctx.globalAlpha = 1 - lift * 0.8; ctx.strokeStyle = '#e8d8b0'; ctx.lineWidth = 2.5;
        ctx.save(); ell(ctx, 0, 0, R, R * 0.4); ctx.clip();
        for (let x = -R; x <= R; x += 16) { ctx.beginPath(); ctx.moveTo(x, -R); ctx.lineTo(x + R * 0.3, R); ctx.stroke(); }
        for (let x = -R; x <= R; x += 16) { ctx.beginPath(); ctx.moveTo(x, -R); ctx.lineTo(x - R * 0.3, R); ctx.stroke(); }
        ctx.restore(); ctx.lineWidth = 5; ctx.strokeStyle = '#c8a070'; ell(ctx, 0, 0, R, R * 0.4); ctx.stroke();
        break; }
      case 'bolt':
        ctx.globalAlpha = (1 - k) * (0.6 + 0.4 * Math.sin(t * 60)); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        [[14, 'rgba(255,240,150,0.4)'], [6, '#fff07a'], [2.5, '#ffffff']].forEach(([w, c]) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.shadowColor = '#fff07a'; ctx.shadowBlur = 24; ctx.beginPath(); e.pts.forEach((p, j) => j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); });
        break;
      case 'wave': {
        const x = POND.x - POND.rx - 200 + k * (POND.rx * 2 + 400), h = 120 * Math.sin(Math.min(1, k * 1.3) * Math.PI);
        const g = ctx.createLinearGradient(x - 200, 0, x + 60, 0); g.addColorStop(0, 'rgba(60,160,255,0)'); g.addColorStop(0.7, 'rgba(70,170,255,0.75)'); g.addColorStop(1, 'rgba(230,248,255,0.95)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 220, POND.y + 140); ctx.lineTo(x - 220, POND.y + 60 - h * 0.3);
        ctx.quadraticCurveTo(x - 40, POND.y - h * 1.2, x + 40, POND.y + 20 - h * 0.6); ctx.quadraticCurveTo(x + 20, POND.y + 80, x + 60, POND.y + 140); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - 160, POND.y + 50 - h * 0.6); ctx.quadraticCurveTo(x - 40, POND.y - h * 1.2, x + 40, POND.y + 20 - h * 0.6); ctx.stroke();
        if (Math.random() < 0.6) burst(x + 30, POND.y - h * 0.5, 2, ['#ffffff', '#bfe8ff'], 120, 'dot');
        break; }
      case 'stars':
        e.seeds.forEach(sd => {
          const q = Math.min(1, Math.max(0, (k - sd.d) / 0.55)); if (q <= 0 || q >= 1) return;
          const x0 = sd.x - 260, y0 = -60, x = x0 + (sd.x - x0) * q, y = y0 + (sd.y - y0) * q;
          const g = ctx.createLinearGradient(x - 120, y - 140, x, y); g.addColorStop(0, 'rgba(255,240,180,0)'); g.addColorStop(1, 'rgba(255,240,180,0.9)');
          ctx.strokeStyle = g; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 100, y - 115); ctx.lineTo(x, y); ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.shadowColor = '#ffe07a'; ctx.shadowBlur = 20; star5(ctx, x, y, 12, t * 6); ctx.fill();
          if (q > 0.93) burst(sd.x, sd.y, 6, ['#fff', '#ffe07a'], 160, 'star');
        });
        break;
      case 'rainbow': {
        const a = Math.sin(k * Math.PI);
        ['#ff5a5a', '#ffa03a', '#ffe03a', '#5aff8a', '#5ac8ff', '#a86aff'].forEach((c, j) => { ctx.globalAlpha = a * 0.75; ctx.strokeStyle = c; ctx.lineWidth = 14; ctx.beginPath(); ctx.ellipse(POND.x, POND.y + 60, POND.rx + 40 - j * 14, 260 - j * 14, 0, Math.PI, Math.PI * 2); ctx.stroke(); });
        if (Math.random() < 0.5) burst(POND.x + (Math.random() - 0.5) * 500, POND.y - 150 + Math.random() * 80, 2, ['#ff5a5a', '#ffd23a', '#5aff8a', '#5ac8ff', '#c85aff'], 80, 'star');
        break; }
      case 'divine': {
        const a = Math.sin(k * Math.PI);
        for (let j = 0; j < 5; j++) {
          const x = POND.x + (j - 2) * 140 + Math.sin(t * 2 + j) * 20, w = 40 + 20 * Math.sin(t * 4 + j);
          const g = ctx.createLinearGradient(0, -50, 0, POND.y + 60); g.addColorStop(0, 'rgba(255,250,210,0)'); g.addColorStop(0.5, 'rgba(255,240,150,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0.85)');
          ctx.globalAlpha = a; ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w * 0.4, -50); ctx.lineTo(x + w * 0.4, -50); ctx.lineTo(x + w, POND.y + 60); ctx.lineTo(x - w, POND.y + 60); ctx.closePath(); ctx.fill();
        }
        ctx.globalAlpha = a * 0.8; ctx.strokeStyle = '#fff07a'; ctx.lineWidth = 6; ctx.shadowColor = '#fff07a'; ctx.shadowBlur = 30; ell(ctx, POND.x, POND.y, POND.rx * (0.5 + k * 0.6), POND.ry * (0.5 + k * 0.6)); ctx.stroke();
        if (Math.random() < 0.7) burst(POND.x + (Math.random() - 0.5) * 600, POND.y + (Math.random() - 0.5) * 200, 3, ['#fff', '#fff07a', '#ffd23a'], 140, 'star');
        break; }
      case 'aura': case 'time':
        for (let j = 0; j < 3; j++) { const q = (k + j / 3) % 1; ctx.globalAlpha = (1 - q) * (1 - k * 0.5); ctx.strokeStyle = e.col; ctx.lineWidth = 5; ctx.shadowColor = e.col; ctx.shadowBlur = 18; ell(ctx, PLAYER_POS.x, PLAYER_POS.y, 30 + q * 110, 10 + q * 36); ctx.stroke(); }
        if (e.type === 'time') { ctx.globalAlpha = 1 - k; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(PLAYER_POS.x, PLAYER_POS.y - 60, 56, -Math.PI / 2, -Math.PI / 2 - k * Math.PI * 4, true); ctx.stroke(); }
        else if (Math.random() < 0.5) burst(PLAYER_POS.x + (Math.random() - 0.5) * 80, PLAYER_POS.y - Math.random() * 80, 1, [e.col, '#fff'], 60, 'star');
        break;
      case 'whirl':
        ctx.translate(POND.x, POND.y); ctx.scale(1, 0.4); ctx.globalAlpha = Math.sin(k * Math.PI) * 0.8; ctx.strokeStyle = '#bfe8ff'; ctx.lineWidth = 6; ctx.lineCap = 'round';
        for (let j = 0; j < 4; j++) { ctx.beginPath(); for (let q = 0; q < 60; q++) { const a = q * 0.18 + j * Math.PI / 2 - t * 5, r = q * 3.4; q ? ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.stroke(); }
        break;
      case 'coins':
        e.seeds.forEach(sd => { const q = Math.min(1, Math.max(0, (k - sd.d) / 0.5)); if (q <= 0 || q >= 1) return; const y = PLAYER_POS.y - 300 + q * 290;
          ctx.globalAlpha = 1 - Math.max(0, q - 0.85) * 6; ctx.save(); ctx.translate(sd.x, y); ctx.scale(Math.cos(t * 9 + sd.x) * sd.s, sd.s); ctx.fillStyle = '#ffd23a'; ctx.strokeStyle = OL; ctx.lineWidth = 3; circ(ctx, 0, 0, 10); ctx.fill(); ctx.stroke(); ctx.restore(); });
        break;
      case 'bubbles':
        for (let j = 0; j < 14; j++) { const q = (k * 1.6 + j / 14) % 1, x = e.x + Math.sin(j * 7.3) * 120 + Math.sin(t * 3 + j) * 8, y = e.y + 40 - q * 140;
          ctx.globalAlpha = (1 - q) * (1 - k * 0.6); ctx.strokeStyle = '#e8f8ff'; ctx.lineWidth = 2.5; circ(ctx, x, y, 4 + (j % 4) * 2); ctx.stroke(); }
        break;
    }
  },

  // ---------------- Leiste über der unteren Leiste ----------------
  renderBar(force) {
    let el = document.getElementById('abil-bar');
    if (!el) { el = document.createElement('div'); el.id = 'abil-bar'; document.getElementById('ui').insertBefore(el, document.getElementById('modal-root')); }
    let h = '';
    if (!VISIT && Object.keys(S.abil).length) {
      const n = abilSlots(S), now = Date.now();
      for (let k = 0; k < n; k++) {
        const id = S.abEq[k];
        if (!id) { h += '<button class="ab-btn empty" data-act="open" data-p="artifacts" title="Fähigkeit ausrüsten"><span class="ab-plus">+</span><span class="ab-key">' + (k + 1) + '</span></button>'; continue; }
        const A = ABIL[id], left = Math.max(0, (S.abCd[id] || 0) - now), tot = abilCd(S, id), R = abilRar(id), buff = S.abBuff[id] > now;
        h += '<button class="ab-btn r' + A.r + (left ? ' cd' : ' ready') + (buff ? ' on' : '') + '" data-act="a_use" data-k="' + k + '" style="--rc:' + R.color + ';--p:' + (left ? Math.round(left / tot * 100) : 0) + '%" title="' + A.name + ' (' + R.name + ', Stufe ' + S.abil[id] + ') – ' + abilEffectText(id) + '">' +
          '<i class="ab-ic">' + abilIcon(id) + '</i><span class="ab-key">' + (k + 1) + '</span>' + (left ? '<span class="ab-cd">' + (left > 60000 ? Math.ceil(left / 60000) + 'm' : Math.ceil(left / 1000) + 's') + '</span>' : '') + '</button>';
      }
    }
    if (force || h !== this._bar) { el.innerHTML = h; this._bar = h; el.style.display = h ? '' : 'none'; }
  },

  // ---------------- Fenster: Artefakte ----------------
  panels: {
    artifacts() {
      const slots = abilSlots(S), owned = Object.keys(S.abil).length;
      let body = '<div class="inv-head"><div>Rolle <b>Artefakte</b>, um Spezialfähigkeiten zu bekommen – wie beim Verzaubern: je wertvoller das Artefakt, desto höher die Chance auf seltene Kräfte. Doppelte Fähigkeiten steigen eine Stufe auf (max. ' + ABIL_MAX_LVL + '). Artefakte findest du beim Angeln, auf Expeditionen und bei Weltbossen.</div><div class="sub">' + owned + '/' + ABILITIES.length + ' entdeckt</div></div>';
      // Ausgerüstet
      body += '<div class="section-title">Ausgerüstet <small>(Tasten 1–' + slots + ' oder Klick in der Leiste)</small></div><div class="ab-eq">';
      for (let k = 0; k < slots; k++) {
        const id = S.abEq[k];
        body += id ? '<div class="ab-eqs r' + ABIL[id].r + '" style="--rc:' + abilRar(id).color + '"><span class="ab-key">' + (k + 1) + '</span><i class="ab-ic">' + abilIcon(id) + '</i><div><b>' + ABIL[id].name + '</b><div class="sub">Stufe ' + S.abil[id] + ' · ' + Math.round(abilCd(S, id) / 1000) + ' s Abklingzeit</div></div><button class="btn grey small" data-act="a_eq" data-id="' + id + '">Ablegen</button></div>'
          : '<div class="ab-eqs empty"><span class="ab-key">' + (k + 1) + '</span><div class="sub">Freier Platz – unten eine Fähigkeit ausrüsten</div></div>';
      }
      if (slots < 4) body += '<div class="ab-eqs empty locked">' + ICONS.lock + '<div class="sub">4. Platz: Reliktkunde Stufe 3 im Fähigkeitenbaum</div></div>';
      body += '</div>';
      // Artefakte rollen
      body += '<div class="section-title">Artefakte rollen</div><div class="art-grid">';
      ARTIFACTS.forEach(ar => {
        const have = S.items[ar.id] || 0, ch = abilChances(artLuck(S, ar.id));
        body += '<div class="art-card' + (have ? '' : ' none') + '" style="--ac:' + ar.color + '"><img src="' + itemIcon(ar.id, 64) + '"><div class="name">' + ar.name + '</div><div class="sub">×' + fmt(have) + ' · Glück ×' + (+artLuck(S, ar.id).toFixed(1)) + '</div>' +
          '<div class="art-ch">' + ch.map((c, r) => c > 0.00001 ? '<span style="color:' + ABIL_RARITIES[r].color + '" title="' + ABIL_RARITIES[r].name + '">' + (c >= 0.1 ? Math.round(c * 100) : c >= 0.01 ? (c * 100).toFixed(1) : (c * 100).toFixed(2)) + '%</span>' : '').join('') + '</div>' +
          '<div class="btnrow"><button class="btn gold small ' + (have ? '' : 'disabled') + '" data-act="a_roll" data-id="' + ar.id + '" data-n="1">Rollen</button><button class="btn blue small ' + (have >= 2 ? '' : 'disabled') + '" data-act="a_roll" data-id="' + ar.id + '" data-n="10">×' + Math.min(10, Math.max(2, have)) + '</button></div></div>';
      });
      body += '</div>';
      // letztes Ergebnis
      const L = Abil.lastRoll;
      if (L && Date.now() - L.t < 60000) {
        const best = L.res.slice().sort((a, b) => b.r - a.r || b.isNew - a.isNew)[0];
        body += '<div class="ab-result r' + best.r + '" style="--rc:' + ABIL_RARITIES[best.r].color + '"><i class="ab-ic big">' + abilIcon(best.id) + '</i><div class="grow"><div class="ab-rr">' + ABIL_RARITIES[best.r].name + (best.isNew ? ' · <b class="new">NEU!</b>' : best.cr ? ' · bereits Maximalstufe → +' + best.cr + ' Kristalle' : ' · Stufe ' + best.lvl) + '</div><div class="ab-rn">' + ABIL[best.id].name + '</div><div class="sub">' + ABIL[best.id].desc + '</div></div>' +
          (L.res.length > 1 ? '<div class="ab-mini">' + L.res.map(x => '<i class="r' + x.r + '" style="--rc:' + ABIL_RARITIES[x.r].color + '" title="' + ABIL[x.id].name + '">' + abilIcon(x.id) + (x.isNew ? '<b>!</b>' : '') + '</i>').join('') + '</div>' : '') + '</div>';
      }
      // Sammlung
      body += '<div class="section-title">Alle Spezialfähigkeiten</div><div class="ab-grid">';
      ABILITIES.forEach(A => {
        const l = S.abil[A.id] || 0, R = ABIL_RARITIES[A.r], eq = S.abEq.includes(A.id);
        if (!l) { body += '<div class="ab-card unknown r' + A.r + '" style="--rc:' + R.color + '"><i class="ab-ic">' + ICONS.lock + '</i><div class="name">???</div><div class="ab-tag">' + R.name + '</div></div>'; return; }
        body += '<div class="ab-card r' + A.r + (eq ? ' eq' : '') + '" style="--rc:' + R.color + '"><i class="ab-ic">' + abilIcon(A.id) + '</i><div class="name">' + A.name + '</div><div class="ab-tag">' + R.name + ' · Stufe ' + l + '/' + ABIL_MAX_LVL + '</div>' +
          '<div class="sub">' + A.desc + '</div><div class="ab-eff">' + abilEffectText(A.id) + '</div><div class="sub">' + ICONS.clock + ' ' + fmtDur(abilCd(S, A.id) / 1000) + '</div>' +
          '<button class="btn small ' + (eq ? 'grey' : 'green') + '" data-act="a_eq" data-id="' + A.id + '">' + (eq ? 'Ablegen' : 'Ausrüsten') + '</button></div>';
      });
      return { title: 'Artefakte', body: body + '</div>' };
    },
  },
  action(act, d) {
    switch (act) {
      case 'use': this.use(+d.k); return;
      case 'eq': if (equipAbil(S, d.id)) Sfx.play('click'); break;
      case 'roll': {
        const n = Math.min(+d.n || 1, S.items[d.id] || 0), res = [];
        for (let k = 0; k < n; k++) { const r = rollAbility(S, d.id); if (r) res.push(r); }
        if (!res.length) { Sfx.play('error'); break; }
        this.lastRoll = { t: Date.now(), res };
        const best = res.slice().sort((a, b) => b.r - a.r)[0];
        Sfx.play(best.r >= 3 ? 'legendary' : best.r >= 1 ? 'epic' : 'buy');
        if (best.r >= 3) { UI.toast(abilIcon(best.id), ABIL_RARITIES[best.r].name.toUpperCase() + '!', ABIL[best.id].name + (best.isNew ? ' – neue Spezialfähigkeit!' : ' – Stufe ' + best.lvl), ABIL_RARITIES[best.r].color); fx.flash = 0.3; fx.flashColor = ABIL_RARITIES[best.r].color; }
        res.filter(x => x.isNew && x !== best).forEach(x => UI.toast(abilIcon(x.id), 'Neue Fähigkeit', ABIL[x.id].name + ' (' + ABIL_RARITIES[x.r].name + ')', ABIL_RARITIES[x.r].color));
        break; }
    }
    if (UI.modal) UI.renderModal(true);
    this.renderBar(true);
  },
};
