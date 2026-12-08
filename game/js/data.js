// ============================================================
//  ANGEL TYCOON – Spieldaten & Balancing
//  Alle Zahlen zum Feintunen stehen hier an einem Ort.
// ============================================================

const RARITIES = [
  { id: 'common',    name: 'Common',    color: '#c9d3da', dark: '#6d7a84', weight: 600,  base: 2 },
  { id: 'uncommon',  name: 'Uncommon',  color: '#62d66a', dark: '#2c8a36', weight: 250,  base: 6 },
  { id: 'rare',      name: 'Rare',      color: '#43a8ff', dark: '#1d5fa8', weight: 100,  base: 18 },
  { id: 'epic',      name: 'Epic',      color: '#b763ff', dark: '#6a24b0', weight: 35,   base: 60 },
  { id: 'legendary', name: 'Legendary', color: '#ffb92e', dark: '#b36d00', weight: 10,   base: 200 },
  { id: 'mythic',    name: 'Mythic',    color: '#ff4f72', dark: '#a8143a', weight: 2.5,  base: 700 },
  { id: 'secret',    name: 'Secret',    color: '#2b2b38', dark: '#000000', weight: 0.4,  base: 2500 },
  { id: 'exotic',    name: 'Exotisch',  color: '#ff66d9', dark: '#5a00a8', weight: 0.08, base: 8000 },
  // Ultra-Raritäten: Glück wirkt gedämpft (lexp), damit sie selten bleiben
  { id: 'ancient',   name: 'Uralt',     color: '#5affb0', dark: '#0a6a4a', weight: 0.02,  base: 30000,  lexp: 0.8 },
  { id: 'divine',    name: 'Göttlich',  color: '#fff2a0', dark: '#a88a10', weight: 0.004, base: 120000, lexp: 0.7 },
  { id: 'impossible', name: 'Unmöglich', color: '#ff3a4a', dark: '#5a0010', weight: 0.001, base: 500000, lexp: 0.6 },
  // Jenseits-Raritäten (v3.0): noch deutlich seltener, Glück wirkt noch schwächer
  { id: 'cosmic',    name: 'Kosmisch',  color: '#8a7aff', dark: '#1a0a6a', weight: 0.0004,  base: 6e5, lexp: 0.55 },
  { id: 'eternal',   name: 'Ewig',      color: '#e8f4ff', dark: '#4a6a8a', weight: 0.0001,  base: 1.5e6, lexp: 0.5 },
  { id: 'beyond',    name: 'Jenseits',  color: '#00ffc8', dark: '#003a30', weight: 0.00002, base: 4e6, lexp: 0.45 },
  // Urzeit-Raritäten (v3.6): 5 neue Fische pro Gebiet, noch einmal deutlich seltener
  { id: 'primal',    name: 'Urzeitlich', color: '#ffb84a', dark: '#4a2400', weight: 0.000008,  base: 1.2e7, lexp: 0.4 },
  { id: 'infinite',  name: 'Unendlich',  color: '#ff7af0', dark: '#2a0040', weight: 0.000002,  base: 4e7,   lexp: 0.35 },
];
// Glück verschiebt Gewichte: Gewicht * glück^(raritätsIndex * LUCK_EXP)
const LUCK_EXP = 0.3;

// Fisch-Definition: [name, rarity-index, wert-faktor, form, farbe1, farbe2, flossen, muster]
// Formen: normal, long, round, ray, eel, shark, sword, koi, puffer
// Muster: none, stripes, spots, gradient, scales
function F(id, name, r, v, shape, c1, c2, c3, pattern) {
  return { id, name, r, v, shape, c1, c2, c3, pattern };
}

const AREAS = [
  {
    id: 0, name: 'Waldteich', theme: 'forest',
    valueMult: 1, fisherBase: 100, gearBase: 30,
    unlock: null,
    fish: [
      F('rotauge',   'Rotauge',            0, 0.8, 'normal', '#9fb3bf', '#e8eef0', '#e0533a', 'scales'),
      F('barsch',    'Barsch',             0, 1.2, 'normal', '#8fae4a', '#f1e7b4', '#e8663a', 'stripes'),
      F('karpfen',   'Karpfen',            1, 0.9, 'round',  '#c79a3d', '#f3dc9a', '#a8702a', 'scales'),
      F('schleie',   'Schleie',            1, 1.1, 'normal', '#5f7d36', '#c7d48a', '#3f5524', 'none'),
      F('hecht',     'Hecht',              2, 1.0, 'long',   '#6f8f3c', '#e6edc0', '#a0703a', 'spots'),
      F('zander',    'Zander',             3, 1.0, 'long',   '#8a9aa3', '#eef2f2', '#5d6b73', 'stripes'),
      F('goldkoi',   'Goldener Koi',       4, 1.0, 'koi',    '#ffc93a', '#fff3c4', '#ff8a1f', 'spots'),
      F('kristall',  'Kristallforelle',    5, 1.0, 'normal', '#9ff0ff', '#ffffff', '#5fc8ff', 'gradient'),
      F('geistwels', 'Geisterwels',        6, 1.0, 'eel',    '#d8e6f0', '#ffffff', '#9fb6c9', 'none'),
      F('drache',    'Regenbogen-Drachenfisch', 7, 1.0, 'sword', '#ff5a5a', '#ffe66b', '#5ad1ff', 'gradient'),
      F('gruendling', 'Gründling',        0, 1.0, 'normal', '#a89a7a', '#ece4cc', '#8a7a5a', 'spots'),
      F('ukelei',     'Ukelei',           0, 0.9, 'long',   '#c8d8e0', '#ffffff', '#9ab0c0', 'none'),
      F('brasse',     'Brasse',           1, 1.0, 'round',  '#b8a87a', '#f0e8c8', '#8a7a4a', 'scales'),
      F('aland',      'Aland',            1, 1.2, 'normal', '#d8a848', '#fff0c8', '#e86a3a', 'scales'),
      F('wels',       'Wels',             2, 1.1, 'eel',    '#5a5a4a', '#c8c0a8', '#3a3a2a', 'spots'),
      F('aal',        'Flussaal',         2, 0.9, 'eel',    '#4a5a3a', '#d8d8b0', '#2a3a1a', 'none'),
      F('regenforelle','Regenbogenforelle', 3, 1.1, 'normal', '#8ab0a0', '#ffe0e8', '#ff6a9a', 'spots'),
      F('waldstoer',  'Waldstör',         4, 1.1, 'shark',  '#6a7a8a', '#e0e8f0', '#4a5a6a', 'spots'),
      F('mooskarpfen','Mooskarpfen',      5, 1.1, 'round',  '#4f8a3a', '#c8e8a0', '#2f6a2a', 'spots'),
      F('irrlicht',   'Irrlicht-Barbe',   6, 1.1, 'normal', '#c8ffb0', '#ffffff', '#7aff8a', 'gradient'),
      F('moosriese',  'Moosriese',        8, 1.0, 'round',  '#3a6a2a', '#a8d888', '#1a4a1a', 'scales'),
      F('baumgeist',  'Baumgeist-Hecht',  8, 1.1, 'long',   '#8a6a3a', '#e8d0a0', '#5aff8a', 'gradient'),
      F('waldkoenig', 'Waldkönig-Karpfen', 9, 1.0, 'koi',   '#ffe070', '#ffffff', '#3a8a2a', 'spots'),
      F('feenfisch',  'Feenflossler',     9, 1.1, 'sword',  '#ffb8f0', '#ffffff', '#8aff8a', 'gradient'),
      F('urteich',    'Urwesen des Teichs', 10, 1.0, 'shark', '#1a2a1a', '#5affb0', '#ff3a4a', 'gradient'),
    ],
    rods: ['Holzangel', 'Bambusangel', 'Glasfaserangel'],
    fishers: [
      { name: 'Theo',  look: { hat: 'hood',   hatC: '#c9302c', shirt: '#b8282a', skin: '#ffd9b8', hair: '#7a4a24' } },
      { name: 'Mia',   look: { hat: 'bear',   hatC: '#8a5a34', shirt: '#7a4e2c', skin: '#ffe0c4', hair: '#5a3418' } },
      { name: 'Robin', look: { hat: 'hood',   hatC: '#2f7a34', shirt: '#2a6a2e', skin: '#ffd2a8', hair: '#3a2614' } },
      { name: 'Bruno', look: { hat: 'cap',    hatC: '#4a6ab8', shirt: '#e8e2d0', skin: '#f5c69a', hair: '#2a1a0e' } },
      { name: 'Lina',  look: { hat: 'fox',    hatC: '#f07a2a', shirt: '#e8e0c8', skin: '#ffe2c8', hair: '#c0602a' } },
      { name: 'Greta', look: { hat: 'beanie', hatC: '#d9a02a', shirt: '#6a4a8a', skin: '#ffd6b0', hair: '#a8642a' } },
    ],
  },
  {
    id: 1, name: 'Bergsee', theme: 'mountain',
    valueMult: 12, fisherBase: 25000, gearBase: 8000,
    unlock: { coins: 40000, fishFromPrev: 600 },
    fish: [
      F('bachforelle', 'Bachforelle',      0, 0.8, 'normal', '#a08a5a', '#f2e6c8', '#c8603a', 'spots'),
      F('aesche',      'Äsche',            0, 1.2, 'normal', '#8a98a8', '#e6ecf2', '#b84a6a', 'scales'),
      F('saibling',    'Seesaibling',      1, 0.9, 'normal', '#5a6e8a', '#ff9a6a', '#ff7a4a', 'spots'),
      F('felchen',     'Felchen',          1, 1.1, 'normal', '#b8c8d8', '#ffffff', '#8aa0b8', 'none'),
      F('huchen',      'Huchen',           2, 1.0, 'long',   '#9a6a6a', '#f0d8d0', '#7a4a4a', 'spots'),
      F('eisforelle',  'Eisforelle',       3, 1.0, 'normal', '#bfe8ff', '#ffffff', '#7ac8f0', 'gradient'),
      F('gletscherhecht', 'Gletscherhecht', 4, 1.0, 'long', '#6ab0d8', '#e8f8ff', '#ffffff', 'stripes'),
      F('frostlachs',  'Frostschuppen-Lachs', 5, 1.0, 'normal', '#e0f4ff', '#ffffff', '#9ad8ff', 'scales'),
      F('yetiwels',    'Yeti-Wels',        6, 1.0, 'eel',    '#f4f4f4', '#ffffff', '#b8c8d0', 'spots'),
      F('polarstoer',  'Polarlicht-Stör',  7, 1.0, 'shark',  '#5affc8', '#c8a0ff', '#5ab8ff', 'gradient'),
      F('elritze',     'Elritze',          0, 1.0, 'long',   '#7a8a6a', '#ffb8a0', '#4a5a3a', 'stripes'),
      F('groppe',      'Groppe',           0, 0.9, 'round',  '#8a7a6a', '#d8c8b8', '#5a4a3a', 'spots'),
      F('seelaube',    'Seelaube',         1, 1.0, 'normal', '#a8c0d8', '#ffffff', '#7a98b8', 'none'),
      F('bergbarsch',  'Bergbarsch',       1, 1.2, 'normal', '#6a9a8a', '#e8f0d8', '#3a6a5a', 'stripes'),
      F('seeforelle',  'Seeforelle',       2, 1.1, 'normal', '#8a9ab0', '#f0f0f8', '#c85a5a', 'spots'),
      F('quappe',      'Aalquappe',        2, 0.9, 'eel',    '#7a6a4a', '#e8d8b0', '#4a3a2a', 'spots'),
      F('schneekoi',   'Schnee-Koi',       3, 1.1, 'koi',    '#ffffff', '#f0f8ff', '#ff6a5a', 'spots'),
      F('nordsaibling','Nordlicht-Saibling', 4, 1.1, 'normal', '#5ad8b8', '#ffb8f0', '#8a5aff', 'gradient'),
      F('eisdrache',   'Eisdrachenfisch',  5, 1.1, 'sword',  '#bfe8ff', '#ffffff', '#5ab8ff', 'scales'),
      F('gipfelgeist', 'Gipfelgeist',      6, 1.1, 'long',   '#e8f0ff', '#ffffff', '#a8c8ff', 'gradient'),
      F('eisriese',    'Eisriesen-Wels',   8, 1.0, 'eel',    '#a8d8ff', '#ffffff', '#3a8ad8', 'scales'),
      F('lawinenfisch','Lawinenfisch',     8, 1.1, 'round',  '#ffffff', '#d8eeff', '#8ab8e8', 'spots'),
      F('sturmforelle','Sturmforelle',     9, 1.0, 'normal', '#5a6aff', '#e0e8ff', '#ffe03a', 'stripes'),
      F('gletscherkoenig','Gletscherkönig', 9, 1.1, 'koi',   '#e8f8ff', '#ffffff', '#5ae8ff', 'gradient'),
      F('frostgott',   'Frostgott-Stör',   10, 1.0, 'shark', '#0a1a3a', '#bfe8ff', '#ffffff', 'gradient'),
    ],
    rods: ['Stahlangel', 'Carbonangel', 'Gletscherangel'],
    fishers: [
      { name: 'Sven',  look: { hat: 'fur',    hatC: '#8a6a4a', shirt: '#b83a3a', skin: '#ffd9b8', hair: '#d8b070' } },
      { name: 'Ida',   look: { hat: 'beanie', hatC: '#3a8ad8', shirt: '#e8e8f0', skin: '#ffe4cc', hair: '#e8c890' } },
      { name: 'Olaf',  look: { hat: 'fur',    hatC: '#e8e8e8', shirt: '#4a6a8a', skin: '#f5c69a', hair: '#c88a4a' } },
      { name: 'Frida', look: { hat: 'beanie', hatC: '#d84a8a', shirt: '#5a8a5a', skin: '#ffdcc0', hair: '#7a3a1a' } },
      { name: 'Erik',  look: { hat: 'cap',    hatC: '#2a3a5a', shirt: '#d8a02a', skin: '#f0c090', hair: '#3a2a1a' } },
      { name: 'Astrid', look: { hat: 'fur',   hatC: '#6a4a8a', shirt: '#e8e0f0', skin: '#ffe0c8', hair: '#f0e0b0' } },
    ],
  },
  {
    id: 2, name: 'Korallenlagune', theme: 'lagoon',
    valueMult: 140, fisherBase: 800000, gearBase: 250000,
    unlock: { coins: 3000000, fishFromPrev: 3000 },
    fish: [
      F('clownfisch',  'Clownfisch',       0, 0.8, 'round',  '#ff7a1a', '#ffffff', '#1a1a1a', 'stripes'),
      F('doktorfisch', 'Doktorfisch',      0, 1.2, 'round',  '#2a6aff', '#ffe03a', '#1a1a4a', 'none'),
      F('kugelfisch',  'Kugelfisch',       1, 0.9, 'puffer', '#e8d07a', '#fff8d8', '#8a7a3a', 'spots'),
      F('papageifisch','Papageifisch',     1, 1.1, 'normal', '#3ad8a8', '#ff8ac8', '#2a8aff', 'scales'),
      F('feuerfisch',  'Feuerfisch',       2, 1.0, 'round',  '#ff5a3a', '#fff0e0', '#ff9a7a', 'stripes'),
      F('manta',       'Mantarochen',      3, 1.0, 'ray',    '#3a4a6a', '#e8eef8', '#2a3a5a', 'none'),
      F('schwertfisch','Schwertfisch',     4, 1.0, 'sword',  '#4a7ab8', '#e0ecf8', '#2a4a8a', 'gradient'),
      F('perlenhai',   'Perlenhai',        5, 1.0, 'shark',  '#f0e8ff', '#ffffff', '#c8b8f0', 'spots'),
      F('quasten',     'Sonnen-Quastenflosser', 6, 1.0, 'long', '#ffb83a', '#fff0a0', '#ff6a1a', 'spots'),
      F('leviathan',   'Leviathan-Larve',  7, 1.0, 'eel',    '#1affd0', '#8a3aff', '#ff3ab8', 'gradient'),
      F('kofferfisch', 'Kofferfisch',      0, 1.0, 'round',  '#ffd83a', '#fff8c8', '#3a3a8a', 'spots'),
      F('riffbarsch',  'Riffbarsch',       0, 0.9, 'round',  '#5a8aff', '#c8e0ff', '#ffd83a', 'stripes'),
      F('falterfisch', 'Falterfisch',      1, 1.0, 'round',  '#fff0a0', '#ffffff', '#1a1a1a', 'stripes'),
      F('zackenbarsch','Zackenbarsch',     1, 1.2, 'normal', '#c86a4a', '#f0c8a8', '#8a3a2a', 'spots'),
      F('barrakuda',   'Barrakuda',        2, 1.1, 'long',   '#a8b8c8', '#f0f4f8', '#5a6a7a', 'stripes'),
      F('muraene',     'Muräne',           2, 0.9, 'eel',    '#8aa83a', '#e0f0a0', '#4a6a1a', 'spots'),
      F('thunfisch',   'Thunfisch',        3, 1.1, 'shark',  '#2a4a8a', '#e0e8f0', '#ffd83a', 'gradient'),
      F('hammerhai',   'Hammerhai',        4, 1.1, 'shark',  '#7a8a9a', '#e8eef4', '#5a6a7a', 'none'),
      F('koralldrache','Korallendrache',   5, 1.1, 'sword',  '#ff7a9a', '#ffe0e8', '#ff3a6a', 'scales'),
      F('tiefseeangler','Tiefsee-Anglerfisch', 6, 1.1, 'round', '#3a2a4a', '#6a4a7a', '#5affe0', 'spots'),
      F('kraken',      'Kraken-Larve',     8, 1.0, 'eel',    '#c83a5a', '#ffb8c8', '#8a1a3a', 'spots'),
      F('perlmutt',    'Perlmutt-Rochen',  8, 1.1, 'ray',    '#f0e8ff', '#ffffff', '#c8a8ff', 'gradient'),
      F('sonnenhai',   'Sonnenhai',        9, 1.0, 'shark',  '#ffb83a', '#fff0a0', '#ff5a1a', 'gradient'),
      F('meereskoenig','Meereskönig',      9, 1.1, 'sword',  '#1a6ad8', '#e0f0ff', '#ffd23a', 'scales'),
      F('poseidon',    'Poseidons Zorn',   10, 1.0, 'koi',   '#0a2a5a', '#3ae0d8', '#ffd23a', 'gradient'),
    ],
    rods: ['Korallenangel', 'Perlenangel', 'Dreizackangel'],
    fishers: [
      { name: 'Kai',   look: { hat: 'straw',  hatC: '#e8c870', shirt: '#2ab8c8', skin: '#d8a070', hair: '#2a1a0a' } },
      { name: 'Leilani', look: { hat: 'flower', hatC: '#ff6aa8', shirt: '#ffd03a', skin: '#c8905a', hair: '#1a0a00' } },
      { name: 'Marlon', look: { hat: 'bandana', hatC: '#d83a3a', shirt: '#f0f0f0', skin: '#e0b080', hair: '#3a2a1a' } },
      { name: 'Coral', look: { hat: 'straw',  hatC: '#f0d890', shirt: '#ff7a6a', skin: '#ffd0a8', hair: '#d86a2a' } },
      { name: 'Nemo',  look: { hat: 'cap',    hatC: '#ff8a1a', shirt: '#3a8ad8', skin: '#f0c090', hair: '#5a3a1a' } },
      { name: 'Moana', look: { hat: 'flower', hatC: '#ffffff', shirt: '#3ac87a', skin: '#b8804a', hair: '#1a0a00' } },
    ],
  },
  {
    id: 3, name: 'Mondsee', theme: 'moon',
    valueMult: 1600, fisherBase: 60000000, gearBase: 20000000,
    unlock: { coins: 150000000, fishFromPrev: 6000 },
    fish: [
      F('leuchtgrundel','Leuchtgrundel',   0, 0.8, 'round',  '#5ad8ff', '#d8f8ff', '#2a8ad8', 'spots'),
      F('nachtbarsch', 'Nachtbarsch',      0, 1.2, 'normal', '#3a3a8a', '#8a8ad8', '#6a5ad8', 'stripes'),
      F('sternkarpfen','Sternenkarpfen',   1, 0.9, 'round',  '#2a2a5a', '#fff08a', '#ffd83a', 'spots'),
      F('nebelaal',    'Nebelaal',         1, 1.1, 'eel',    '#a8a8d8', '#e8e8ff', '#7a7ab8', 'none'),
      F('mondhecht',   'Mondhecht',        2, 1.0, 'long',   '#d8d8f0', '#ffffff', '#a8a8d8', 'scales'),
      F('kometenrochen','Kometenrochen',   3, 1.0, 'ray',    '#5a3aa8', '#ffb8f0', '#ff8ad8', 'spots'),
      F('nebulakoi',   'Nebula-Koi',       4, 1.0, 'koi',    '#c85aff', '#5ad8ff', '#ff5ab8', 'gradient'),
      F('phoenix',     'Phönixfisch',      5, 1.0, 'sword',  '#ff6a1a', '#ffe03a', '#ff2a2a', 'gradient'),
      F('leerenwal',   'Leerenwal',        6, 1.0, 'shark',  '#0a0a1a', '#3a2a5a', '#8a5aff', 'spots'),
      F('urkosmos',    'Ur-Kosmosfisch',   7, 1.0, 'koi',    '#ff3ab8', '#3affe0', '#fff03a', 'gradient'),
      F('schattengrundel','Schattengrundel', 0, 1.0, 'round', '#4a4a7a', '#8a8ab8', '#2a2a5a', 'spots'),
      F('sternbarbe',  'Sternbarbe',       0, 0.9, 'normal', '#6a6ab8', '#d8d8ff', '#ffe86a', 'spots'),
      F('traumkarpfen','Traumkarpfen',     1, 1.0, 'round',  '#b88aff', '#f0e0ff', '#8a5ad8', 'scales'),
      F('daemmerforelle','Dämmerforelle',  1, 1.2, 'normal', '#5a3a8a', '#ffb8a8', '#ff8a6a', 'gradient'),
      F('nebelhecht',  'Nebelhecht',       2, 1.1, 'long',   '#c8c8e8', '#ffffff', '#8a8ac8', 'none'),
      F('lichtaal',    'Lichtaal',         2, 0.9, 'eel',    '#5affe0', '#e0fff8', '#2ab8a8', 'spots'),
      F('astralrochen','Astralrochen',     3, 1.1, 'ray',    '#2a2a6a', '#8ab8ff', '#ffe86a', 'spots'),
      F('finsterkoi',  'Finsternis-Koi',   4, 1.1, 'koi',    '#1a1a2a', '#ffd83a', '#ff8a1a', 'gradient'),
      F('sternendrache','Sternendrache',   5, 1.1, 'sword',  '#3a2a8a', '#c8b8ff', '#ffe86a', 'spots'),
      F('chronowels',  'Chrono-Wels',      6, 1.1, 'eel',    '#3ae8c8', '#e0fff8', '#ffd83a', 'gradient'),
      F('sternenwal',  'Sternenwal',       8, 1.0, 'shark',  '#1a1a4a', '#8ab8ff', '#ffffff', 'spots'),
      F('mondschatten','Mondschatten',     8, 1.1, 'long',   '#2a2a3a', '#a8a8d8', '#8a5aff', 'gradient'),
      F('galaxiskoi',  'Galaxis-Koi',      9, 1.0, 'koi',    '#3a1a8a', '#ff9ae8', '#5ae0ff', 'spots'),
      F('nebeldrache', 'Nebeldrache',      9, 1.1, 'sword',  '#8a5aff', '#e0d0ff', '#ff5ae0', 'gradient'),
      F('urknall',     'Der Urknall',      10, 1.0, 'puffer', '#000000', '#ffffff', '#ff3a4a', 'gradient'),
    ],
    rods: ['Mondangel', 'Sternenangel', 'Kosmos-Angel'],
    fishers: [
      { name: 'Merlin', look: { hat: 'wizard', hatC: '#3a2a8a', shirt: '#4a3aa8', skin: '#ffe0c8', hair: '#e8e8e8' } },
      { name: 'Luna',   look: { hat: 'wizard', hatC: '#8a3ab8', shirt: '#2a2a5a', skin: '#ffe8d8', hair: '#c8c8ff' } },
      { name: 'Orion',  look: { hat: 'hood',   hatC: '#1a2a5a', shirt: '#2a3a7a', skin: '#e0b890', hair: '#1a1a2a' } },
      { name: 'Stella', look: { hat: 'wizard', hatC: '#d8a02a', shirt: '#5a2a8a', skin: '#ffdcc0', hair: '#ffd870' } },
      { name: 'Nox',    look: { hat: 'hood',   hatC: '#2a1a3a', shirt: '#1a1a2a', skin: '#d8c8e8', hair: '#5a3a8a' } },
      { name: 'Selene', look: { hat: 'wizard', hatC: '#e8e8ff', shirt: '#6a8ad8', skin: '#fff0e8', hair: '#a8d8ff' } },
    ],
  },
  {
    id: 4, name: 'Vulkansee', theme: 'volcano',
    valueMult: 20000, fisherBase: 1500000000, gearBase: 500000000,
    unlock: { coins: 60000000000, fishFromPrev: 20000 },
    fish: [
      F('aschegrundel','Aschegrundel',    0, 0.8, 'round',  '#5a4a4a', '#a89088', '#ff6a2a', 'spots'),
      F('glutbarsch',  'Glutbarsch',       0, 1.2, 'normal', '#c83a1a', '#ffb06a', '#ff8a1a', 'stripes'),
      F('schlackenkarpfen','Schlackenkarpfen', 1, 0.9, 'round', '#3a2a2a', '#ff8a3a', '#c83a1a', 'scales'),
      F('lavaaal',     'Lava-Aal',         1, 1.1, 'eel',    '#ff5a1a', '#ffe06a', '#c82a0a', 'gradient'),
      F('obsidianhecht','Obsidianhecht',   2, 1.0, 'long',   '#1a1a2a', '#5a4a6a', '#ff6a2a', 'scales'),
      F('magmarochen', 'Magmarochen',      3, 1.0, 'ray',    '#2a1a1a', '#ff7a2a', '#ffd03a', 'spots'),
      F('feuerkoi',    'Feuer-Koi',        4, 1.0, 'koi',    '#ff3a1a', '#ffe03a', '#ffffff', 'gradient'),
      F('salamanderfisch','Salamanderfisch', 5, 1.0, 'sword', '#ff8a1a', '#3a1a0a', '#ff2a2a', 'spots'),
      F('vulkanhai',   'Vulkanhai',        6, 1.0, 'shark',  '#2a1a1a', '#ff5a1a', '#ffd03a', 'stripes'),
      F('urflamme',    'Urflamme',         7, 1.0, 'koi',    '#ffd03a', '#ff3a1a', '#ffffff', 'gradient'),
      F('rauchgrundel','Rauchgrundel',     0, 1.0, 'round',  '#6a6a6a', '#c8c8c8', '#3a3a3a', 'none'),
      F('funkenbarbe', 'Funkenbarbe',      0, 0.9, 'normal', '#ff9a3a', '#fff0a8', '#ff5a1a', 'spots'),
      F('basaltkarpfen','Basaltkarpfen',   1, 1.0, 'round',  '#3a3a4a', '#7a7a8a', '#ff7a2a', 'scales'),
      F('glutforelle', 'Glutforelle',      1, 1.2, 'normal', '#a82a1a', '#ffc08a', '#ff6a2a', 'gradient'),
      F('schwefelhecht','Schwefelhecht',   2, 1.1, 'long',   '#d8c83a', '#fff8a8', '#8a7a1a', 'spots'),
      F('kraterwels',  'Kraterwels',       2, 0.9, 'eel',    '#4a2a1a', '#c86a3a', '#ff9a3a', 'none'),
      F('pyrorochen',  'Pyro-Rochen',      3, 1.1, 'ray',    '#ff4a1a', '#ffd06a', '#2a0a0a', 'gradient'),
      F('aschekoi',    'Asche-Koi',        4, 1.1, 'koi',    '#e8e0d8', '#3a3a3a', '#ff5a1a', 'spots'),
      F('lavadrache',  'Lavadrache',       5, 1.1, 'sword',  '#c82a0a', '#ffb03a', '#ffe86a', 'scales'),
      F('glutleviathan','Glut-Leviathan',  6, 1.1, 'eel',    '#1a0a0a', '#ff3a1a', '#ffd03a', 'gradient'),
      F('magmawal',    'Magmawal',         8, 1.0, 'shark',  '#3a0a0a', '#ff6a1a', '#ffe06a', 'spots'),
      F('phoenixhecht','Phönixhecht',      8, 1.1, 'long',   '#ff7a1a', '#fff06a', '#ff2a5a', 'gradient'),
      F('sonnenkoi',   'Sonnen-Koi',       9, 1.0, 'koi',    '#ffe03a', '#ffffff', '#ff5a1a', 'gradient'),
      F('infernodrache','Infernodrache',   9, 1.1, 'sword',  '#2a0a0a', '#ff3a1a', '#ffd03a', 'stripes'),
      F('erdkern',     'Der Erdkern',      10, 1.0, 'puffer', '#ff3a0a', '#ffe86a', '#000000', 'gradient'),
    ],
    rods: ['Obsidianangel', 'Magmaangel', 'Phönixangel'],
    fishers: [
      { name: 'Ignaz',   look: { hat: 'bandana', hatC: '#c82a1a', shirt: '#3a2a2a', skin: '#e0a878', hair: '#1a0a0a' } },
      { name: 'Vesta',   look: { hat: 'hood',    hatC: '#ff6a1a', shirt: '#8a1a0a', skin: '#ffd8b8', hair: '#ff8a3a' } },
      { name: 'Brandt',  look: { hat: 'captain', hatC: '#2a2a2a', shirt: '#5a3a2a', skin: '#c88a5a', hair: '#3a2a1a' } },
      { name: 'Aschera', look: { hat: 'hood',    hatC: '#4a4a4a', shirt: '#2a2a2a', skin: '#e8d8c8', hair: '#c8c8c8' } },
      { name: 'Pyro',    look: { hat: 'wizard',  hatC: '#ff4a1a', shirt: '#c83a0a', skin: '#ffe0c0', hair: '#ffd03a' } },
      { name: 'Lou',     look: { hat: 'beanie',  hatC: '#ffb03a', shirt: '#1a1a1a', skin: '#8a5a3a', hair: '#0a0a0a' } },
    ],
  },
  {
    id: 5, name: 'Kristallgrotte', theme: 'crystal',
    valueMult: 260000, fisherBase: 25000000000, gearBase: 6000000000,
    unlock: { coins: 8000000000000, fishFromPrev: 30000 },
    fish: [
      F('glimmergrundel','Glimmergrundel',  0, 0.8, 'round',  '#8a8ab8', '#e0e0ff', '#5ae8ff', 'spots'),
      F('quarzbarsch',   'Quarzbarsch',     0, 1.2, 'normal', '#c8d8f0', '#ffffff', '#8ab8ff', 'stripes'),
      F('amethystkarpfen','Amethystkarpfen', 1, 0.9, 'round', '#8a4ad8', '#e0c0ff', '#5a2aa8', 'scales'),
      F('grottenschleie','Grottenschleie',  1, 1.1, 'normal', '#3a4a6a', '#a8c8e8', '#2a3a5a', 'none'),
      F('saphirhecht',   'Saphirhecht',     2, 1.0, 'long',   '#2a5ad8', '#a8d0ff', '#1a3aa8', 'scales'),
      F('opalzander',    'Opalzander',      3, 1.0, 'long',   '#e8f0ff', '#ffd0f0', '#8ae8ff', 'gradient'),
      F('rubinkoi',      'Rubinflossen-Koi',       4, 1.0, 'koi',    '#e81a4a', '#ffd0e0', '#ffffff', 'spots'),
      F('smaragdforelle','Smaragdforelle',  5, 1.0, 'normal', '#1ac87a', '#c8ffe0', '#0a8a4a', 'gradient'),
      F('hoehlengeist',  'Höhlengeist',     6, 1.0, 'eel',    '#c8e8ff', '#ffffff', '#7ab8e8', 'none'),
      F('prismadrache',  'Prismadrache',    7, 1.0, 'sword',  '#ff7af0', '#7affe8', '#fff07a', 'gradient'),
      F('kieselgrundel', 'Kieselgrundel',   0, 1.0, 'round',  '#6a6a7a', '#c8c8d8', '#4a4a5a', 'spots'),
      F('tropfsteinbarbe','Tropfsteinbarbe', 0, 0.9, 'long',  '#b8a8a0', '#f0e8e0', '#8a7a70', 'stripes'),
      F('geodenbrasse',  'Geodenbrasse',    1, 1.0, 'round',  '#7a5aa8', '#e8d8ff', '#4a3a7a', 'scales'),
      F('lichtaland',    'Lichtaland',      1, 1.2, 'normal', '#5ae8ff', '#ffffff', '#2ab8d8', 'gradient'),
      F('grottenwels',   'Grottenwels',     2, 1.1, 'eel',    '#2a2a3a', '#7a8aa8', '#5ae8ff', 'spots'),
      F('kristallaal',   'Kristallaal',     2, 0.9, 'eel',    '#a8e8ff', '#ffffff', '#5ab8e8', 'gradient'),
      F('spiegelforelle','Spiegelforelle',  3, 1.1, 'normal', '#d8e0e8', '#ffffff', '#a8b8c8', 'scales'),
      F('diamantstoer',  'Diamantstör',     4, 1.1, 'shark',  '#e8f8ff', '#ffffff', '#8ad8ff', 'spots'),
      F('topaskarpfen',  'Topaskarpfen',    5, 1.1, 'round',  '#ffb83a', '#fff0c0', '#c8781a', 'scales'),
      F('echobarbe',     'Echolot-Barbe',   6, 1.1, 'normal', '#5a3aa8', '#c8b8ff', '#ff7af0', 'gradient'),
      F('geodenriese',   'Geodenriese',     8, 1.0, 'round',  '#4a2a7a', '#c8a8ff', '#5ae8ff', 'scales'),
      F('leuchthecht',   'Leuchthecht',     8, 1.1, 'long',   '#1a8aa8', '#a8ffff', '#ffffff', 'gradient'),
      F('kristallkoenig','Kristallkönig-Koi', 9, 1.0, 'koi',  '#e8f8ff', '#ffffff', '#ff7af0', 'gradient'),
      F('facettenflossler','Facettenflossler', 9, 1.1, 'sword', '#7affe8', '#ffffff', '#8a5aff', 'scales'),
      F('grottenherz',   'Herz der Grotte', 10, 1.0, 'puffer', '#ff4af0', '#7affe8', '#ffffff', 'gradient'),
    ],
    rods: ['Quarzangel', 'Amethystangel', 'Diamantangel'],
    fishers: [
      { name: 'Jasper', look: { hat: 'hood',    hatC: '#5a3aa8', shirt: '#2a2a4a', skin: '#ffd8b8', hair: '#2a1a3a' } },
      { name: 'Opal',   look: { hat: 'flower',  hatC: '#ff7af0', shirt: '#7a5ac8', skin: '#ffe2cc', hair: '#e8e0ff' } },
      { name: 'Quinn',  look: { hat: 'cap',     hatC: '#2ab8d8', shirt: '#3a4a6a', skin: '#c8906a', hair: '#1a1a1a' } },
      { name: 'Beryl',  look: { hat: 'wizard',  hatC: '#1ac87a', shirt: '#0a5a3a', skin: '#ffe0c4', hair: '#c8a85a' } },
      { name: 'Onyx',   look: { hat: 'bandana', hatC: '#1a1a2a', shirt: '#4a4a5a', skin: '#8a5a3a', hair: '#0a0a0a' } },
      { name: 'Lumi',   look: { hat: 'beanie',  hatC: '#a8e8ff', shirt: '#e8f0ff', skin: '#fff0e0', hair: '#ffffff' } },
    ],
  },
  {
    id: 6, name: 'Himmelssee', theme: 'sky',
    valueMult: 3500000, fisherBase: 400000000000, gearBase: 75000000000,
    unlock: { coins: 120000000000000, fishFromPrev: 50000 },
    fish: [
      F('wolkengrundel', 'Wolkengrundel',   0, 0.8, 'round',  '#e8f4ff', '#ffffff', '#a8d0ff', 'spots'),
      F('windbarsch',    'Windbarsch',      0, 1.2, 'normal', '#a8d8ff', '#ffffff', '#5ab8ff', 'stripes'),
      F('federkarpfen',  'Federkarpfen',    1, 0.9, 'round',  '#fff0c8', '#ffffff', '#ffc85a', 'scales'),
      F('himmelsschleie','Himmelsschleie',  1, 1.1, 'normal', '#7ac8ff', '#e8f8ff', '#3a8ad8', 'none'),
      F('sturmhecht',    'Sturmhecht',      2, 1.0, 'long',   '#5a6a8a', '#c8d8f0', '#fff07a', 'stripes'),
      F('blitzzander',   'Blitzzander',     3, 1.0, 'long',   '#3a4aa8', '#fff07a', '#ffffff', 'gradient'),
      F('morgenrotkoi',  'Morgenrot-Koi',   4, 1.0, 'koi',    '#ff9a7a', '#fff0d8', '#ffd23a', 'gradient'),
      F('regenbogenfluegler','Regenbogenflügler', 5, 1.0, 'ray', '#ff7a9a', '#7ae8ff', '#fff07a', 'gradient'),
      F('wolkengeist',   'Wolkengeist',     6, 1.0, 'eel',    '#ffffff', '#e8f0ff', '#c8d8f0', 'none'),
      F('himmelsdrache', 'Himmelsdrache',   7, 1.0, 'sword',  '#ffd23a', '#ffffff', '#5ac8ff', 'gradient'),
      F('nebelgrundel',  'Nebelgrundel',    0, 1.0, 'round',  '#c8d0d8', '#f0f4f8', '#a8b0b8', 'none'),
      F('brisenbarbe',   'Brisenbarbe',     0, 0.9, 'long',   '#c8f0ff', '#ffffff', '#7ad8ff', 'spots'),
      F('dunstbrasse',   'Dunstbrasse',     1, 1.0, 'round',  '#d8e0f0', '#ffffff', '#a8b8d8', 'scales'),
      F('sonnenaland',   'Sonnenaland',     1, 1.2, 'normal', '#ffd23a', '#fff8d0', '#ff9a3a', 'gradient'),
      F('gewitterwels',  'Gewitterwels',    2, 1.1, 'eel',    '#3a3a5a', '#8a8ab8', '#fff07a', 'stripes'),
      F('windaal',       'Windaal',         2, 0.9, 'eel',    '#a8e8f0', '#ffffff', '#5ac8d8', 'gradient'),
      F('zephyrforelle', 'Zephyrforelle',   3, 1.1, 'normal', '#c8e8ff', '#ffe0f0', '#7ab8ff', 'spots'),
      F('wolkenstoer',   'Wolkenstör',      4, 1.1, 'shark',  '#e8f0f8', '#ffffff', '#a8c0d8', 'spots'),
      F('engelskarpfen', 'Engelskarpfen',   5, 1.1, 'round',  '#fff8e0', '#ffffff', '#ffd23a', 'gradient'),
      F('sternenschwinge','Sternenschwinge', 6, 1.1, 'ray',   '#2a3a8a', '#c8d8ff', '#fff07a', 'spots'),
      F('wolkenwal',     'Wolkenwal',       8, 1.0, 'shark',  '#f0f8ff', '#ffffff', '#7ab8e8', 'none'),
      F('donnerhecht',   'Donnerhecht',     8, 1.1, 'long',   '#2a2a5a', '#fff07a', '#7ae8ff', 'stripes'),
      F('sonnenthronkoi','Sonnenthron-Koi', 9, 1.0, 'koi',    '#ffd23a', '#ffffff', '#ff7a3a', 'gradient'),
      F('seraphflossler','Seraphflossler',  9, 1.1, 'sword',  '#ffffff', '#fff3a0', '#ffd23a', 'gradient'),
      F('himmelsauge',   'Das Himmelsauge', 10, 1.0, 'puffer', '#5ac8ff', '#ffffff', '#ffd23a', 'gradient'),
    ],
    rods: ['Wolkenangel', 'Sturmangel', 'Sonnenangel'],
    fishers: [
      { name: 'Aurora',  look: { hat: 'flower',  hatC: '#ffd23a', shirt: '#ffffff', skin: '#ffe8d8', hair: '#ffe08a' } },
      { name: 'Zephyr',  look: { hat: 'captain', hatC: '#5ab8ff', shirt: '#e8f4ff', skin: '#e0b088', hair: '#c8e8ff' } },
      { name: 'Celeste', look: { hat: 'hood',    hatC: '#a8c8ff', shirt: '#5a7ad8', skin: '#fff0e4', hair: '#3a2a1a' } },
      { name: 'Helios',  look: { hat: 'straw',   hatC: '#ffc83a', shirt: '#ff9a3a', skin: '#c8885a', hair: '#1a1008' } },
      { name: 'Nimbus',  look: { hat: 'beanie',  hatC: '#ffffff', shirt: '#a8b8d0', skin: '#ffd8b8', hair: '#8a8a8a' } },
      { name: 'Iris',    look: { hat: 'wizard',  hatC: '#ff7af0', shirt: '#7a5ad8', skin: '#ffe4d0', hair: '#ff9ad8' } },
    ],
  },
  {
    id: 7, name: 'Wüstenoase', theme: 'desert',
    valueMult: 47000000, fisherBase: 6400000000000, gearBase: 940000000000,
    unlock: { coins: 2000000000000000, fishFromPrev: 60000 },
    fish: [
      F('sandgrundel', 'Sandgrundel', 0, 0.8, 'round', '#e8c070', '#3ad8c8', '#ffd23a', 'spots'),
      F('dattelbarsch', 'Dattelbarsch', 0, 1.2, 'normal', '#fff0c8', '#c8781a', '#8a5a2a', 'stripes'),
      F('duenenkarpfen', 'Dünenkarpfen', 1, 0.9, 'round', '#3ad8c8', '#ffd23a', '#e8c070', 'scales'),
      F('oasenschleie', 'Oasenschleie', 1, 1.1, 'normal', '#c8781a', '#8a5a2a', '#fff0c8', 'none'),
      F('skorpionhecht', 'Skorpionhecht', 2, 1.0, 'long', '#ffd23a', '#e8c070', '#3ad8c8', 'scales'),
      F('sphinxzander', 'Sphinx-Zander', 3, 1.0, 'long', '#8a5a2a', '#fff0c8', '#c8781a', 'gradient'),
      F('pharaokoi', 'Pharao-Koi', 4, 1.0, 'koi', '#e8c070', '#3ad8c8', '#ffd23a', 'spots'),
      F('skarabaeusforelle', 'Skarabäusforelle', 5, 1.0, 'normal', '#fff0c8', '#c8781a', '#8a5a2a', 'gradient'),
      F('mumienwels', 'Mumienwels', 6, 1.0, 'eel', '#3ad8c8', '#ffd23a', '#e8c070', 'none'),
      F('sonnengottfisch', 'Sonnengott-Fisch', 7, 1.0, 'sword', '#c8781a', '#8a5a2a', '#fff0c8', 'gradient'),
      F('kieselsandling', 'Kieselsandling', 0, 1.0, 'round', '#ffd23a', '#e8c070', '#3ad8c8', 'spots'),
      F('karawanenbarbe', 'Karawanenbarbe', 0, 0.9, 'long', '#8a5a2a', '#fff0c8', '#c8781a', 'stripes'),
      F('kaktusbrasse', 'Kaktusbrasse', 1, 1.0, 'round', '#e8c070', '#3ad8c8', '#ffd23a', 'scales'),
      F('goldsandaland', 'Goldsand-Aland', 1, 1.2, 'normal', '#fff0c8', '#c8781a', '#8a5a2a', 'gradient'),
      F('wuestenwels', 'Wüstenwels', 2, 1.1, 'eel', '#3ad8c8', '#ffd23a', '#e8c070', 'spots'),
      F('sandaal', 'Sandaal', 2, 0.9, 'eel', '#c8781a', '#8a5a2a', '#fff0c8', 'gradient'),
      F('mirageforelle', 'Fata-Morgana-Forelle', 3, 1.1, 'normal', '#ffd23a', '#e8c070', '#3ad8c8', 'scales'),
      F('obeliskstoer', 'Obelisk-Stör', 4, 1.1, 'shark', '#8a5a2a', '#fff0c8', '#c8781a', 'spots'),
      F('ankhkarpfen', 'Ankh-Karpfen', 5, 1.1, 'round', '#e8c070', '#3ad8c8', '#ffd23a', 'scales'),
      F('sandsturmbarbe', 'Sandsturm-Barbe', 6, 1.1, 'normal', '#fff0c8', '#c8781a', '#8a5a2a', 'gradient'),
      F('duenenriese', 'Dünenriese', 8, 1.0, 'round', '#3ad8c8', '#ffd23a', '#e8c070', 'scales'),
      F('pyramidenhecht', 'Pyramidenhecht', 8, 1.1, 'long', '#c8781a', '#8a5a2a', '#fff0c8', 'gradient'),
      F('sultankoi', 'Sultan-Koi', 9, 1.0, 'koi', '#ffd23a', '#e8c070', '#3ad8c8', 'gradient'),
      F('djinnflossler', 'Dschinn-Flossler', 9, 1.1, 'sword', '#8a5a2a', '#fff0c8', '#c8781a', 'scales'),
      F('wuestenauge', 'Auge der Wüste', 10, 1.0, 'puffer', '#e8c070', '#3ad8c8', '#ffd23a', 'gradient'),
    ],
    rods: ['Dattelangel', 'Skarabäusangel', 'Pharaonenangel'],
    fishers: [
      { name: 'Amira', look: { hat: 'hood', hatC: '#e8c070', shirt: '#c8781a', skin: '#c8906a', hair: '#1a0a00' } },
      { name: 'Tarek', look: { hat: 'bandana', hatC: '#c82a1a', shirt: '#f0e0c0', skin: '#a8703a', hair: '#0a0a0a' } },
      { name: 'Nefertari', look: { hat: 'flower', hatC: '#3ad8c8', shirt: '#ffd23a', skin: '#c88a5a', hair: '#0a0a1a' } },
      { name: 'Rashid', look: { hat: 'captain', hatC: '#f0e0c0', shirt: '#5a3a1a', skin: '#8a5a2a', hair: '#1a1008' } },
      { name: 'Sahra', look: { hat: 'beanie', hatC: '#ffd23a', shirt: '#3ad8c8', skin: '#e0b088', hair: '#3a2010' } },
      { name: 'Kalif', look: { hat: 'wizard', hatC: '#8a3aff', shirt: '#ffd23a', skin: '#c8885a', hair: '#0a0a0a' } },
    ],
  },
  {
    id: 8, name: 'Nebelmoor', theme: 'swamp',
    valueMult: 630000000, fisherBase: 100000000000000, gearBase: 12000000000000,
    unlock: { coins: 30000000000000000, fishFromPrev: 80000 },
    fish: [
      F('moorgrundel', 'Moorgrundel', 0, 0.8, 'round', '#5a7a3a', '#3a2a4a', '#7a5a3a', 'spots'),
      F('schilfbarsch', 'Schilfbarsch', 0, 1.2, 'normal', '#c8e8a0', '#a8ff7a', '#d8c8ff', 'stripes'),
      F('schlammkarpfen', 'Schlammkarpfen', 1, 0.9, 'round', '#3a2a4a', '#7a5a3a', '#5a7a3a', 'scales'),
      F('torfschleie', 'Torfschleie', 1, 1.1, 'normal', '#a8ff7a', '#d8c8ff', '#c8e8a0', 'none'),
      F('kroetenhecht', 'Krötenhecht', 2, 1.0, 'long', '#7a5a3a', '#5a7a3a', '#3a2a4a', 'scales'),
      F('irrlichtzander', 'Irrlicht-Zander', 3, 1.0, 'long', '#d8c8ff', '#c8e8a0', '#a8ff7a', 'gradient'),
      F('hexenkoi', 'Hexen-Koi', 4, 1.0, 'koi', '#5a7a3a', '#3a2a4a', '#7a5a3a', 'spots'),
      F('nebelforelle', 'Nebelforelle', 5, 1.0, 'normal', '#c8e8a0', '#a8ff7a', '#d8c8ff', 'gradient'),
      F('moorgeist', 'Moorgeist', 6, 1.0, 'eel', '#3a2a4a', '#7a5a3a', '#5a7a3a', 'none'),
      F('sumpfdrache', 'Sumpfdrache', 7, 1.0, 'sword', '#a8ff7a', '#d8c8ff', '#c8e8a0', 'gradient'),
      F('binsengrundel', 'Binsengrundel', 0, 1.0, 'round', '#7a5a3a', '#5a7a3a', '#3a2a4a', 'spots'),
      F('froschbarbe', 'Froschbarbe', 0, 0.9, 'long', '#d8c8ff', '#c8e8a0', '#a8ff7a', 'stripes'),
      F('modderbrasse', 'Modderbrasse', 1, 1.0, 'round', '#5a7a3a', '#3a2a4a', '#7a5a3a', 'scales'),
      F('seerosenaland', 'Seerosen-Aland', 1, 1.2, 'normal', '#c8e8a0', '#a8ff7a', '#d8c8ff', 'gradient'),
      F('sumpfwels', 'Sumpfwels', 2, 1.1, 'eel', '#3a2a4a', '#7a5a3a', '#5a7a3a', 'spots'),
      F('moderaal', 'Moder-Aal', 2, 0.9, 'eel', '#a8ff7a', '#d8c8ff', '#c8e8a0', 'gradient'),
      F('giftforelle', 'Giftforelle', 3, 1.1, 'normal', '#7a5a3a', '#5a7a3a', '#3a2a4a', 'scales'),
      F('mangrovenstoer', 'Mangroven-Stör', 4, 1.1, 'shark', '#d8c8ff', '#c8e8a0', '#a8ff7a', 'spots'),
      F('totenkarpfen', 'Totenkarpfen', 5, 1.1, 'round', '#5a7a3a', '#3a2a4a', '#7a5a3a', 'scales'),
      F('irrwischbarbe', 'Irrwisch-Barbe', 6, 1.1, 'normal', '#c8e8a0', '#a8ff7a', '#d8c8ff', 'gradient'),
      F('moorriese', 'Moorriese', 8, 1.0, 'round', '#3a2a4a', '#7a5a3a', '#5a7a3a', 'scales'),
      F('schattenhecht', 'Schattenhecht', 8, 1.1, 'long', '#a8ff7a', '#d8c8ff', '#c8e8a0', 'gradient'),
      F('hexenkoenig', 'Hexenkönig-Koi', 9, 1.0, 'koi', '#7a5a3a', '#5a7a3a', '#3a2a4a', 'gradient'),
      F('nebelflossler', 'Nebelflossler', 9, 1.1, 'sword', '#d8c8ff', '#c8e8a0', '#a8ff7a', 'scales'),
      F('mooresseele', 'Seele des Moores', 10, 1.0, 'puffer', '#5a7a3a', '#3a2a4a', '#7a5a3a', 'gradient'),
    ],
    rods: ['Schilfangel', 'Hexenangel', 'Irrlichtangel'],
    fishers: [
      { name: 'Morwen', look: { hat: 'hood', hatC: '#3a5a2a', shirt: '#2a3a1a', skin: '#e8d8c0', hair: '#1a1a0a' } },
      { name: 'Krabat', look: { hat: 'wizard', hatC: '#2a2a3a', shirt: '#4a3a5a', skin: '#f0d0b0', hair: '#0a0a0a' } },
      { name: 'Ivy', look: { hat: 'flower', hatC: '#a8ff7a', shirt: '#5a7a3a', skin: '#ffe0c8', hair: '#5a8a3a' } },
      { name: 'Grimm', look: { hat: 'bandana', hatC: '#5a3a2a', shirt: '#3a3a2a', skin: '#c89a7a', hair: '#3a2a1a' } },
      { name: 'Hagen', look: { hat: 'captain', hatC: '#3a4a3a', shirt: '#5a5a3a', skin: '#d8a878', hair: '#5a5a5a' } },
      { name: 'Wanda', look: { hat: 'fox', hatC: '#c86a2a', shirt: '#3a5a3a', skin: '#ffe2c8', hair: '#a84a1a' } },
    ],
  },
  {
    id: 9, name: 'Weltenrand', theme: 'void',
    valueMult: 8500000000, fisherBase: 1600000000000000, gearBase: 150000000000000,
    unlock: { coins: 500000000000000000, fishFromPrev: 100000 },
    fish: [
      F('leerengrundel', 'Leerengrundel', 0, 0.8, 'round', '#2a1a5a', '#ff7af0', '#7ae8ff', 'spots'),
      F('schattenbarsch', 'Schattenbarsch', 0, 1.2, 'normal', '#c8a8ff', '#0a0a1a', '#5a3aff', 'stripes'),
      F('sternstaubkarpfen', 'Sternenstaub-Karpfen', 1, 0.9, 'round', '#ff7af0', '#7ae8ff', '#2a1a5a', 'scales'),
      F('daemmerschleie', 'Dämmerschleie', 1, 1.1, 'normal', '#0a0a1a', '#5a3aff', '#c8a8ff', 'none'),
      F('risshecht', 'Riss-Hecht', 2, 1.0, 'long', '#7ae8ff', '#2a1a5a', '#ff7af0', 'scales'),
      F('portalzander', 'Portal-Zander', 3, 1.0, 'long', '#5a3aff', '#c8a8ff', '#0a0a1a', 'gradient'),
      F('nexuskoi', 'Nexus-Koi', 4, 1.0, 'koi', '#2a1a5a', '#ff7af0', '#7ae8ff', 'spots'),
      F('aetherforelle', 'Äther-Forelle', 5, 1.0, 'normal', '#c8a8ff', '#0a0a1a', '#5a3aff', 'gradient'),
      F('leerengeist', 'Leerengeist', 6, 1.0, 'eel', '#ff7af0', '#7ae8ff', '#2a1a5a', 'none'),
      F('weltendrache', 'Weltendrache', 7, 1.0, 'sword', '#0a0a1a', '#5a3aff', '#c8a8ff', 'gradient'),
      F('staubgrundel', 'Staubgrundel', 0, 1.0, 'round', '#7ae8ff', '#2a1a5a', '#ff7af0', 'spots'),
      F('splitterbarbe', 'Splitterbarbe', 0, 0.9, 'long', '#5a3aff', '#c8a8ff', '#0a0a1a', 'stripes'),
      F('nachtbrasse', 'Nachtbrasse', 1, 1.0, 'round', '#2a1a5a', '#ff7af0', '#7ae8ff', 'scales'),
      F('zwielichtaland', 'Zwielicht-Aland', 1, 1.2, 'normal', '#c8a8ff', '#0a0a1a', '#5a3aff', 'gradient'),
      F('gravitationswels', 'Gravitationswels', 2, 1.1, 'eel', '#ff7af0', '#7ae8ff', '#2a1a5a', 'spots'),
      F('raumaal', 'Raum-Aal', 2, 0.9, 'eel', '#0a0a1a', '#5a3aff', '#c8a8ff', 'gradient'),
      F('zeitforelle', 'Zeitforelle', 3, 1.1, 'normal', '#7ae8ff', '#2a1a5a', '#ff7af0', 'scales'),
      F('singularstoer', 'Singularitäts-Stör', 4, 1.1, 'shark', '#5a3aff', '#c8a8ff', '#0a0a1a', 'spots'),
      F('paradoxkarpfen', 'Paradox-Karpfen', 5, 1.1, 'round', '#2a1a5a', '#ff7af0', '#7ae8ff', 'scales'),
      F('quantenbarbe', 'Quanten-Barbe', 6, 1.1, 'normal', '#c8a8ff', '#0a0a1a', '#5a3aff', 'gradient'),
      F('leerenriese', 'Leerenriese', 8, 1.0, 'round', '#ff7af0', '#7ae8ff', '#2a1a5a', 'scales'),
      F('dimensionshecht', 'Dimensionshecht', 8, 1.1, 'long', '#0a0a1a', '#5a3aff', '#c8a8ff', 'gradient'),
      F('weltenkoenig', 'Weltenkönig-Koi', 9, 1.0, 'koi', '#7ae8ff', '#2a1a5a', '#ff7af0', 'gradient'),
      F('sphaerenflossler', 'Sphärenflossler', 9, 1.1, 'sword', '#5a3aff', '#c8a8ff', '#0a0a1a', 'scales'),
      F('endeallerdinge', 'Das Ende aller Dinge', 10, 1.0, 'puffer', '#2a1a5a', '#ff7af0', '#7ae8ff', 'gradient'),
    ],
    rods: ['Schattenangel', 'Rissangel', 'Weltenangel'],
    fishers: [
      { name: 'Nyx', look: { hat: 'hood', hatC: '#1a1030', shirt: '#2a1a4a', skin: '#e8d8f0', hair: '#0a0a1a' } },
      { name: 'Orion', look: { hat: 'wizard', hatC: '#5a3aff', shirt: '#1a1a3a', skin: '#c8a080', hair: '#e8e8ff' } },
      { name: 'Vega', look: { hat: 'flower', hatC: '#ff7af0', shirt: '#5a3aa8', skin: '#fff0f0', hair: '#c8a8ff' } },
      { name: 'Kael', look: { hat: 'bandana', hatC: '#7ae8ff', shirt: '#1a1a2a', skin: '#8a5a3a', hair: '#0a0a0a' } },
      { name: 'Lyra', look: { hat: 'beanie', hatC: '#c8a8ff', shirt: '#3a2a6a', skin: '#ffe8dc', hair: '#ff9ad8' } },
      { name: 'Zenith', look: { hat: 'captain', hatC: '#ffd23a', shirt: '#0a0a1a', skin: '#d8a880', hair: '#ffffff' } },
    ],
  },
];

// Varianten: jeder Fisch kann Normal, Golden oder Regenbogen sein
const VARIANTS = [
  { id: '',  name: 'Normal',     mult: 1,  chance: 1 },
  { id: 'g', name: 'Golden',     mult: 5,  chance: 0.02 },
  { id: 'r', name: 'Regenbogen', mult: 25, chance: 0.002 },
];
const SET_MAX_RARITY = 7;               // Golden-/Regenbogen-Sammlung & Entdecken zählen nur bis Exotisch
const GOLD_SET_BONUS = 0.25;            // alle Golden in einem Gebiet: +25% Fischwert dort
const RAINBOW_SET_LUCK = 0.25;          // alle Regenbogen in einem Gebiet: +25% Glück dort

// Fisch-Lookup
// ---------- 20 Jenseits-Fische pro Gebiet (8× Kosmisch, 7× Ewig, 5× Jenseits) ----------
const BEYOND_FISH = [
  ['Moosmonarch', 'Eichenseele', 'Nymphenkoi', 'Farnfürst', 'Bernsteindrache', 'Pilzorakel', 'Nebelhecht-Urahn', 'Wurzelleviathan',
   'Hainwächter', 'Blattgold-Karpfen', 'Druidenwels', 'Zeitenforelle', 'Waldgeist-Rochen', 'Smaragdschlange', 'Lichtungsphönix',
   'Herz des Waldes', 'Weltenbaum-Fisch', 'Der Erste Fisch', 'Urwald-Titan', 'Grüne Ewigkeit'],
  ['Firnkönig', 'Lawinenhai', 'Gipfelgeist', 'Sternschnuppen-Saibling', 'Kristallwurm', 'Nordlicht-Koi', 'Eisenherz-Hecht', 'Bergkönig-Wels',
   'Gletscherorakel', 'Frostphönix', 'Diamantforelle', 'Sturmrochen', 'Wolkendrache', 'Polarstern-Fisch', 'Lawinenleviathan',
   'Herz des Berges', 'Ewiges Eis', 'Himmelsstürmer', 'Der Gipfelgott', 'Weiße Unendlichkeit'],
  ['Perlenkaiserin', 'Korallenorakel', 'Riffkönig', 'Sirenenkoi', 'Gezeitenwal', 'Muschelfürst', 'Atollrochen', 'Lagunengeist',
   'Nixenfisch', 'Tsunamidrache', 'Perlmuttschlange', 'Abendrot-Koi', 'Tiefsee-Prinz', 'Wellenphönix', 'Ozeanherz-Hai',
   'Herz des Ozeans', 'Atlantis-Wächter', 'Poseidons Zorn', 'Der Gezeitengott', 'Blaue Unendlichkeit'],
  ['Sternenkaiser', 'Kometenwal', 'Nebula-Rochen', 'Mondpriester', 'Polarlicht-Aal', 'Saturn-Koi', 'Asteroidenhai', 'Eklipsenfisch',
   'Quasarforelle', 'Galaxienwels', 'Sonnenwind-Drache', 'Supernova-Koi', 'Pulsar-Hecht', 'Sternenstaub-Phönix', 'Schwarzloch-Fisch',
   'Herz des Kosmos', 'Ereignishorizont', 'Raumzeit-Leviathan', 'Der Sternengott', 'Kosmische Unendlichkeit'],
  ['Glutkaiser', 'Obsidiankönig', 'Ascheorakel', 'Lavawal', 'Feuerpriester', 'Schlackendrache', 'Rubin-Koi', 'Vulkangeist',
   'Phönixkönig', 'Magmaherz-Hai', 'Inferno-Rochen', 'Sonnenkern-Fisch', 'Flammenleviathan', 'Glutnova', 'Drachenkaiser',
   'Herz des Vulkans', 'Weltenbrand', 'Feuer der Schöpfung', 'Der Glutgott', 'Rote Unendlichkeit'],
  ['Juwelenkaiser', 'Geodenorakel', 'Prismen-Rochen', 'Kristallwal', 'Turmalin-Koi', 'Lichtbrecher', 'Stalaktiten-Hai', 'Mondstein-Aal',
   'Kristallphönix', 'Diamantenherz', 'Splitterdrache', 'Edelstein-Leviathan', 'Funkelnova', 'Quarzgeist', 'Grottenkaiser',
   'Herz der Kristalle', 'Der Unzerbrechliche', 'Ewiges Funkeln', 'Der Kristallgott', 'Klare Unendlichkeit'],
  ['Himmelskaiser', 'Wolkenorakel', 'Aurora-Rochen', 'Sturmwal', 'Engels-Koi', 'Windpriester', 'Gewitterhai', 'Regenbogen-Aal',
   'Sonnenphönix', 'Himmelsherz', 'Zephyrdrache', 'Wolkenleviathan', 'Lichtnova', 'Windgeist', 'Olymp-Wächter',
   'Herz des Himmels', 'Ewiger Horizont', 'Sphärenklang', 'Der Himmelsgott', 'Goldene Unendlichkeit'],
  ['Pharaonenkaiser', 'Sphinx-Orakel', 'Sandsturm-Rochen', 'Dünenwal', 'Skarabäus-Koi', 'Sonnenpriester', 'Oasenhai', 'Goldsand-Aal',
   'Wüstenphönix', 'Herz der Oase', 'Sanddrache', 'Karawanen-Leviathan', 'Sonnennova', 'Wüstengeist', 'Pyramidenwächter',
   'Herz der Wüste', 'Ewige Dünen', 'Sand der Zeit', 'Der Sonnengott', 'Sandfarbene Unendlichkeit'],
  ['Moorkaiser', 'Hexenorakel', 'Nebel-Rochen', 'Sumpfwal', 'Irrlicht-Koi', 'Krötenpriester', 'Schlammhai', 'Totenlicht-Aal',
   'Sumpfphönix', 'Herz des Nebels', 'Moordrache', 'Sumpf-Leviathan', 'Giftnova', 'Nebelgeist', 'Moorwächter',
   'Herz des Moores', 'Ewiger Nebel', 'Fluch der Tiefe', 'Der Moorgott', 'Grüne Endlosigkeit'],
  ['Leerenkaiser', 'Rissorakel', 'Dimensions-Rochen', 'Nichtswal', 'Paradox-Koi', 'Zeitpriester', 'Schattenhai', 'Nexus-Aal',
   'Leerenphönix', 'Herz der Leere', 'Weltenfresser', 'Nichts-Leviathan', 'Antimaterie-Nova', 'Echo der Stille', 'Torwächter',
   'Herz der Welten', 'Ewiges Nichts', 'Ende der Zeit', 'Der Leerengott', 'Schwarze Unendlichkeit'],
];
const BEYOND_PAL = [
  ['#2a8a3a', '#a8ff8a', '#ffd23a', '#1a5a2a', '#5affb0', '#c8ff5a'],
  ['#d8ecff', '#5ab8ff', '#ffffff', '#2a5aa8', '#a8f0ff', '#7a8aff'],
  ['#ff7a9a', '#3ae0d8', '#fff0c0', '#1a6aa8', '#ffb0e0', '#5affe8'],
  ['#3a2a8a', '#c8b8ff', '#ff9ae8', '#0a0a2a', '#5ae0ff', '#ffe86a'],
  ['#c82a0a', '#ffb03a', '#2a0a0a', '#ff5a1a', '#ffe86a', '#ff2a6a'],
  ['#8a5aff', '#7affe8', '#ff7af0', '#2a2a5a', '#e8f8ff', '#5ae8ff'],
  ['#ffd23a', '#ffffff', '#5ac8ff', '#ff9a7a', '#c8e8ff', '#fff07a'],
  ['#e8c070', '#3ad8c8', '#fff0c8', '#c8781a', '#ffd23a', '#8a3aff'],
  ['#5a7a3a', '#a8ff7a', '#3a2a4a', '#c8e8a0', '#d8c8ff', '#7a5a3a'],
  ['#2a1a5a', '#ff7af0', '#c8a8ff', '#0a0a1a', '#7ae8ff', '#ffffff'],
];
// ---------- 5 Urzeit-Fische pro Gebiet (3× Urzeitlich, 2× Unendlich) ----------
const PRIMAL_FISH = [
  ['Bernstein-Urkarpfen', 'Mammutwels', 'Wurzelgott-Hecht', 'Saat des Lebens', 'Der Allwald'],
  ['Eiszeit-Mammutfisch', 'Urgletscher-Hai', 'Titanenforelle', 'Atem des Nordens', 'Der Weltberg'],
  ['Ur-Ammonit', 'Megalodon', 'Perlen-Urmutter', 'Quelle der Meere', 'Der Allozean'],
  ['Urknall-Koi', 'Protostern-Wal', 'Dunkle Materie', 'Erster Mondschein', 'Das Allsein'],
  ['Urfeuer-Drache', 'Pangaea-Wels', 'Magma-Titan', 'Flamme des Anfangs', 'Der Weltenschmied'],
  ['Urkristall-Hai', 'Diamantkoloss', 'Prisma-Urahn', 'Licht der Tiefe', 'Das Ewige Prisma'],
  ['Urwind-Rochen', 'Himmelswal-Ahn', 'Sonnenadler-Fisch', 'Atem der Götter', 'Das Firmament'],
  ['Urwüsten-Wurm', 'Fossil-Titan', 'Bernstein-Pharao', 'Die Erste Oase', 'Das Sandmeer'],
  ['Urschlamm-Wurm', 'Moorleichen-Titan', 'Riesen-Urfrosch', 'Der Erste Nebel', 'Der Allsumpf'],
  ['Ur-Singularität', 'Zeitlosen-Titan', 'Das Weltenei', 'Der Erste Gedanke', 'Das Absolute'],
];
(() => {
  const shapes = ['koi', 'shark', 'sword', 'eel', 'ray', 'long', 'puffer', 'normal', 'round'], pats = ['gradient', 'spots', 'scales', 'stripes', 'gradient'];
  BEYOND_FISH.forEach((names, a) => {
    const P = BEYOND_PAL[a];
    names.forEach((n, i) => {
      const r = i < 8 ? 11 : i < 15 ? 12 : 13;
      const id = 'j' + a + '_' + i;
      AREAS[a].fish.push(F(id, n, r, 1 + (i % 4) * 0.06, shapes[(i * 2 + a) % shapes.length], P[i % 6], P[(i + 2) % 6], P[(i + 4) % 6], pats[(i + a) % pats.length]));
    });
  });
  const pshapes = ['shark', 'koi', 'sword', 'puffer', 'ray'];
  PRIMAL_FISH.forEach((names, a) => {
    const P = BEYOND_PAL[a];
    names.forEach((n, i) => AREAS[a].fish.push(F('u' + a + '_' + i, n, i < 3 ? 14 : 15, 1 + i * 0.05, pshapes[(i + a) % pshapes.length], P[(i + 1) % 6], P[(i + 4) % 6], P[(i + 2) % 6], i < 3 ? 'scales' : 'gradient')));
  });
})();
const FISH = {};
AREAS.forEach(a => a.fish.forEach((f, i) => { f.area = a.id; f.idx = i; FISH[f.id] = f; }));

function fishBaseValue(f) {
  return Math.round(RARITIES[f.r].base * f.v * AREAS[f.area].valueMult);
}

// ---------- Fischer ----------
const FISHER_SLOT_MULT = [1, 2.6, 6.5, 16, 40, 100];
const FISHER_BASE_INTERVAL = 12;         // Sekunden pro Fang ohne Ausrüstung

function fisherCost(area, slot) {
  return Math.round(AREAS[area].fisherBase * FISHER_SLOT_MULT[slot] * (1 - upl('hire') * 0.04));
}

// ---------- Ausrüstung (6 Teile pro Fischer) ----------
// Jedes Teil: +0 … +9, danach Stufe erhöhen (Stufe 1 → 2 → 3), Level startet wieder bei +0
const GEAR_MAX_LEVEL = 9;
const GEAR_MAX_TIER = 2;                 // 0-basiert: Stufe 1..3
const GEAR_GROWTH = 1.3;
const TIER_COLORS = ['#c8843a', '#a8c4e0', '#ffc92e'];
const TIER_NAMES = ['Stufe 1', 'Stufe 2', 'Stufe 3'];
// stat: speed (Angeltempo), luck (Glück), coins (Bonus-Coins beim Fang), clone (Chance den Fisch zu klonen)
const GEAR = [
  { id: 'rod',    name: 'Angel',         stat: 'speed', label: 'Angeltempo',  base: [0, 0.5, 1.1],  step: [0.05, 0.07, 0.09],  costMult: 1,   names: null },
  { id: 'hat',    name: 'Kopfbedeckung', stat: 'luck',  label: 'Glück',       base: [0, 0.3, 0.7],  step: [0.03, 0.045, 0.06], costMult: 0.8, names: ['Strohhut', 'Anglerhut', 'Kapitänsmütze'] },
  { id: 'shirt',  name: 'Oberteil',      stat: 'coins', label: 'Bonus-Coins', base: [0, 0.3, 0.8],  step: [0.04, 0.06, 0.08],  costMult: 0.8, names: ['Leinenhemd', 'Anglerweste', 'Meisterjacke'] },
  { id: 'pants',  name: 'Hose',          stat: 'speed', label: 'Angeltempo',  base: [0, 0.15, 0.35], step: [0.015, 0.02, 0.03], costMult: 0.7, names: ['Stoffhose', 'Wathose', 'Profi-Wathose'] },
  { id: 'shoes',  name: 'Schuhe',        stat: 'clone', label: 'Fisch klonen', base: [0, 0.04, 0.1], step: [0.006, 0.009, 0.012], costMult: 0.9, names: ['Sandalen', 'Gummistiefel', 'Meisterstiefel'] },
  { id: 'gloves', name: 'Handschuhe',    stat: 'luck',  label: 'Glück',       base: [0, 0.2, 0.5],  step: [0.02, 0.03, 0.04],  costMult: 0.7, names: ['Stoffhandschuhe', 'Lederhandschuhe', 'Meisterhandschuhe'] },
];
const GEAR_IDX = {}; GEAR.forEach((g, i) => GEAR_IDX[g.id] = i);
function gearName(area, si, t) { const g = GEAR[si]; return g.id === 'rod' ? AREAS[area].rods[t] : g.names[t]; }
function gearValue(si, t, l) { const g = GEAR[si]; return g.base[t] + g.step[t] * l; }
// Kosten: Level = Coins + Material des Gebiets; Stufe = Coins + seltenes Material + seltene Fische
function gearCost(area, si, t, l) {
  const A = AREAS[area], g = GEAR[si];
  const sm = 1 - upl('smith') * 0.02;
  if (l < GEAR_MAX_LEVEL) return { kind: 'level', coins: Math.round(A.gearBase * Math.pow(GEAR_GROWTH, t * GEAR_MAX_LEVEL + l) * g.costMult * sm),
    items: { ['mat_' + area]: 1 + Math.floor(l / 3) + t } };
  if (t < GEAR_MAX_TIER) return { kind: 'tier', coins: Math.round(A.gearBase * Math.pow(GEAR_GROWTH, (t + 1) * GEAR_MAX_LEVEL) * 4 * g.costMult * sm),
    items: { ['tmat_' + area]: 2 + 2 * t }, fish: A.fish[t === 0 ? 5 : 6].id, count: t === 0 ? 2 : 1 };
  return null;
}

// ---------- Items: Tränke & Materialien ----------
const POTION_DURATION = 300;             // 5 Minuten pro Trank, stapelt sich
const POTION_MULT = 1.5;                 // +50%
const POTION_MAX_TIME = 24 * 3600;
const ITEMS = {
  pot_coin:  { name: 'Münz-Trank',   kind: 'potion', effects: ['coin'],  color: '#ffc92e', desc: 'Fische sind 50% mehr wert' },
  pot_luck:  { name: 'Glücks-Trank', kind: 'potion', effects: ['luck'],  color: '#4fd84a', desc: '+50% Glück für alle' },
  pot_speed: { name: 'Tempo-Trank',  kind: 'potion', effects: ['speed'], color: '#43a8ff', desc: 'Alle angeln 50% schneller' },
  pot_mega:  { name: 'Regenbogen-Elixier', kind: 'potion', effects: ['coin', 'luck', 'speed'], color: '#ff66d9', desc: 'Alle drei Boosts gleichzeitig' },
};
const POTION_EFFECTS = { coin: { name: 'Coins', item: 'pot_coin' }, luck: { name: 'Glück', item: 'pot_luck' }, speed: { name: 'Tempo', item: 'pot_speed' } };
const MATS = [['Rostiger Haken', 'Bernstein'], ['Eisensplitter', 'Gletscherkristall'], ['Korallenstück', 'Schwarze Perle'], ['Mondstaub', 'Sternenfragment'], ['Obsidiansplitter', 'Feuerherz'], ['Quarzsplitter', 'Prismaherz'], ['Wolkenfeder', 'Sonnenstaub'], ['Sandglas-Scherbe', 'Skarabäus-Amulett'], ['Moorwurzel', 'Irrlicht-Essenz'], ['Leerensplitter', 'Weltenkern']];
MATS.forEach(([m, t], a) => {
  ITEMS['mat_' + a] = { name: m, kind: 'mat', area: a, desc: 'Material zum Verbessern der Ausrüstung in ' + AREAS[a].name };
  ITEMS['tmat_' + a] = { name: t, kind: 'tmat', area: a, desc: 'Seltenes Material für die nächste Ausrüstungs-Stufe in ' + AREAS[a].name };
});
// ---------- Verzauberungen (Enchants) für die Angel ----------
// 20 Raritäten. weight = Grundgewicht, lines = Anzahl Bonus-Zeilen, aura = Aussehen am Teich
// aura: glow (Rute leuchtet), part (Partikelart), rate (Partikel/s), ring (Bodenkreis), pillar (Lichtsäule), rainbow
function ER(name, color, weight, aura) { return { name, color, weight, aura }; }
const ENCHANT_RARITIES = [
  ER('Gewöhnlich',   '#b8c0c8', 1000,  { glow: 0 }),
  ER('Ungewöhnlich', '#62d66a', 550,   { glow: 0.3 }),
  ER('Selten',       '#43a8ff', 300,   { glow: 0.5, part: 'dot', rate: 1 }),
  ER('Episch',       '#b763ff', 160,   { glow: 0.7, part: 'dot', rate: 2 }),
  ER('Legendär',     '#ffb92e', 85,    { glow: 0.8, part: 'star', rate: 3 }),
  ER('Mythisch',     '#ff4f72', 45,    { glow: 0.9, part: 'star', rate: 4 }),
  ER('Antik',        '#c8955a', 24,    { glow: 0.9, part: 'dust', rate: 5, ring: 0.4 }),
  ER('Heilig',       '#fff3a0', 13,    { glow: 1, part: 'star', rate: 6, ring: 0.6 }),
  ER('Verflucht',    '#5aff7a', 7,     { glow: 1, part: 'flame', rate: 8, ring: 0.6, dark: true }),
  ER('Kristall',     '#7af0ff', 3.8,   { glow: 1.1, part: 'shard', rate: 8, ring: 0.8 }),
  ER('Arkan',        '#a86aff', 2,     { glow: 1.2, part: 'rune', rate: 8, ring: 1 }),
  ER('Himmlisch',    '#c8f0ff', 1.05,  { glow: 1.3, part: 'feather', rate: 9, ring: 1, pillar: 0.5 }),
  ER('Infernal',     '#ff6a1a', 0.55,  { glow: 1.4, part: 'flame', rate: 16, ring: 1, pillar: 0.4 }),
  ER('Ätherisch',    '#5affd8', 0.28,  { glow: 1.5, part: 'bubble', rate: 12, ring: 1.2, pillar: 0.6 }),
  ER('Galaktisch',   '#5a6aff', 0.14,  { glow: 1.6, part: 'star', rate: 16, ring: 1.3, pillar: 0.7, orbit: 3 }),
  ER('Chrono',       '#3ae8c8', 0.07,  { glow: 1.7, part: 'rune', rate: 14, ring: 1.4, pillar: 0.8, orbit: 4 }),
  ER('Göttlich',     '#fff8d0', 0.035, { glow: 1.8, part: 'feather', rate: 18, ring: 1.5, pillar: 1, orbit: 4, bolt: true }),
  ER('Kosmisch',     '#ff5ae0', 0.017, { glow: 2, part: 'star', rate: 22, ring: 1.6, pillar: 1, orbit: 5, nebula: true }),
  ER('Transzendent', '#ffd0f8', 0.008, { glow: 2.2, part: 'star', rate: 26, ring: 1.8, pillar: 1.2, orbit: 6, rainbow: true }),
  ER('Unendlich',    '#ffffff', 0.003, { glow: 2.5, part: 'star', rate: 34, ring: 2, pillar: 1.5, orbit: 8, rainbow: true, bolt: true, nebula: true }),
];
const ENCHANT_LUCK_EXP = 0.12;          // Würfelglück verschiebt Gewichte: glück^(rang*exp)
const ENCHANT_POWER = 1.28;             // Stärke pro Rang
const ENCHANT_STATS = [
  { id: 'speed', name: 'Angeltempo', base: 0.03 },
  { id: 'luck',  name: 'Glück',      base: 0.04 },
  { id: 'coins', name: 'Bonus-Coins', base: 0.05 },
  { id: 'clone', name: 'Fisch klonen', base: 0.01 },
  { id: 'items', name: 'Item-Fund',  base: 0.05 },
];
function enchantLines(rank) { return 1 + Math.floor(rank / 5); }   // 1 … 4 Bonus-Zeilen

// Würfel
const DICE = [
  { id: 'dice_wood',    name: 'Holzwürfel',    luck: 1,  color: '#c8935a', pip: '#5a3418' },
  { id: 'dice_iron',    name: 'Eisenwürfel',   luck: 2,  color: '#b8c4d0', pip: '#2a3a4a' },
  { id: 'dice_gold',    name: 'Goldwürfel',    luck: 4,  color: '#ffc92e', pip: '#8a5a00' },
  { id: 'dice_crystal', name: 'Kristallwürfel', luck: 10, color: '#7af0ff', pip: '#1a5a8a' },
  { id: 'dice_cosmic',  name: 'Kosmoswürfel',  luck: 30, color: '#b05aff', pip: '#fff' },
  { id: 'dice_void',    name: 'Leerenwürfel',  luck: 100, color: '#1a0a1a', pip: '#ff6a1a' },
  // v3.6: fünf neue, noch glücklichere Würfel (vor allem in den neuen Gebieten)
  { id: 'dice_ruby',     name: 'Rubinwürfel',          luck: 250,  color: '#ff2a5a', pip: '#fff0f4' },
  { id: 'dice_diamond',  name: 'Diamantwürfel',        luck: 500,  color: '#d8f4ff', pip: '#2a8ad8' },
  { id: 'dice_prism',    name: 'Prismawürfel',         luck: 1000, color: '#ff7af0', pip: '#ffffff' },
  { id: 'dice_sky',      name: 'Himmelswürfel',        luck: 2500, color: '#ffd23a', pip: '#5ab8ff' },
  { id: 'dice_infinity', name: 'Unendlichkeitswürfel', luck: 5000, color: '#ffffff', pip: '#8a3aff' },
];
// Welche Würfel in welchem Gebiet droppen (Gewichte)
const DICE_AREA_WEIGHTS = [
  [80, 18, 2, 0, 0, 0,        0, 0, 0, 0, 0],
  [55, 33, 10, 2, 0, 0,       0, 0, 0, 0, 0],
  [35, 35, 22, 7, 1, 0,       0, 0, 0, 0, 0],
  [20, 30, 30, 16, 4, 0,      0, 0, 0, 0, 0],
  [10, 22, 30, 25, 10, 3,     0.5, 0, 0, 0, 0],
  [5, 14, 24, 25, 16, 9,      5, 1.6, 0.35, 0.05, 0],
  [3, 9, 17, 21, 18, 13,      10, 5, 2.2, 0.6, 0.12],
  [2, 6, 13, 18, 18, 14,      13, 8, 4, 1.4, 0.3],
  [1, 4, 10, 15, 17, 15,      15, 11, 6.5, 2.8, 0.7],
  [0.5, 3, 7, 12, 15, 15,     16, 14, 10, 5, 1.5],
];
DICE.forEach(d => { ITEMS[d.id] = { name: d.name, kind: 'dice', luck: d.luck, color: d.color, desc: 'Zum Verzaubern einer Angel · Glück ×' + d.luck }; });

// Drop-Chancen pro Fang (selbst angeln: × manualMult)
const DROP = { mat: 0.03, tmat: 0.0015, potion: 0.0012, mega: 0.00008, dice: 0.004, manualMult: 4 };

// ---------- Globale Upgrades ----------
// cat: fang = Fang & Glück, markt = Coins & Wirtschaft, items = Items & Ausrüstung
const UPGRADE_CATS = [
  { id: 'fang',  name: 'Fang & Glück' },
  { id: 'markt', name: 'Coins & Wirtschaft' },
  { id: 'items', name: 'Items & Ausrüstung' },
];
const upPct = (x, d) => (x * 100).toFixed(d || 0).replace('.', ',') + '%';
const UPGRADES = [
  // ---- Fang & Glück ----
  { id: 'luck',   cat: 'fang', icon: 'clover', name: 'Glücksköder',     desc: 'Seltenere Fische (+8% Glück)', max: 30, base: 300, growth: 1.9,
    effect: l => '+' + Math.round(l * 8) + '% Glück' },
  { id: 'speed',  cat: 'fang', icon: 'clock', name: 'Schnelle Rolle',  desc: 'Alle fischen 3% schneller', max: 20, base: 250, growth: 2.1,
    effect: l => '×' + (1 / Math.pow(0.97, l)).toFixed(2) + ' Tempo' },
  { id: 'double', cat: 'fang', icon: 'fish', name: 'Doppelhaken',     desc: '+2% Chance auf 2 Fische', max: 25, base: 800, growth: 2.1,
    effect: l => (l * 2) + '% Doppelfang' },
  { id: 'manual', cat: 'fang', icon: 'rod', name: 'Meisterwurf',      desc: 'Selbst angeln: +10% Glück', max: 25, base: 600, growth: 1.95,
    effect: l => '+' + (l * 10) + '% Glück beim selbst Angeln' },
  { id: 'perfect', cat: 'fang', icon: 'target', name: 'Ruhige Hand',  desc: 'Zeitfenster für perfekte Fänge +0,04 s', max: 10, base: 1500, growth: 2.4,
    effect: l => (PERFECT_WINDOW_BASE + l * 0.04).toFixed(2).replace('.', ',') + ' s Perfekt-Fenster' },
  { id: 'triple', cat: 'fang', icon: 'trident', name: 'Dreizack',     desc: '+1% Chance auf 3 Fische auf einmal', max: 15, base: 2.5e6, growth: 2.3,
    needArea: 2, effect: l => l + '% Dreifachfang' },
  { id: 'deep',   cat: 'fang', icon: 'anchor', name: 'Tiefseeköder',  desc: 'Fische ab Epic +4% häufiger', max: 20, base: 1.5e8, growth: 2.2,
    needArea: 3, effect: l => '+' + (l * 4) + '% Epic+' },
  { id: 'ultra',  cat: 'fang', icon: 'flame', name: 'Lavaköder',       desc: 'Ultra-Fische (ab Uralt) +10% häufiger', max: 20, base: 5e9, growth: 2.2,
    needArea: 4, effect: l => '+' + (l * 10) + '% Ultra-Chance' },
  { id: 'variant', cat: 'fang', icon: 'sparkle', name: 'Glutschimmer', desc: 'Golden & Regenbogen +10% häufiger', max: 20, base: 8e9, growth: 2.2,
    needArea: 4, effect: l => '+' + (l * 10) + '% Varianten' },
  // ---- Coins & Wirtschaft ----
  { id: 'value',  cat: 'markt', icon: 'coin', name: 'Fischmarkt-Kontakte', desc: 'Fische +12% mehr wert', max: 40, base: 400, growth: 1.75,
    effect: l => '+' + (l * 12) + '% Wert' },
  { id: 'offline', cat: 'markt', icon: 'moon', name: 'Nachtschicht',  desc: 'Fischer arbeiten offline länger (+2h)', max: 5, base: 5000, growth: 6,
    effect: l => (2 + l * 2) + 'h offline' },
  { id: 'bonus',  cat: 'markt', icon: 'tip', name: 'Trinkgeld',        desc: 'Alle Fischer: +2% Bonus-Coins pro Fang', max: 20, base: 30000, growth: 2.1,
    needArea: 1, effect: l => '+' + (l * 2) + '% Bonus-Coins' },
  { id: 'quest',  cat: 'markt', icon: 'scroll', name: 'Auftragsbuch',  desc: 'Aufgaben geben +10% mehr Coins', max: 20, base: 50000, growth: 2.2,
    needArea: 1, effect: l => '+' + (l * 10) + '% Aufgaben-Coins' },
  { id: 'hire',   cat: 'markt', icon: 'person', name: 'Anwerbung',     desc: 'Fischer anheuern 4% günstiger', max: 10, base: 3e6, growth: 2.6,
    needArea: 2, effect: l => '−' + (l * 4) + '% Fischer-Kosten' },
  { id: 'goldval', cat: 'markt', icon: 'gem', name: 'Goldschmied',     desc: 'Golden- & Regenbogen-Fische +10% mehr wert', max: 25, base: 5e6, growth: 2.15,
    needArea: 2, effect: l => '+' + (l * 10) + '% Varianten-Wert' },
  { id: 'autosell', cat: 'markt', name: 'Auto-Verkauf',  desc: 'Verkauft gewählte Raritäten automatisch', max: 1, base: 50000, growth: 1,
    needArea: 1, effect: l => l ? 'Freigeschaltet' : 'Gesperrt' },
  // ---- Items & Ausrüstung ----
  { id: 'items',  cat: 'items', icon: 'bag', name: 'Schatzsucher',     desc: 'Alle Items +4% häufiger', max: 20, base: 1500, growth: 2.1,
    effect: l => '+' + (l * 4) + '% Item-Fund' },
  { id: 'potion', cat: 'items', icon: 'flask', name: 'Alchemie',       desc: 'Tränke wirken 10% länger', max: 20, base: 2000, growth: 2.15,
    effect: l => '+' + (l * 10) + '% Trank-Dauer' },
  { id: 'mats',   cat: 'items', icon: 'ore', name: 'Materialkunde',     desc: 'Materialien +5% häufiger', max: 20, base: 60000, growth: 2.15,
    needArea: 1, effect: l => '+' + (l * 5) + '% Materialien' },
  { id: 'smith',  cat: 'items', icon: 'anvil', name: 'Schmiedekunst',   desc: 'Ausrüstung verbessern 2% günstiger (Coins)', max: 15, base: 80000, growth: 2.4,
    needArea: 1, effect: l => '−' + (l * 2) + '% Ausrüstungs-Kosten' },
  { id: 'clone',  cat: 'items', icon: 'copy', name: 'Klonlabor',        desc: 'Alle Fischer: +0,25% Chance den Fisch zu klonen', max: 20, base: 4e6, growth: 2.2,
    needArea: 2, effect: l => '+' + upPct(l * 0.0025, 2) + ' Klonen' },
  { id: 'dice',   cat: 'items', icon: 'dice', name: 'Würfelmagie',      desc: 'Würfel haben +5% mehr Glück beim Verzaubern', max: 20, base: 2e8, growth: 2.15,
    needArea: 3, effect: l => '+' + (l * 5) + '% Würfelglück' },
];
const UPG = {}; UPGRADES.forEach(u => UPG[u.id] = u);
// Upgrade-Stufe sicher lesen (s oder globaler Spielstand)
function upl(id, s) { s = s || (typeof S !== 'undefined' ? S : null); return (s && s.upgrades && s.upgrades[id]) || 0; }
const PERFECT_WINDOW_BASE = 0.45;
function upgradeLevels(s) { return UPGRADES.reduce((t, u) => t + (u.id === 'autosell' ? 0 : s.upgrades[u.id] || 0), 0); }
function upgradeCost(u, lvl) { return Math.round(u.base * Math.pow(u.growth, lvl)); }

// ---------- Index-Belohnungen (pro Gebiet) ----------
const INDEX_MILESTONES = [10, 50, 100, 250, 500, 1000, 2500, 5000];
const INDEX_REWARD_COINS = [60, 300, 800, 2500, 6000, 15000, 40000, 100000];
const INDEX_BONUS_PER = 0.05;           // +5% Fischwert im Gebiet pro Meilenstein
const DISCOVERY_LUCK = 0.15;            // +15% Glück im Gebiet bei allen 10 entdeckt

// ---------- Tägliche & wöchentliche Aufgaben ----------
// base[i] = Ziel abhängig vom höchsten freigeschalteten Gebiet
const hasGear = (s, slot) => s.fishers.some(L => L.some(f => f.hired && (f.gear[slot].l > 0 || f.gear[slot].t > 0)));
const QUEST_TYPES = [
  { id: 'catch',     text: n => 'Fange ' + fmt(n) + ' Fische',                         base: [180, 450, 1200, 3000, 4200] },
  { id: 'rare',      text: n => 'Fange ' + fmt(n) + ' Fische ab Rare',                 base: [12, 30, 75, 180, 252] },
  { id: 'manual',    text: n => 'Fange ' + fmt(n) + ' Fische selbst',                  base: [40, 45, 50, 60, 65] },
  { id: 'perfect',   text: n => 'Schaffe ' + fmt(n) + ' perfekte Fänge',               base: [9, 12, 15, 18, 22] },
  { id: 'sell',      text: n => 'Verdiene ' + fmt(n) + ' Coins mit Fischen',           base: [4500, 225000, 1.2e7, 6e8, 9e9] },
  { id: 'gear',      text: n => 'Verbessere ' + fmt(n) + '× Ausrüstung',               base: [3, 6, 8, 9, 10], need: s => s.stats.hired > 0 },
  { id: 'potion',    text: n => 'Benutze ' + fmt(n) + ' Tr' + (n > 1 ? 'änke' : 'ank'),                       base: [1, 2, 2, 3, 4], need: s => s.stats.itemsFound >= 30 },
  { id: 'item',      text: n => 'Finde ' + fmt(n) + ' Items beim Angeln',              base: [6, 12, 18, 24, 29] },
  { id: 'roll',      text: n => 'Verzaubere ' + fmt(n) + '× eine Angel',               base: [3, 5, 6, 8, 9], need: s => s.stats.enchantRolls > 0 },
  // --- neu ---
  { id: 'golden',    text: n => 'Fange ' + fmt(n) + ' goldene Fische',                 base: [5, 8, 12, 18, 22] },
  { id: 'rainbow',   text: n => 'Fange ' + fmt(n) + ' Regenbogen-Fisch' + (n > 1 ? 'e' : ''), base: [1, 1, 2, 2, 3], need: s => s.stats.totalCaught >= 500 },
  { id: 'epic',      text: n => 'Fange ' + fmt(n) + ' Fische ab Epic',                 base: [8, 20, 45, 100, 140] },
  { id: 'legendary', text: n => 'Fange ' + fmt(n) + ' Fische ab Legendary',            base: [3, 6, 14, 30, 36], need: s => s.stats.rarity[4] > 0 },
  { id: 'mythic',    text: n => 'Fange ' + fmt(n) + ' Fisch' + (n > 1 ? 'e' : '') + ' ab Mythic', base: [1, 2, 4, 8, 9], need: s => s.stats.rarity[5] > 0 },
  { id: 'clone',     text: n => 'Klone ' + fmt(n) + ' Fische (Schuhe)',               base: [3, 15, 40, 100, 140], need: s => hasGear(s, 'shoes') },
  { id: 'bonus',     text: n => 'Verdiene ' + fmt(n) + ' Bonus-Coins (Oberteile)',     base: [500, 30000, 1.5e6, 8e7, 1.2e9], need: s => hasGear(s, 'shirt') },
  { id: 'mat',       text: n => 'Finde ' + fmt(n) + ' Materialien',                    base: [6, 10, 15, 20, 24] },
  { id: 'dice',      text: n => 'Finde ' + fmt(n) + ' Würfel',                         base: [1, 2, 3, 4, 5], need: s => s.stats.itemsFound >= 10 },
  { id: 'potionfind', text: n => 'Finde ' + fmt(n) + ' Tr' + (n > 1 ? 'änke' : 'ank'), base: [1, 1, 2, 2, 3], need: s => s.stats.itemsFound >= 30 },
  { id: 'enchrare',  text: n => 'Würfle ' + fmt(n) + ' Verzauberungen ab Selten',      base: [2, 3, 4, 5, 6], need: s => s.stats.enchantRolls > 0 },
  { id: 'upgrade',   text: n => 'Kaufe ' + fmt(n) + ' Upgrade-Stufe' + (n > 1 ? 'n' : ''), base: [1, 2, 2, 3, 4], need: s => UPGRADES.some(u => u.id !== 'autosell' && s.upgrades[u.id] < u.max) },
  { id: 'topcatch',  text: n => 'Fange ' + fmt(n) + ' Fische im neuesten Gebiet',      base: [100, 250, 600, 1500, 2100] },
  { id: 'sellcount', text: n => 'Verkaufe ' + fmt(n) + ' Fische',                      base: [150, 400, 1000, 2500, 3500] },
  { id: 'double',    text: n => 'Schaffe ' + fmt(n) + ' Doppelfänge',                  base: [5, 15, 30, 60, 72], need: s => s.upgrades.double > 0 },
  { id: 'playtime',  text: n => 'Spiele ' + fmt(n) + ' Minuten',                       base: [20, 30, 40, 45, 50] },
  { id: 'streak',    text: n => 'Schaffe ' + fmt(n) + ' perfekte Fänge in Folge',      base: [3, 4, 5, 6, 7], set: true },
];
const QUESTS_PER_PERIOD = 999;          // alle Aufgabentypen werden angezeigt
const QUEST_REWARD = [900, 50000, 2.5e6, 1.2e8, 1.8e9, 2.5e10, 3.2e11, 4.2e12, 5.5e13, 7e14];   // pro Aufgabe (es gibt jetzt 26 pro Zeitraum)
const WEEKLY_COIN_MULT = 10;
// Wöchentlich = tägliches Ziel × Faktor
const WEEKLY_MULT = { default: 12, golden: 10, perfect: 8, manual: 8, roll: 8, potion: 6, rainbow: 5, mythic: 8, dice: 8, potionfind: 6,
  enchrare: 8, upgrade: 4, playtime: 6, streak: 2, legendary: 10 };

// ---------- Prestige ----------
// Ab dem Vulkansee: alles Wichtige zurücksetzen und dauerhafte Boni bekommen
const PRESTIGE_AREA = 5;   // erstes Prestige: ab Vulkansee
const PRESTIGE_MAX = 2;    // zweites Prestige: ab Weltenrand (Gebiet 10)
function prestigeArea(p) { return p >= 1 ? 10 : PRESTIGE_AREA; }
function prestigeReq(p) {
  if (p >= 1) return { coins: 1e19, items: { mat_9: 60, tmat_9: 12, dice_infinity: 1 } };
  return { coins: 2e12, items: { mat_4: 40, tmat_4: 8, dice_void: 1 } };
}
const PRESTIGE_BOOST = { value: 0.5, luck: 0.1, speed: 0.05, items: 0.1 };   // pro Prestige-Stufe
function prestigeStartCoins(p) { return p ? 500 * Math.pow(10, Math.min(p, 8)) : 0; }

// ---------- Gemeinschaft: Wochen-Events & Saison ----------
// Jede Woche (Mo 00:00 UTC) ein anderes gemeinsames Ziel. Ziel = per × Teilnehmer (mind. 3)
const EVENT_TYPES = [
  { id: 'catch',  name: 'Großer Fischzug',   unit: 'Fische',                  per: 75000, desc: 'Alle Fische zählen.' },
  { id: 'rare',   name: 'Jagd auf Seltenes', unit: 'Fische ab Rare',          per: 7500,  desc: 'Jeder Fisch ab Rare zählt.' },
  { id: 'golden', name: 'Goldrausch',        unit: 'goldene Fische',          per: 1500,  desc: 'Nur goldene Fische zählen.' },
  { id: 'epic',   name: 'Epische Jagd',      unit: 'Fische ab Epic',          per: 2250,  desc: 'Jeder Fisch ab Epic zählt.' },
  { id: 'manual', name: 'Handarbeit',        unit: 'selbst gefangene Fische', per: 1200,  desc: 'Nur selbst geangelte Fische zählen.' },
];
// Vereins-Wochenziele (pro Mitglied, mind. CREW_MIN Mitglieder)
const CREW_GOALS = [
  { id: 'catch',  name: 'Fischzug',     unit: 'Fische',                  per: 60000 },
  { id: 'rare',   name: 'Seltene Beute', unit: 'Fische ab Rare',         per: 6000 },
  { id: 'golden', name: 'Goldschatz',   unit: 'goldene Fische',          per: 1200 },
  { id: 'manual', name: 'Handarbeit',   unit: 'selbst gefangene Fische', per: 1000 },
  { id: 'boss',   name: 'Bossjagd',     unit: 'Boss-Schaden',            per: 8000 },
];
const CREW_GOAL_LUCK = 0.02;   // +2% Glück pro erreichtem Vereinsziel (max. +10%)
const EVENT_TIERS = [0.25, 0.5, 0.75, 1];
const EVENT_TIER_COINS = [2, 4, 7, 14];           // × Aufgaben-Belohnung des höchsten Gebiets
const EVENT_MIN_SHARE = 0.01;                       // eigener Beitrag mind. 1% von "per", um Belohnungen abzuholen
const EVENT_MIN_PLAYERS = 3;
// Wochen-Rangliste: Belohnung pro Kategorie (Fänge / seltenster Fang)
const SEASON_REWARDS = [
  { rank: 1,  name: 'Platz 1',  mult: 60, items: { pot_mega: 3 } },
  { rank: 3,  name: 'Top 3',    mult: 30, items: { pot_mega: 2 } },
  { rank: 10, name: 'Top 10',   mult: 12, items: { pot_mega: 1 } },
];
const FEED_MIN_RARITY = 6;
// Besuche
const BAIT_TIME = 3600, BAIT_LUCK = 0.10, BAIT_MAX = 24 * 3600;
const GUESTBOOK_MSGS = ['Schöner Teich!', 'Starke Fischer!', 'Was für Angeln!', 'Lass uns handeln!', 'Komm mal vorbei!', 'Gute Fänge heute!', 'Duell gefällig?', 'Grüße vom Vulkansee!', 'Respekt!', 'Bis bald!'];
// Angelvereine
const CREW_MAX = 10, CREW_MIN = 3, CREW_CHEST = 6;
const CREW_ICONS = ['a_forest', 'a_mountain', 'a_lagoon', 'a_moon', 'a_volcano', 'anchor', 'trident', 'flame', 'fish', 'gem', 'globe', 'trophy'];
const CREW_COLORS = ['#6aff7a', '#5ac8ff', '#5ae8e0', '#b8a8ff', '#ff8a3a', '#ffd23a', '#ff6a8a', '#ff9ae8', '#ffffff'];
// Duelle (zeitversetzt, 2 Minuten selbst angeln, faire Grundchancen)
const DUEL_TIME = 120, DUEL_COUNTDOWN = 3;
const DUEL_POINTS = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2500, 6000, 15000, 40000, 100000];
const DUEL_PERFECT = 1.5, DUEL_VAR = [1, 3, 10];                           // Welt-Feed: eigene Fänge ab Secret (Regenbogen ab Epic)

// ---------- Erfolge ----------
// stat(state) -> Fortschritt, goal -> Ziel, reward -> Coins, items -> optionale Item-Belohnung
function A_(id, name, desc, goal, stat, reward, items) { return { id, name, desc, goal, stat, reward, items }; }
const ACHIEVEMENTS = [
  // Fänge
  A_('c1', 'Erster Fang', 'Fange deinen ersten Fisch', 1, s => s.stats.totalCaught, 25),
  A_('c50', 'Hobbyangler', 'Fange 50 Fische', 50, s => s.stats.totalCaught, 200),
  A_('c500', 'Angelprofi', 'Fange 500 Fische', 500, s => s.stats.totalCaught, 2500),
  A_('c5k', 'Fischflüsterer', 'Fange 5.000 Fische', 5000, s => s.stats.totalCaught, 250000, { pot_luck: 2 }),
  A_('c25k', 'Teich-Legende', 'Fange 25.000 Fische', 25000, s => s.stats.totalCaught, 2e7, { pot_mega: 1 }),
  A_('c100k', 'Ozean-Imperator', 'Fange 100.000 Fische', 100000, s => s.stats.totalCaught, 2e9, { pot_mega: 2 }),
  A_('c500k', 'Fischgott', 'Fange 500.000 Fische', 500000, s => s.stats.totalCaught, 5e11, { pot_mega: 5 }),
  A_('c2m', 'Unendlicher Fang', 'Fange 2 Mio. Fische', 2e6, s => s.stats.totalCaught, 5e13, { pot_mega: 10 }),
  // Selbst angeln
  A_('m25', 'Handarbeit', 'Fange 25 Fische selbst', 25, s => s.stats.manualCatches, 150),
  A_('m250', 'Echter Angler', 'Fange 250 Fische selbst', 250, s => s.stats.manualCatches, 15000, { pot_speed: 1 }),
  A_('m1k', 'Angel-Veteran', 'Fange 1.000 Fische selbst', 1000, s => s.stats.manualCatches, 5e6, { pot_luck: 3 }),
  A_('m5k', 'Lebenswerk', 'Fange 5.000 Fische selbst', 5000, s => s.stats.manualCatches, 5e9, { pot_mega: 3 }),
  A_('p10', 'Reflexe!', '10 perfekte Fänge', 10, s => s.stats.perfect, 400),
  A_('p100', 'Blitzhand', '100 perfekte Fänge', 100, s => s.stats.perfect, 60000),
  A_('p500', 'Zen-Meister', '500 perfekte Fänge', 500, s => s.stats.perfect, 3e7, { pot_luck: 3 }),
  A_('p2500', 'Unfehlbar', '2.500 perfekte Fänge', 2500, s => s.stats.perfect, 1e10, { pot_mega: 3 }),
  // Fischer
  A_('h1', 'Verstärkung', 'Heuere deinen ersten Fischer an', 1, s => s.stats.hired, 100),
  A_('h6', 'Volles Ufer', 'Heuere 6 Fischer an', 6, s => s.stats.hired, 3000),
  A_('h12', 'Kleine Firma', 'Heuere 12 Fischer an', 12, s => s.stats.hired, 400000),
  A_('h24', 'Angel-Konzern', 'Heuere alle ' + AREAS.length * 6 + ' Fischer an', AREAS.length * 6, s => s.stats.hired, 5e8),
  // Ausrüstung
  A_('g1', 'Erste Verbesserung', 'Verbessere ein Ausrüstungsteil', 1, s => s.stats.gearUps, 100),
  A_('g25', 'Werkstatt', '25 Ausrüstungs-Verbesserungen', 25, s => s.stats.gearUps, 5000, { mat_0: 5 }),
  A_('g100', 'Schmied', '100 Ausrüstungs-Verbesserungen', 100, s => s.stats.gearUps, 300000),
  A_('g500', 'Meisterschmied', '500 Ausrüstungs-Verbesserungen', 500, s => s.stats.gearUps, 5e8),
  A_('g2000', 'Legendäre Schmiede', '2.000 Ausrüstungs-Verbesserungen', 2000, s => s.stats.gearUps, 5e11),
  A_('gl9', 'Auf Hochglanz', 'Bringe ein Teil auf +9', 9, s => s.stats.maxGearLevel, 3000),
  A_('t1', 'Neue Stufe', 'Erhöhe ein Teil auf Stufe 2', 1, s => s.stats.tierUps, 10000),
  A_('t12', 'Aufgerüstet', '12 Stufen-Erhöhungen', 12, s => s.stats.tierUps, 2e7),
  A_('t50', 'Elite-Ausrüstung', '50 Stufen-Erhöhungen', 50, s => s.stats.tierUps, 2e10),
  A_('t200', 'Alles Gold', '200 Stufen-Erhöhungen', 200, s => s.stats.tierUps, 1e14),
  A_('f9', 'Gut angezogen', 'Ein Fischer mit allen 6 Teilen auf +9', 1, s => countFishers(s, (g) => g.l >= 9 || g.t > 0, true), 50000),
  A_('fmax', 'Perfekter Angler', 'Ein Fischer komplett auf Stufe 3 +9', 1, s => countFishers(s, (g) => g.t === 2 && g.l === 9, true), 1e11, { pot_mega: 5 }),
  A_('fmax6', 'Dream-Team', '6 Fischer komplett maximal', 6, s => countFishers(s, (g) => g.t === 2 && g.l === 9, true), 1e14),
  // Raritäten
  A_('r2', 'Selten schön', 'Fange einen Rare-Fisch', 1, s => s.stats.rarity[2], 100),
  A_('r3', 'Episch!', 'Fange einen Epic-Fisch', 1, s => s.stats.rarity[3], 400),
  A_('r4', 'Legendär!', 'Fange einen Legendary-Fisch', 1, s => s.stats.rarity[4], 1500),
  A_('r5', 'Mythos', 'Fange einen Mythic-Fisch', 1, s => s.stats.rarity[5], 6000),
  A_('r6', 'Psst… Geheim', 'Fange einen Secret-Fisch', 1, s => s.stats.rarity[6], 30000),
  A_('r7', 'Exotisch!!', 'Fange einen Exotisch-Fisch', 1, s => s.stats.rarity[7], 150000),
  A_('r4x100', 'Goldene Zeiten', 'Fange 100 Legendary-Fische', 100, s => s.stats.rarity[4], 2e6),
  A_('r5x50', 'Sagenhaft', 'Fange 50 Mythic-Fische', 50, s => s.stats.rarity[5], 5e7),
  A_('r6x10', 'Geheimnishüter', 'Fange 10 Secret-Fische', 10, s => s.stats.rarity[6], 5e7),
  A_('r6x50', 'Schattenfischer', 'Fange 50 Secret-Fische', 50, s => s.stats.rarity[6], 5e10, { pot_mega: 2 }),
  A_('r7x5', 'Regenbogenjäger', 'Fange 5 Exotisch-Fische', 5, s => s.stats.rarity[7], 1e9, { pot_mega: 2 }),
  A_('r7x25', 'Exotik-Sammler', 'Fange 25 Exotisch-Fische', 25, s => s.stats.rarity[7], 1e12, { pot_mega: 5 }),
  // Ultra-Fische
  A_('ua1', 'Aus grauer Vorzeit', 'Fange einen Uralt-Fisch', 1, s => s.stats.rarity[8], 1e7, { dice_crystal: 2 }),
  A_('ua10', 'Archäologe', 'Fange 10 Uralt-Fische', 10, s => s.stats.rarity[8], 1e11, { dice_cosmic: 2 }),
  A_('ud1', 'Göttlicher Fang', 'Fange einen Göttlich-Fisch', 1, s => s.stats.rarity[9], 1e10, { dice_cosmic: 3 }),
  A_('ui1', 'Das Unmögliche', 'Fange einen Unmöglich-Fisch', 1, s => s.stats.rarity[10], 1e14, { dice_cosmic: 10, pot_mega: 10 }),
  A_('d100', 'Vollständiger Index', 'Entdecke alle ' + Object.keys(FISH).length + ' Fischarten', Object.keys(FISH).length, s => Object.keys(s.caught).length, 1e16, { dice_cosmic: 20 }),
  // Golden & Regenbogen
  A_('vg1', 'Goldrausch', 'Fange einen goldenen Fisch', 1, s => s.stats.golden, 500),
  A_('vg100', 'Goldgräber', 'Fange 100 goldene Fische', 100, s => s.stats.golden, 5e6, { pot_coin: 3 }),
  A_('vg2500', 'Midas', 'Fange 2.500 goldene Fische', 2500, s => s.stats.golden, 5e11, { pot_mega: 3 }),
  A_('vr1', 'Am Ende des Regenbogens', 'Fange einen Regenbogen-Fisch', 1, s => s.stats.rainbow, 10000, { dice_gold: 1 }),
  A_('vr50', 'Farbenrausch', 'Fange 50 Regenbogen-Fische', 50, s => s.stats.rainbow, 1e9, { dice_crystal: 2 }),
  A_('vr500', 'Prisma-Meister', 'Fange 500 Regenbogen-Fische', 500, s => s.stats.rainbow, 1e13, { dice_cosmic: 3 }),
  A_('vgset', 'Goldene Sammlung', 'Alle 20 Fische eines Gebiets in Golden', 1, s => AREAS.filter(A => A.fish.filter(f => f.r <= SET_MAX_RARITY).every(f => s.caughtG[f.id])).length, 1e8, { dice_gold: 3 }),
  A_('vrset', 'Regenbogen-Sammlung', 'Alle 20 Fische eines Gebiets in Regenbogen', 1, s => AREAS.filter(A => A.fish.filter(f => f.r <= SET_MAX_RARITY).every(f => s.caughtR[f.id])).length, 1e12, { dice_cosmic: 3 }),
  // Gebiete & Index
  A_('a2', 'Ab in die Berge', 'Schalte den Bergsee frei', 2, s => s.unlockedAreas, 20000),
  A_('a3', 'Urlaubsreif', 'Schalte die Korallenlagune frei', 3, s => s.unlockedAreas, 1500000),
  A_('a4', 'Zum Mond!', 'Schalte den Mondsee frei', 4, s => s.unlockedAreas, 5e7),
  A_('up25', 'Aufrüster', 'Kaufe insgesamt 25 Upgrade-Stufen', 25, s => upgradeLevels(s), 20000),
  A_('up100', 'Investor', 'Kaufe insgesamt 100 Upgrade-Stufen', 100, s => upgradeLevels(s), 5e6, { pot_mega: 1 }),
  A_('up250', 'Großinvestor', 'Kaufe insgesamt 250 Upgrade-Stufen', 250, s => upgradeLevels(s), 5e9, { dice_cosmic: 2 }),
  A_('upmax', 'Voll ausgebaut', 'Bringe alle Upgrades auf die höchste Stufe', UPGRADES.length, s => UPGRADES.filter(u => s.upgrades[u.id] >= u.max).length, 1e15, { dice_void: 5 }),
  A_('friend1', 'Nicht allein', 'Füge einen Freund hinzu', 1, s => Object.keys(s.friends || {}).length, 5000),
  A_('friend5', 'Freundeskreis', 'Habe 5 Freunde', 5, s => Object.keys(s.friends || {}).length, 500000, { pot_luck: 2 }),
  A_('ev1', 'Gemeinsam stark', 'Schließe ein Wochen-Event-Ziel zu 100% ab', 1, s => s.stats.eventsDone, 1e6, { pot_mega: 1 }),
  A_('ev5', 'Teamplayer', 'Schließe 5 Wochen-Event-Ziele zu 100% ab', 5, s => s.stats.eventsDone, 1e10, { dice_cosmic: 2 }),
  A_('wk10', 'Wochen-Elite', 'Lande in einer Wochen-Rangliste in den Top 10', 1, s => s.stats.seasonTop10, 1e7, { pot_mega: 1 }),
  A_('trade1', 'Erster Handel', 'Schließe einen Handel ab', 1, s => s.stats.tradesDone, 20000),
  A_('trade25', 'Händler', 'Schließe 25 Handel ab', 25, s => s.stats.tradesDone, 5e8, { pot_mega: 2 }),
  A_('duel1', 'Duellant', 'Gewinne ein Angel-Duell', 1, s => s.stats.duelsWon, 30000),
  A_('duel10', 'Duell-Meister', 'Gewinne 10 Angel-Duelle', 10, s => s.stats.duelsWon, 1e8, { dice_crystal: 2 }),
  A_('crew1', 'Vereinsmitglied', 'Tritt einem Angelverein bei', 1, s => s.crew ? 1 : s.stats.crewJoined, 10000),
  A_('likes10', 'Beliebt', 'Bekomme 10 Likes von Besuchern', 10, s => s.stats.likes, 1e6, { pot_luck: 2 }),
  A_('bait10', 'Spendabel', 'Wirf 10 Köder bei anderen Spielern', 10, s => s.stats.baitsGiven, 2e6, { pot_coin: 2 }),
  A_('boss1', 'Bossjäger', 'Besiege einen Weltboss', 1, s => s.stats.bossKills, 50000),
  A_('boss10', 'Abgrundtaucher', 'Besiege 10 Weltbosse', 10, s => s.stats.bossKills, 1e7, { pot_mega: 1 }),
  A_('boss100', 'Schrecken der Tiefe', 'Besiege 100 Weltbosse', 100, s => s.stats.bossKills, 1e12, { dice_cosmic: 3 }),
  A_('mega1', 'Mega-Bezwinger', 'Besiege einen Mega-Boss', 1, s => s.stats.megaKills, 5e6, { pot_mega: 2 }),
  A_('mega10', 'Legende des Abgrunds', 'Besiege 10 Mega-Bosse', 10, s => s.stats.megaKills, 1e11, { dice_void: 2 }),
  A_('crystal1k', 'Kristallsammler', 'Sammle insgesamt 1.000 Abgrundkristalle', 1000, s => s.stats.crystalsTotal, 1e9),
  A_('jk1', 'Jenseits der Sterne', 'Fange einen Kosmisch-Fisch', 1, s => s.stats.rarity[11] || 0, 1e15, { dice_void: 3 }),
  A_('je1', 'Ewigkeit', 'Fange einen Ewig-Fisch', 1, s => s.stats.rarity[12] || 0, 1e17, { dice_void: 5, pot_mega: 5 }),
  A_('jj1', 'Das Jenseits', 'Fange einen Jenseits-Fisch', 1, s => s.stats.rarity[13] || 0, 1e19, { dice_void: 10, pot_mega: 10 }),
  A_('prest1', 'Wiedergeburt', 'Erreiche Prestige 1', 1, s => s.prestige || 0, 1e4, { pot_mega: 2 }),
  A_('login7', 'Treue Seele', 'Hole 7 Login-Belohnungen ab', 7, s => s.stats.loginClaims, 1e5),
  A_('login28', 'Stammgast', 'Hole 28 Login-Belohnungen ab', 28, s => s.stats.loginClaims, 1e9, { dice_crystal: 2 }),
  A_('exped1', 'Auf Reisen', 'Schließe eine Expedition ab', 1, s => s.stats.expeditions, 20000),
  A_('exped25', 'Weltenbummler', 'Schließe 25 Expeditionen ab', 25, s => s.stats.expeditions, 1e9, { pot_mega: 2 }),
  A_('pet1', 'Bester Freund', 'Hole dir einen Begleiter', 1, s => Object.keys(s.pets || {}).length, 10000),
  A_('pet5', 'Tierfreund', 'Besitze alle 5 Begleiter', 5, s => Object.keys(s.pets || {}).length, 1e12, { dice_void: 2 }),
  A_('aqua', 'Aquarianer', 'Stelle 6 Fische im Aquarium aus', 6, s => (s.trophies || []).filter(Boolean).length, 1e8),
  A_('lvl20', 'Erfahrener Angler', 'Erreiche Angler-Level 20', 20, s => anglerLevel(s), 1e8),
  A_('lvl50', 'Altmeister', 'Erreiche Angler-Level 50', 50, s => anglerLevel(s), 1e15, { dice_void: 3 }),
  A_('order10', 'Lieferdienst', 'Erfülle 10 Aufträge', 10, s => s.stats.ordersDone, 1e6),
  A_('order100', 'Großhändler der Meere', 'Erfülle 100 Aufträge', 100, s => s.stats.ordersDone, 1e12, { pot_mega: 3 }),
  A_('cook10', 'Hobbykoch', 'Koche 10 Gerichte', 10, s => s.stats.dishes, 5e6),
  A_('a5', 'Feuerprobe', 'Schalte den Vulkansee frei', 5, s => s.unlockedAreas, 5e9, { dice_void: 1 }),
  A_('d10', 'Sammler', 'Entdecke 20 Fischarten', 20, s => Object.keys(s.caught).length, 5000),
  A_('d25', 'Biologe', 'Entdecke 50 Fischarten', 50, s => Object.keys(s.caught).length, 5000000),
  A_('d40', 'Fast vollständig', 'Entdecke 80 Fischarten', 80, s => Object.keys(s.caught).length, 1e10),
  A_('ix', 'Index-Meister', 'Hole alle Index-Belohnungen in einem Gebiet', 1, s => AREAS.filter((A, a) => INDEX_MILESTONES.every(m => s.indexClaimed[a + '-' + m])).length, 1e6),
  A_('ix4', 'Weltenbummler', 'Alle Index-Belohnungen in allen ' + AREAS.length + ' Gebieten', AREAS.length, s => AREAS.filter((A, a) => INDEX_MILESTONES.every(m => s.indexClaimed[a + '-' + m])).length, 1e13),
  // Coins
  A_('e1k', 'Taschengeld', 'Verdiene 1.000 Coins', 1e3, s => s.stats.coinsEarned, 100),
  A_('e100k', 'Fischhändler', 'Verdiene 100.000 Coins', 1e5, s => s.stats.coinsEarned, 10000),
  A_('e10m', 'Fisch-Millionär', 'Verdiene 10 Mio. Coins', 1e7, s => s.stats.coinsEarned, 1000000),
  A_('e1b', 'Milliarden-Angler', 'Verdiene 1 Mrd. Coins', 1e9, s => s.stats.coinsEarned, 1e8),
  A_('e1t', 'Billionen-Baron', 'Verdiene 1 Billion Coins', 1e12, s => s.stats.coinsEarned, 1e11),
  A_('e1qa', 'Fisch-Tycoon', 'Verdiene 1 Billiarde Coins', 1e15, s => s.stats.coinsEarned, 1e14),
  A_('s10k', 'Großhändler', 'Verkaufe 10.000 Fische', 10000, s => s.stats.fishSold, 2e6),
  A_('s250k', 'Fischmarkt-König', 'Verkaufe 250.000 Fische', 250000, s => s.stats.fishSold, 2e11),
  // Items & Tränke
  A_('i10', 'Schatzsucher', 'Finde 10 Items beim Angeln', 10, s => s.stats.itemsFound, 1000),
  A_('i250', 'Fundgrube', 'Finde 250 Items', 250, s => s.stats.itemsFound, 2e6, { pot_coin: 3 }),
  A_('i2500', 'Schatzkammer', 'Finde 2.500 Items', 2500, s => s.stats.itemsFound, 1e10, { pot_mega: 3 }),
  A_('u1', 'Prost!', 'Benutze deinen ersten Trank', 1, s => s.stats.potionsUsed, 500),
  A_('u25', 'Alchemist', 'Benutze 25 Tränke', 25, s => s.stats.potionsUsed, 5e6),
  A_('u200', 'Trank-Junkie', 'Benutze 200 Tränke', 200, s => s.stats.potionsUsed, 5e10, { pot_mega: 3 }),
  // Aufgaben
  A_('q1', 'Pflichtbewusst', 'Schließe eine tägliche Aufgabe ab', 1, s => s.stats.dailyDone, 500),
  A_('q30', 'Routine', '30 tägliche Aufgaben', 30, s => s.stats.dailyDone, 1e7, { pot_mega: 1 }),
  A_('q150', 'Eiserne Disziplin', '150 tägliche Aufgaben', 150, s => s.stats.dailyDone, 1e11, { pot_mega: 5 }),
  A_('w1', 'Wochenziel', 'Schließe eine Wochenaufgabe ab', 1, s => s.stats.weeklyDone, 20000),
  A_('w12', 'Ausdauer', '12 Wochenaufgaben', 12, s => s.stats.weeklyDone, 1e9, { pot_mega: 2 }),
  A_('w50', 'Angel-Marathon', '50 Wochenaufgaben', 50, s => s.stats.weeklyDone, 1e13, { pot_mega: 10 }),
  // Verzauberungen
  A_('en1', 'Zauberlehrling', 'Verzaubere zum ersten Mal eine Angel', 1, s => s.stats.enchantRolls, 500, { dice_wood: 3 }),
  A_('en100', 'Würfelglück', '100 Verzauberungen', 100, s => s.stats.enchantRolls, 2e6, { dice_gold: 2 }),
  A_('en1k', 'Würfel-Süchtig', '1.000 Verzauberungen', 1000, s => s.stats.enchantRolls, 1e10, { dice_crystal: 3 }),
  A_('en10k', 'Herr der Würfel', '10.000 Verzauberungen', 10000, s => s.stats.enchantRolls, 1e14, { dice_cosmic: 5 }),
  A_('er4', 'Legendärer Zauber', 'Rolle eine Legendär-Verzauberung', 5, s => s.stats.bestEnchant + 1, 20000),
  A_('er8', 'Böser Blick', 'Rolle eine Verflucht-Verzauberung', 9, s => s.stats.bestEnchant + 1, 2e6, { dice_gold: 3 }),
  A_('er11', 'Arkane Macht', 'Rolle eine Arkan-Verzauberung', 11, s => s.stats.bestEnchant + 1, 1e8, { dice_crystal: 2 }),
  A_('er15', 'Sternenstaub', 'Rolle eine Galaktisch-Verzauberung', 15, s => s.stats.bestEnchant + 1, 1e11, { dice_cosmic: 2 }),
  A_('er18', 'Kosmische Kraft', 'Rolle eine Kosmisch-Verzauberung', 18, s => s.stats.bestEnchant + 1, 1e13, { dice_cosmic: 5 }),
  A_('er20', 'UNENDLICH', 'Rolle eine Unendlich-Verzauberung', 20, s => s.stats.bestEnchant + 1, 1e16, { pot_mega: 20 }),
  A_('enall', 'Zauberhafte Truppe', 'Alle ' + AREAS.length * 6 + ' Angeln verzaubert', AREAS.length * 6, s => s.fishers.reduce((n, L) => n + L.filter(f => f.hired && f.enchant).length, 0), 1e9, { dice_crystal: 3 }),
  // Spielzeit
  A_('pt1', 'Gemütlich', 'Spiele 1 Stunde', 3600, s => s.stats.playTime, 5000),
  A_('pt10', 'Stammgast', 'Spiele 10 Stunden', 36000, s => s.stats.playTime, 5e8, { pot_mega: 1 }),
  A_('pt50', 'Teil des Teichs', 'Spiele 50 Stunden', 180000, s => s.stats.playTime, 1e12, { pot_mega: 5 }),
];

// Hintergrund-Deko je Thema
const THEMES = {
  forest:   { grass: '#7cc444', grass2: '#6ab538', grassDark: '#4f9a2a', dirt: '#c9a36a', dirtDark: '#a8834a',
              water1: '#4fb8e8', water2: '#2a86c8', waterEdge: '#9fe0ff', sky: null },
  mountain: { grass: '#8ec7a0', grass2: '#7ab88e', grassDark: '#5a9a70', dirt: '#b8b0a0', dirtDark: '#8a8478',
              water1: '#6ad0f0', water2: '#2a8ab8', waterEdge: '#d8f6ff' },
  lagoon:   { grass: '#f0d898', grass2: '#e8cc84', grassDark: '#cfae62', dirt: '#f8e8b8', dirtDark: '#e0c890',
              water1: '#3ae0d8', water2: '#1aa8c8', waterEdge: '#b8fff4' },
  volcano:  { grass: '#3a2e2c', grass2: '#33282a', grassDark: '#241c1c', dirt: '#5a4844', dirtDark: '#443634',
              water1: '#ff7a2a', water2: '#c8301a', waterEdge: '#ffd06a', wave: '#ffe06a' },
  moon:     { grass: '#3a3a78', grass2: '#33336c', grassDark: '#262656', dirt: '#5a5a98', dirtDark: '#444480',
              water1: '#4a5ad8', water2: '#22266e', waterEdge: '#a8b8ff' },
  crystal:  { grass: '#2c2a44', grass2: '#26243c', grassDark: '#3e3a66', dirt: '#4a4668', dirtDark: '#383454',
              water1: '#3ae8e0', water2: '#1a6aa8', waterEdge: '#c8fff8', wave: '#e8ffff' },
  desert:   { grass: '#e8c87a', grass2: '#dcb868', grassDark: '#c49a4a', dirt: '#f4dca0', dirtDark: '#d8b878',
              water1: '#3ad8c8', water2: '#1a8aa8', waterEdge: '#d8fff4' },
  swamp:    { grass: '#3e5a34', grass2: '#36502e', grassDark: '#2a3e24', dirt: '#5a5038', dirtDark: '#463e2a',
              water1: '#5a8a4a', water2: '#24402a', waterEdge: '#a8d88a', wave: '#c8f0a8' },
  void:     { grass: '#15102c', grass2: '#1b1536', grassDark: '#2c2254', dirt: '#2a2448', dirtDark: '#1e1a38',
              water1: '#6a3aff', water2: '#140a40', waterEdge: '#e0c8ff', wave: '#ffb8f8' },
  deep:     { grass: '#0c1e34', grass2: '#0f2440', grassDark: '#18385a', dirt: '#1a3450', dirtDark: '#12263c',
              water1: '#1a5aa8', water2: '#030c24', waterEdge: '#5ac8ff', wave: '#7ae8ff' },
  sky:      { grass: '#eef6ff', grass2: '#e2eefc', grassDark: '#c4d8f0', dirt: '#f4e2a8', dirtDark: '#dcc488',
              water1: '#8ad4ff', water2: '#4a8ae8', waterEdge: '#ffffff', wave: '#fff3b0' },
};

// ---------- Titel (Profil) ----------
// style: color, grad (Farbverlauf), anim-Flags für UI & Spielwelt
// wave = Buchstaben wellen, pulse = pulsieren, glow = Leuchten, shine = Glanzstreifen, float = schweben,
// flicker = Neon-Flackern, part = Partikel ('flame','star','snow','dark'), rays = Lichtstrahlen, rainbow = Regenbogen
function T_(id, name, desc, goal, stat, style, bonus) { return { id, name, desc, goal, stat, style, bonus: bonus || TITLE_BONUS[id] || {} }; }
// Bonus des AUSGEWÄHLTEN Titels (Anteil, 0.1 = +10%)
const TITLE_BONUS = {
  anfaenger: { coins: 0.02 },
  hobby: { speed: 0.03 },
  teichfreund: { luck: 0.04 },
  sammler: { coins: 0.06 },
  bergfex: { items: 0.08 },
  glueckspilz: { luck: 0.10 },
  perfektionist: { speed: 0.10 },
  goldjaeger: { coins: 0.15 },
  schmied: { items: 0.15 },
  inselkoenig: { speed: 0.15 },
  zauberer: { luck: 0.18 },
  millionaer: { coins: 0.25 },
  geisterjaeger: { luck: 0.25 },
  mondwandler: { speed: 0.25 },
  regenbogen: { coins: 0.35, luck: 0.15 },
  exotiker: { luck: 0.40 },
  vollendet: { coins: 0.40, items: 0.25 },
  kosmisch: { speed: 0.35, luck: 0.35 },
  fischgott: { coins: 0.60, luck: 0.40 },
  unendlich: { coins: 1.0, luck: 0.6, speed: 0.5, items: 0.5 },
};
const BONUS_NAMES = { coins: 'Fischwert', luck: 'Glück', speed: 'Tempo', items: 'Item-Fund' };
const TITLES = [
  T_('anfaenger',   'Anfänger',          'Von Anfang an',                         1, s => 1, { color: '#e0e0e0' }),
  T_('hobby',       'Hobbyangler',       'Fange 100 Fische',                      100, s => s.stats.totalCaught, { color: '#8ae88a', pulse: true }),
  T_('teichfreund', 'Teichfreund',       'Fange 1.000 Fische',                    1000, s => s.stats.totalCaught, { color: '#5ad8ff', wave: true }),
  T_('sammler',     'Sammler',           'Entdecke 20 Fischarten',                20, s => Object.keys(s.caught).length, { color: '#ffd86a', shine: true }),
  T_('bergfex',     'Bergfex',           'Schalte den Bergsee frei',              2, s => s.unlockedAreas, { color: '#bfe8ff', glow: true, part: 'snow' }),
  T_('glueckspilz', 'Glückspilz',        'Fange einen Mythic-Fisch',              1, s => s.stats.rarity[5], { color: '#ff6a9a', glow: true, pulse: true }),
  T_('perfektionist','Perfektionist',    '500 perfekte Fänge',                    500, s => s.stats.perfect, { color: '#ffffff', float: true, glow: true }),
  T_('goldjaeger',  'Goldjäger',         'Fange 100 goldene Fische',              100, s => s.stats.golden, { grad: ['#fff3b0', '#ffc92e', '#e8901a'], shine: true }),
  T_('schmied',     'Meisterschmied',    '200 Ausrüstungs-Verbesserungen',        200, s => s.stats.gearUps, { grad: ['#ffe06a', '#ff7a1a', '#d8301a'], part: 'flame', flicker: true }),
  T_('inselkoenig', 'Inselkönig',        'Schalte die Korallenlagune frei',       3, s => s.unlockedAreas, { color: '#3ae8e0', wave: true, glow: true }),
  T_('zauberer',    'Würfelzauberer',    '500 Verzauberungen',                    500, s => s.stats.enchantRolls, { color: '#c08aff', part: 'star', glow: true }),
  T_('millionaer',  'Milliardär',        'Verdiene 1 Mrd. Coins',                 1e9, s => s.stats.coinsEarned, { grad: ['#fffbe0', '#ffd23a', '#c88a00'], shine: true, pulse: true }),
  T_('geisterjaeger','Geisterjäger',     'Fange 10 Secret-Fische',                10, s => s.stats.rarity[6], { grad: ['#e8d8ff', '#8a5aff', '#2a1a4a'], part: 'dark', glow: true }),
  T_('mondwandler', 'Mondwandler',       'Schalte den Mondsee frei',              4, s => s.unlockedAreas, { grad: ['#e0e0ff', '#8a8aff', '#4a3ab8'], float: true, part: 'star' }),
  T_('regenbogen',  'Regenbogenjäger',   'Fange 25 Regenbogen-Fische',            25, s => s.stats.rainbow, { rainbow: true, wave: true }),
  T_('exotiker',    'Exotik-Meister',    'Fange 10 Exotisch-Fische',              10, s => s.stats.rarity[7], { rainbow: true, part: 'star', pulse: true }),
  T_('vollendet',   'Vollendet',         'Entdecke alle 80 Fischarten',           80, s => Object.keys(s.caught).length, { color: '#5affb8', flicker: true, glow: true, wave: true }),
  T_('kosmisch',    'Kosmischer Angler', 'Würfle eine Kosmisch-Verzauberung',     18, s => s.stats.bestEnchant + 1, { grad: ['#ff9ae8', '#a85aff', '#3a2aa8'], part: 'star', rays: true, float: true }),
  T_('fischgott',   'Fischgott',         'Fange 1 Mio. Fische',                   1e6, s => s.stats.totalCaught, { grad: ['#ffffff', '#fff3a0', '#ffc92e'], rays: true, glow: true, part: 'star' }),
  T_('unendlich',   'Der Unendliche',    'Würfle eine Unendlich-Verzauberung',    20, s => s.stats.bestEnchant + 1, { rainbow: true, wave: true, rays: true, part: 'star', glow: true }),
  // ----- 30 sehr schwere Titel -----
  T_('marathon',    'Dauerangler',        'Spiele 100 Stunden',                     360000, s => s.stats.playTime, { color: '#8ad8ff', float: true, glow: true }, { speed: 0.3 }),
  T_('handwerk',    'Handwerksmeister',   'Fange 5.000 Fische selbst',              5000, s => s.stats.manualCatches, { grad: ['#ffe0b0', '#d8904a', '#8a4a1a'], shine: true }, { luck: 0.3 }),
  T_('blitz',       'Blitzreflex',        '5.000 perfekte Fänge',                   5000, s => s.stats.perfect, { color: '#fff36a', flicker: true, glow: true, part: 'star' }, { speed: 0.35 }),
  T_('billion',     'Billionär',          'Verdiene 1 Billion Coins',               1e12, s => s.stats.coinsEarned, { grad: ['#fffbe0', '#ffd23a', '#b87a00'], shine: true, glow: true }, { coins: 0.6 }),
  T_('midas',       'König Midas',        'Fange 5.000 goldene Fische',             5000, s => s.stats.golden, { grad: ['#ffffff', '#ffd23a', '#e89a10'], shine: true, rays: true }, { coins: 0.5 }),
  T_('schatz',      'Schatzgott',         'Finde 25.000 Items beim Angeln',         25000, s => s.stats.itemsFound, { grad: ['#e8fff0', '#5ae8a8', '#1a8a5a'], part: 'star', pulse: true }, { items: 0.8 }),
  T_('alchemist',   'Großalchemist',      'Benutze 1.000 Tränke',                   1000, s => s.stats.potionsUsed, { grad: ['#d0ffe0', '#7aff9a', '#3a8aff'], wave: true, part: 'dust' }, { coins: 0.4, speed: 0.2 }),
  T_('uralt',       'Hüter der Urzeit',   'Fange 10 Uralt-Fische',                  10, s => s.stats.rarity[8], { grad: ['#d0ffe8', '#5affb0', '#0a6a4a'], glow: true, float: true }, { luck: 0.4, items: 0.2 }),
  T_('exotik100',   'Exotik-Legende',     'Fange 100 Exotisch-Fische',              100, s => s.stats.rarity[7], { rainbow: true, pulse: true, glow: true }, { luck: 0.6 }),
  T_('prisma',      'Prismen-Fürst',      'Fange 250 Regenbogen-Fische',            250, s => s.stats.rainbow, { rainbow: true, wave: true, part: 'star' }, { luck: 0.45 }),
  T_('secret500',   'Herr der Schatten',  'Fange 500 Secret-Fische',                500, s => s.stats.rarity[6], { grad: ['#c8a8ff', '#4a2a8a', '#0a0a1a'], part: 'dark', glow: true, flicker: true }, { coins: 0.6, luck: 0.3 }),
  T_('pflicht',     'Unermüdlich',        'Schließe 365 tägliche Aufgaben ab',      365, s => s.stats.dailyDone, { color: '#ffb86a', glow: true, pulse: true }, { coins: 0.5, luck: 0.2 }),
  T_('wochen',      'Wochenkrieger',      'Schließe 100 Wochenaufgaben ab',         100, s => s.stats.weeklyDone, { grad: ['#ffd0d0', '#ff5a5a', '#8a1a1a'], part: 'flame', glow: true }, { luck: 0.5, speed: 0.3 }),
  T_('quadrillion', 'Billiarden-Baron',   'Verdiene 1 Billiarde Coins',             1e15, s => s.stats.coinsEarned, { grad: ['#ffffff', '#ffe36a', '#ff9a1a'], shine: true, rays: true, pulse: true }, { coins: 0.9 }),
  T_('schmiedgott', 'Schmiedegott',       '5.000 Ausrüstungs-Verbesserungen',       5000, s => s.stats.gearUps, { grad: ['#fff0a0', '#ff6a1a', '#8a0a0a'], part: 'flame', rays: true, flicker: true }, { items: 0.5, speed: 0.3 }),
  T_('wuerfelgott', 'Würfelgott',         '25.000 Verzauberungen',                  25000, s => s.stats.enchantRolls, { grad: ['#ffe0ff', '#c05aff', '#4a1a8a'], part: 'star', rays: true, glow: true }, { luck: 0.5 }),
  T_('goettlich',   'Gottesfischer',      'Fange 3 Göttlich-Fische',                3, s => s.stats.rarity[9], { grad: ['#ffffff', '#fff2a0', '#d8b020'], rays: true, glow: true, float: true }, { coins: 0.7, luck: 0.3 }),
  T_('transzendent','Transzendent',       'Würfle eine Transzendent-Verzauberung',  19, s => s.stats.bestEnchant + 1, { rainbow: true, float: true, glow: true, part: 'star' }, { luck: 0.6, speed: 0.3 }),
  T_('fang10m',     'Ozeanleerer',        'Fange 10 Mio. Fische',                   1e7, s => s.stats.totalCaught, { grad: ['#e0f8ff', '#3ab8ff', '#0a3a8a'], wave: true, glow: true }, { speed: 0.5, coins: 0.5 }),
  T_('goldsammler', 'Goldener Kurator',   'Golden-Sammlung in allen ' + AREAS.length + ' Gebieten', AREAS.length, s => Object.keys(s.goldClaimed).length, { grad: ['#fffbe0', '#ffd23a', '#c88a00'], wave: true, rays: true }, { coins: 0.7 }),
  T_('unmoeglich',  'Bezwinger des Unmöglichen', 'Fange einen Unmöglich-Fisch',     1, s => s.stats.rarity[10], { grad: ['#ffd0d0', '#ff3a4a', '#5a0010'], flicker: true, glow: true, part: 'flame', rays: true }, { coins: 0.8, luck: 0.5 }),
  T_('regensammler','Regenbogen-Kurator', 'Regenbogen-Sammlung in allen ' + AREAS.length + ' Gebieten', AREAS.length, s => Object.keys(s.rainbowClaimed).length, { rainbow: true, wave: true, rays: true, glow: true }, { luck: 0.8 }),
  T_('trilliarde',  'Unermesslich Reich', 'Verdiene 1 Trilliarde Coins',            1e18, s => s.stats.coinsEarned, { grad: ['#ffffff', '#ffd23a', '#ff5a1a'], shine: true, rays: true, glow: true, part: 'star' }, { coins: 1.4 }),
  T_('goldarmee',   'Goldene Armee',      'Alle ' + AREAS.length * 6 + ' Fischer komplett maximal', AREAS.length * 6, s => countFishers(s, g => g.t === 2 && g.l === 9, true), { grad: ['#fff6c0', '#ffc92e', '#a86a00'], rays: true, pulse: true, glow: true }, { speed: 0.6, luck: 0.4 }),
  T_('unmoeglich4', 'Herr des Unmöglichen', 'Fange alle ' + AREAS.length + ' Unmöglich-Fische', AREAS.length, s => Object.values(FISH).filter(f => f.r === 10 && s.caught[f.id]).length, { grad: ['#ffffff', '#ff3a4a', '#2a0008'], rays: true, flicker: true, wave: true, part: 'flame' }, { coins: 1.5, luck: 0.8 }),
  T_('marathon1000','Ewiger Angler',      'Spiele 1.000 Stunden',                   3.6e6, s => s.stats.playTime, { grad: ['#e0f0ff', '#8ab8ff', '#3a3ab8'], float: true, rays: true, part: 'star' }, { speed: 0.8, coins: 0.5 }),
  T_('index100',    'Enzyklopädie',       'Entdecke alle ' + Object.keys(FISH).length + ' Fischarten', Object.keys(FISH).length, s => Object.keys(s.caught).length, { grad: ['#e8fff8', '#5affd8', '#1a8a8a'], wave: true, rays: true, glow: true, part: 'star' }, { coins: 1.2, luck: 0.7, items: 0.4 }),
  T_('erfolgreich', 'Der Vollkommene',    'Hole alle Erfolge ab',                   1, s => ACHIEVEMENTS.every(a => s.achClaimed[a.id]) ? 1 : 0, { grad: ['#ffffff', '#ffe8a0', '#ff9ae8'], rays: true, float: true, glow: true, part: 'star' }, { coins: 1.0, luck: 0.5, speed: 0.3 }),
  T_('unendlich5',  'Unendlichkeit ×5',   '5 Angeln mit Unendlich-Verzauberung',    5, s => s.fishers.reduce((n, L) => n + L.filter(f => f.hired && f.enchant && f.enchant.r === 19).length, 0), { rainbow: true, wave: true, rays: true, flicker: true, part: 'star', glow: true }, { coins: 2.0, luck: 1.0, speed: 0.6 }),
  T_('legende',     'Lebende Legende',    'Schalte alle 49 anderen Titel frei',     49, s => TITLES.filter(t => t.id !== 'legende' && !t.online && t.stat(s) >= t.goal).length, { rainbow: true, wave: true, rays: true, pulse: true, glow: true, part: 'star' }, { coins: 3.0, luck: 1.5, speed: 1.0, items: 1.0 }),
  T_('wiedergeboren', 'Wiedergeboren',   'Erreiche Prestige 1',                   1, s => s.prestige || 0, { grad: ['#fff0f8', '#ff9ae8', '#a83a8a'], halo: true, glow: true, part: 'star' }, { coins: 0.5, luck: 0.2 }),
  T_('jenseits',      'Jenseitsfischer',  'Fange einen Jenseits-Fisch',            1, s => s.stats.rarity[13] || 0, { grad: ['#e0fff8', '#00ffc8', '#003a30'], halo: true, glow: true, float: true, part: 'crystal' }, { luck: 1.0, coins: 1.0 }),
  // --- Gemeinschafts-Titel (nur online erreichbar, zählen nicht für "Lebende Legende") ---
  Object.assign(T_('teamgeist', 'Teamgeist', 'Schließe 3 Wochen-Events zu 100% ab', 3, s => s.stats.eventsDone, { grad: ['#e0fff0', '#5affa8', '#1a8a5a'], wave: true, glow: true, part: 'star' }, { luck: 0.3, items: 0.2 }), { online: true }),
  Object.assign(T_('wochenelite', 'Wochen-Elite', 'Lande in einer Wochen-Rangliste in den Top 10', 1, s => s.stats.seasonTop10, { grad: ['#e0f0ff', '#5ac8ff', '#1a4aa8'], shine: true, glow: true }, { coins: 0.4 }), { online: true }),
  Object.assign(T_('haendler', 'Großhändler', 'Schließe 50 Handel ab', 50, s => s.stats.tradesDone, { grad: ['#fff0c0', '#ffb03a', '#a8580a'], shine: true }, { coins: 0.5 }), { online: true }),
  Object.assign(T_('duellkoenig', 'Duellkönig', 'Gewinne 25 Angel-Duelle', 25, s => s.stats.duelsWon, { grad: ['#ffe0e0', '#ff5a6a', '#8a0a1a'], flicker: true, glow: true, part: 'flame' }, { luck: 0.5 }), { online: true }),
  Object.assign(T_('abgrundjaeger', 'Abgrundjäger', 'Im Kristall-Shop kaufen (400 Abgrundkristalle)', 1, s => (s.bossUp && s.bossUp.t1) || 0, { grad: ['#e0fcff', '#7af0ff', '#2a5aa8'], shine: true, glow: true, part: 'star' }, { luck: 0.3 }), { online: true }),
  Object.assign(T_('bezwinger', 'Leviathan-Bezwinger', 'Im Kristall-Shop kaufen (2.500 Abgrundkristalle)', 1, s => (s.bossUp && s.bossUp.t2) || 0, { grad: ['#f0e0ff', '#a86aff', '#1a0a3a'], rays: true, wave: true, glow: true, part: 'star' }, { luck: 0.6, coins: 0.6 }), { online: true }),
  Object.assign(T_('champion', 'Wochen-Champion', 'Gewinne eine Wochen-Rangliste (Platz 1)', 1, s => s.stats.seasonWins, { grad: ['#fff6c0', '#ffd23a', '#ff6a1a'], rays: true, pulse: true, glow: true, part: 'star' }, { coins: 0.8, luck: 0.4 }), { online: true }),
];

// ---------- Überarbeitete Titel-Effekte (v3.0): dezenter & passend zum Titel ----------
// halo = weicher Lichtschein, crown = kleine Krone; Partikel: leaf, bubble, coin, spark, snow, star, dark, flame, crystal, dust
const TITLE_STYLES = {
  anfaenger: { color: '#e0e0e0' },
  hobby: { color: '#8ae88a', part: 'leaf' },
  teichfreund: { color: '#5ad8ff', wave: true, part: 'bubble' },
  sammler: { color: '#ffd86a', shine: true },
  bergfex: { color: '#bfe8ff', glow: true, part: 'snow' },
  glueckspilz: { color: '#ff6a9a', glow: true, pulse: true, part: 'leaf' },
  perfektionist: { color: '#ffffff', float: true, glow: true },
  goldjaeger: { grad: ['#fff3b0', '#ffc92e', '#e8901a'], shine: true, part: 'coin' },
  schmied: { grad: ['#ffe06a', '#ff7a1a', '#d8301a'], part: 'spark' },
  inselkoenig: { color: '#3ae8e0', wave: true, glow: true, part: 'bubble' },
  zauberer: { color: '#c08aff', glow: true, part: 'star' },
  millionaer: { grad: ['#fffbe0', '#ffd23a', '#c88a00'], shine: true, part: 'coin' },
  geisterjaeger: { grad: ['#e8d8ff', '#8a5aff', '#2a1a4a'], float: true, glow: true, part: 'dark' },
  mondwandler: { grad: ['#e0e0ff', '#8a8aff', '#4a3ab8'], float: true, part: 'star' },
  regenbogen: { rainbow: true, wave: true },
  exotiker: { rainbow: true, part: 'star' },
  vollendet: { color: '#5affb8', glow: true, wave: true },
  kosmisch: { grad: ['#ff9ae8', '#a85aff', '#3a2aa8'], halo: true, float: true, part: 'star' },
  fischgott: { grad: ['#ffffff', '#fff3a0', '#ffc92e'], halo: true, glow: true, part: 'star' },
  unendlich: { rainbow: true, wave: true, halo: true, part: 'star' },
  marathon: { color: '#8ad8ff', float: true },
  handwerk: { grad: ['#ffe0b0', '#d8904a', '#8a4a1a'], shine: true, part: 'spark' },
  blitz: { color: '#fff36a', flicker: true, glow: true, part: 'spark' },
  billion: { grad: ['#fffbe0', '#ffd23a', '#b87a00'], shine: true, glow: true, part: 'coin' },
  midas: { grad: ['#ffffff', '#ffd23a', '#e89a10'], shine: true, halo: true, part: 'coin' },
  schatz: { grad: ['#e8fff0', '#5ae8a8', '#1a8a5a'], shine: true, part: 'star' },
  alchemist: { grad: ['#d0ffe0', '#7aff9a', '#3a8aff'], wave: true, part: 'bubble' },
  uralt: { grad: ['#d0ffe8', '#5affb0', '#0a6a4a'], glow: true, float: true, part: 'dust' },
  exotik100: { rainbow: true, glow: true, part: 'star' },
  prisma: { rainbow: true, wave: true, part: 'crystal' },
  secret500: { grad: ['#c8a8ff', '#4a2a8a', '#0a0a1a'], glow: true, flicker: true, part: 'dark' },
  pflicht: { color: '#ffb86a', glow: true },
  wochen: { grad: ['#ffd0d0', '#ff5a5a', '#8a1a1a'], glow: true, part: 'flame' },
  quadrillion: { grad: ['#ffffff', '#ffe36a', '#ff9a1a'], shine: true, halo: true, part: 'coin' },
  schmiedgott: { grad: ['#fff0a0', '#ff6a1a', '#8a0a0a'], halo: true, glow: true, part: 'spark' },
  wuerfelgott: { grad: ['#ffe0ff', '#c05aff', '#4a1a8a'], halo: true, glow: true, part: 'star' },
  goettlich: { grad: ['#ffffff', '#fff2a0', '#d8b020'], halo: true, glow: true, float: true },
  transzendent: { rainbow: true, float: true, glow: true, part: 'star' },
  fang10m: { grad: ['#e0f8ff', '#3ab8ff', '#0a3a8a'], wave: true, glow: true, part: 'bubble' },
  goldsammler: { grad: ['#fffbe0', '#ffd23a', '#c88a00'], wave: true, halo: true, part: 'coin' },
  unmoeglich: { grad: ['#ffd0d0', '#ff3a4a', '#5a0010'], halo: true, glow: true, part: 'flame' },
  regensammler: { rainbow: true, wave: true, halo: true, glow: true },
  trilliarde: { grad: ['#ffffff', '#ffd23a', '#ff5a1a'], shine: true, halo: true, glow: true, part: 'coin' },
  goldarmee: { grad: ['#fff6c0', '#ffc92e', '#a86a00'], halo: true, glow: true, part: 'spark' },
  unmoeglich4: { grad: ['#ffffff', '#ff3a4a', '#2a0008'], halo: true, wave: true, glow: true, part: 'flame' },
  marathon1000: { grad: ['#e0f0ff', '#8ab8ff', '#3a3ab8'], float: true, halo: true, part: 'star' },
  index100: { grad: ['#e8fff8', '#5affd8', '#1a8a8a'], wave: true, halo: true, glow: true, part: 'bubble' },
  erfolgreich: { grad: ['#ffffff', '#ffe8a0', '#ff9ae8'], halo: true, float: true, glow: true, part: 'star' },
  unendlich5: { rainbow: true, wave: true, halo: true, glow: true, part: 'star' },
  legende: { rainbow: true, wave: true, halo: true, glow: true, part: 'star', crown: true },
  teamgeist: { grad: ['#e0fff0', '#5affa8', '#1a8a5a'], wave: true, glow: true, part: 'leaf' },
  wochenelite: { grad: ['#e0f0ff', '#5ac8ff', '#1a4aa8'], shine: true, glow: true },
  haendler: { grad: ['#fff0c0', '#ffb03a', '#a8580a'], shine: true, part: 'coin' },
  duellkoenig: { grad: ['#ffe0e0', '#ff5a6a', '#8a0a1a'], glow: true, part: 'spark' },
  abgrundjaeger: { grad: ['#e0fcff', '#7af0ff', '#2a5aa8'], shine: true, glow: true, part: 'crystal' },
  bezwinger: { grad: ['#f0e0ff', '#a86aff', '#1a0a3a'], halo: true, wave: true, glow: true, part: 'crystal' },
  champion: { grad: ['#fff6c0', '#ffd23a', '#ff6a1a'], halo: true, glow: true, part: 'star', crown: true },
};
TITLES.forEach(t => { if (TITLE_STYLES[t.id]) t.style = TITLE_STYLES[t.id]; });
// "Lebende Legende": alle anderen (nicht-Online-)Titel
(() => { const L = TITLES.find(t => t.id === 'legende'), n = TITLES.filter(t => t.id !== 'legende' && !t.online).length; L.goal = n; L.desc = 'Schalte alle ' + n + ' anderen Titel frei (ohne Gemeinschafts-Titel)'; })();

// ---------- Aussehen des eigenen Anglers (Charakter-Editor) ----------
const APPEARANCE = {
  skin: ['#ffe4cc', '#ffd2a8', '#f0b888', '#d8986a', '#a8704a', '#6a4028'],
  hair: ['#2a1a0e', '#5a3418', '#a8642a', '#e8c070', '#e85a3a', '#3a3a44', '#eeeeee', '#4a7aff', '#ff6ab8', '#3ad88a'],
  colors: ['#e8402a', '#ff7a1a', '#ffc92e', '#3ab868', '#2a8a5a', '#5ad8d8', '#3a7ad8', '#24305a', '#9a5ad8', '#ff8ab8', '#8a6a4a', '#f4f4f4', '#9aa0a8', '#2a2a2e'],
  hat:   [['none', 'Ohne'], ['cap', 'Cap vorne'], ['capback', 'Cap hinten'], ['beanie', 'Mütze'], ['bucket', 'Fischerhut']],
  top:   [['tshirt', 'T-Shirt'], ['hoodie', 'Hoodie'], ['jersey', 'Trikot'], ['jacket', 'Jacke']],
  print: [['none', 'Ohne'], ['fisk', 'FISK'], ['hookr', 'HOOKR'], ['stripes', 'Doppelstreifen'], ['bolt', 'Blitz'], ['wave', 'Welle'], ['flame', 'Flamme'], ['star', 'Stern'], ['fish', 'Fisch-Logo'], ['num', 'Nummer 7']],
  pants: [['jeans', 'Jeans'], ['jogger', 'Jogger'], ['shorts', 'Shorts'], ['cargo', 'Cargo']],
  shoes: [['sneaker', 'Sneaker'], ['hightop', 'High-Tops'], ['boots', 'Boots'], ['slides', 'Badelatschen']],
};
const DEFAULT_APPEARANCE = { skin: '#ffd9b8', hair: '#5a3418', hat: 'cap', hatC: '#e8402a', top: 'tshirt', topC: '#3a7ad8', print: 'none', printC: '#f4f4f4',
  pants: 'jeans', pantsC: '#3a5a8a', shoes: 'sneaker', shoesC: '#f4f4f4' };

// ============================================================
//  v3.3: Wetter & Tageszeit, Expeditionen, Begleiter, Login-Bonus,
//        Aquarium, Fähigkeiten, Fischmarkt & Aufträge, Küche
// ============================================================
// --- Wetter (wechselt alle 10 Min., für alle Spieler gleich) ---
const WEATHER_SLOT = 10 * 60 * 1000;
const WEATHER = [
  { id: 'sun',   name: 'Sonnig',   icon: 'sun',   w: 3,   eff: { value: 0.15 },   text: '+15% Fischwert' },
  { id: 'cloud', name: 'Bewölkt',  icon: 'cloud', w: 3,   eff: { items: 0.25 },   text: '+25% Item-Fund' },
  { id: 'rain',  name: 'Regen',    icon: 'rain',  w: 3,   eff: { speed: 0.2 },    text: '+20% Tempo – die Fische beißen öfter' },
  { id: 'storm', name: 'Gewitter', icon: 'storm', w: 1.2, eff: { luck: 0.4 },     text: '+40% Glück – seltene Fische!' },
  { id: 'fog',   name: 'Nebel',    icon: 'fog',   w: 1.5, eff: { variant: 1.0 },  text: 'Golden & Regenbogen doppelt so häufig' },
];
const WEATHER_AREA_NAME = { mountain: { rain: 'Schneefall', storm: 'Schneesturm' }, volcano: { rain: 'Ascheregen', storm: 'Feuersturm' }, moon: { rain: 'Sternenregen', storm: 'Meteoritenschauer' }, crystal: { rain: 'Glitzerregen', storm: 'Kristallsturm' }, sky: { rain: 'Federregen', storm: 'Himmelssturm' }, desert: { rain: 'Sandwehen', storm: 'Sandsturm' }, swamp: { rain: 'Moorregen', storm: 'Nebelsturm' }, void: { rain: 'Sternenstaub', storm: 'Leerensturm' } };
// --- Tageszeit (ein Tag = 24 Minuten) ---
const DAY_LEN = 24 * 60 * 1000;
const DAYTIME = [
  { id: 'morning', name: 'Morgen', from: 0,    to: 0.2,  eff: { speed: 0.1 },              text: '+10% Tempo (Morgenbiss)' },
  { id: 'day',     name: 'Tag',    from: 0.2,  to: 0.55, eff: {},                          text: 'Keine Besonderheit' },
  { id: 'evening', name: 'Abend',  from: 0.55, to: 0.7,  eff: { value: 0.1 },              text: '+10% Fischwert (Abendmarkt)' },
  { id: 'night',   name: 'Nacht',  from: 0.7,  to: 1,    eff: { luck: 0.25, variant: 0.5 }, text: '+25% Glück, +50% Golden & Regenbogen' },
];
// --- Expeditionen ---
const EXPEDITIONS = [
  { id: 'river', name: 'Flussmündung',     time: 3600,      coins: 1.3, rolls: 4,  fishRolls: 3,  crystals: 0,  needArea: 0, desc: 'Ein kurzer Ausflug flussabwärts.' },
  { id: 'reef',  name: 'Versunkenes Riff', time: 4 * 3600,  coins: 1.5, rolls: 14, fishRolls: 8,  crystals: 3,  needArea: 1, desc: 'Tauchen nach Schätzen zwischen alten Wracks.' },
  { id: 'isle',  name: 'Verlorene Insel',  time: 12 * 3600, coins: 1.8, rolls: 40, fishRolls: 20, crystals: 12, needArea: 2, desc: 'Eine lange Reise ins Unbekannte – große Beute.' },
];
const EXPED_SLOTS = 2;
// --- Begleiter (ein Begleiter ist aktiv) ---
const PETS = [
  { id: 'otter',   name: 'Otter',       cost: 5000,  needArea: 0, color: '#8a5a3a', desc: 'Fängt regelmäßig selbst einen Fisch für dich', eff: l => 'Fang alle ' + petOtterTime(l) + ' Sek.' },
  { id: 'cat',     name: 'Katze',       cost: 2e5,   needArea: 1, color: '#ff9a4a', desc: 'Kennt sich mit gutem Fisch aus: mehr Fischwert', eff: l => '+' + (5 + l * 3) + '% Fischwert', stat: 'value', base: 0.05, per: 0.03 },
  { id: 'pelican', name: 'Pelikan',     cost: 2e7,   needArea: 2, color: '#f0f0f0', desc: 'Treibt die Fische zusammen: mehr Tempo', eff: l => '+' + (4 + l * 2) + '% Tempo', stat: 'speed', base: 0.04, per: 0.02 },
  { id: 'gull',    name: 'Möwe',        cost: 2e9,   needArea: 3, color: '#d8e0ea', desc: 'Findet glänzende Dinge: mehr Items', eff: l => '+' + (8 + l * 4) + '% Item-Fund', stat: 'items', base: 0.08, per: 0.04 },
  { id: 'turtle',  name: 'Schildkröte', cost: 5e11,  needArea: 4, color: '#5aa85a', desc: 'Uralt und weise: mehr Glück', eff: l => '+' + (5 + l * 3) + '% Glück', stat: 'luck', base: 0.05, per: 0.03 },
];
const PET_MAX = 10;
function petOtterTime(l) { return Math.max(6, 30 - l * 2.4) | 0; }
function petLevelCost(p, l) { const st = (typeof S !== 'undefined' && S && S.petEvo && S.petEvo[p.id]) || 0; return Math.round(p.cost * 0.6 * Math.pow(3.2, l + 1) * Math.pow(8, st)); }
// --- Login-Bonus (28-Tage-Kalender) ---
const LOGIN_DAYS = 28;
// --- Aquarium ---
const TROPHY_VAR = [1, 1.5, 2.5];
function trophySlots(s) { return Math.min(9, 3 + s.unlockedAreas + Math.min(1, s.prestige || 0)); }
function trophyBonus(f, v) { return (f.r + 1) * 0.003 * TROPHY_VAR[v]; }
// --- Fähigkeiten (Angler-Level → Punkte) ---
const SKILL_MAX_LEVEL = 60;
function xpNeed(l) { return Math.round(120 * Math.pow(1.22, l)); }
const SKILL_BRANCHES = [
  { id: 'angler', name: 'Angler',     color: '#6ac8ff', skills: [
    { id: 'quickhand', name: 'Schnelle Hand',   max: 5, stat: 'mwait',   per: 0.06,  text: l => '−' + l * 6 + '% Wartezeit beim selbst Angeln' },
    { id: 'eye',       name: 'Scharfes Auge',   max: 5, stat: 'perfect', per: 0.03,  text: l => '+' + (l * 0.03).toFixed(2).replace('.', ',') + ' s Perfekt-Fenster' },
    { id: 'hook',      name: 'Meisterhaken',    max: 5, stat: 'mluck',   per: 0.1,   text: l => '+' + l * 10 + '% Glück beim selbst Angeln' },
    { id: 'twin',      name: 'Doppelwurf',      max: 5, stat: 'mdouble', per: 0.04,  text: l => '+' + l * 4 + '% Doppelfang beim selbst Angeln' } ] },
  { id: 'fisher', name: 'Fischermeister', color: '#ffb03a', skills: [
    { id: 'trainer',   name: 'Ausbilder',       max: 5, stat: 'speed',   per: 0.03,  text: l => '+' + l * 3 + '% Tempo für alle' },
    { id: 'payday',    name: 'Zahltag',         max: 5, stat: 'value',   per: 0.04,  text: l => '+' + l * 4 + '% Fischwert' },
    { id: 'cloner',    name: 'Klonmeister',     max: 5, stat: 'clone',   per: 0.004, text: l => '+' + (l * 0.4).toFixed(1).replace('.', ',') + '% Klonen für alle Fischer' },
    { id: 'explorer',  name: 'Expeditionsleiter', max: 5, stat: 'exped', per: 0.1,   text: l => '+' + l * 10 + '% Expeditions-Beute' + (l >= 3 ? ', +1 Platz' : '') + (l >= 5 ? ' (+2)' : '') } ] },
  { id: 'adventure', name: 'Abenteurer', color: '#ff6a8a', skills: [
    { id: 'treasure',  name: 'Schatzjäger',     max: 5, stat: 'items',   per: 0.06,  text: l => '+' + l * 6 + '% Item-Fund' },
    { id: 'lucky',     name: 'Glückskind',      max: 5, stat: 'luck',    per: 0.05,  text: l => '+' + l * 5 + '% Glück' },
    { id: 'hunter',    name: 'Bossjäger',       max: 5, stat: 'boss',    per: 0.08,  text: l => '+' + l * 8 + '% Boss-Schaden' },
    { id: 'chef',      name: 'Meisterkoch',     max: 5, stat: 'dish',    per: 0.15,  text: l => '+' + l * 15 + '% Gericht-Dauer' } ] },
];
const SKILLS = {}; SKILL_BRANCHES.forEach(b => b.skills.forEach((k, i) => { k.branch = b.id; k.idx = i; SKILLS[k.id] = k; }));
// --- Fischmarkt & Aufträge ---
const NPCS = ['Fischhändlerin Greta', 'Koch Bruno', 'Kapitän Hinnerk', 'Oma Lotte', 'Restaurant „Zum Hecht“', 'Sammler Albert', 'Matrosin Kaja', 'Professor Flosse', 'Bäcker Hans', 'Gräfin von Kiemen'];
const ORDER_SLOTS = 3, ORDER_COOLDOWN = 5 * 60 * 1000;
// --- Küche ---
const DISH_MAX = 3 * 3600 * 1000;   // jedes Gericht wirkt höchstens 3 Stunden (gestapelt)
const DISHES = [
  { id: 'broetchen', name: 'Fischbrötchen',   need: [[0, 25]],          time: 600,  eff: { speed: 0.2 },                text: '+20% Tempo' },
  { id: 'suppe',     name: 'Fischsuppe',      need: [[1, 15], [2, 5]],  time: 600,  eff: { luck: 0.25 },                text: '+25% Glück' },
  { id: 'grill',     name: 'Grillfisch',      need: [[3, 6]],           time: 900,  eff: { value: 0.35 },               text: '+35% Fischwert' },
  { id: 'sushi',     name: 'Sushi-Platte',    need: [[4, 3], [2, 15]],  time: 1200, eff: { luck: 0.3, value: 0.3 },     text: '+30% Glück & +30% Wert' },
  { id: 'festmahl',  name: 'Festmahl',        need: [[5, 1], [3, 8]],   time: 1800, eff: { items: 0.6, variant: 0.5 },  text: '+60% Items, +50% Varianten' },
  { id: 'goetter',   name: 'Göttermahl',      need: [[6, 1], [4, 4]],   time: 1800, eff: { luck: 0.5, value: 0.5, speed: 0.25 }, text: '+50% Glück & Wert, +25% Tempo' },
];

// ============================================================
//  v3.4: Begleiter-Plätze, Artefakte & Spezialfähigkeiten
// ============================================================
// Mehr Begleiter gleichzeitig: jeder weitere Platz ist ein teures Upgrade (Coins + Material/Tränke)
const PET_SLOTS = [
  null,                                                                              // Platz 1 ist gratis
  { needArea: 2, coins: 2e9,  items: { mat_2: 120, pot_luck: 8, pot_coin: 8 } },
  { needArea: 3, coins: 1e11, items: { mat_3: 250, tmat_3: 15, pot_speed: 15, pot_mega: 2 } },
  { needArea: 4, coins: 1e13, items: { mat_4: 400, tmat_4: 25, pot_mega: 5 } },
  { needArea: 4, coins: 3e14, items: { mat_4: 1000, tmat_4: 80, pot_mega: 12, dice_void: 2 } },
];
const PET_POS = [[80, 6, 1], [-84, 6, 1], [138, 34, 0.85], [-142, 34, 0.85], [0, 64, 0.8]];   // Plätze neben dem Angler

// Artefakte: werden wie Würfel gerollt und schalten Spezialfähigkeiten frei
const ARTIFACTS = [
  { id: 'art_rune',  name: 'Runenstein',     luck: 1,   color: '#9ab8d8' },
  { id: 'art_shell', name: 'Muschelamulett', luck: 2.5, color: '#5ae8e0' },
  { id: 'art_idol',  name: 'Goldenes Idol',  luck: 6,   color: '#ffc92e' },
  { id: 'art_orb',   name: 'Sternenkugel',   luck: 16,  color: '#b86aff' },
  { id: 'art_heart', name: 'Abgrundherz',    luck: 50,  color: '#ff3a6a' },
];
const ART_AREA_WEIGHTS = [[90, 10, 0, 0, 0], [65, 28, 7, 0, 0], [45, 33, 17, 5, 0], [30, 32, 25, 11, 2], [18, 28, 30, 18, 6], [12, 24, 30, 24, 10], [8, 20, 28, 28, 16], [6, 16, 26, 30, 22], [4, 13, 24, 32, 27], [3, 10, 22, 33, 32]];
ARTIFACTS.forEach(d => { ITEMS[d.id] = { name: d.name, kind: 'artifact', luck: d.luck, color: d.color, desc: 'Rollt eine Spezialfähigkeit · Glück ×' + d.luck }; });
DROP.art = 0.0007;

const ABIL_RARITIES = [
  { id: 'common', name: 'Gewöhnlich', color: '#c8d2e0', w: 1000 },
  { id: 'rare',   name: 'Selten',     color: '#5ac8ff', w: 350 },
  { id: 'epic',   name: 'Episch',     color: '#c87aff', w: 90 },
  { id: 'leg',    name: 'Legendär',   color: '#ffb03a', w: 18 },
  { id: 'myth',   name: 'Mythisch',   color: '#ff4f72', w: 2.5 },
  { id: 'god',    name: 'Göttlich',   color: '#fff07a', w: 0.3 },
];
const ABIL_LUCK_EXP = 0.35, ABIL_MAX_LVL = 10, ABIL_SLOTS = 3;
// kind: burst = fängt sofort Fische · buff = Zeit-Bonus · coins · items · reset · harpoon (Boss)
const ABILITIES = [
  { id: 'granate',    name: 'Granate',            r: 0, cd: 60,  kind: 'burst', fx: 'grenade',  n: 4,  nl: 1,   luck: 2,   desc: 'Du und jeder Fischer werfen eine Granate in den Teich – die Explosionen spülen sofort Fische an Land' },
  { id: 'koeder',     name: 'Köderwolke',         r: 0, cd: 60, kind: 'buff',  fx: 'aura', dur: 30, eff: { speed: 0.5 },  desc: 'Eine Wolke aus Ködern: du und alle Fischer angeln schneller' },
  { id: 'pilz',       name: 'Glückspilz',         r: 0, cd: 60, kind: 'buff',  fx: 'aura', dur: 30, eff: { luck: 0.6 },   desc: 'Ein Glückspilz am Teich: mehr Glück für dich und alle Fischer' },
  { id: 'netz',       name: 'Netzwurf',           r: 0, cd: 60,  kind: 'burst', fx: 'net',      n: 8,  nl: 2,   luck: 1,   desc: 'Du und jeder Fischer werfen ein großes Netz aus' },
  { id: 'muenz',      name: 'Münzregen',          r: 0, cd: 60, kind: 'coins', fx: 'coins', secs: 40,                    desc: 'Coins regnen vom Himmel' },
  { id: 'dynamit',    name: 'Dynamit',            r: 1, cd: 60, kind: 'burst', fx: 'dynamite', n: 10, nl: 3,   luck: 3,   desc: 'Alle werfen Dynamit – gewaltige Explosionen, viele Fische mit mehr Glück' },
  { id: 'gold',       name: 'Goldrausch',         r: 1, cd: 60, kind: 'buff',  fx: 'aura', dur: 30, eff: { variant: 3 }, desc: 'Goldene und Regenbogen-Fische viel häufiger' },
  { id: 'strudel',    name: 'Strudel',            r: 1, cd: 60, kind: 'buff',  fx: 'whirl', dur: 25, eff: { mwait: 0.5, perfect: 0.25, speed: 0.6 }, desc: 'Ein Strudel treibt die Fische zu: schneller Biss und größeres Perfekt-Fenster für dich, mehr Tempo für alle Fischer' },
  { id: 'taucher',    name: 'Schatztaucher',      r: 1, cd: 60, kind: 'items', fx: 'bubbles', rolls: 5, rl: 1,           desc: 'Taucht nach Schätzen und bringt Items mit' },
  { id: 'boerse',     name: 'Fischbörse',         r: 1, cd: 60, kind: 'buff',  fx: 'aura', dur: 40, eff: { value: 1 },    desc: 'Die Preise explodieren: Fische sind viel mehr wert' },
  { id: 'blitz',      name: 'Blitzschlag',        r: 2, cd: 60, kind: 'burst', fx: 'bolt',     n: 3,  nl: 1,   luck: 25,  desc: 'Blitze schlagen vor dir und jedem Fischer ein und betäuben seltene Fische' },
  { id: 'klon',       name: 'Klonarmee',          r: 2, cd: 60, kind: 'buff',  fx: 'aura', dur: 30, eff: { clone: 0.25 }, desc: 'Fischer fangen viel öfter einen zusätzlichen Klon' },
  { id: 'zeit',       name: 'Zeitsprung',         r: 2, cd: 60, kind: 'reset', fx: 'time',                               desc: 'Setzt die Abklingzeit aller anderen Fähigkeiten sofort zurück' },
  { id: 'harpune',    name: 'Titanharpune',       r: 2, cd: 60, kind: 'harpoon', fx: 'harpoon', dmg: 1500, n: 5, nl: 1, luck: 10, desc: 'Du und jeder Fischer werfen eine Harpune: riesiger Schaden am Weltboss – ohne Boss spießen sie seltene Fische auf' },
  { id: 'tsunami',    name: 'Tsunami',            r: 3, cd: 60, kind: 'burst', fx: 'wave',     n: 30, nl: 5,   luck: 2,   desc: 'Eine Riesenwelle spült eine Flut von Fischen an Land' },
  { id: 'midas',      name: 'Midas-Hand',         r: 3, cd: 60, kind: 'buff',  fx: 'aura', dur: 30, eff: { value: 2, variant: 1 }, desc: 'Alles wird zu Gold: riesiger Fischwert und mehr goldene Fische' },
  { id: 'stern',      name: 'Sternenfall',        r: 3, cd: 60, kind: 'burst', fx: 'stars',    n: 5,  nl: 1,   luck: 120, desc: 'Sterne stürzen in den Teich und bringen extrem seltene Fische' },
  { id: 'regenbogen', name: 'Regenbogenwurf',     r: 4, cd: 60, kind: 'burst', fx: 'rainbow',  n: 1,  nl: 0.34, luck: 20, vr: 2, desc: 'Fängt garantiert Regenbogen-Fische' },
  { id: 'leviathan',  name: 'Ruf des Leviathans', r: 4, cd: 60, kind: 'buff',  fx: 'aura', dur: 45, eff: { luck: 2, speed: 1 }, desc: 'Der Leviathan erwacht: dreifaches Glück und doppeltes Tempo' },
  { id: 'zorn',       name: 'Göttlicher Zorn',    r: 5, cd: 60, kind: 'burst', fx: 'divine',   n: 60, nl: 6,   luck: 50, dur: 60, eff: { luck: 1, value: 1, speed: 1, variant: 1 }, desc: 'Die Götter greifen ein: eine Flut seltenster Fische und eine Minute lang alles verdoppelt' },
];
const ABIL = {}; ABILITIES.forEach(A => ABIL[A.id] = A);

// Fähigkeitenbaum: vierter Zweig für die Spezialfähigkeiten
SKILL_BRANCHES.push({ id: 'artifact', name: 'Artefaktmeister', color: '#c87aff', skills: [
  { id: 'focus',  name: 'Fokus',       max: 5, stat: 'abcd',    per: 0.06, text: l => '−' + l * 6 + '% Abklingzeit der Spezialfähigkeiten' },
  { id: 'might',  name: 'Urkraft',     max: 5, stat: 'abpow',   per: 0.1,  text: l => '+' + l * 10 + '% Stärke der Spezialfähigkeiten' },
  { id: 'endure', name: 'Ausdauer',    max: 5, stat: 'abdur',   per: 0.15, text: l => '+' + l * 15 + '% Wirkungsdauer der Spezialfähigkeiten' },
  { id: 'relic',  name: 'Reliktkunde', max: 5, stat: 'artluck', per: 0.2,  text: l => '+' + l * 20 + '% Artefakt-Glück' + (l >= 3 ? ', +1 Fähigkeitsplatz' : ' (ab Stufe 3: +1 Platz)') } ] });
SKILL_BRANCHES[3].skills.forEach((k, i) => { k.branch = 'artifact'; k.idx = i; SKILLS[k.id] = k; });

ACHIEVEMENTS.push(
  A_('petslot2', 'Rudelführer',    'Schalte einen zweiten Begleiter-Platz frei', 2, s => s.petSlots || 1, 5e9),
  A_('petslot5', 'Arche Noah',     'Habe 5 Begleiter gleichzeitig aktiv', 5, s => (s.petsOn || []).length, 5e14),
  A_('abil1',    'Entfesselt',     'Rolle deine erste Spezialfähigkeit', 1, s => s.stats.abilRolls, 1e5),
  A_('abil10',   'Arsenal',        'Besitze 10 verschiedene Spezialfähigkeiten', 10, s => Object.keys(s.abil || {}).length, 5e9),
  A_('abil20',   'Alle Kräfte',    'Besitze alle 20 Spezialfähigkeiten', 20, s => Object.keys(s.abil || {}).length, 1e14),
  A_('abiluse',  'Kraftprotz',     'Setze 250 Spezialfähigkeiten ein', 250, s => s.stats.abilUses, 1e10),
  A_('abilgod',  'Göttlich',       'Rolle eine göttliche Spezialfähigkeit', 1, s => ABILITIES.filter(A => A.r === 5 && s.abil && s.abil[A.id]).length, 1e13),
);

// ---------- v3.7: Erfolge für die neuen Gebiete & das zweite Prestige ----------
ACHIEVEMENTS.push(
  A_('a6', 'Funkelnde Tiefe',  'Schalte die Kristallgrotte frei', 6, s => s.unlockedAreas, 5e11, { dice_ruby: 1 }),
  A_('a7', 'Über den Wolken',  'Schalte den Himmelssee frei', 7, s => s.unlockedAreas, 5e13, { dice_diamond: 1 }),
  A_('a8', 'Fata Morgana',     'Schalte die Wüstenoase frei', 8, s => s.unlockedAreas, 5e15, { dice_prism: 1 }),
  A_('a9', 'Im Nebel verloren', 'Schalte das Nebelmoor frei', 9, s => s.unlockedAreas, 5e16, { dice_sky: 1 }),
  A_('a10', 'Am Rand der Welt', 'Schalte den Weltenrand frei', 10, s => s.unlockedAreas, 5e17, { dice_infinity: 1 }),
  A_('prest2', 'Meister der Welten', 'Erreiche Prestige 2', 2, s => s.prestige || 0, 1e6, { pot_mega: 10, dice_sky: 1 }),
);

// ============================================================
//  v3.8: Dungeon „Die Tiefe“ – Tauchgang Etage für Etage
// ============================================================
// 20 Tiefsee-Fische: gibt es NUR im Dungeon (eigener Tiefsee-Index)
const DEEP_FISH = [
  F('dg_laterne',   'Laternenfisch',        0, 1, 'normal', '#1a3a6a', '#5a8ac8', '#aaffff', 'spots'),
  F('dg_grundel',   'Tiefseegrundel',       0, 1, 'round',  '#2a3a5a', '#7a8aa8', '#5ae8ff', 'none'),
  F('dg_beil',      'Beilfisch',            1, 1, 'round',  '#8a9ab8', '#e8f0ff', '#7affe8', 'gradient'),
  F('dg_viper',     'Vipernfisch',          1, 1, 'eel',    '#0a1a3a', '#3a5a8a', '#ffe07a', 'spots'),
  F('dg_angler',    'Anglerfisch',          2, 1, 'puffer', '#2a1a2a', '#5a3a4a', '#fff07a', 'spots'),
  F('dg_glaskopf',  'Glaskopf-Fisch',       2, 1, 'normal', '#3a5a6a', '#c8f8ff', '#5affb0', 'gradient'),
  F('dg_pelikanaal','Pelikanaal',           3, 1, 'eel',    '#1a1a2a', '#4a4a6a', '#ff5ab8', 'none'),
  F('dg_quaste',    'Quastenflosser',       3, 1, 'long',   '#2a3a5a', '#6a8ab8', '#c8e8ff', 'spots'),
  F('dg_drache',    'Tiefseedrache',        4, 1, 'eel',    '#0a0a1a', '#3a2a5a', '#ff7af0', 'gradient'),
  F('dg_schlinger', 'Schwarzer Schlinger',  4, 1, 'round',  '#0a0a12', '#2a2a3a', '#7ae8ff', 'none'),
  F('dg_geisterhai','Gespensterhai',        5, 1, 'shark',  '#a8b8c8', '#f0f8ff', '#7ac8ff', 'gradient'),
  F('dg_vampir',    'Vampirkalmar',         5, 1, 'ray',    '#5a0a2a', '#a82a4a', '#ff9ac8', 'spots'),
  F('dg_kobold',    'Koboldhai',            6, 1, 'shark',  '#c88a9a', '#f8d8e0', '#ff5a7a', 'none'),
  F('dg_kalmar',    'Riesenkalmar',         7, 1, 'eel',    '#a82a2a', '#ff8a6a', '#ffe07a', 'spots'),
  F('dg_qualle',    'Abyss-Qualle',         7, 1, 'puffer', '#5a3aff', '#c8a8ff', '#7affff', 'gradient'),
  F('dg_koenig',    'Tiefseekönig',         8, 1, 'koi',    '#1a2a5a', '#5ac8ff', '#ffd23a', 'scales'),
  F('dg_grabenwal', 'Grabenwal',            8, 1, 'shark',  '#0a1a3a', '#2a5a8a', '#7affe8', 'stripes'),
  F('dg_marianen',  'Marianen-Leviathan',   9, 1, 'sword',  '#0a0a2a', '#3a3a8a', '#ff7af0', 'scales'),
  F('dg_urtiefe',   'Herz der Urtiefe',    10, 1, 'puffer', '#000814', '#1a3aff', '#7affff', 'gradient'),
  F('dg_waechter',  'Wächter des Abgrunds', 11, 1, 'sword', '#05050a', '#5a1aff', '#ffffff', 'gradient'),
];
DEEP_FISH.forEach((f, i) => { f.area = 0; f.idx = i; f.deep = true; });
const DEEP = {}; DEEP_FISH.forEach(f => DEEP[f.id] = f);
const DG_DAILY_KEYS = 3, DG_HEARTS = 3, DG_KEY_PRICE = 30;
// Relikte: gelten nur für den laufenden Tauchgang (1 aus 3 nach jeder geschafften Etage)
const DG_RELICS = [
  { id: 'zeit',     name: 'Zeitblase',      icon: 'clock',   color: '#7ad8ff', text: '+10 Sek. pro Etage' },
  { id: 'zahn',     name: 'Haifischzahn',   icon: 'swords',  color: '#ff6a7a', text: '+50% Schaden an Wächtern & Bossen' },
  { id: 'perlen',   name: 'Perlenbeutel',   icon: 'gem',     color: '#e8f0ff', text: '+40% Tiefseeperlen' },
  { id: 'haken',    name: 'Doppelhaken',    icon: 'fish',    color: '#5ac8ff', text: '30% Chance: ein Fang zählt doppelt' },
  { id: 'herz',     name: 'Herzmuschel',    icon: 'heart',   color: '#ff7a9a', text: '+1 Leben (auch maximal)', instant: true },
  { id: 'koeder',   name: 'Leuchtköder',    icon: 'sparkle', color: '#fff07a', text: '−35% Wartezeit auf den Biss' },
  { id: 'hand',     name: 'Ruhige Hände',   icon: 'target',  color: '#6aff7a', text: '+0,2 Sek. Perfekt-Fenster' },
  { id: 'gold',     name: 'Goldader',       icon: 'coin',    color: '#ffd23a', text: '+60% Coins aus dem Tauchgang' },
  { id: 'stern',    name: 'Seestern',       icon: 'star',    color: '#ffb84a', text: 'Jeder 5. perfekte Fang heilt 1 Leben' },
  { id: 'kompass',  name: 'Tiefenkompass',  icon: 'compass', color: '#c87aff', text: 'Seltene Tiefsee-Fische doppelt so häufig' },
  { id: 'flut',     name: 'Sturmflut',      icon: 'w_storm', color: '#3aa8ff', text: 'Spezialfähigkeiten laden im Tauchgang doppelt so schnell' },
  { id: 'karte',    name: 'Schatzkarte',    icon: 'scroll',  color: '#e8b06a', text: 'Schatz-Etagen: +1 Belohnung (bis alle 3)' },
  { id: 'panzer',   name: 'Panzerschale',   icon: 'anchor',  color: '#a8c8e8', text: 'Die nächste verpasste Etage kostet kein Leben' },
  { id: 'rausch',   name: 'Tiefenrausch',   icon: 'flame',   color: '#ff8a3a', text: 'Fang-Etagen: jeder Fang +1, aber −5 Sek.' },
];
const DG_REL = {}; DG_RELICS.forEach(r => DG_REL[r.id] = r);
// Flüche: freiwillig annehmen → mehr Beute (bis zum Ende des Tauchgangs)
const DG_CURSES = [
  { id: 'trueb',  name: 'Trübes Wasser',      text: 'Wartezeit auf den Biss +40%',    loot: 0.5 },
  { id: 'druck',  name: 'Zeitdruck',          text: 'Jede Etage 8 Sek. kürzer',       loot: 0.5 },
  { id: 'fragil', name: 'Zerbrechlich',       text: '1 Leben weniger (auch maximal)', loot: 0.7 },
  { id: 'panzer', name: 'Gepanzerte Wächter', text: 'Wächter & Bosse +40% Leben',     loot: 0.5 },
];
// Perlen-Shop: dauerhafte Dungeon-Upgrades
const DG_SHOP = [
  { id: 'herz',   name: 'Kiemenlunge',     icon: 'heart',   desc: '+1 Leben pro Tauchgang',             max: 3,  cost: l => [40, 140, 420][l] },
  { id: 'start',  name: 'Glücksmuschel',   icon: 'sparkle', desc: 'Starte mit einem zufälligen Relikt',  max: 2,  cost: l => [80, 300][l] },
  { id: 'anzug',  name: 'Druckanzug',      icon: 'clock',   desc: '+3 Sek. pro Etage',                   max: 5,  cost: l => Math.round(25 * Math.pow(1.7, l)) },
  { id: 'perle',  name: 'Perlentaucher',   icon: 'gem',     desc: '+10% Tiefseeperlen',                  max: 10, cost: l => Math.round(30 * Math.pow(1.45, l)) },
  { id: 'bund',   name: 'Schlüsselbund',   icon: 'anchor',  desc: '+1 Gratis-Schlüssel pro Tag',         max: 3,  cost: l => [90, 240, 600][l] },
  { id: 'licht',  name: 'Tiefenlicht',     icon: 'compass', desc: 'Seltene Tiefsee-Fische +20%',         max: 5,  cost: l => Math.round(50 * Math.pow(1.6, l)) },
  { id: 'harpo',  name: 'Tiefsee-Harpune', icon: 'swords',  desc: '+15% Schaden an Wächtern & Bossen',   max: 5,  cost: l => Math.round(45 * Math.pow(1.6, l)) },
];
ACHIEVEMENTS.push(
  A_('dg1',    'Abgetaucht',        'Starte deinen ersten Tauchgang', 1, s => (s.dg && s.dg.runs) || 0, 1e5),
  A_('dg10',   'Druckausgleich',    'Erreiche Etage 10 in der Tiefe', 10, s => (s.dg && s.dg.best) || 0, 1e8),
  A_('dg25',   'Tiefseetaucher',    'Erreiche Etage 25 in der Tiefe', 25, s => (s.dg && s.dg.best) || 0, 1e11),
  A_('dg50',   'Marianengraben',    'Erreiche Etage 50 in der Tiefe', 50, s => (s.dg && s.dg.best) || 0, 1e14),
  A_('dg100',  'Bodenlos',          'Erreiche Etage 100 in der Tiefe', 100, s => (s.dg && s.dg.best) || 0, 1e17),
  A_('dgfish', 'Tiefsee-Forscher',  'Entdecke alle 20 Tiefsee-Fische', 20, s => Object.keys((s.dg && s.dg.caught) || {}).length, 1e15),
  A_('dgruns', 'Stammtaucher',      'Schließe 50 Tauchgänge ab', 50, s => (s.dg && s.dg.runs) || 0, 1e12),
);

// ============================================================
//  v3.9: Begleiter-Evolution, Fischer-Persönlichkeiten, Kosmetik, Automatik
// ============================================================
// --- Begleiter-Evolution: 5 Stufen, jede mit eigenem Aussehen ---
const PET_EVO_MAX = 4;                                  // Stufe 0 … 4 (= 5 Entwicklungsstufen)
const PET_EVO_MULT = [1, 1.6, 2.5, 3.8, 5.5];           // Stärke der Hauptfähigkeit je Stufe
const PET_EVO = {
  otter:   { names: ['Otter', 'Flussotter', 'Strudelotter', 'Gezeitenotter', 'Leviathan-Otter'],
             pal: [['#8a5a3a', '#d8b088', '#7a4a2a'], ['#5a6a8a', '#c8d8e8', '#3a4a6a'], ['#2a7a9a', '#a8f0ff', '#1a5a7a'], ['#1a4a8a', '#7ae8ff', '#0a2a5a'], ['#0a1a4a', '#5affff', '#05082a']],
             glow: ['#ffffff', '#a8c8ff', '#5ae8ff', '#3ac8ff', '#5affff'], evo2: { stat: 'items', v: [0, 0, 0.1, 0.2, 0.4], text: 'Item-Fund' } },
  cat:     { names: ['Katze', 'Hafenkatze', 'Glückskatze', 'Sternenkatze', 'Kosmischer Löwenkater'],
             pal: [['#ff9a4a', '#ffe0c0', '#c86a2a'], ['#5a5a6a', '#e8e8f0', '#2a2a3a'], ['#ffd23a', '#fff6d0', '#c89a1a'], ['#7a5aff', '#e0d0ff', '#3a2a8a'], ['#1a0a3a', '#ff9af8', '#ffd23a']],
             glow: ['#ffffff', '#c8c8d8', '#ffe07a', '#c8a8ff', '#ff9af8'], evo2: { stat: 'variant', v: [0, 0, 0.15, 0.3, 0.6], text: 'Golden & Regenbogen' } },
  pelican: { names: ['Pelikan', 'Kapitänspelikan', 'Sturmpelikan', 'Donnerpelikan', 'Phönix-Pelikan'],
             pal: [['#f4f4f4', '#d0d0d8', '#ffb03a'], ['#e8e0d0', '#2a3a6a', '#ffb03a'], ['#a8b8d0', '#5a6a8a', '#fff07a'], ['#3a4a8a', '#fff07a', '#ffd23a'], ['#ff5a1a', '#ffd23a', '#fff6a0']],
             glow: ['#ffffff', '#ffd8a0', '#c8e0ff', '#fff07a', '#ff8a3a'], evo2: { stat: 'clone', v: [0, 0, 0.01, 0.02, 0.04], text: 'Klonen' } },
  gull:    { names: ['Möwe', 'Silbermöwe', 'Kristallmöwe', 'Sturmschwinge', 'Aurora-Möwe'],
             pal: [['#ffffff', '#a8b0c0', '#ffd23a'], ['#e8eef4', '#8a96a8', '#ffb03a'], ['#e0faff', '#7ad8ff', '#c8a8ff'], ['#c8d0e8', '#3a4a8a', '#7ae8ff'], ['#ffffff', '#7affe8', '#ff7af0']],
             glow: ['#ffffff', '#e0e8f0', '#7ad8ff', '#7ae8ff', '#7affe8'], evo2: { stat: 'exped', v: [0, 0, 0.15, 0.3, 0.6], text: 'Expeditions-Beute' } },
  turtle:  { names: ['Schildkröte', 'Riffschildkröte', 'Jadeschildkröte', 'Uraltschildkröte', 'Weltenschildkröte'],
             pal: [['#3a8a4a', '#8ad88a', '#2a5a2a'], ['#2a8a8a', '#8ae8d8', '#1a5a5a'], ['#1aa86a', '#c8ffd8', '#0a6a3a'], ['#6a5a3a', '#c8b888', '#3a2a1a'], ['#2a1a5a', '#7affe8', '#ffd23a']],
             glow: ['#ffffff', '#8ae8d8', '#7affb0', '#ffd27a', '#7affe8'], evo2: { stat: 'value', v: [0, 0, 0.15, 0.3, 0.6], text: 'Fischwert' } },
};
function petEvoCost(P, st) {   // st = aktuelle Stufe → nächste
  const ma = Math.min(AREAS.length - 1, P.needArea + 1 + st * 2);
  const items = { ['mat_' + ma]: 50 + 50 * st, ['tmat_' + ma]: 6 + 6 * st };
  if (st >= 2) items.pot_mega = 2 * (st - 1);
  if (st >= 3) items.dice_ruby = 1;
  return { coins: Math.round(Math.max(P.cost, 1e6) * 200 * Math.pow(25, st)), items, area: ma };
}

// --- Fischer-Persönlichkeiten: jeder Fischer bekommt beim Einstellen ein Merkmal ---
const FISHER_TRAITS = [
  { id: 'frueh',    name: 'Frühaufsteher',  icon: 'w_sun',   text: 'Morgens +35% Tempo',                 day: 'morning', eff: { speed: 0.35 } },
  { id: 'eule',     name: 'Nachteule',      icon: 'moon',    text: 'Nachts +35% Tempo',                  day: 'night',   eff: { speed: 0.35 } },
  { id: 'abend',    name: 'Abendangler',    icon: 'w_cloud', text: 'Abends +30% Glück',                  day: 'evening', eff: { luck: 0.3 } },
  { id: 'regen',    name: 'Regenliebhaber', icon: 'w_rain',  text: 'Bei Regen +30% Glück',               w: 'rain',      eff: { luck: 0.3 } },
  { id: 'sturm',    name: 'Sturmjäger',     icon: 'w_storm', text: 'Bei Gewitter +40% Glück & +20% Tempo', w: 'storm',   eff: { luck: 0.4, speed: 0.2 } },
  { id: 'sonne',    name: 'Sonnenanbeter',  icon: 'w_sun',   text: 'Bei Sonne +25% Tempo',               w: 'sun',       eff: { speed: 0.25 } },
  { id: 'nebel',    name: 'Nebelseher',     icon: 'w_fog',   text: 'Bei Nebel +35% Glück',               w: 'fog',       eff: { luck: 0.35 } },
  { id: 'wolke',    name: 'Wolkengucker',   icon: 'w_cloud', text: 'Bei Wolken +30% Bonus-Coins',        w: 'cloud',     eff: { coins: 0.3 } },
  { id: 'glueck',   name: 'Glückspilz',     icon: 'clover',  text: 'Immer +10% Glück',                   eff: { luck: 0.1 } },
  { id: 'flink',    name: 'Flinke Finger',  icon: 'clock',   text: 'Immer +10% Tempo',                   eff: { speed: 0.1 } },
  { id: 'sammler',  name: 'Sammler',        icon: 'bag',     text: '+25% Item-Fund',                     eff: { items: 0.25 } },
  { id: 'zwilling', name: 'Zwillingsseele', icon: 'copy',    text: '+1,5% Klonen',                       eff: { clone: 0.015 } },
  { id: 'feilscher', name: 'Feilscher',     icon: 'coin',    text: '+20% Bonus-Coins',                   eff: { coins: 0.2 } },
  { id: 'gemuet',   name: 'Gemütlich',      icon: 'heart',   text: '−10% Tempo, aber +35% Bonus-Coins',  eff: { speed: -0.1, coins: 0.35 } },
  { id: 'ehrgeiz',  name: 'Ehrgeizig',      icon: 'flame',   text: '+20% Tempo, aber −5% Glück',         eff: { speed: 0.2, luck: -0.05 } },
];
const TRAIT = {}; FISHER_TRAITS.forEach(t => TRAIT[t.id] = t);
const TRAIT_REROLL = 10;   // Abgrundkristalle

// --- Kosmetik: verändert nur das Aussehen (Freunde sehen es beim Besuch) ---
// cur: coins | crystals | pearls | free · ach: Bedingung statt Preis
const COSMETICS = {
  rod: [
    { id: 'std',       name: 'Standard',         cur: 'free' },
    { id: 'bambus',    name: 'Bambusrute',       cur: 'coins', p: 5e4 },
    { id: 'zucker',    name: 'Zuckerstange',     cur: 'coins', p: 2e6 },
    { id: 'gold',      name: 'Goldrute',         cur: 'coins', p: 1e8 },
    { id: 'neon',      name: 'Neonrute',         cur: 'coins', p: 1e11 },
    { id: 'natur',     name: 'Rankenrute',       cur: 'pearls', p: 60 },
    { id: 'eis',       name: 'Eiskristall-Rute', cur: 'crystals', p: 80 },
    { id: 'koralle',   name: 'Korallenrute',     cur: 'pearls', p: 150 },
    { id: 'feuer',     name: 'Flammenrute',      cur: 'crystals', p: 150 },
    { id: 'blitz',     name: 'Donnerrute',       cur: 'crystals', p: 300 },
    { id: 'knochen',   name: 'Knochenrute',      cur: 'crystals', p: 500 },
    { id: 'galaxie',   name: 'Galaxie-Rute',     cur: 'coins', p: 1e16 },
    { id: 'regenbogen', name: 'Regenbogenrute',  cur: 'pearls', p: 400 },
    { id: 'laser',     name: 'Laserschwert',     cur: 'pearls', p: 800 },
    { id: 'leere',     name: 'Leerenrute',       ach: s => (s.prestige || 0) >= 2, achText: 'Prestige 2' },
  ],
  bobber: [
    { id: 'std',       name: 'Klassisch',        cur: 'free' },
    { id: 'ente',      name: 'Gummiente',        cur: 'coins', p: 2e4 },
    { id: 'herz',      name: 'Herz',             cur: 'coins', p: 5e5 },
    { id: 'stern',     name: 'Stern',            cur: 'coins', p: 1e7 },
    { id: 'pilz',      name: 'Pilz',             cur: 'coins', p: 2e8 },
    { id: 'donut',     name: 'Donut',            cur: 'pearls', p: 40 },
    { id: 'kuerbis',   name: 'Kürbis',           cur: 'crystals', p: 60 },
    { id: 'muenze',    name: 'Goldmünze',        cur: 'coins', p: 1e11 },
    { id: 'totenkopf', name: 'Totenkopf',        cur: 'crystals', p: 150 },
    { id: 'diamant',   name: 'Diamant',          cur: 'pearls', p: 200 },
    { id: 'auge',      name: 'Wachendes Auge',   cur: 'crystals', p: 250 },
    { id: 'krone',     name: 'Krone',            cur: 'coins', p: 1e15 },
    { id: 'planet',    name: 'Planet',           cur: 'pearls', p: 350 },
    { id: 'ufo',       name: 'UFO',              cur: 'pearls', p: 600 },
    { id: 'kristall',  name: 'Urkristall',       ach: s => (s.dg && s.dg.best || 0) >= 50, achText: 'Etage 50 in der Tiefe' },
  ],
  fx: [
    { id: 'std',       name: 'Keiner',           cur: 'free' },
    { id: 'herzen',    name: 'Herzchen',         cur: 'coins', p: 1e5 },
    { id: 'muenzen',   name: 'Münzregen',        cur: 'coins', p: 5e6 },
    { id: 'blasen',    name: 'Blubberblasen',    cur: 'coins', p: 1e8 },
    { id: 'blueten',   name: 'Kirschblüten',     cur: 'pearls', p: 50 },
    { id: 'schnee',    name: 'Schneeflocken',    cur: 'crystals', p: 70 },
    { id: 'noten',     name: 'Musiknoten',       cur: 'coins', p: 1e10 },
    { id: 'konfetti',  name: 'Konfetti',         cur: 'pearls', p: 120 },
    { id: 'flammen',   name: 'Flammen',          cur: 'crystals', p: 180 },
    { id: 'blitze',    name: 'Blitze',           cur: 'crystals', p: 280 },
    { id: 'feuerwerk', name: 'Feuerwerk',        cur: 'coins', p: 1e14 },
    { id: 'runen',     name: 'Runenkreis',       cur: 'pearls', p: 300 },
    { id: 'galaxie',   name: 'Galaxie',          cur: 'pearls', p: 700 },
    { id: 'krone',     name: 'Königskrönung',    ach: s => Object.keys(s.achClaimed || {}).length >= 100, achText: '100 Erfolge abgeholt' },
  ],
  deko: [
    { id: 'std',       name: 'Keine',            cur: 'free' },
    { id: 'steg',      name: 'Holzsteg',         cur: 'coins', p: 3e4 },
    { id: 'zwerg',     name: 'Gartenzwerg',      cur: 'coins', p: 8e5 },
    { id: 'laternen',  name: 'Lichterkette',     cur: 'coins', p: 2e7 },
    { id: 'fackeln',   name: 'Fackeln',          cur: 'crystals', p: 50 },
    { id: 'flaggen',   name: 'Wimpelflaggen',    cur: 'coins', p: 5e9 },
    { id: 'kiste',     name: 'Schatzkiste',      cur: 'pearls', p: 80 },
    { id: 'bogen',     name: 'Blumenbogen',      cur: 'pearls', p: 160 },
    { id: 'totem',     name: 'Fisch-Totem',      cur: 'crystals', p: 200 },
    { id: 'kristalle', name: 'Kristallgarten',   cur: 'crystals', p: 320 },
    { id: 'neon',      name: 'Neon-Schild',      cur: 'coins', p: 1e13 },
    { id: 'leuchtturm', name: 'Mini-Leuchtturm', cur: 'pearls', p: 450 },
    { id: 'statue',    name: 'Goldene Fischstatue', cur: 'coins', p: 1e18 },
    { id: 'regenbogen', name: 'Regenbogen',      ach: s => (s.stats.rainbow || 0) >= 100, achText: '100 Regenbogen-Fische' },
  ],
};
const COS_CATS = [['rod', 'Angel-Skins', 'rod'], ['bobber', 'Posen', 'target'], ['fx', 'Fang-Effekte', 'sparkle'], ['deko', 'Teich-Deko', 'a_forest']];

// --- Automatik: ab Prestige freischaltbar (mit Abgrundkristallen) ---
const AUTOMATIONS = [
  { id: 'potions', name: 'Auto-Tränke',     icon: 'flask',   needP: 1, cost: 150, desc: 'Hält die gewählten Tränke aktiv: wird einer knapp, trinkt der Angler automatisch nach.' },
  { id: 'cook',    name: 'Auto-Koch',       icon: 'pot',     needP: 1, cost: 200, desc: 'Kocht die gewählten Gerichte nach, sobald ihre Wirkung unter 5 Minuten fällt.' },
  { id: 'exped',   name: 'Auto-Expedition', icon: 'compass', needP: 1, cost: 250, desc: 'Holt fertige Expeditionen ab und schickt denselben Fischer sofort wieder los.' },
  { id: 'orders',  name: 'Auto-Lieferung',  icon: 'scroll',  needP: 1, cost: 150, desc: 'Liefert Aufträge, sobald die verlangten Fische im Inventar sind.' },
  { id: 'claim',   name: 'Auto-Abholen',    icon: 'trophy',  needP: 1, cost: 200, desc: 'Holt Erfolge, Index- und Aufgaben-Belohnungen automatisch ab.' },
  { id: 'gear',    name: 'Auto-Schmied',    icon: 'anvil',   needP: 2, cost: 400, desc: 'Verbessert alle 20 Sekunden die Ausrüstung aller Fischer (Level und Stufe), wenn genug da ist.' },
  { id: 'hire',    name: 'Auto-Anwerbung',  icon: 'person',  needP: 2, cost: 400, desc: 'Stellt neue Fischer automatisch ein, sobald genug Coins da sind.' },
];
ACHIEVEMENTS.push(
  A_('evo1',  'Erste Verwandlung', 'Entwickle einen Begleiter weiter', 1, s => Object.values(s.petEvo || {}).reduce((t, x) => t + x, 0), 1e9),
  A_('evo5',  'Legendärer Freund', 'Bringe einen Begleiter auf die 5. Entwicklungsstufe', 1, s => Object.values(s.petEvo || {}).filter(x => x >= 4).length, 1e16),
  A_('cos10', 'Modebewusst',       'Besitze 10 kosmetische Gegenstände', 10, s => Object.keys(s.cos && s.cos.own || {}).length, 1e8),
  A_('cos40', 'Stilikone',         'Besitze 40 kosmetische Gegenstände', 40, s => Object.keys(s.cos && s.cos.own || {}).length, 1e15),
  A_('auto3', 'Läuft von allein',  'Schalte 3 Automatiken frei', 3, s => Object.keys(s.auto && s.auto.own || {}).length, 1e13),
);

// ============================================================
//  v4.0: Fischer-Stufen, Wetter-Ereignisse, Händler-Karawane, Prestige-Shop
// ============================================================
// --- Fischer sammeln Erfahrung: Stufe 1–50, auf 50 werden sie Meister ---
const FISHER_MAX_LVL = 50;
function fisherXpNeed(l) { return Math.round(30 * Math.pow(1.1, l)); }
// --- Wetter-Ereignisse: für alle Spieler gleichzeitig, 10 Minuten, vorher angekündigt ---
const WEVENT_SLOT = 45 * 60 * 1000, WEVENT_OFFSET = 20 * 60 * 1000, WEVENT_DUR = 10 * 60 * 1000, WEVENT_CHANCE = 0.4;
const WEVENTS = [
  { id: 'blutmond',  name: 'Blutmond',      color: '#ff3a4a', icon: 'moon',    text: 'Seltene Fische viel häufiger: +150% Glück',             eff: { luck: 1.5 } },
  { id: 'gold',      name: 'Goldregen',     color: '#ffd23a', icon: 'coin',    text: 'Golden- und Regenbogen-Fische ×5',                       eff: { variant: 4 } },
  { id: 'schwarm',   name: 'Fischschwarm',  color: '#5ac8ff', icon: 'fish',    text: 'Alle angeln doppelt so schnell',                          eff: { speed: 1 } },
  { id: 'meteor',    name: 'Meteorschauer', color: '#c8a8ff', icon: 'star',    text: 'Meteore stürzen in den Teich und bringen seltene Fische', eff: { luck: 0.5 } },
  { id: 'nordlicht', name: 'Nordlicht',     color: '#7affb8', icon: 'sparkle', text: '+200% Item-Fund und +50% Fischwert',                      eff: { items: 2, value: 0.5 } },
];
// --- Händler-Karawane: alle 90 Minuten für 25 Minuten am Teich ---
const MERCHANT_SLOT = 90 * 60 * 1000, MERCHANT_STAY = 25 * 60 * 1000;
// --- Prestige-Shop: Prestige-Punkte (15 für Prestige 1, 30 für Prestige 2) ---
const PP_PER_PRESTIGE = [0, 15, 30];
const PSHOP = [
  { id: 'start',   name: 'Schnellstart',      icon: 'coin',    max: 3, cost: l => 3 + l * 2, desc: 'Startkapital nach Prestige ×10 pro Stufe' },
  { id: 'jump',    name: 'Sprungbrett',       icon: 'portal',  max: 2, cost: l => 6 + l * 4, desc: 'Nach Prestige sind Bergsee (Stufe 1) und Korallenlagune (Stufe 2) schon frei' },
  { id: 'crew',    name: 'Stammbelegschaft',  icon: 'person',  max: 3, cost: l => 3 + l * 2, desc: 'Nach Prestige sind die ersten 2 Fischer pro Stufe in den freien Gebieten schon angestellt' },
  { id: 'keep',    name: 'Erbe der Upgrades', icon: 'up',      max: 5, cost: l => 3 + l * 2, desc: 'Behalte 10% deiner normalen Upgrade-Stufen pro Stufe' },
  { id: 'stock',   name: 'Vorratskammer',     icon: 'flask',   max: 3, cost: l => 2 + l,     desc: 'Starte nach Prestige mit 5 Tränken jeder Sorte pro Stufe' },
  { id: 'boost',   name: 'Prestige-Verstärker', icon: 'star',  max: 5, cost: l => 4 + l * 3, desc: 'Alle Prestige-Boni +10% stärker pro Stufe' },
  { id: 'cryst',   name: 'Kristallader',      icon: 'crystal', max: 5, cost: l => 2 + l * 2, desc: '+10% Abgrundkristalle von Weltbossen pro Stufe' },
  { id: 'wisdom',  name: 'Weisheit',          icon: 'skill',   max: 5, cost: l => 2 + l * 2, desc: '+20% Angler-Erfahrung pro Stufe' },
];
ACHIEVEMENTS.push(
  A_('meister1', 'Lehrmeister',      'Bringe einen Fischer auf Stufe 50 (Meister)', 1, s => (s.fishers || []).reduce((t, L) => t + L.filter(f => f.hired && fisherLvl(f) >= FISHER_MAX_LVL).length, 0), 1e12),
  A_('meister10', 'Akademie',        'Habe 10 Meister-Fischer', 10, s => (s.fishers || []).reduce((t, L) => t + L.filter(f => f.hired && fisherLvl(f) >= FISHER_MAX_LVL).length, 0), 1e16),
  A_('wevent5', 'Sturmjäger',        'Erlebe 5 Wetter-Ereignisse', 5, s => Object.keys(s.weSeen || {}).length, 1e9),
  A_('handel10', 'Stammkunde',       'Kaufe 10 Angebote bei der Händler-Karawane', 10, s => (s.stats.merchantBuys || 0), 1e10),
  A_('pshop5', 'Erbe der Ahnen',     'Kaufe 5 Stufen im Prestige-Shop', 5, s => Object.values(s.pshop || {}).reduce((t, x) => t + x, 0), 1e14),
);
