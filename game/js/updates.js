// ============================================================
//  ANGEL TYCOON – Updates (nur in der installierten Desktop-Version)
//  Sucht beim Start und alle 30 Min. auf GitHub nach einer neuen Version,
//  lädt sie im Hintergrund und installiert sie per Klick mit Neustart.
// ============================================================
const Upd = {
  st: { state: 'idle' }, info: null, auto: false,
  init() {
    if (!window.updater) return;
    updater.version().then(i => { this.info = i; if (i.status && i.status.state) this.st = i.status; }).catch(() => {});
    updater.onStatus(s => {
      const prev = this.st.state; this.st = s;
      if (s.state === 'downloading' && prev !== 'downloading') UI.toast(ICONS.up, 'Update gefunden!', 'Version ' + s.version + ' wird im Hintergrund geladen…', '#43a8ff');
      if (s.state === 'ready' && prev !== 'ready') { UI.toast(ICONS.up, 'Update bereit!', 'Version ' + s.version + ' – unter Einstellungen → Updates neu starten', '#6aff7a'); Sfx.play('unlock'); }
      if (s.state === 'latest' && !this.auto) UI.toast(ICONS.up, 'Alles aktuell', 'Du hast die neueste Version (v' + (s.current || '') + ')', '#c8cee0');
      if (s.state === 'error' && !this.auto) UI.toast(ICONS.up, 'Update-Suche fehlgeschlagen', s.message || 'Keine Verbindung', '#ff6a7a');
      this.auto = false;
    });
    setTimeout(() => this.check(true), 8000);
    setInterval(() => this.check(true), 30 * 60 * 1000);
  },
  check(auto) { if (!window.updater) return; this.auto = !!auto; if (!auto) this.st = { state: 'checking' }; updater.check().catch(() => {}); },
  install() { if (!window.updater || this.st.state !== 'ready') return; saveGame(); UI.toast(ICONS.up, 'Update wird installiert', 'Das Spiel startet gleich neu…', '#6aff7a'); setTimeout(() => updater.install(), 400); },
  // Hardware-Beschleunigung (nur Desktop-Version)
  gfx: null, gfxWant: null,
  gfxHtml() {
    if (!window.gfx) return '';
    if (!this.gfx) { this.gfx = { off: false, loading: true }; window.gfx.get().then(r => { this.gfx = r; this.gfxWant = r.off; }); }
    const want = this.gfxWant === null ? this.gfx.off : this.gfxWant, changed = want !== this.gfx.off;
    return '<div class="row"><div class="grow"><div class="name">Hardware-Beschleunigung (Grafikkarte)</div><div class="sub">Wenn der Bildschirm weiß flackert oder das Spiel trotz Potato-Modus ruckelt, probier sie <b>aus</b> zu schalten – manche Grafiktreiber vertragen sich nicht mit dem Spiel. Wirkt erst nach einem Neustart.' + (changed ? ' <span class="warn">Neustart nötig!</span>' : '') + '</div></div>' +
      '<button class="btn small ' + (want ? 'grey' : 'green') + '" data-act="gfxTog">' + (want ? 'Aus' : 'An') + '</button>' + (changed ? ' <button class="btn small gold" data-act="gfxRestart">Jetzt neu starten</button>' : '') + '</div>';
  },
  gfxToggle() { if (!window.gfx || !this.gfx) return; const want = !(this.gfxWant === null ? this.gfx.off : this.gfxWant); this.gfxWant = want; window.gfx.set(want); },
  gfxRestart() { try { saveGame(); } catch (e) {} window.gfx.restart(); },
  html() {
    const i = this.info, s = this.st, cur = (i && i.version) || (s && s.current) || '';
    let row;
    if (!window.updater) row = '<div class="grow"><div class="name">Automatische Updates</div><div class="sub">Nur in der Desktop-Version verfügbar.</div></div>';
    else if (i && !i.supported) row = '<div class="grow"><div class="name">Version ' + cur + '</div><div class="sub">' + (i.portable ? 'Automatische Updates gibt es nur in der installierten Version – lade dir einmal <b>AngelTycoon-Setup</b> von GitHub herunter.' : 'Automatische Updates sind in der Entwickler-Version aus.') + '</div></div>';
    else {
      const btn = (cls, act, txt, dis) => '<button class="btn small ' + cls + (dis ? ' disabled' : '') + '" data-act="' + act + '">' + txt + '</button>';
      let sub = '', b = btn('blue', 'updCheck', 'Nach Updates suchen');
      switch (s.state) {
        case 'checking': sub = 'Suche nach Updates…'; b = btn('grey', 'updCheck', 'Suche…', true); break;
        case 'latest': sub = '<span class="ok">✔ Du hast die neueste Version.</span>'; break;
        case 'downloading': sub = 'Lade Version <b>' + s.version + '</b>… ' + (s.percent || 0) + '%<div class="bar upd-bar"><div style="width:' + (s.percent || 0) + '%"></div></div>'; b = btn('grey', 'updCheck', 'Lädt…', true); break;
        case 'ready': sub = '<span class="ok">Version <b>' + s.version + '</b> ist bereit.</span> Das Spiel speichert, installiert das Update und startet neu.'; b = btn('gold', 'updInstall', 'Neu starten & installieren'); break;
        case 'error': sub = '<span class="warn">Fehler: ' + esc(s.message || 'unbekannt') + '</span>'; b = btn('blue', 'updCheck', 'Erneut versuchen'); break;
        default: sub = 'Sucht beim Start und alle 30 Minuten automatisch.';
      }
      row = '<div class="grow"><div class="name">Version ' + cur + '</div><div class="sub">' + sub + '</div></div>' + b;
    }
    return '<div class="section"><div class="section-title">Updates</div><div class="list"><div class="row upd-row">' + row + '</div></div></div>';
  },
};
