// ============================================================
//  ANGEL TYCOON – Ladebildschirm
//  Lädt Schrift, Icons und Hintergrund vor, zeigt Tipps,
//  danach "SPIELEN" (startet auch Musik/Sound).
// ============================================================
const LOADER_TIPS = [
  'Klicke schnell, wenn am Bobber ein „!“ erscheint – perfekte Fänge geben doppeltes Glück.',
  'Selbst angeln findet 4× häufiger Items als deine Fischer.',
  'Rechtsklick auf Tränke im Inventar: x1, x10 oder Max benutzen.',
  'Sperre wichtige Fische mit dem Schloss, damit sie nicht verkauft werden.',
  'Tägliche Aufgaben erneuern sich um Mitternacht, wöchentliche am Montag.',
  'Deine Fischer arbeiten auch weiter, wenn das Spiel geschlossen ist.',
  'Schuhe klonen Fische, Oberteile bringen Bonus-Coins direkt beim Fang.',
  'Hole dir Index-Belohnungen ab – jede gibt +5% Fischwert im Gebiet.',
  'Leertaste = Auswerfen. F11 = Vollbild.',
];
const Loader = {
  async run(onPlay) {
    const el = document.getElementById('loading'), bar = document.getElementById('ld-bar'), txt = document.getElementById('ld-text'), btn = document.getElementById('ld-play');
    let tip = Math.floor(Math.random() * LOADER_TIPS.length);
    const tipEl = document.getElementById('ld-tip'); tipEl.textContent = LOADER_TIPS[tip];
    const tipTimer = setInterval(() => { tip = (tip + 1) % LOADER_TIPS.length; tipEl.classList.add('fade'); setTimeout(() => { tipEl.textContent = LOADER_TIPS[tip]; tipEl.classList.remove('fade'); }, 300); }, 4000);
    const t0 = performance.now();
    const frame = () => new Promise(r => requestAnimationFrame(() => r()));
    const set = (p, t) => { bar.style.width = (p * 100).toFixed(1) + '%'; txt.textContent = t; };
    // Aufgaben-Liste (echte Vorbereitungen)
    const jobs = [];
    jobs.push(['Lade Schriftarten…', async () => { if (document.fonts) { await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]); await Promise.all(['400', '600', '700'].map(w => document.fonts.load(w + ' 20px Fredoka').catch(() => {}))); } }]);
    Object.values(FISH).forEach(f => jobs.push(['Fische werden gefüttert…', () => { fishIcon(f, 64); fishIcon(f, 80, !S.caught[f.id]); fishIcon(f, 40, !S.caught[f.id]); }]));
    Object.keys(ITEMS).forEach(id => jobs.push(['Tränke werden gebraut…', () => { itemIcon(id, 80); itemIcon(id, 40); itemIcon(id, 32); }]));
    GEAR.forEach(g => [0, 1, 2].forEach(t => jobs.push(['Ausrüstung wird poliert…', () => { gearIcon(g.id, t, 72); gearIcon(g.id, t, 40); }])));
    AREAS.forEach((A, a) => A.fishers.forEach((f, i) => jobs.push(['Fischer packen ihre Angeln…', () => { charIcon(fisherLook(a, i), 110); charIcon(fisherLook(a, i), 200, true); }])));
    jobs.push(['Male den Teich…', () => { bgKey = ''; ensureBackground(); }]);
    let lastFrame = performance.now();
    for (let i = 0; i < jobs.length; i++) {
      set(i / jobs.length, jobs[i][0]);
      await jobs[i][1]();
      if (performance.now() - lastFrame > 30) { await frame(); lastFrame = performance.now(); }
    }
    // kurze Mindestzeit, damit der Bildschirm nicht nur aufblitzt
    while (performance.now() - t0 < 1800) { set(Math.min(1, (performance.now() - t0) / 1800), 'Fast fertig…'); await frame(); }
    set(1, 'Bereit!');
    UI.refreshAll && UI.refreshAll();
    el.classList.add('ready');
    let started = false;
    const go = (e) => {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      if (started) return; started = true;
      window.removeEventListener('keydown', key, true);
      clearInterval(tipTimer);
      Sfx.init(); Sfx.play('unlock');
      el.classList.add('out'); setTimeout(() => el.remove(), 700);
      onPlay && onPlay();
    };
    const key = e => { if (e.code === 'Space' || e.code === 'Enter') go(e); };
    btn.addEventListener('pointerdown', go, { once: true });
    window.addEventListener('keydown', key, true);
  },
};
