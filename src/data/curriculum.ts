export interface TableData {
  title: string;
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface KeyTerm {
  term: string;
  definition: string;
}

export interface MiniQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface OperatorExample {
  operator: 'Nenne' | 'Beschreibe' | 'Erkläre' | 'Vergleiche';
  task: string;
  modelAnswer: string;
}

export interface Topic {
  id: string;
  grade: '6. Klasse' | '7. Klasse' | '6./7. Klasse';
  title: string;
  subtitle: string;
  accentColor: string;
  badgeIcon: string;
  readingTime: string;
  intro: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bulletPoints?: string[];
  }[];
  tables: TableData[];
  merksaetze: string[];
  keyTerms: KeyTerm[];
  operatorExample: OperatorExample;
  miniCheck: MiniQuestion[];
  linkedMethodTab?: 'klima' | 'massstab' | 'gradnetz' | 'karten';
}

export interface OperatorGuideItem {
  operator: string;
  level: string;
  meaning: string;
  tip: string;
  example: string;
}

export const OPERATOREN_GUIDE: OperatorGuideItem[] = [
  {
    operator: 'Nenne / Zähle auf',
    level: 'AFB I (Basis)',
    meaning: 'Fakten, Namen oder Begriffe kurz und genau angeben – ohne lange Erklärung.',
    tip: 'Stichpunkte oder kurze, klare Sätze reichen aus.',
    example: '„Nenne drei Großlandschaften Europas.“ → Tiefland, Mittelgebirge, Hochgebirge (Alpen).'
  },
  {
    operator: 'Beschreibe',
    level: 'AFB I–II',
    meaning: 'Genau wiedergeben, was man auf einer Karte, in einer Tabelle oder einem Diagramm sieht.',
    tip: 'Immer mit konkreten Zahlen, Himmelsrichtungen oder Verläufen arbeiten!',
    example: '„Beschreibe den Temperaturverlauf in München.“ → Tiefstwert im Januar (-1 °C), Anstieg bis Juli (18 °C), danach Abfall.'
  },
  {
    operator: 'Erkläre / Begründe',
    level: 'AFB II (Zusammenhänge)',
    meaning: 'Ursachen und Folgen verständlich mit Fachbegriffen darlegen („Warum ist das so?“).',
    tip: 'Nutze Verbindungswörter wie „weil“, „deshalb“, „dadurch“ und „führt dazu“.',
    example: '„Erkläre, warum es am Äquator das ganze Jahr warm ist.“ → Weil die Sonnenstrahlen dort sehr steil auf die Erdoberfläche treffen.'
  },
  {
    operator: 'Vergleiche',
    level: 'AFB II–III',
    meaning: 'Gemeinsamkeiten UND Unterschiede nach klaren Kriterien (wie in einer Tabelle) gegenüberstellen.',
    tip: 'Verwende Wörter wie „während“, „im Gegensatz dazu“, „beide haben gemeinsam“.',
    example: '„Vergleiche Schild- und Schichtvulkan.“ → Beide stoßen Lava aus, aber der Schildvulkan ist flach, während der Schichtvulkan steil ist.'
  },
  {
    operator: 'Beurteile / Bewerte',
    level: 'AFB III (Eigene Meinung)',
    meaning: 'Pro- und Contra-Argumente abwägen und ein begründetes Fazit ziehen.',
    tip: 'Immer beide Seiten beleuchten (Chancen & Risiken) und dann klar Stellung beziehen.',
    example: '„Beurteile den Massentourismus am Mittelmeer.“ → Bringt Arbeitsplätze, belastet aber Wasser und Natur.'
  }
];

export const CURRICULUM_TOPICS: Topic[] = [
  {
    id: 'europa',
    grade: '6. Klasse',
    title: 'Europa entdecken',
    subtitle: 'Großlandschaften, Meere, Flüsse & Vielfalt eines Kontinents',
    accentColor: '#0F6B74',
    badgeIcon: 'compass',
    readingTime: '6 Min.',
    intro:
      'In der 6. Klasse am Gymnasium steht Europa im Mittelpunkt. Du lernst, wie unser Kontinent gegliedert ist, warum Gebirge wie die Alpen entstanden sind und wie man sich im Atlas sicher orientiert.',
    sections: [
      {
        heading: 'Wo liegt Europa und was macht es besonders?',
        paragraphs: [
          'Europa ist eigentlich gar kein eigener, vollständig von Wasser umgebener Kontinent, sondern eine große Halbinsel im Westen der Landmasse Eurasien. Die Grenze zu Asien bilden das Uralgebirge, der Fluss Ural, das Kaspische Meer und der Kaukasus.',
          'Ein besonderes Merkmal Europas sind seine vielen Halbinseln (z. B. Skandinavien, Iberische Halbinsel, Italien), Inseln (wie Großbritannien und Island) und tief ins Land reichenden Meere. Dadurch ist das Meer fast nirgendwo in West- und Mitteleuropa sehr weit entfernt.'
        ],
        bulletPoints: [
          'Nord- und Ostsee im Norden, Atlantik im Westen, Mittelmeer und Schwarzes Meer im Süden',
          'Rund 47 Staaten mit über 740 Millionen Einwohnern',
          'Sehr vielfältige Landschaften auf vergleichsweise kleinem Raum'
        ]
      },
      {
        heading: 'Vom Tiefland bis ins Hochgebirge',
        paragraphs: [
          'Wenn man von Norden nach Süden durch Mitteleuropa reist, steigt das Gelände stufenweise an: Zuerst durchquert man das flache Norddeutsche Tiefland, danach die waldreichen Mittelgebirge (wie Harz, Schwarzwald oder Erzgebirge) und schließlich das gewaltige Hochgebirge der Alpen.',
          'Jede Großlandschaft wird von Menschen unterschiedlich genutzt: Im flachen Tiefland liegen große Ackerflächen und Häfen, während Hochgebirge vor allem für Tourismus, Almwirtschaft und Wasserkraft bekannt sind.'
        ]
      }
    ],
    tables: [
      {
        title: 'Großlandschaften Europas im Vergleich',
        caption: 'Typische Übersichtstabelle wie im Gymnasium-Schulbuch',
        headers: ['Großlandschaft', 'Höhe über NN', 'Merkmale', 'Beispiele', 'Typische Nutzung'],
        rows: [
          ['Tiefland', '0 – 200 m', 'Flach bis leicht hügelig, breite Flusstäler', 'Norddeutsches Tiefland, Po-Ebene', 'Ackerbau, Städte, Häfen, Verkehr'],
          ['Mittelgebirge', '200 – 1.500 m', 'Abgerundete Kuppen, dichte Wälder', 'Harz, Schwarzwald, Zentralmassiv', 'Forstwirtschaft, Wandern, früher Bergbau'],
          ['Hochgebirge', 'über 1.500 m', 'Schroffe Gipfel, steile Täler, Gletscher', 'Alpen (Mont Blanc 4.805 m), Pyrenäen', 'Tourismus, Almwirtschaft, Wasserkraft']
        ]
      },
      {
        title: 'Bedeutende Flüsse Europas',
        caption: 'Flüsse verbinden Regionen als Wasserstraßen und Lebensadern',
        headers: ['Fluss', 'Länge', 'Quelle', 'Mündung', 'Besonderheit'],
        rows: [
          ['Wolga', '3.530 km', 'Waldaihöhen (Russland)', 'Kaspisches Meer', 'Längster Fluss Europas'],
          ['Donau', '2.857 km', 'Schwarzwald (Deutschland)', 'Schwarzes Meer', 'Fließt durch 10 Länder'],
          ['Rhein', '1.233 km', 'Schweizer Alpen', 'Nordsee (Rotterdam)', 'Wichtigste Binnenwasserstraße Europas'],
          ['Elbe', '1.094 km', 'Riesengebirge (Tschechien)', 'Nordsee (Cuxhaven)', 'Verbindet Hamburg mit dem Binnenland']
        ]
      }
    ],
    merksaetze: [
      'Europa ist eine stark gegliederte Halbinsel Eurasiens mit vielen Rand- und Binnenmeeren.',
      'Man unterscheidet die Großlandschaften Tiefland (bis 200 m), Mittelgebirge (200–1.500 m) und Hochgebirge (über 1.500 m).',
      'Auf physischen Karten stehen grüne Farben für Tiefland, gelb-braune für Gebirge und blau für Gewässer.'
    ],
    keyTerms: [
      { term: 'Großlandschaft', definition: 'Ein weites Gebiet mit ähnlicher Höhenlage und Oberflächenform (z. B. Tiefland oder Hochgebirge).' },
      { term: 'Binnenmeer', definition: 'Ein Meer, das fast vollständig von Land umgeben ist (z. B. Mittelmeer oder Ostsee).' },
      { term: 'Halbinsel', definition: 'Ein Landgebiet, das auf drei Seiten von Wasser umgeben ist (z. B. Italien oder Skandinavien).' },
      { term: 'Höhe über NN', definition: 'Höhenangabe gemessen ab dem mittleren Meeresspiegel (Normalnull / Normalhöhennull).' }
    ],
    operatorExample: {
      operator: 'Vergleiche',
      task: 'Vergleiche Mittelgebirge und Hochgebirge anhand der Tabelle.',
      modelAnswer:
        'Sowohl Mittelgebirge als auch Hochgebirge liegen höher als 200 m und werden touristisch genutzt. Während Mittelgebirge wie der Harz jedoch nur bis ca. 1.500 m hoch sind und abgerundete Kuppen besitzen, ragen Hochgebirge wie die Alpen über 1.500 m hinaus und zeigen schroffe Gipfel sowie Gletscher.'
    },
    miniCheck: [
      {
        question: 'Welches Gebirge bildet einen Teil der Grenze zwischen Europa und Asien?',
        options: ['Die Alpen', 'Das Uralgebirge', 'Die Pyrenäen', 'Die Karpaten'],
        correctIndex: 1,
        explanation: 'Das Uralgebirge (zusammen mit dem Fluss Ural, dem Kaspischen Meer und dem Kaukasus) trennt Europa von Asien.'
      },
      {
        question: 'Ab welcher Höhe spricht man in der Geographie typischerweise von einem Hochgebirge?',
        options: ['Ab 200 m', 'Ab 500 m', 'Ab 1.500 m', 'Ab 3.500 m'],
        correctIndex: 2,
        explanation: 'Hochgebirge liegen über 1.500 m Höhe und zeichnen sich durch steile Hänge, schroffe Gipfel und oft Gletscher aus.'
      },
      {
        question: 'Welcher europäische Fluss durchfließt die meisten Länder (10 Staaten)?',
        options: ['Rhein', 'Donau', 'Elbe', 'Themse'],
        correctIndex: 1,
        explanation: 'Die Donau entspringt im Schwarzwald und fließt durch 10 europäische Länder bis ins Schwarze Meer.'
      }
    ],
    linkedMethodTab: 'karten'
  },
  {
    id: 'klima',
    grade: '6./7. Klasse',
    title: 'Wetter, Klima & Klimazonen',
    subtitle: 'Warum es am Äquator heiß und an den Polen eisig ist',
    accentColor: '#D97706',
    badgeIcon: 'sun',
    readingTime: '7 Min.',
    intro:
      'Warum brauchen wir in Deutschland Winterjacken, während Menschen in Brasilien im Januar im T-Shirt herumlaufen? In diesem Kapitel lernst du den Unterschied zwischen Wetter und Klima sowie die großen Klimazonen unserer Erde kennen.',
    sections: [
      {
        heading: 'Wetter ist nicht gleich Klima!',
        paragraphs: [
          'Im Alltag verwechseln viele Menschen Wetter und Klima. Das Wetter beschreibt den Zustand der Atmosphäre an einem bestimmten Ort zu einem genauen Zeitpunkt (z. B. „Heute regnet es in Berlin bei 12 °C“).',
          'Das Klima hingegen ist der durchschnittliche Verlauf des Wetters an einem Ort über einen langen Zeitraum von mindestens 30 Jahren. Deshalb gibt es beim Klima Durchschnittswerte für Temperatur und Niederschlag.'
        ]
      },
      {
        heading: 'Der Trick mit dem Einfallswinkel der Sonne',
        paragraphs: [
          'Weil die Erde eine Kugel ist, treffen die Sonnenstrahlen nicht überall im gleichen Winkel auf den Boden. Am Äquator fallen sie fast senkrecht ein – die Energie konzentriert sich auf eine kleine Fläche, deshalb wird es sehr heiß.',
          'In der Nähe der Pole treffen die Sonnenstrahlen dagegen sehr flach auf. Dieselbe Energiemenge verteilt sich auf eine viel größere Fläche und muss außerdem einen längeren Weg durch die Atmosphäre zurücklegen. Darum bleibt es dort eisig kalt.'
        ],
        bulletPoints: [
          'Seeklima (maritim): Nahe am Meer → milde Winter, kühle Sommer, viel Regen',
          'Landklima (kontinental): Weit weg vom Meer → sehr kalte Winter, heiße Sommer, weniger Regen',
          'Humid = feucht (mehr Niederschlag als Verdunstung) | Arid = trocken (mehr Verdunstung als Niederschlag)'
        ]
      }
    ],
    tables: [
      {
        title: 'Die vier großen Klimazonen der Erde',
        caption: 'Systematischer Überblick für Klassenarbeiten in Klasse 6 und 7',
        headers: ['Klimazone', 'Temperatur', 'Niederschlag', 'Typische Vegetation', 'Beispielregion'],
        rows: [
          ['Polare / Subpolare Zone', 'Sehr kalt (oft unter 0 °C)', 'Gering (meist Schnee)', 'Eiswüste, Tundra (Moose, Flechten)', 'Grönland, Antarktis, Nord-Norwegen'],
          ['Gemäßigte Zone', '4 deutliche Jahreszeiten (-5 bis +22 °C)', 'Ganzjährig (humid)', 'Laub-, Misch- und Nadelwälder', 'Deutschland, Frankreich, Polen'],
          ['Subtropische Zone', 'Heiße Sommer, milde Winter', 'Winterregen oder sehr trocken', 'Hartlaubgewächse, Steppe, Wüste', 'Spanien, Italien, Ägypten (Sahara)'],
          ['Tropische Zone', 'Ganzjährig heiß (ca. 25–28 °C)', 'Sehr hoch (oder Regen-/Trockenzeit)', 'Tropischer Regenwald, Savanne', 'Amazonas (Brasilien), Kongo']
        ]
      },
      {
        title: 'Seeklima vs. Landklima in Europa',
        caption: 'Wie der Atlantik das Klima von West- nach Osteuropa verändert',
        headers: ['Merkmal', 'Seeklima (z. B. Dublin / Hamburg)', 'Landklima (z. B. Moskau / Kiew)'],
        rows: [
          ['Sommer', 'Mäßig warm (ca. 16–19 °C)', 'Warm bis heiß (ca. 20–25 °C)'],
          ['Winter', 'Mild (oft über 0 °C)', 'Sehr kalt (oft deutlich unter -5 °C)'],
          ['Jahresamplitude (Temperaturunterschied)', 'Klein (geringer Unterschied)', 'Groß (starker Unterschied)'],
          ['Niederschlag', 'Hoch, über das ganze Jahr verteilt', 'Geringer, Maximum im Sommer']
        ]
      }
    ],
    merksaetze: [
      'Wetter = kurzfristiger Zustand der Atmosphäre (Stunden/Tage). Klima = durchschnittlicher Wetterverlauf über mindestens 30 Jahre.',
      'Je steiler die Sonnenstrahlen auftreffen (am Äquator), desto stärker erwärmt sich die Erdoberfläche.',
      'In einem Klimadiagramm bedeutet eine Niederschlagsbalken-Höhe ÜBER der Temperaturkurve einen humiden (feuchten) Monat; darunter ist es arid (trocken).'
    ],
    keyTerms: [
      { term: 'Humid', definition: 'Feucht: Es fällt mehr Niederschlag, als verdunsten kann (Niederschlag > Verdunstung).' },
      { term: 'Arid', definition: 'Trocken: Es könnte mehr Wasser verdunsten, als durch Regen fällt (Verdunstung > Niederschlag).' },
      { term: 'Jahresamplitude', definition: 'Der Temperaturunterschied zwischen dem wärmsten und dem kältesten Monat eines Jahres.' },
      { term: 'Tageszeitenklima', definition: 'In den Tropen sind die Unterschiede zwischen Tag und Nacht größer als zwischen „Sommer“ und „Winter“.' }
    ],
    operatorExample: {
      operator: 'Erkläre',
      task: 'Erkläre, warum die Winter in Hamburg milder sind als in Moskau, obwohl beide in der gemäßigten Zone liegen.',
      modelAnswer:
        'Hamburg liegt nahe an der Nordsee und dem Atlantik und steht daher unter dem Einfluss des Seeklimas. Wasser speichert Wärme länger als Land und gibt sie im Winter langsam ab. Moskau liegt dagegen tief im Landesinneren (Landklima), wo die Landmasse im Winter schnell stark auskühlt.'
    },
    miniCheck: [
      {
        question: 'Über welchen Zeitraum wird das Wetter gemessen, um das Klima zu bestimmen?',
        options: ['Mindestens 1 Jahr', 'Mindestens 5 Jahre', 'Mindestens 30 Jahre', 'Mindestens 100 Jahre'],
        correctIndex: 2,
        explanation: 'In der Geographie gilt ein Referenzzeitraum von mindestens 30 Jahren, um das typische Klima eines Ortes zu bestimmen.'
      },
      {
        question: 'Was bedeutet der Fachbegriff „arid“?',
        options: ['Besonders kalt', 'Trocken (mehr Verdunstung als Niederschlag)', 'Feucht (viel Niederschlag)', 'Sehr windig'],
        correctIndex: 1,
        explanation: 'Arid bedeutet trocken – typisch für Wüsten oder die heißen Sommermonate am Mittelmeer.'
      },
      {
        question: 'Welche Klimazone hat ganzjährig hohe Temperaturen um 26 °C und ein Tageszeitenklima?',
        options: ['Gemäßigte Zone', 'Subpolare Zone', 'Tropische Zone', 'Subtropische Zone'],
        correctIndex: 2,
        explanation: 'In der tropischen Zone rund um den Äquator gibt es keine echten Jahreszeiten, sondern das ganze Jahr über hohe Temperaturen.'
      }
    ],
    linkedMethodTab: 'klima'
  },
  {
    id: 'karten',
    grade: '6. Klasse',
    title: 'Kartenarbeit, Maßstab & Gradnetz',
    subtitle: 'Wie man den Atlas wie ein Profi liest und Entfernungen berechnet',
    accentColor: '#2E7D5B',
    badgeIcon: 'map',
    readingTime: '6 Min.',
    intro:
      'Der Atlas ist das wichtigste Werkzeug im Geographieunterricht! Im Gymnasium reicht es nicht, nur Länder zu finden – du lernst verschiedene Kartenarten zu unterscheiden, Maßstäbe umzurechnen und jeden Punkt der Erde mit Koordinaten zu bestimmen.',
    sections: [
      {
        heading: 'Karten lügen nicht – sie wählen aus!',
        paragraphs: [
          'Eine Karte ist ein verkleinertes, vereinfachtes und erläutertes Abbild der Erdoberfläche. Da man nicht jedes einzelne Haus oder jeden Baum auf eine Weltkarte zeichnen kann, wird generalisiert (vereinfacht).',
          'Die Legende (Zeichenerklärung) ist der Schlüssel zur Karte: Sie erklärt, was Farben, Linien und Symbole (Signaturen) bedeuten. Ohne Legende darf man eine Karte nie auswerten!'
        ]
      },
      {
        heading: 'Achtung Maßstab-Falle: Groß vs. Klein',
        paragraphs: [
          'Viele Schüler verwechseln „großen Maßstab“ und „kleinen Maßstab“. Denk einfach an einen Bruch: 1/25.000 ist eine größere Zahl als 1/10.000.000!',
          'Deshalb zeigt ein großer Maßstab (z. B. 1 : 25.000, Stadtplan/Wanderkarte) ein kleines Gebiet mit sehr vielen Details. Ein kleiner Maßstab (z. B. 1 : 20.000.000, Weltkarte) zeigt ein riesiges Gebiet, aber nur grobe Umrisse.'
        ],
        bulletPoints: [
          'Trick zum Umrechnen: Streiche bei der Maßstabszahl 5 Nullen weg → du bekommst Kilometer! (1 : 500.000 → 1 cm = 5 km)',
          'Breitenkreise verlaufen waagerecht (parallel zum Äquator) und geben Nord (N) oder Süd (S) an',
          'Längengrade (Meridiane) verlaufen von Pol zu Pol und geben Ost (O/E) oder West (W) an'
        ]
      }
    ],
    tables: [
      {
        title: 'Großer Maßstab vs. Kleiner Maßstab',
        caption: 'So vermeidest du den häufigsten Fehler in der 6. Klasse',
        headers: ['Kriterium', 'Großer Maßstab', 'Mittlerer Maßstab', 'Kleiner Maßstab'],
        rows: [
          ['Beispiel', '1 : 25.000', '1 : 200.000', '1 : 10.000.000'],
          ['1 cm auf der Karte =', '250 m in Wirklichkeit', '2 km in Wirklichkeit', '100 km in Wirklichkeit'],
          ['Dargestelltes Gebiet', 'Sehr klein (z. B. Schulort)', 'Region / Bundesland', 'Sehr groß (Kontinent / Erde)'],
          ['Detailgenauigkeit', 'Sehr hoch (Straßen, Häuser)', 'Mittel (Autobahnen, Städte)', 'Gering (nur Hauptstädte, Flüsse)']
        ]
      },
      {
        title: 'Wichtige Kartenarten im Schulatlas',
        caption: 'Welche Karte wählst du für welche Frage?',
        headers: ['Kartenart', 'Inhalt', 'Typische Farben / Zeichen', 'Beispiel-Frage'],
        rows: [
          ['Physische Karte', 'Oberflächenformen, Gebirge, Flüsse, Höhen', 'Grün (Tiefland), Braun (Gebirge), Blau (Wasser)', 'Wie hoch sind die Alpen? Wo fließt die Donau?'],
          ['Politische Karte', 'Staaten, Grenzen, Hauptstädte', 'Bunte Flächen pro Land, Grenzlinien', 'Welche Nachbarländer hat Deutschland?'],
          ['Thematische Karte', 'Ein bestimmtes Sachthema (Wirtschaft, Klima, Bevölkerung)', 'Diagramme, Pfeile, Symbole, Farbstufen', 'Wo in Europa leben besonders viele Menschen?']
        ]
      }
    ],
    merksaetze: [
      'Faustregel zum Maßstab: 1 km = 100.000 cm. Streiche 5 Nullen von der Maßstabszahl, um von cm auf km zu kommen!',
      'Großer Maßstab (z. B. 1 : 25.000) = kleines Gebiet, viele Details. Kleiner Maßstab (z. B. 1 : 50.000.000) = großes Gebiet, wenige Details.',
      'Koordinaten-Regel: Immer zuerst die Breite (Nord/Süd), dann die Länge (Ost/West) nennen – z. B. Berlin: 52° N / 13° O.'
    ],
    keyTerms: [
      { term: 'Maßstab', definition: 'Gibt das Verhältnis zwischen einer Strecke auf der Karte und der wirklichen Entfernung an.' },
      { term: 'Legende', definition: 'Die Zeichenerklärung einer Karte – sie erklärt alle Farben, Linien und Symbole.' },
      { term: 'Äquator (0°)', definition: 'Der längste Breitenkreis. Er teilt die Erde in Nordhalbkugel und Südhalbkugel.' },
      { term: 'Nullmeridian (0°)', definition: 'Der Längengrad durch London-Greenwich. Er teilt die Erde in Ost- und Westhalbkugel.' }
    ],
    operatorExample: {
      operator: 'Beschreibe',
      task: 'Beschreibe die Lage von Berlin im Gradnetz der Erde.',
      modelAnswer:
        'Berlin liegt auf 52° nördlicher Breite (52° N) und 13° östlicher Länge (13° O). Damit befindet sich die Stadt auf der Nordhalbkugel (nördlich des Äquators) und auf der Osthalbkugel (östlich des Nullmeridians).'
    },
    miniCheck: [
      {
        question: 'Auf einer Karte im Maßstab 1 : 500.000 sind zwei Städte 4 cm voneinander entfernt. Wie weit ist das in Wirklichkeit?',
        options: ['2 km', '20 km', '200 km', '500 m'],
        correctIndex: 1,
        explanation: '1 : 500.000 bedeutet 1 cm = 5 km (5 Nullen streichen). Also sind 4 cm × 5 km = 20 km!'
      },
      {
        question: 'Welche Karte zeigt vor allem Bodenschätze, Landwirtschaft oder Bevölkerungsdichte?',
        options: ['Physische Karte', 'Politische Karte', 'Thematische Karte', 'Wetterkarte'],
        correctIndex: 2,
        explanation: 'Thematische Karten stellen ein ganz bestimmtes Sachthema mithilfe von Symbolen, Farbstufen oder Diagrammen dar.'
      },
      {
        question: 'Welcher Maßstab ist der GRÖSSERE Maßstab?',
        options: ['1 : 25.000', '1 : 1.000.000', '1 : 25.000.000', 'Alle sind gleich groß'],
        correctIndex: 0,
        explanation: '1/25.000 ist ein viel größerer Bruch als 1/1.000.000. Deshalb ist 1 : 25.000 der große Maßstab mit vielen Details.'
      }
    ],
    linkedMethodTab: 'massstab'
  },
  {
    id: 'tektonik',
    grade: '7. Klasse',
    title: 'Unruhige Erde: Platten & Vulkane',
    subtitle: 'Schalenbau der Erde, Kontinentalverschiebung, Erdbeben & Vulkanismus',
    accentColor: '#C84B31',
    badgeIcon: 'flame',
    readingTime: '7 Min.',
    intro:
      'Unsere Erde sieht fest und unbeweglich aus – doch tief unter unseren Füßen ist sie glühend heiß und ständig in Bewegung! In der 7. Klasse entdeckst du, warum Kontinente wandern, Gebirge wachsen und Vulkane ausbrechen.',
    sections: [
      {
        heading: 'Wie eine Zwiebel: Der Schalenbau der Erde',
        paragraphs: [
          'Die Erde besteht aus mehreren Schichten: Ganz außen liegt die dünne, feste Erdkruste (nur 5 bis 70 km dick). Darunter folgt der fast 2.900 km dicke Erdmantel aus zähflüssigem, extrem heißem Gestein.',
          'Im Zentrum liegt der Erdkern aus Eisen und Nickel: Der äußere Kern ist flüssig, der innere Kern trotz über 5.000 °C wegen des gewaltigen Drucks fest.'
        ]
      },
      {
        heading: 'Kontinente auf Wanderschaft – Plattentektonik',
        paragraphs: [
          'Schon 1912 entdeckte der deutsche Forscher Alfred Wegener, dass Südamerika und Afrika wie Puzzleteile zusammenpassen. Er stellte fest: Vor rund 250 Millionen Jahren gab es einen einzigen Urkontinent namens Pangäa!',
          'Heute wissen wir: Die feste äußere Hülle der Erde (Lithosphäre) ist in sieben große und viele kleine Erdplatten zerbrochen. Sie schwimmen auf dem zähflüssigen oberen Erdmantel und bewegen sich jedes Jahr einige Zentimeter – etwa so schnell, wie deine Fingernägel wachsen.'
        ],
        bulletPoints: [
          'Auseinanderdriftende Platten (divergierend): Magma steigt auf → neue Kruste & Vulkane (z. B. Island)',
          'Aufeinanderstoßende Platten (konvergierend): Eine Platte taucht ab (Subduktion) oder sie falten sich → Hochgebirge (Himalaya, Alpen) & explosive Vulkane',
          'Aneinander vorbeigleitende Platten (konservativ): Spannung baut sich auf → schwere Erdbeben (z. B. San-Andreas-Graben in Kalifornien)'
        ]
      }
    ],
    tables: [
      {
        title: 'Schildvulkan vs. Schichtvulkan im Vergleich',
        caption: 'Zwei wichtige Vulkantypen für den Geographieunterricht',
        headers: ['Merkmal', 'Schildvulkan', 'Schichtvulkan (Stratovulkan)'],
        rows: [
          ['Form', 'Sehr breit und flach (wie ein Schild)', 'Steiler, spitzer Kegelberg'],
          ['Art der Lava', 'Dünnflüssig, sehr heiß (ca. 1.200 °C)', 'Zähflüssig, gasreich (ca. 800–1.000 °C)'],
          ['Ausbruchsart', 'Meist ruhig, Lava fließt weit weg', 'Oft heftig und explosiv (Aschewolken, Bomben)'],
          ['Aufbau', 'Übereinander geflossene Lavaschichten', 'Abwechselnde Schichten aus Lava und Asche'],
          ['Bekannte Beispiele', 'Kīlauea & Mauna Loa (Hawaii), Island', 'Vesuv & Ätna (Italien), Mount Fuji (Japan)']
        ]
      },
      {
        title: 'Der Schalenbau der Erde',
        caption: 'Vom Boden unter deinen Füßen bis zum Erdmittelpunkt (6.371 km)',
        headers: ['Erdschicht', 'Tiefe', 'Temperatur', 'Zustand / Material'],
        rows: [
          ['Erdkruste', '0 – 70 km', 'bis ca. 1.000 °C', 'Festes Gestein (kontinental & ozeanisch)'],
          ['Erdmantel', '70 – 2.900 km', '1.000 – 3.700 °C', 'Fest bis zähflüssiges Gestein (Konvektionsströme)'],
          ['Äußerer Erdkern', '2.900 – 5.100 km', 'ca. 4.000 – 5.000 °C', 'Flüssiges Eisen und Nickel'],
          ['Innerer Erdkern', '5.100 – 6.371 km', 'über 5.500 °C', 'Festes Eisen und Nickel (extremer Druck)']
        ]
      }
    ],
    merksaetze: [
      'Magma heißt das geschmolzene Gestein UNTER der Erde – sobald es an der Oberfläche austritt, nennt man es Lava.',
      'Die meisten Vulkane und Erdbeben liegen direkt an den Rändern der Erdplatten (z. B. Pazifischer Feuerring).',
      'Schichtvulkane haben zähflüssige Lava und brechen explosiv aus; Schildvulkane haben dünnflüssige Lava und flache Hänge.'
    ],
    keyTerms: [
      { term: 'Plattentektonik', definition: 'Die Lehre vom Aufbau und der Bewegung der großen Erdplatten der Lithosphäre.' },
      { term: 'Subduktion', definition: 'Das Abtauchen einer schwereren ozeanischen Platte unter eine leichtere kontinentale Platte.' },
      { term: 'Epizentrum', definition: 'Der Punkt an der Erdoberfläche direkt über dem Erdbebenherd (Hypozentrum).' },
      { term: 'Pangäa', definition: 'Der Urkontinent vor ca. 250 Mio. Jahren, bevor die Kontinente auseinanderdrifteten.' }
    ],
    operatorExample: {
      operator: 'Erkläre',
      task: 'Erkläre, warum Schichtvulkane oft viel gefährlicher sind als Schildvulkane.',
      modelAnswer:
        'Schichtvulkane fördern zähflüssiges, gasreiches Magma. Dieses verstopft häufig den Schlot, sodass sich im Inneren ein enormer Druck aufbaut. Entlädt sich dieser Druck plötzlich, kommt es zu heftigen Explosionen mit glühenden Aschewolken, während bei Schildvulkanen dünnflüssige Lava meist ruhiger ausfließt.'
    },
    miniCheck: [
      {
        question: 'Was ist der Unterschied zwischen Magma und Lava?',
        options: [
          'Magma ist kalt, Lava ist heiß',
          'Magma liegt unter der Erde, Lava tritt an der Erdoberfläche aus',
          'Lava gibt es nur unter Wasser',
          'Es gibt keinen Unterschied'
        ],
        correctIndex: 1,
        explanation: 'Geschmolzenes Gestein im Erdinneren heißt Magma; fließt es an die Erdoberfläche aus, nennt man es Lava.'
      },
      {
        question: 'Welcher Vulkantyp bildet einen steilen Kegel aus wechselnden Asche- und Lavaschichten?',
        options: ['Schildvulkan', 'Schichtvulkan', 'Maare', 'Geysir'],
        correctIndex: 1,
        explanation: 'Schichtvulkane (z. B. Vesuv oder Mount Fuji) bauen sich aus abwechselnden Asche- und zähflüssigen Lavaschichten steil auf.'
      },
      {
        question: 'Wie hieß der riesige Urkontinent nach Alfred Wegener?',
        options: ['Atlantis', 'Gondwana-Süd', 'Pangäa', 'Eurasien'],
        correctIndex: 2,
        explanation: 'Vor etwa 250 Millionen Jahren waren fast alle Landmassen zum Urkontinent Pangäa vereint.'
      }
    ],
    linkedMethodTab: 'gradnetz'
  },
  {
    id: 'landwirtschaft',
    grade: '6./7. Klasse',
    title: 'Landwirtschaft in Europa',
    subtitle: 'Gunsträume, Ackerbau, Massentierhaltung & Ökolandbau',
    accentColor: '#4D7C0F',
    badgeIcon: 'sprout',
    readingTime: '6 Min.',
    intro:
      'Woher kommen unsere Erdbeeren im Winter, unser Weizen für Brötchen und unsere Milch? Im Gymnasium untersuchst du, warum manche Regionen Europas ideale Bauernhöfe bieten und welche Folgen moderne Landwirtschaft hat.',
    sections: [
      {
        heading: 'Gunst- und Ungunsträume der Natur',
        paragraphs: [
          'Nicht überall wächst alles gleich gut! Drei natürliche Faktoren bestimmen, was Bauern anbauen können: das Klima (Wärme, Niederschlag, Sonnenschein), der Boden (fruchtbarer Lössboden vs. karger Sandboden) und das Relief (flache Äcker für Traktoren vs. steile Berghänge).',
          'Gebiete mit fruchtbaren Böden, genügend Regen und flachem Gelände nennt man Gunsträume (z. B. die Magdeburger Börde oder das Pariser Becken). Steile, kalte Hochgebirge oder sehr trockene Regionen sind Ungunsträume.'
        ]
      },
      {
        heading: 'Konventionell vs. Ökologisch – und das „Plastikmeer“',
        paragraphs: [
          'In der konventionellen Landwirtschaft stehen hohe Erträge und niedrige Preise im Mittelpunkt. Dafür werden große Maschinen, Kunstdünger und chemische Pflanzenschutzmittel eingesetzt. In Südspanien (Almería) stehen sogar riesige Gewächshäuser aus Plastikfolien, um Europa mitten im Winter mit Tomaten und Paprika zu versorgen – doch das verbraucht enorm viel Grundwasser.',
          'Die ökologische Landwirtschaft (Bio) verzichtet auf chemisch-synthetische Pestizide und Kunstdünger, hält Tiere artgerechter und schont Böden durch Fruchtfolge. Dafür sind die Erträge kleiner und die Lebensmittel etwas teurer.'
        ]
      }
    ],
    tables: [
      {
        title: 'Konventionelle vs. Ökologische Landwirtschaft',
        caption: 'Typische Vergleichstabelle für Urteils- und Diskussionsaufgaben',
        headers: ['Kriterium', 'Konventionelle Landwirtschaft', 'Ökologische Landwirtschaft (Bio)'],
        rows: [
          ['Düngung', 'Kunstdünger (mineralisch) + Gülle', 'Nur organischer Dünger (Mist, Kompost), Fruchtfolge'],
          ['Pflanzenschutz', 'Chemische Pestizide gegen Unkraut & Schädlinge', 'Mechanisch (Hacken) & Nützlinge (z. B. Marienkäfer)'],
          ['Tierhaltung', 'Oft viele Tiere auf engem Raum (Massentierhaltung)', 'Mehr Platz, Auslauf, Bio-Futter vom eigenen Hof'],
          ['Ertrag & Preis', 'Sehr hohe Erträge, günstige Preise im Supermarkt', 'Geringere Erträge, höhere Preise für Verbraucher'],
          ['Umweltwirkung', 'Belastung von Grundwasser & Artenvielfalt möglich', 'Schont Böden, Insekten und Grundwasser']
        ]
      }
    ],
    merksaetze: [
      'Drei Naturfaktoren prägen die Landwirtschaft: Klima, Boden und Relief (Oberflächenform).',
      'Fruchtfolge bedeutet, dass jedes Jahr eine andere Pflanzenart auf dem Acker wächst – so bleibt der Boden gesund.',
      'Im trockenen Mittelmeerraum nutzt man künstliche Bewässerung, was allerdings zu Wasserknappheit führen kann.'
    ],
    keyTerms: [
      { term: 'Gunstraum', definition: 'Ein Gebiet mit sehr guten natürlichen Bedingungen (flach, fruchtbarer Boden, mildes Klima) für die Landwirtschaft.' },
      { term: 'Fruchtfolge', definition: 'Jährlicher Wechsel der angebauten Feldfrüchte, um den Boden nicht einseitig auszulaugen.' },
      { term: 'Monokultur', definition: 'Anbau derselben Pflanzenart über viele Jahre hinweg auf großen Flächen.' },
      { term: 'Nachhaltigkeit', definition: 'So wirtschaften, dass Natur und Ressourcen auch für zukünftige Generationen erhalten bleiben.' }
    ],
    operatorExample: {
      operator: 'Vergleiche',
      task: 'Vergleiche konventionelle und ökologische Landwirtschaft hinsichtlich Pflanzenschutz und Ertrag.',
      modelAnswer:
        'Beide Wirtschaftsformen erzeugen Nahrungsmittel auf Äckern. Während die konventionelle Landwirtschaft chemische Pestizide nutzt und dadurch sehr hohe Erträge zu niedrigen Preisen erzielt, setzt die ökologische Landwirtschaft auf Nützlinge und mechanische Unkrautbekämpfung, was die Umwelt schont, aber geringere Erträge bringt.'
    },
    miniCheck: [
      {
        question: 'Welche drei natürlichen Faktoren bestimmen vor allem, ob eine Region ein Gunstraum ist?',
        options: [
          'Autobahnen, Flughäfen und Fabriken',
          'Klima, Boden und Relief',
          'Sprache, Währung und Flagge',
          'Vulkane, Gletscher und Wüsten'
        ],
        correctIndex: 1,
        explanation: 'Klima (Temperatur & Regen), Bodenfruchtbarkeit und Relief (flach vs. steil) sind die drei zentralen Naturfaktoren.'
      },
      {
        question: 'Warum wechseln Bio-Bauern jedes Jahr die Pflanze auf demselben Feld (Fruchtfolge)?',
        options: [
          'Damit es bunter aussieht',
          'Um den Boden gesund zu halten und Schädlinge natürlich einzudämmen',
          'Weil das Gesetz es nur für Tomaten erlaubt',
          'Um mehr Kunstdünger zu verbrauchen'
        ],
        correctIndex: 1,
        explanation: 'Verschiedene Pflanzen brauchen unterschiedliche Nährstoffe – durch Fruchtfolge erholt sich der Boden und Schädlinge finden weniger Nahrung.'
      },
      {
        question: 'Welches große Umweltproblem entsteht durch intensiven Gewächshaus-Anbau in Südspanien (Almería)?',
        options: ['Zu viel Schnee', 'Extremer Grundwasserverbrauch und Plastikmüll', 'Vulkanausbrüche', 'Überschwemmung durch Gletscher'],
        correctIndex: 1,
        explanation: 'In der trockenen Region Südspaniens sinkt der Grundwasserspiegel stark durch die intensive Bewässerung der Treibhäuser.'
      }
    ],
    linkedMethodTab: 'karten'
  },
  {
    id: 'tourismus',
    grade: '6./7. Klasse',
    title: 'Tourismus: Alpen & Mittelmeer',
    subtitle: 'Warum Europa Urlaubsziel Nr. 1 ist – Chancen & Probleme',
    accentColor: '#7C3AED',
    badgeIcon: 'mountain',
    readingTime: '6 Min.',
    intro:
      'Strandurlaub auf Mallorca oder Skifahren in Österreich: Tourismus macht Spaß und schafft viele Arbeitsplätze – aber er verändert ganze Landschaften. Im Gymnasium lernst du, Chancen und Probleme kritisch abzuwägen.',
    sections: [
      {
        heading: 'Zwei Magneten: Mittelmeer und Alpen',
        paragraphs: [
          'In Europa gibt es zwei besonders beliebte Zielräume: Die Mittelmeerküsten locken im Sommer mit warmem Meer, vielen Sonnenstunden und Sandstränden (Badetourismus). Die Alpen dagegen bieten sogar zwei Hauptsaisons: Skifahren im Winter und Wandern im Sommer!',
          'Durch den Tourismus entstehen Arbeitsplätze in Hotels, Restaurants, Bergbahnen und Geschäften. Viele früher arme Bergdörfer wurden dadurch wohlhabend.'
        ]
      },
      {
        heading: 'Die Schattenseiten – und sanfte Alternativen',
        paragraphs: [
          'Wenn Millionen Menschen gleichzeitig an denselben Ort reisen (Massentourismus), leidet die Natur: Hotelburgen verbauen die Küste, Flugzeuge stoßen viel CO₂ aus, Schneekanonen verbrauchen Strom und Wasser, und in den Städten steigen die Mieten für Einheimische.',
          'Deshalb setzen immer mehr Regionen auf „Sanften Tourismus“: Anreise mit der Bahn, kleine regionale Hotels, geschützte Nationalparks und Respekt vor Natur und Kultur.'
        ]
      }
    ],
    tables: [
      {
        title: 'Massentourismus vs. Sanfter Tourismus',
        caption: 'Vor- und Nachteile systematisch gegenübergestellt',
        headers: ['Merkmal', 'Massentourismus', 'Sanfter Tourismus'],
        rows: [
          ['Anreise', 'Oft Flugzeug oder eigenes Auto (hoher CO₂-Ausstoß)', 'Bahn, Bus oder Fahrrad (klimafreundlicher)'],
          ['Unterkunft', 'Große Hotelanlagen, Betonburgen, All-Inclusive', 'Kleine Pensionen, Ferien auf dem Bauernhof, Öko-Hotels'],
          ['Naturbelastung', 'Hoch (Flächenverbrauch, Müll, Wasserknappheit, Pistenbau)', 'Gering (Naturschutzgebiete, markierte Wege)'],
          ['Nutzen für Einheimische', 'Viele Arbeitsplätze, aber oft nur saisonal & Gewinne gehen an Konzerne', 'Geld bleibt in der Region bei lokalen Familienbetrieben'],
          ['Beispiel', 'Große Badeorte an der Mittelmeerküste, Groß-Skigebiete', 'Nationalpark-Wandern, autofreie Bergdörfer (z. B. Zermatt)']
        ]
      }
    ],
    merksaetze: [
      'Die Alpen haben den Vorteil der Doppelsaison (Winter- und Sommertourismus), das Mittelmeer hat vor allem Sommersaison.',
      'Tourismus bringt Geld und Arbeitsplätze (Chancen), belastet aber Klima, Wasser und Landschaft (Risiken).',
      'Sanfter Tourismus versucht, Urlaub so umwelt- und sozialverträglich wie möglich zu gestalten.'
    ],
    keyTerms: [
      { term: 'Massentourismus', definition: 'Reisen sehr vieler Menschen gleichzeitig an dieselben, stark erschlossenen Urlaubsziele.' },
      { term: 'Sanfter Tourismus', definition: 'Umweltfreundliches und rücksichtsvolles Reisen mit geringem Schaden für Natur und Kultur.' },
      { term: 'Infrastruktur', definition: 'Alle Einrichtungen, die ein Ort braucht – z. B. Straßen, Wasserleitungen, Lifte, Hotels und Strom.' },
      { term: 'Saison', definition: 'Die Hauptreisezeit im Jahr (z. B. Sommer am Meer oder Winter in den Skigebieten).' }
    ],
    operatorExample: {
      operator: 'Nenne',
      task: 'Nenne zwei wirtschaftliche Chancen und zwei ökologische Probleme des Skitourismus in den Alpen.',
      modelAnswer:
        'Chancen: Schaffung von Arbeitsplätzen (z. B. in Hotels und Skischulen) und höhere Einnahmen für Bergdörfer. Probleme: Hoher Wasser- und Energieverbrauch durch Schneekanonen sowie Abholzung von Wäldern für Skipisten.'
    },
    miniCheck: [
      {
        question: 'Welcher Vorteil unterscheidet den Alpentourismus oft vom reinen Badeurlaub am Mittelmeer?',
        options: [
          'Es gibt dort keine Straßen',
          'Es gibt zwei Hauptsaisons (Sommer zum Wandern, Winter zum Skifahren)',
          'Es regnet dort niemals',
          'Hotels sind dort immer kostenlos'
        ],
        correctIndex: 1,
        explanation: 'Die Alpen profitieren von einer Doppelsaison: Wintersport im Winter und Wandern/Natururlaub im Sommer.'
      },
      {
        question: 'Was ist ein typisches Merkmal von „Sanftem Tourismus“?',
        options: [
          'Kurzstreckenflug für ein Wochenende',
          'Riesige Hotelkomplexe direkt am Strand',
          'Anreise mit der Bahn und Übernachtung in regionalen Pensionen',
          'Offroad-Fahren quer durch den Wald'
        ],
        correctIndex: 2,
        explanation: 'Sanfter Tourismus setzt auf klimafreundliche Anreise, regionale Betriebe und den Schutz der Natur.'
      },
      {
        question: 'Warum sind Schneekanonen in den Alpen umstritten?',
        options: [
          'Sie machen die Berge höher',
          'Sie verbrauchen sehr viel Wasser und Strom und verändern die Alpenflora',
          'Sie erzeugen Erdbeben',
          'Sie funktionieren nur am Meer'
        ],
        correctIndex: 1,
        explanation: 'Kunstschnee benötigt riesige Mengen Wasser und Energie und schmilzt im Frühjahr langsamer, was Alpenpflanzen beeinflusst.'
      }
    ],
    linkedMethodTab: 'klima'
  }
];
