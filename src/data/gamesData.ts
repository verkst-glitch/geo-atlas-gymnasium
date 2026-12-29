export interface SortItem {
  id: string;
  label: string;
  hint: string;
  zone: 'polar' | 'gemaessigt' | 'subtropisch' | 'tropisch';
}

export const SORT_ZONES = [
  { id: 'polar', title: 'Polare Zone', color: '#0284C7', desc: 'Eisig kalt, Tundra & Gletscher' },
  { id: 'gemaessigt', title: 'Gemäßigte Zone', color: '#2E7D5B', desc: '4 Jahreszeiten, Mischwald' },
  { id: 'subtropisch', title: 'Subtropische Zone', color: '#D97706', desc: 'Heiße Sommer, Mittelmeer oder Wüste' },
  { id: 'tropisch', title: 'Tropische Zone', color: '#C84B31', desc: 'Ganzjährig heiß, Regenwald & Savanne' }
] as const;

export const SORT_ITEMS: SortItem[] = [
  { id: 's1', label: 'Eisbär & Permafrostboden', hint: 'Lebt dort, wo der Boden fast immer gefroren ist.', zone: 'polar' },
  { id: 's2', label: 'Olivenbäume & trockene Sommer', hint: 'Typische Hartlaubgewächse am Mittelmeer.', zone: 'subtropisch' },
  { id: 's3', label: 'Stockwerkbau im Regenwald (Amazonas)', hint: 'Braucht täglich Wärme und viel Regen.', zone: 'tropisch' },
  { id: 's4', label: 'Buchen- und Eichenwälder mit Herbstlaub', hint: 'Laubbäume werfen im Herbst ihre Blätter ab.', zone: 'gemaessigt' },
  { id: 's5', label: 'Dattelpalmen-Oase in der Sahara', hint: 'Wächst mitten in einer extrem ariden Wüste.', zone: 'subtropisch' },
  { id: 's6', label: 'Tundra mit Moosen und Rentieren', hint: 'Zu kalt für hohe Bäume, kurze kühle Sommer.', zone: 'polar' },
  { id: 's7', label: 'Weizenfelder in Deutschland (4 Jahreszeiten)', hint: 'Wächst in der gemäßigten Zone sehr gut.', zone: 'gemaessigt' },
  { id: 's8', label: 'Tageszeitenklima bei konstant 27 °C', hint: 'Direkt rund um den Äquator.', zone: 'tropisch' }
];

export interface Flashcard {
  id: string;
  term: string;
  category: string;
  definition: string;
  example: string;
}

export const FLASHCARDS: Flashcard[] = [
  { id: 'f1', term: 'Humid', category: 'Klima', definition: 'Feucht – es fällt mehr Niederschlag, als verdunsten kann.', example: 'Deutschland hat das ganze Jahr über humide Monate.' },
  { id: 'f2', term: 'Arid', category: 'Klima', definition: 'Trocken – die Verdunstung ist höher als der Niederschlag.', example: 'Die Sahara hat 12 aride Monate pro Jahr.' },
  { id: 'f3', term: 'Maßstab', category: 'Kartenarbeit', definition: 'Verhältnis zwischen Kartenstrecke und wirklicher Entfernung.', example: '1 : 100.000 bedeutet: 1 cm auf der Karte = 1 km in echt.' },
  { id: 'f4', term: 'Äquator', category: 'Gradnetz', definition: 'Der 0°-Breitenkreis, der die Erde in Nord- und Südhalbkugel teilt.', example: 'Ecuador und Brasilien liegen direkt am Äquator.' },
  { id: 'f5', term: 'Nullmeridian', category: 'Gradnetz', definition: 'Der 0°-Längengrad durch London-Greenwich (teilt Ost- und Westhalbkugel).', example: 'Deutschland liegt östlich davon (z. B. 13° O).' },
  { id: 'f6', term: 'Subduktion', category: 'Tektonik', definition: 'Abtauchen einer schwereren ozeanischen Platte unter eine kontinentale Platte.', example: 'An Subduktionszonen entstehen Tiefseegräben und explosive Vulkane.' },
  { id: 'f7', term: 'Schichtvulkan', category: 'Tektonik', definition: 'Steiler Vulkan aus wechselnden Schichten zäher Lava und Asche.', example: 'Vesuv, Ätna und Mount Fuji.' },
  { id: 'f8', term: 'Schildvulkan', category: 'Tektonik', definition: 'Flacher, breiter Vulkan aus dünnflüssiger Lava.', example: 'Mauna Loa und Kīlauea auf Hawaii.' },
  { id: 'f9', term: 'Jahresamplitude', category: 'Klima', definition: 'Temperaturunterschied zwischen wärmstem und kältestem Monat.', example: 'Im Seeklima klein, im Landklima sehr groß.' },
  { id: 'f10', term: 'Fruchtfolge', category: 'Landwirtschaft', definition: 'Geplanter jährlicher Wechsel der Pflanzen auf demselben Acker.', example: 'Erst Weizen, dann Klee, dann Kartoffeln.' },
  { id: 'f11', term: 'Sanfter Tourismus', category: 'Tourismus', definition: 'Umwelt- und sozialverträgliches Reisen mit Rücksicht auf die Natur.', example: 'Bahnreise in ein autofreies Bergdorf.' },
  { id: 'f12', term: 'Binnenmeer', category: 'Europa', definition: 'Ein Meer, das fast vollständig von Landmassen umschlossen ist.', example: 'Mittelmeer, Ostsee und Schwarzes Meer.' }
];

export interface TableDetectiveQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const TABLE_DETECTIVE_DATA = {
  title: 'Europäische Länder im Vergleich (Datenblatt)',
  headers: ['Land', 'Hauptstadt', 'Fläche (km²)', 'Einwohner (Mio.)', 'Höchster Berg', 'Klimazone'],
  rows: [
    ['Deutschland', 'Berlin', '357.592', '83,5', 'Zugspitze (2.962 m)', 'Gemäßigt'],
    ['Frankreich', 'Paris', '551.695', '68,4', 'Mont Blanc (4.805 m)', 'Gemäßigt / Subtropisch'],
    ['Spanien', 'Madrid', '505.990', '48,6', 'Teide (3.715 m)', 'Subtropisch (Mittelmeer)'],
    ['Norwegen', 'Oslo', '385.207', '5,6', 'Galdhøpiggen (2.469 m)', 'Gemäßigt / Subpolar'],
    ['Schweiz', 'Bern', '41.285', '9,0', 'Dufourspitze (4.634 m)', 'Gemäßigt (Alpenklima)']
  ],
  questions: [
    {
      id: 'td1',
      question: 'Welches Land in der Tabelle hat die größte Fläche, aber WENIGER Einwohner als Deutschland?',
      options: ['Schweiz', 'Frankreich', 'Norwegen', 'Spanien'],
      correctIndex: 1,
      explanation: 'Frankreich hat 551.695 km² (größte Fläche in der Tabelle), aber 68,4 Mio. Einwohner gegenüber 83,5 Mio. in Deutschland.'
    },
    {
      id: 'td2',
      question: 'Welches Land ist zwar größer als Deutschland (Fläche), hat aber die wenigsten Einwohner in der ganzen Tabelle?',
      options: ['Norwegen', 'Spanien', 'Schweiz', 'Frankreich'],
      correctIndex: 0,
      explanation: 'Norwegen ist mit 385.207 km² größer als Deutschland, aber wegen Gebirge und kühlem Klima leben dort nur 5,6 Mio. Menschen!'
    },
    {
      id: 'td3',
      question: 'Welche Aussage lässt sich korrekt aus der Spalte „Höchster Berg“ ablesen?',
      options: [
        'Die Zugspitze ist höher als der Teide.',
        'Der Mont Blanc in Frankreich ist der höchste Berg dieser fünf Länder.',
        'Norwegen hat keinen Berg über 2.000 m.',
        'Die Schweiz hat den niedrigsten Gipfel.'
      ],
      correctIndex: 1,
      explanation: 'Der Mont Blanc (4.805 m) überragt die Dufourspitze (4.634 m), den Teide (3.715 m), die Zugspitze (2.962 m) und den Galdhøpiggen (2.469 m).'
    }
  ] as TableDetectiveQuestion[]
};

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const EXPEDITION_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Methoden',
    question: 'Wie rechnest du bei einem Maßstab von 1 : 1.000.000 schnell von Zentimetern auf Kilometer um?',
    options: ['2 Nullen streichen', '5 Nullen streichen (1 cm = 10 km)', 'Mal 100 rechnen', 'Durch 12 teilen'],
    correctIndex: 1,
    explanation: 'Da 1 km = 100.000 cm sind, streichst du immer 5 Nullen: aus 1.000.000 wird 10 km!'
  },
  {
    id: 'q2',
    topic: 'Klimadiagramm',
    question: 'In einem Walter-Lieth-Klimadiagramm liegt im Juli die rote Temperaturkurve ÜBER dem blauen Niederschlagsbalken. Was bedeutet das?',
    options: ['Der Juli ist humid (feucht)', 'Der Juli ist arid (trocken)', 'Im Juli schneit es', 'Das Diagramm ist falsch'],
    correctIndex: 1,
    explanation: 'Liegt die Temperaturkurve über dem Niederschlagsbalken (2·T > N), ist der Monat arid (trocken).'
  },
  {
    id: 'q3',
    topic: 'Gradnetz',
    question: 'Wo liegt ein Ort mit den Koordinaten 34° S / 151° O?',
    options: ['Nord- und Westhalbkugel', 'Nord- und Osthalbkugel', 'Süd- und Osthalbkugel', 'Süd- und Westhalbkugel'],
    correctIndex: 2,
    explanation: 'S = südlich des Äquators (Südhalbkugel), O = östlich des Nullmeridians (Osthalbkugel) – das ist Sydney!'
  },
  {
    id: 'q4',
    topic: 'Tektonik',
    question: 'Warum gibt es auf Island so viele Vulkane und heiße Quellen?',
    options: [
      'Weil dort zwei Erdplatten auseinanderdriften und Magma aufsteigt',
      'Weil Island am Äquator liegt',
      'Weil dort keine Ozeane sind',
      'Wegen des Golfstroms'
    ],
    correctIndex: 0,
    explanation: 'Island liegt genau auf dem Mittelatlantischen Rücken zwischen der Nordamerikanischen und der Eurasischen Platte.'
  },
  {
    id: 'q5',
    topic: 'Europa',
    question: 'Welche Farbe zeigt auf einer physischen Karte ein flaches Tiefland (0–200 m)?',
    options: ['Dunkelbraun', 'Grün', 'Weiß', 'Violett'],
    correctIndex: 1,
    explanation: 'Höhenschichten auf physischen Karten: Grün = Tiefland, Gelb/Hellbraun = Mittelgebirge, Dunkelbraun = Hochgebirge.'
  },
  {
    id: 'q6',
    topic: 'Operatoren',
    question: 'Im Gymnasium steht in der Klassenarbeit der Operator „Vergleiche“. Was musst du unbedingt tun?',
    options: [
      'Nur ein einziges Stichwort aufschreiben',
      'Eine Karte bunt anmalen',
      'Gemeinsamkeiten UND Unterschiede nach klaren Kriterien herausarbeiten',
      'Nur deine persönliche Meinung schreiben'
    ],
    correctIndex: 2,
    explanation: '„Vergleiche“ verlangt im Gymnasium immer Gemeinsamkeiten und Unterschiede anhand von Merkmalen!'
  },
  {
    id: 'q7',
    topic: 'Klima',
    question: 'Was beschreibt den Unterschied zwischen Seeklima und Landklima am besten?',
    options: [
      'Im Seeklima sind die Temperaturunterschiede zwischen Sommer und Winter kleiner',
      'Im Landklima regnet es das ganze Jahr über mehr',
      'Im Seeklima gibt es im Winter immer -25 °C',
      'Seeklima gibt es nur in der Wüste'
    ],
    correctIndex: 0,
    explanation: 'Das Meer wirkt wie ein riesiger Wärmespeicher: Es kühlt im Sommer und wärmt im Winter (kleine Jahresamplitude).'
  },
  {
    id: 'q8',
    topic: 'Tourismus',
    question: 'Welche Maßnahme passt zum „Sanften Tourismus“?',
    options: [
      'Neue Autobahnen mitten durch den Nationalpark',
      'Anreise mit der Bahn und regionale Produkte im kleinen Gasthof',
      'Tägliche Helikopterflüge auf den Gletscher',
      'Riesige All-Inclusive-Hotelburgen direkt am Strand'
    ],
    correctIndex: 1,
    explanation: 'Sanfter Tourismus schont Klima und Landschaft und stärkt die Menschen vor Ort.'
  }
];

export interface BadgeDef {
  id: string;
  title: string;
  desc: string;
  icon: string;
  xpReward: number;
}

export const BADGES: BadgeDef[] = [
  { id: 'globus-kapitaen', title: 'Globus-Kapitän', desc: '3D-Globus gedreht & Weltorte erforscht', icon: 'globe', xpReward: 60 },
  { id: 'vulkan-forscher', title: 'Vulkan-Forscher', desc: '3D-Vulkanausbruch & Erdschichten erkundet', icon: 'flame', xpReward: 60 },
  { id: 'sonnen-profi', title: 'Jahreszeiten-Profi', desc: '3D-Sonne & Erde durch das Jahr gesteuert', icon: 'sun', xpReward: 50 },
  { id: 'first-topic', title: 'Atlas-Leser', desc: 'Erstes Gymnasium-Kapitel abgeschlossen', icon: 'book', xpReward: 40 },
  { id: 'klima-profi', title: 'Klima-Detektiv', desc: 'Klimadiagramm-Mission gelöst', icon: 'thermometer', xpReward: 50 },
  { id: 'massstab-profi', title: 'Maßstab-Meister', desc: 'Entfernung per Maßstab berechnet', icon: 'ruler', xpReward: 50 },
  { id: 'gradnetz-profi', title: 'Welt-Navigator', desc: 'Koordinaten im Gradnetz gefunden', icon: 'compass', xpReward: 50 },
  { id: 'karten-profi', title: 'Profil-Forscher', desc: 'Kartenarten & Höhenprofil erkundet', icon: 'mountain', xpReward: 40 },
  { id: 'sort-profi', title: 'Zonen-Sortierer', desc: 'Klimazonen-Spiel gemeistert', icon: 'sun', xpReward: 60 },
  { id: 'table-profi', title: 'Tabellen-Spürnase', desc: 'Tabellen-Detektiv gelöst', icon: 'table', xpReward: 50 },
  { id: 'quiz-profi', title: 'Expeditions-Champion', desc: 'Geo-Quiz erfolgreich bestanden', icon: 'award', xpReward: 75 }
];

export function getExplorerRank(xp: number): { title: string; nextXp: number; level: number } {
  if (xp < 100) return { level: 1, title: 'Karten-Lehrling', nextXp: 100 };
  if (xp < 250) return { level: 2, title: 'Kompass-Pfadfinder', nextXp: 250 };
  if (xp < 450) return { level: 3, title: 'Klima-Expeditionsleiter', nextXp: 450 };
  if (xp < 700) return { level: 4, title: 'Geographie-Forscher', nextXp: 700 };
  return { level: 5, title: 'Meister-Kartograf', nextXp: 1000 };
}
