// ============================================================
//  ANGEL TYCOON – Entspannte Hintergrundmusik (live erzeugt)
//  Keine Musikdateien: sanfte Flächen, Bass, Zupf-Melodie,
//  Glöckchen und leises Wasserrauschen über WebAudio.
//  Jedes Gebiet hat eigene Tonart, Tempo und Klangfarbe.
// ============================================================

const MUSIC_THEMES = {
  // Akkorde als Halbtöne relativ zum Grundton, root = MIDI-Note
  forest:   { root: 60, bpm: 70, wave: 'triangle', cutoff: 1100, chords: [[0, 4, 7, 11], [-3, 0, 4, 7], [-7, -3, 0, 4], [-5, -1, 2, 5]], scale: [0, 2, 4, 7, 9], bells: 0.12 },
  mountain: { root: 62, bpm: 64, wave: 'sine',     cutoff: 1400, chords: [[0, 4, 7, 14], [-5, -1, 2, 7], [-3, 0, 4, 9], [-7, -3, 0, 7]], scale: [0, 2, 4, 7, 9], bells: 0.2 },
  lagoon:   { root: 65, bpm: 78, wave: 'triangle', cutoff: 1600, chords: [[0, 4, 7, 9], [2, 5, 9, 12], [-1, 2, 5, 9], [-5, -1, 2, 7]], scale: [0, 2, 4, 7, 9], bells: 0.08, marimba: true },
  moon:     { root: 57, bpm: 58, wave: 'sine',     cutoff: 900,  chords: [[0, 3, 7, 10], [-4, 0, 3, 7], [-7, -4, 0, 3], [-2, 2, 5, 9]], scale: [0, 3, 5, 7, 10], bells: 0.28 },
  crystal:  { root: 59, bpm: 62, wave: 'sine',     cutoff: 1800, chords: [[0, 4, 7, 11], [-1, 2, 7, 11], [-3, 0, 4, 9], [-5, 0, 2, 7]], scale: [0, 2, 4, 7, 11], bells: 0.32 },
  sky:      { root: 64, bpm: 72, wave: 'triangle', cutoff: 2000, chords: [[0, 4, 7, 14], [5, 9, 12, 16], [-3, 0, 4, 11], [7, 11, 14, 17]], scale: [0, 2, 4, 7, 9], bells: 0.22 },
  desert:   { root: 62, bpm: 74, wave: 'triangle', cutoff: 1300, chords: [[0, 4, 7, 10], [1, 5, 8, 12], [0, 4, 7, 10], [-2, 1, 5, 8]], scale: [0, 1, 4, 5, 7, 8, 10], bells: 0.1, marimba: true },
  swamp:    { root: 50, bpm: 56, wave: 'sine',     cutoff: 750,  chords: [[0, 3, 7, 10], [-2, 1, 5, 8], [-5, -2, 2, 5], [-4, 0, 3, 7]], scale: [0, 3, 5, 7, 10], bells: 0.16 },
  void:     { root: 55, bpm: 52, wave: 'sine',     cutoff: 2200, chords: [[0, 7, 14, 19], [-4, 3, 10, 15], [-7, 0, 7, 12], [-2, 5, 12, 17]], scale: [0, 2, 3, 7, 10], bells: 0.35 },
  volcano:  { root: 52, bpm: 66, wave: 'sawtooth', cutoff: 700,  chords: [[0, 3, 7, 10], [-2, 2, 5, 8], [-4, 0, 3, 7], [-5, -1, 2, 7]], scale: [0, 3, 5, 7, 10], bells: 0.1, marimba: true },
};

const Music = {
  ac: null, out: null, musicGain: null, wet: null, playing: false,
  nextTime: 0, step: 0, timer: null, theme: null, waves: null, duckUntil: 0,

  init() {
    Sfx.init(); this.ac = Sfx.ac; if (!this.ac || this.out) return;
    const ac = this.ac;
    this.musicGain = ac.createGain(); this.musicGain.gain.value = 0;
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -24; comp.ratio.value = 3;
    this.musicGain.connect(comp); comp.connect(ac.destination);
    // Hall (künstliche Impulsantwort)
    const len = ac.sampleRate * 3, ir = ac.createBuffer(2, len, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5); }
    const conv = ac.createConvolver(); conv.buffer = ir;
    this.wet = ac.createGain(); this.wet.gain.value = 0.55;
    this.wet.connect(conv); conv.connect(this.musicGain);
    this.out = ac.createGain(); this.out.gain.value = 0.8;
    this.out.connect(this.musicGain); this.out.connect(this.wet);
  },
  volume() { return S.settings.music ? 0.55 * (S.settings.musicVol ?? 0.5) : 0; },
  applyVolume(fast) {
    if (!this.musicGain) return;
    const t = this.ac.currentTime, v = this.duckUntil > t ? this.volume() * 0.35 : this.volume();
    this.musicGain.gain.cancelScheduledValues(t);
    this.musicGain.gain.setTargetAtTime(v, t, fast ? 0.1 : 1.2);
  },
  start() {
    this.init(); if (!this.ac) return;
    if (this.ac.state === 'suspended') this.ac.resume();
    if (this.playing) { this.applyVolume(); return; }
    this.playing = true; this.nextTime = this.ac.currentTime + 0.2; this.step = 0;
    this.startWaves();
    this.applyVolume();
    this.timer = setInterval(() => this.schedule(), 100);
  },
  duck(sec) { if (!this.ac) return; this.duckUntil = this.ac.currentTime + sec; this.applyVolume(true); setTimeout(() => this.applyVolume(), sec * 1000 + 50); },

  midi(n) { return 440 * Math.pow(2, (n - 69) / 12); },
  // Ein Ton mit Hüllkurve
  note(freq, t, dur, o) {
    const ac = this.ac, osc = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
    osc.type = o.wave || 'sine'; osc.frequency.value = freq; if (o.detune) osc.detune.value = o.detune;
    f.type = 'lowpass'; f.frequency.value = o.cutoff || 2000; f.Q.value = 0.5;
    const a = o.attack || 0.01, peak = o.vol || 0.1;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    if (o.sustain) { g.gain.setValueAtTime(peak, t + dur - (o.release || 1)); g.gain.linearRampToValueAtTime(0.0001, t + dur); }
    else g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(f); f.connect(g); g.connect(this.out);
    osc.start(t); osc.stop(t + dur + 0.1);
  },
  schedule() {
    if (!this.playing || !this.ac) return;
    const th = MUSIC_THEMES[AREAS[S.currentArea].theme];
    if (th !== this.theme) { this.theme = th; }
    const spb = 60 / th.bpm / 2;               // Achtelnoten
    while (this.nextTime < this.ac.currentTime + 0.6) {
      const t = this.nextTime, st = this.step;
      const bar = Math.floor(st / 8) % 8, beat = st % 8;
      const chord = th.chords[Math.floor(bar / 2) % th.chords.length];
      const root = th.root;
      if (this.volume() > 0) {
        // Fläche: alle 2 Takte neuer Akkord, weiche Einschwingung
        if (beat === 0 && bar % 2 === 0) {
          const dur = spb * 16 + 1.5;
          chord.forEach((iv, k) => {
            this.note(this.midi(root - 12 + iv), t, dur, { wave: th.wave, vol: 0.035, attack: 1.8, release: 2, sustain: true, cutoff: th.cutoff * 0.7, detune: (k % 2 ? 6 : -6) });
          });
        }
        // Bass auf Schlag 1 und 3
        if (beat === 0 || (beat === 4 && Math.random() < 0.6)) this.note(this.midi(root - 24 + chord[0]), t, spb * 3.5, { wave: 'sine', vol: 0.09, attack: 0.04, cutoff: 400 });
        // Zupf-Melodie (pentatonisch, zufällig, mit Pausen)
        if (Math.random() < (beat % 2 ? 0.25 : 0.5)) {
          // halb Akkordtöne, halb Tonleiter -> klingt immer passend
          const deg = Math.random() < 0.5 ? ((chord[1 + Math.floor(Math.random() * 3)] % 12) + 12) % 12 : th.scale[Math.floor(Math.random() * th.scale.length)];
          const oct = Math.random() < 0.3 ? 12 : 0;
          const n = root + deg + oct;
          this.note(this.midi(n), t, th.marimba ? 0.5 : 1.1, { wave: th.marimba ? 'sine' : 'triangle', vol: th.marimba ? 0.07 : 0.05, attack: 0.005, cutoff: th.cutoff + 600 });
          if (th.marimba) this.note(this.midi(n + 12), t, 0.25, { wave: 'sine', vol: 0.015, attack: 0.002 });
        }
        // Glöckchen
        if (beat === 6 && Math.random() < th.bells) this.note(this.midi(root + 24 + th.scale[Math.floor(Math.random() * th.scale.length)]), t, 3, { wave: 'sine', vol: 0.025, attack: 0.002, cutoff: 6000 });
      }
      this.nextTime += spb * (beat % 2 ? 0.92 : 1.08);  // leichter Swing
      this.step++;
    }
  },
  // Sanftes Wasserrauschen
  startWaves() {
    const ac = this.ac, len = ac.sampleRate * 4, b = ac.createBuffer(1, len, ac.sampleRate), d = b.getChannelData(0);
    let last = 0; for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }
    const src = ac.createBufferSource(); src.buffer = b; src.loop = true;
    const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700;
    const g = ac.createGain(); g.gain.value = 0.05;
    const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 0.08; lg.gain.value = 0.035;
    lfo.connect(lg); lg.connect(g.gain); lfo.start();
    src.connect(f); f.connect(g); g.connect(this.musicGain); src.start();
  },
};
