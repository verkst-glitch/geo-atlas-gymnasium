export interface ClimateCity {
  id: string;
  name: string;
  country: string;
  elevation: number; // m ü. NN
  coords: string;
  climateZone: 'Gemäßigte Zone' | 'Subtropische Zone (Mittelmeer)' | 'Tropische Zone' | 'Subtropische Wüste' | 'Subpolare Zone';
  temps: number[]; // 12 months °C
  precip: number[]; // 12 months mm
  summary: string;
  gymnasiumTip: string;
  missionQuestion: string;
  missionOptions: string[];
  missionCorrect: number;
  missionExplanation: string;
}

export const MONTHS_SHORT = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
export const MONTHS_FULL = [
  'Januar',
  'Februar',
  'März',
  'April',
  'Mai',
  'Juni',
  'Juli',
  'August',
  'September',
  'Oktober',
  'November',
  'Dezember'
];

export const CLIMATE_CITIES: ClimateCity[] = [
  {
    id: 'muenchen',
    name: 'München',
    country: 'Deutschland',
    elevation: 519,
    coords: '48° N / 11° O',
    climateZone: 'Gemäßigte Zone',
    temps: [-0.8, 0.4, 4.6, 8.9, 13.7, 16.9, 18.8, 18.4, 14.2, 9.4, 3.8, 0.3],
    precip: [48, 46, 61, 68, 102, 124, 122, 115, 86, 67, 62, 57],
    summary:
      'Typisches kühlgemäßigtes Klima mit vier klaren Jahreszeiten. Alle 12 Monate sind humid (feucht), das Niederschlagsmaximum liegt im Sommer (Steigungsregen durch die Nähe der Alpen).',
    gymnasiumTip:
      'Achte darauf: Die Niederschlagssäulen liegen in jedem Monat deutlich über der roten Temperaturkurve → ganzjährig humid!',
    missionQuestion: 'Wie viele aride (trockene) Monate gibt es im Klimadiagramm von München?',
    missionOptions: ['0 Monate (ganzjährig humid)', '3 Sommermonate', '6 Monate', '12 Monate'],
    missionCorrect: 0,
    missionExplanation:
      'In München liegt die Niederschlagsmenge in jedem Monat über dem doppelten Temperaturwert (N > 2·T). Es gibt 0 aride Monate.'
  },
  {
    id: 'palma',
    name: 'Palma de Mallorca',
    country: 'Spanien',
    elevation: 10,
    coords: '39° N / 3° O',
    climateZone: 'Subtropische Zone (Mittelmeer)',
    temps: [10.4, 10.6, 12.4, 14.8, 18.5, 22.6, 25.6, 26.0, 23.1, 19.2, 14.5, 11.6],
    precip: [42, 34, 28, 35, 32, 12, 6, 19, 51, 68, 56, 46],
    summary:
      'Klassisches Mittelmeerklima (winterfeuchte Subtropen): Milde, feuchte Winter und heiße, sehr trockene Sommer. Von Mai bis August entsteht eine klare aride Trockenzeit.',
    gymnasiumTip:
      'Im Sommer taucht die rote Temperaturkurve ÜBER die blauen Niederschlagsbalken → typisches Kennzeichen für Sommerdürre!',
    missionQuestion: 'Woran erkennt man im Diagramm von Palma das typische Mittelmeerklima?',
    missionOptions: [
      'Temperaturen unter 0 °C im Winter',
      'Heiße, aride (trockene) Sommer und milde, feuchte Winter',
      'Über 200 mm Regen im Juli',
      'Kein Unterschied zwischen Sommer und Winter'
    ],
    missionCorrect: 1,
    missionExplanation:
      'Im Sommer (Juni–August) liegen die blauen Balken unter der roten Temperaturkurve (arid), während es im Herbst/Winter mild und feucht ist.'
  },
  {
    id: 'manaus',
    name: 'Manaus',
    country: 'Brasilien',
    elevation: 72,
    coords: '3° S / 60° W',
    climateZone: 'Tropische Zone',
    temps: [26.2, 26.1, 26.2, 26.4, 26.6, 26.7, 26.9, 27.6, 28.0, 27.9, 27.4, 26.7],
    precip: [260, 288, 313, 300, 256, 114, 88, 58, 83, 126, 183, 217],
    summary:
      'Tropisches Regenwaldklima direkt nahe am Äquator! Die rote Temperaturkurve verläuft fast wie mit dem Lineal gezogen bei 26–28 °C. Die jährliche Niederschlagsmenge liegt bei über 2.200 mm!',
    gymnasiumTip:
      'Über 100 mm Niederschlag wird im Walter-Lieth-Diagramm oft gestaucht dargestellt – achte genau auf die Skala rechts!',
    missionQuestion: 'Was fällt an der roten Temperaturkurve von Manaus sofort auf?',
    missionOptions: [
      'Sie fällt im Juli stark unter 0 °C',
      'Sie verläuft fast waagerecht auf hohem Niveau (ca. 26–28 °C)',
      'Sie hat eine riesige Jahresamplitude von 30 °C',
      'Im Januar ist es eiskalt'
    ],
    missionCorrect: 1,
    missionExplanation:
      'Da Manaus nahe am Äquator (3° S) liegt, beträgt die Jahresamplitude unter 2 °C – typisches tropisches Tageszeitenklima.'
  },
  {
    id: 'kairo',
    name: 'Kairo',
    country: 'Ägypten',
    elevation: 23,
    coords: '30° N / 31° O',
    climateZone: 'Subtropische Wüste',
    temps: [13.9, 15.3, 17.8, 21.5, 25.1, 27.8, 28.5, 28.2, 26.5, 23.4, 19.0, 15.1],
    precip: [5, 4, 4, 1, 1, 0, 0, 0, 0, 1, 4, 6],
    summary:
      'Extremes Wüstenklima: Nur 26 mm Regen im gesamten Jahr! Die Temperaturkurve liegt in allen 12 Monaten hoch über den winzigen Niederschlagsbalken → 12 aride Monate.',
    gymnasiumTip:
      'Kairo überlebt als Millionenstadt nur dank des Nils (Fremdlingsfluss), der Wasser aus regenreicheren Gebieten bringt.',
    missionQuestion: 'Wie hoch ist der Jahresniederschlag in Kairo ungefähr?',
    missionOptions: ['Über 1.000 mm', 'Etwa 500 mm', 'Unter 30 mm (Wüstenklima)', 'Genau 250 mm'],
    missionCorrect: 2,
    missionExplanation:
      'Alle 12 Monate zusammen ergeben nur ca. 26 mm Niederschlag – weniger als ein einziger Regentag im Sommer in München!'
  },
  {
    id: 'tromso',
    name: 'Tromsø',
    country: 'Norwegen',
    elevation: 100,
    coords: '69° N / 19° O',
    climateZone: 'Subpolare Zone',
    temps: [-3.8, -3.9, -2.3, 0.7, 5.1, 9.4, 12.0, 11.2, 7.1, 2.8, -0.8, -2.8],
    precip: [95, 87, 72, 64, 48, 59, 77, 82, 102, 131, 108, 106],
    summary:
      'Subpolares Klima nördlich des Polarkreises (69° N)! Dank des warmen Golfstroms sind die Winter für diese nördliche Lage erstaunlich mild (nur ca. -4 °C), aber der Sommer bleibt kühl (max. 12 °C).',
    gymnasiumTip:
      'Schau auf die Breite 69° N: Ohne den Golfstrom wäre es hier im Winter unter -20 °C kalt!',
    missionQuestion: 'In welchem Monat ist es in Tromsø am wärmsten, und wie warm wird es?',
    missionOptions: [
      'Januar mit 25 °C',
      'Juli mit ca. 12 °C',
      'Oktober mit 20 °C',
      'März mit 18 °C'
    ],
    missionCorrect: 1,
    missionExplanation:
      'Der wärmste Monat ist der Juli mit durchschnittlich 12,0 °C – typisch für die kühle subpolare Zone.'
  }
];

export interface ScaleMission {
  id: string;
  title: string;
  mapType: string;
  scale: number; // denominator, e.g. 50000
  cmOnMap: number;
  unit: 'm' | 'km';
  correctAnswer: number;
  hint: string;
  story: string;
}

export const SCALE_MISSIONS: ScaleMission[] = [
  {
    id: 'm1',
    title: 'Wanderung zum Berggipfel',
    mapType: 'Wanderkarte',
    scale: 25000,
    cmOnMap: 4,
    unit: 'km',
    correctAnswer: 1,
    hint: '1 : 25.000 → 1 cm = 250 m. Wie viel sind 4 × 250 m in km?',
    story: 'Deine Klasse wandert im Schullandheim. Auf der Wanderkarte (1 : 25.000) misst der Weg zur Hütte genau 4 cm.'
  },
  {
    id: 'm2',
    title: 'Fahrradtour am Rhein',
    mapType: 'Radkarte',
    scale: 50000,
    cmOnMap: 6,
    unit: 'km',
    correctAnswer: 3,
    hint: '1 : 50.000 → 1 cm = 500 m = 0,5 km. Multipliziere mit 6 cm!',
    story: 'Ihr plant eine Radtour entlang des Rheins. Die Strecke auf der Karte (1 : 50.000) ist 6 cm lang.'
  },
  {
    id: 'm3',
    title: 'Ausflug in die Nachbarstadt',
    mapType: 'Regionalkarte',
    scale: 200000,
    cmOnMap: 7,
    unit: 'km',
    correctAnswer: 14,
    hint: 'Streiche 5 Nullen weg: 200.000 cm = 2 km. Jetzt 7 × 2 km!',
    story: 'Mit dem Bus fahrt ihr ins Naturkundemuseum. Auf der Regionalkarte (1 : 200.000) sind es 7 cm Luftlinie.'
  },
  {
    id: 'm4',
    title: 'Zugfahrt quer durch Deutschland',
    mapType: 'Deutschlandkarte im Atlas',
    scale: 3000000,
    cmOnMap: 12,
    unit: 'km',
    correctAnswer: 360,
    hint: 'Streiche 5 Nullen weg: 3.000.000 → 30 km pro cm. Jetzt 12 × 30 km!',
    story: 'Du misst die Entfernung zwischen zwei großen deutschen Städten im Schulatlas (1 : 3.000.000): genau 12 cm.'
  },
  {
    id: 'm5',
    title: 'Orientierungslauf im Stadtpark',
    mapType: 'Stadtplan',
    scale: 10000,
    cmOnMap: 5,
    unit: 'm',
    correctAnswer: 500,
    hint: '1 : 10.000 → streiche 2 Nullen für Meter: 1 cm = 100 m. Jetzt 5 × 100 m!',
    story: 'Beim Orientierungslauf im Stadtpark misst du auf dem Stadtplan (1 : 10.000) eine Strecke von 5 cm.'
  }
];

export interface GridTarget {
  id: string;
  name: string;
  country: string;
  lat: number; // +N, -S
  lon: number; // +E, -W
  clue: string;
  fact: string;
}

export const GRID_TARGETS: GridTarget[] = [
  {
    id: 'berlin',
    name: 'Berlin',
    country: 'Deutschland',
    lat: 52,
    lon: 13,
    clue: 'Suche die Hauptstadt Deutschlands bei 52° N / 13° O!',
    fact: 'Berlin liegt in der gemäßigten Zone auf der Nord- und Osthalbkugel.'
  },
  {
    id: 'rom',
    name: 'Rom',
    country: 'Italien',
    lat: 42,
    lon: 12,
    clue: 'Finde die italienische Hauptstadt am Mittelmeer bei 42° N / 12° O!',
    fact: 'Rom liegt rund 10 Breitengrade südlicher als Berlin – daher herrscht dort Mittelmeerklima.'
  },
  {
    id: 'kairo',
    name: 'Kairo',
    country: 'Ägypten',
    lat: 30,
    lon: 31,
    clue: 'Navigiere zu den Pyramiden am Nil bei 30° N / 31° O!',
    fact: 'Kairo liegt am Nordrand der Sahara in der subtropischen Wüstenzone.'
  },
  {
    id: 'newyork',
    name: 'New York',
    country: 'USA',
    lat: 41,
    lon: -74,
    clue: 'Überquere den Atlantik auf die Westhalbkugel: 41° N / 74° W!',
    fact: 'New York liegt fast auf demselben Breitengrad wie Rom, hat aber durch kalte Meeresströmungen viel kältere Winter!'
  },
  {
    id: 'rio',
    name: 'Rio de Janeiro',
    country: 'Brasilien',
    lat: -23,
    lon: -43,
    clue: 'Reise auf die Süd- und Westhalbkugel nahe dem Südlichen Wendekreis: 23° S / 43° W!',
    fact: 'Wenn bei uns Winter ist (Januar), ist in Rio de Janeiro Hochsommer!'
  },
  {
    id: 'tokio',
    name: 'Tokio',
    country: 'Japan',
    lat: 36,
    lon: 140,
    clue: 'Fliege weit nach Osten an den Pazifischen Feuerring: 36° N / 140° O!',
    fact: 'Tokio liegt an einem aktiven Plattenrand mit häufigen Erdbeben und dem Schichtvulkan Mount Fuji in der Nähe.'
  },
  {
    id: 'sydney',
    name: 'Sydney',
    country: 'Australien',
    lat: -34,
    lon: 151,
    clue: 'Steuere Australien auf der Süd- und Osthalbkugel an: 34° S / 151° O!',
    fact: 'Sydney liegt auf der Südhalbkugel – Weihnachten wird dort im warmen Sommer gefeiert.'
  },
  {
    id: 'reykjavik',
    name: 'Reykjavík',
    country: 'Island',
    lat: 64,
    lon: -22,
    clue: 'Finde die Vulkaninsel nahe am Polarkreis auf der Westhalbkugel: 64° N / 22° W!',
    fact: 'Island liegt direkt auf dem Mittelatlantischen Rücken, wo zwei Erdplatten auseinanderdriften.'
  }
];

export interface ProfilePoint {
  km: number;
  elevation: number;
  label: string;
  zone: string;
  desc: string;
}

export const PROFILE_POINTS: ProfilePoint[] = [
  { km: 0, elevation: 0, label: 'Küste (Nordsee)', zone: 'Meeresspiegel (0 m)', desc: 'Am Meer liegt die Höhe genau bei 0 m über Normalnull (NN).' },
  { km: 20, elevation: 60, label: 'Flusstal & Marsch', zone: 'Tiefland (0–200 m)', desc: 'Fruchtbares Tiefland mit grüner Farbe auf physischen Karten – ideal für Ackerbau und Städte.' },
  { km: 45, elevation: 180, label: 'Hügelland', zone: 'Tiefland / Übergang', desc: 'Sanfte Hügel mit Feldern, Dörfern und ersten kleineren Wäldern.' },
  { km: 70, elevation: 620, label: 'Waldberg', zone: 'Mittelgebirge (200–1.500 m)', desc: 'Abgerundete Kuppen, dichte Laub- und Nadelwälder. Auf der Karte gelb bis hellbraun.' },
  { km: 95, elevation: 1140, label: 'Mittelgebirgs-Kamm', zone: 'Mittelgebirge (200–1.500 m)', desc: 'Höchste Stufe des Mittelgebirges (wie der Brocken im Harz). Kühler und regenreicher!' },
  { km: 120, elevation: 480, label: 'Alpenvorland / Tal', zone: 'Becken / Tal', desc: 'Tiefer eingeschnittenes Flusstal mit wichtigen Verkehrswegen (Bahn & Autobahn).' },
  { km: 145, elevation: 1850, label: 'Alm & Waldgrenze', zone: 'Hochgebirge (>1.500 m)', desc: 'Ab ca. 1.800–2.000 m wachsen keine Bäume mehr (Waldgrenze). Hier weiden Kühe auf Almen.' },
  { km: 170, elevation: 2960, label: 'Alpengipfel & Gletscher', zone: 'Hochgebirge (>1.500 m)', desc: 'Schroffe Felsen, Schnee und Gletscher (wie auf der Zugspitze, 2.962 m). Dunkelbraun bis weiß!' }
];
