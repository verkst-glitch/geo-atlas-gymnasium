export type GlobeCategory = 'deutschland' | 'europa' | 'welt' | 'naturwunder';

export interface GlobePlace {
  id: string;
  name: string;
  region: string;
  category: GlobeCategory;
  lat: number;
  lon: number;
  pinColor: string;
  climateZone: string;
  avgTemp: string;
  annualRain: string;
  statLabel: string;
  statValue: string;
  whatHappensHere: string;
  keyFacts: string[];
  searchClue: string;
  miniQuestion: string;
  miniOptions: string[];
  miniCorrect: number;
  miniExplanation: string;
  linkedTopicId: string;
}

export const GLOBE_PLACES: GlobePlace[] = [
  {
    id: 'berlin',
    name: 'Berlin',
    region: 'Bundesland Berlin · Deutschland',
    category: 'deutschland',
    lat: 52.5,
    lon: 13.4,
    pinColor: '#f59e0b',
    climateZone: 'Gemäßigte Zone (Übergangsklima)',
    avgTemp: '9,9 °C',
    annualRain: '570 mm',
    statLabel: 'Einwohner',
    statValue: '3,8 Mio.',
    whatHappensHere:
      'Deutschlands Hauptstadt liegt mitten im Norddeutschen Tiefland – einer flachen Landschaft, die während der Eiszeit von Gletschern geformt wurde. Durch die Stadt fließen Spree und Havel.',
    keyFacts: [
      'Großlandschaft: Norddeutsches Tiefland (nur ca. 35 m ü. NN)',
      'Klima: 4 klare Jahreszeiten, etwas trockener als im Westen',
      'Stadtstaat: Berlin ist gleichzeitig Stadt und eigenes Bundesland!'
    ],
    searchClue: 'Finde Deutschlands Hauptstadt im Norddeutschen Tiefland bei 52° N / 13° O!',
    miniQuestion: 'In welcher Großlandschaft liegt Berlin?',
    miniOptions: ['Hochgebirge (Alpen)', 'Norddeutsches Tiefland', 'Mittelgebirge', 'Subtropische Küste'],
    miniCorrect: 1,
    miniExplanation: 'Berlin liegt flach auf rund 35 m über NN mitten im Norddeutschen Tiefland.',
    linkedTopicId: 'europa'
  },
  {
    id: 'muenchen',
    name: 'München & Alpen',
    region: 'Bundesland Bayern · Deutschland',
    category: 'deutschland',
    lat: 48.1,
    lon: 11.6,
    pinColor: '#f59e0b',
    climateZone: 'Gemäßigte Zone (Alpenvorland)',
    avgTemp: '9,1 °C',
    annualRain: '958 mm',
    statLabel: 'Höhe / Zugspitze',
    statValue: '519 m / 2.962 m',
    whatHappensHere:
      'Bayern reicht vom Alpenvorland bis zur Zugspitze (Deutschlands höchster Berg!). Wenn feuchte Luft gegen die Alpen stößt, muss sie aufsteigen und es regnet viel (Steigungsregen) – perfekt für grüne Almen und Wasserkraft.',
    keyFacts: [
      'Alpen: Hochgebirge mit Doppelsaison (Winter-Skifahren & Sommer-Wandern)',
      'Viel Sommerregen (über 950 mm/Jahr) durch Staueffekt an den Bergen',
      'Südlich von München entspringt und fließt die Isar Richtung Donau'
    ],
    searchClue: 'Dreh nach Süddeutschland (Bayern), wo die Alpen beginnen und es im Sommer viel Steigungsregen gibt!',
    miniQuestion: 'Warum regnet es in München deutlich mehr als in Berlin?',
    miniOptions: [
      'Weil München direkt an der Nordsee liegt',
      'Wegen der Nähe zu den Alpen (feuchte Luft staut sich und regnet ab)',
      'Weil Bayern in den Tropen liegt',
      'Wegen Vulkanausbrüchen'
    ],
    miniCorrect: 1,
    miniExplanation: 'Feuchte Luftmassen stauen sich an den hohen Alpen, steigen auf, kühlen ab und regnen ab (Steigungsregen).',
    linkedTopicId: 'tourismus'
  },
  {
    id: 'hamburg',
    name: 'Hamburg',
    region: 'Bundesland Hamburg · Nordsee-Tor',
    category: 'deutschland',
    lat: 53.55,
    lon: 10.0,
    pinColor: '#f59e0b',
    climateZone: 'Gemäßigte Zone (Seeklima / maritim)',
    avgTemp: '9,5 °C',
    annualRain: '790 mm',
    statLabel: 'Hafen',
    statValue: 'Größter Seehafen DE',
    whatHappensHere:
      'Obwohl Hamburg rund 100 km landeinwärts an der Elbe liegt, fahren riesige Containerschiffe bis mitten in die Stadt! Durch die Nähe zur Nordsee herrscht hier typisches Seeklima mit milden Wintern und frischem Wind.',
    keyFacts: [
      'Seeklima: Das Meer mildert die Winter und kühlt heiße Sommertage',
      'Gezeiten (Ebbe & Flut) sind in der Elbe bis Hamburg spürbar',
      'Wichtiger Handelsknotenpunkt zwischen Atlantik, Nordsee und Mitteleuropa'
    ],
    searchClue: 'Suche die große deutsche Hafenstadt an der Elbe nahe der Nordsee mit maritimem Seeklima!',
    miniQuestion: 'Woran erkennt man das Seeklima in Hamburg?',
    miniOptions: [
      'Extrem kalte Winter unter -20 °C',
      'Milde Winter, kühle Sommer und ganzjährig genügend Regen',
      '12 aride Wüstenmonate',
      'Temperaturen immer über 27 °C'
    ],
    miniCorrect: 1,
    miniExplanation: 'Im Seeklima (maritim) sorgt das Meer für ausgeglichene Temperaturen und ganzjährig humides Wetter.',
    linkedTopicId: 'klima'
  },
  {
    id: 'nrw',
    name: 'Ruhrgebiet & Köln',
    region: 'Nordrhein-Westfalen · Deutschland',
    category: 'deutschland',
    lat: 51.3,
    lon: 7.0,
    pinColor: '#f59e0b',
    climateZone: 'Gemäßigte Zone (maritim geprägt)',
    avgTemp: '10,6 °C',
    annualRain: '820 mm',
    statLabel: 'Einwohner NRW',
    statValue: '18,1 Mio.',
    whatHappensHere:
      'Hier am Rhein und an der Ruhr leben so viele Menschen auf engem Raum wie nirgendwo sonst in Deutschland (Ballungsraum). Früher prägten Kohle und Stahl die Region – heute sind es Hochschulen, Medien, Logistik und grüne Industrieparks (Strukturwandel!).',
    keyFacts: [
      'Der Rhein ist Europas wichtigste Binnenwasserstraße (Verbindung nach Rotterdam)',
      'Strukturwandel: Vom Steinkohle-Bergbau zu modernen Dienstleistungen & Parks',
      'Bevölkerungsreichstes Bundesland Deutschlands'
    ],
    searchClue: 'Finde das bevölkerungsreichste deutsche Bundesland im Westen am Rhein (Ballungsraum Ruhrgebiet)!',
    miniQuestion: 'Welcher große Fluss macht NRW zu einer der wichtigsten Verkehrsachsen Europas?',
    miniOptions: ['Donau', 'Rhein', 'Wolga', 'Nil'],
    miniCorrect: 1,
    miniExplanation: 'Über den Rhein fahren täglich hunderte Frachtschiffe bis zum riesigen Seehafen Rotterdam an der Nordsee.',
    linkedTopicId: 'europa'
  },
  {
    id: 'palma',
    name: 'Palma de Mallorca',
    region: 'Balearen · Spanien (Mittelmeer)',
    category: 'europa',
    lat: 39.6,
    lon: 2.65,
    pinColor: '#0f6b74',
    climateZone: 'Subtropische Zone (Mittelmeerklima)',
    avgTemp: '17,4 °C',
    annualRain: '429 mm',
    statLabel: 'Touristen/Jahr',
    statValue: '> 12 Mio.',
    whatHappensHere:
      'Sonne pur im Sommer, milde Winter und Olivenhaine: Mallorca zeigt perfekt das winterfeuchte Mittelmeerklima! Gleichzeitig diskutiert man hier über Massentourismus, Wasserknappheit im Sommer und sanftere Alternativen.',
    keyFacts: [
      'Sommerdürre: Juni, Juli und August sind arid (kaum Regen!)',
      'Typische Pflanzen: Hartlaubgewächse wie Olivenbäume & Korkeichen',
      'Klassisches Beispiel im Gymnasium für Massentourismus vs. Sanfter Tourismus'
    ],
    searchClue: 'Suche die spanische Mittelmeerinsel mit trockenen Sommern und Millionen Urlaubern!',
    miniQuestion: 'Wann ist es auf Mallorca typischerweise arid (trocken)?',
    miniOptions: ['Im Winter', 'Im Sommer (Juni bis August)', 'Nie, es regnet täglich', 'Nur im November'],
    miniCorrect: 1,
    miniExplanation: 'Das Mittelmeerklima ist winterfeucht und sommertrocken – in den Sommermonaten ist es deutlich arid.',
    linkedTopicId: 'tourismus'
  },
  {
    id: 'almeria',
    name: 'Almería („Plastikmeer“)',
    region: 'Andalusien · Südspanien',
    category: 'europa',
    lat: 36.8,
    lon: -2.4,
    pinColor: '#4d7c0f',
    climateZone: 'Subtropisch (sehr trocken)',
    avgTemp: '19,1 °C',
    annualRain: '200 mm',
    statLabel: 'Gewächshäuser',
    statValue: 'über 30.000 ha',
    whatHappensHere:
      'Selbst aus dem Weltraum sieht man hier eine riesige weiße Fläche: das „Plastikmeer“ aus Gewächshäusern! Hier wachsen im Winter unsere Tomaten, Gurken und Paprika – doch die künstliche Bewässerung verbraucht extrem viel Grundwasser.',
    keyFacts: [
      'Bis zu 3 Ernten pro Jahr dank über 3.000 Sonnenstunden',
      'Intensive Landwirtschaft liefert Gemüse nach ganz Mitteleuropa',
      'Umweltproblem: Sinkender Grundwasserspiegel & Plastikfolien-Abfall'
    ],
    searchClue: 'Finde die trockene Region ganz im Süden Spaniens, wo Europas Winter-Gemüse unter Plastikfolien wächst!',
    miniQuestion: 'Welches große Umweltproblem entsteht durch die Gewächshäuser in Almería?',
    miniOptions: [
      'Zu viel Schnee auf den Dächern',
      'Extremer Grundwasserverbrauch in einer sehr trockenen Region',
      'Gletscherschmelze',
      'Zu wenig Sonnenlicht'
    ],
    miniCorrect: 1,
    miniExplanation: 'In Südspanien regnet es nur ca. 200 mm pro Jahr – die massive Bewässerung leert die Grundwasserspeicher.',
    linkedTopicId: 'landwirtschaft'
  },
  {
    id: 'rom',
    name: 'Rom & Vesuv-Region',
    region: 'Italien · Mittelmeer',
    category: 'europa',
    lat: 41.9,
    lon: 12.5,
    pinColor: '#0f6b74',
    climateZone: 'Subtropische Zone (Mittelmeer)',
    avgTemp: '15,8 °C',
    annualRain: '800 mm',
    statLabel: 'Lage',
    statValue: '42° N / 12° O',
    whatHappensHere:
      'Italien ist eine lange Halbinsel im Mittelmeer – und geologisch hochaktiv! Weiter südlich stoßen die Afrikanische und die Eurasische Platte aufeinander. Deshalb liegen hier berühmte Schichtvulkane wie der Vesuv und der Ätna!',
    keyFacts: [
      'Halbinsel-Form: Von drei Seiten von Mittelmeer-Teilen umgeben',
      'Süditalien: Aktive Schichtvulkane (Vesuv bei Neapel, Ätna auf Sizilien)',
      'Fruchtbare Vulkanböden werden intensiv für Wein, Zitrusfrüchte & Oliven genutzt'
    ],
    searchClue: 'Navigiere zur italienischen Halbinsel im Mittelmeer (42° N / 12° O), nahe berühmter Schichtvulkane!',
    miniQuestion: 'Welcher Vulkantyp sind der Vesuv und der Ätna in Italien?',
    miniOptions: ['Schichtvulkane (steil & explosiv)', 'Unterwasser-Riffe', 'Geysire', 'Sanddünen'],
    miniCorrect: 0,
    miniExplanation: 'Vesuv und Ätna sind Schichtvulkane an einer Plattengrenze, aufgebaut aus abwechselnden Lava- und Ascheschichten.',
    linkedTopicId: 'tektonik'
  },
  {
    id: 'island',
    name: 'Reykjavík & Island',
    region: 'Nordatlantik · Plattennaht',
    category: 'naturwunder',
    lat: 64.1,
    lon: -21.9,
    pinColor: '#c84b31',
    climateZone: 'Subpolare Zone (Golfstrom!)',
    avgTemp: '4,8 °C',
    annualRain: '840 mm',
    statLabel: 'Plattendrift',
    statValue: '~2 cm / Jahr',
    whatHappensHere:
      'Mitten durch Island reißt die Erde buchstäblich auseinander! Hier driften die Nordamerikanische und die Eurasische Platte jedes Jahr 2 cm auseinander. Heißes Magma steigt auf – darum gibt es Vulkane, Geysire und Heizung aus Erdwärme!',
    keyFacts: [
      'Divergierende Plattengrenze (Mittelatlantischer Rücken) an Land sichtbar!',
      'Insel aus Feuer und Eis: Aktive Vulkane direkt neben riesigen Gletschern',
      'Fast 100 % Strom & Heizung stammen aus Geothermie (Erdwärme) und Wasserkraft'
    ],
    searchClue: 'Dreh nach Nordwesten in den Nordatlantik (64° N / 22° W): die Insel aus Feuer und Eis, wo zwei Erdplatten auseinanderdriften!',
    miniQuestion: 'Warum gibt es auf Island so viele Vulkane und heiße Quellen?',
    miniOptions: [
      'Weil Island am Äquator liegt',
      'Weil dort zwei Erdplatten auseinanderdriften und Magma aufsteigt',
      'Weil es dort nie regnet',
      'Weil Island zur Sahara gehört'
    ],
    miniCorrect: 1,
    miniExplanation: 'Island liegt genau auf dem Mittelatlantischen Rücken – eine aktive Zone auseinanderdriftender Erdplatten.',
    linkedTopicId: 'tektonik'
  },
  {
    id: 'tromso',
    name: 'Tromsø (Polarkreis)',
    region: 'Nord-Norwegen · Skandinavien',
    category: 'europa',
    lat: 69.6,
    lon: 18.9,
    pinColor: '#0284c7',
    climateZone: 'Subpolare Zone',
    avgTemp: '3,0 °C',
    annualRain: '1.031 mm',
    statLabel: 'Breitengrad',
    statValue: '69° N (Polarkreis!)',
    whatHappensHere:
      'Nördlich des Polarkreises geht die Sonne im Sommer wochenlang gar nicht unter (Mitternachtssonne) – und im Winter bleibt es wochenlang dunkel (Polarnacht) mit leuchtenden Polarlichtern! Der warme Golfstrom hält den Hafen trotzdem eisfrei.',
    keyFacts: [
      'Mitternachtssonne im Juni/Juli & Polarnacht im Dezember/Januar',
      'Wärmster Monat (Juli) erreicht nur rund 12 °C',
      'Fjorde: Tiefe, von eiszeitlichen Gletschern ausgeschürfte Meeresarme'
    ],
    searchClue: 'Finde die Stadt ganz im Norden Norwegens (69° N), wo im Sommer die Mitternachtssonne scheint!',
    miniQuestion: 'Was hält die Küste von Nord-Norwegen im Winter erstaunlich mild und eisfrei?',
    miniOptions: ['Wüstenwind aus Asien', 'Der warme Golfstrom im Atlantik', 'Vulkane unter dem Meer', 'Hohe Berge'],
    miniCorrect: 1,
    miniExplanation: 'Der warme Golfstrom transportiert warmes Wasser aus dem Golf von Mexiko bis nach Nordeuropa.',
    linkedTopicId: 'klima'
  },
  {
    id: 'newyork',
    name: 'New York City',
    region: 'Bundesstaat New York · USA',
    category: 'welt',
    lat: 40.7,
    lon: -74.0,
    pinColor: '#7c3aed',
    climateZone: 'Gemäßigte Zone (Ostküste)',
    avgTemp: '12,8 °C',
    annualRain: '1.260 mm',
    statLabel: 'Einwohner',
    statValue: '8,3 Mio.',
    whatHappensHere:
      'Spannender Atlas-Vergleich: New York liegt fast auf demselben Breitengrad (41° N) wie Rom (42° N) – trotzdem hat New York oft eiskalte Schneestürme im Winter! Grund: Kalte Luft aus Kanada und der kalte Labradorstrom treffen auf die Ostküste.',
    keyFacts: [
      'Westhalbkugel & Nordhalbkugel (41° N / 74° W)',
      'Zeitzone: 6 Stunden hinter Mitteleuropa (Längengrade bestimmen die Uhrzeit!)',
      'Weltmetropole an der Mündung des Hudson River in den Atlantik'
    ],
    searchClue: 'Überquere den Atlantik an die Ostküste der USA (41° N / 74° W) – auf gleicher Breite wie Rom, aber mit kalten Wintern!',
    miniQuestion: 'Auf welchen Halbkugeln liegt New York (41° N / 74° W)?',
    miniOptions: ['Nord- und Osthalbkugel', 'Nord- und Westhalbkugel', 'Süd- und Westhalbkugel', 'Süd- und Osthalbkugel'],
    miniCorrect: 1,
    miniExplanation: 'N = nördlich des Äquators (Nordhalbkugel), W = westlich des Nullmeridians (Westhalbkugel).',
    linkedTopicId: 'karten'
  },
  {
    id: 'kalifornien',
    name: 'Kalifornien (San-Andreas-Graben)',
    region: 'Bundesstaat Kalifornien · USA',
    category: 'naturwunder',
    lat: 36.5,
    lon: -120.5,
    pinColor: '#c84b31',
    climateZone: 'Subtropisch (Mittelmeerklima)',
    avgTemp: '17,2 °C',
    annualRain: '450 mm',
    statLabel: 'Plattengrenze',
    statValue: '1.300 km lang',
    whatHappensHere:
      'In Kalifornien gleiten die Pazifische und die Nordamerikanische Erdplatte seitlich aneinander vorbei! Wenn sich die Gesteine verhaken und plötzlich lösen, bebt die Erde gewaltig (San-Andreas-Verwerfung).',
    keyFacts: [
      'Aneinander vorbeigleitende (konservative) Plattengrenze → Erdbeben-Hotspot',
      'Klima wie am Mittelmeer: sonnig, trocken, mit großen Obst- und Mandelfeldern',
      'Erdbebensicheres Bauen ist hier in jeder Schule und Stadt Pflicht'
    ],
    searchClue: 'Dreh an die Westküste der USA (Kalifornien), wo zwei Erdplatten aneinander vorbeigleiten und Erdbeben auslösen!',
    miniQuestion: 'Welche Plattenbewegung verursacht die häufigen Erdbeben am San-Andreas-Graben?',
    miniOptions: [
      'Platten gleiten seitlich aneinander vorbei',
      'Es gibt dort keine Erdplatten',
      'Eisberge schmelzen',
      'Wind bewegt die Kontinente'
    ],
    miniCorrect: 0,
    miniExplanation: 'Am San-Andreas-Graben schieben sich die Pazifische und Nordamerikanische Platte seitlich aneinander vorbei.',
    linkedTopicId: 'tektonik'
  },
  {
    id: 'hawaii',
    name: 'Hawaii (Kīlauea & Mauna Loa)',
    region: 'Bundesstaat Hawaii · USA (Pazifik)',
    category: 'naturwunder',
    lat: 19.6,
    lon: -155.5,
    pinColor: '#c84b31',
    climateZone: 'Tropische Zone (Pazifik)',
    avgTemp: '24,0 °C',
    annualRain: '1.800 mm',
    statLabel: 'Vulkantyp',
    statValue: 'Schildvulkan',
    whatHappensHere:
      'Mitten im Pazifik liegt ein riesiger „Hotspot“ im Erdmantel: Dünnflüssige, über 1.100 °C heiße Lava fließt ruhig aus und baut gigantische, flache Schildvulkane auf. Vom Meeresboden gemessen ist der Mauna Kea höher als der Mount Everest!',
    keyFacts: [
      'Klassischer Schildvulkan: flache Hänge, glühende Lavaströme',
      'Entsteht über einem Hotspot mitten in der Pazifischen Platte',
      'Tropische Inselgruppe mit üppiger Regenwald-Seite und trockener Leeseite'
    ],
    searchClue: 'Suche die tropische Vulkaninsel-Gruppe mitten im Pazifik (20° N / 155° W), berühmt für flache Schildvulkane!',
    miniQuestion: 'Warum sind die Vulkane auf Hawaii (Schildvulkane) so breit und flach?',
    miniOptions: [
      'Weil die Lava sehr dünnflüssig ist und weit auseinanderfließt',
      'Weil sie aus Eis bestehen',
      'Weil sie nie ausbrechen',
      'Weil dort kein Wind weht'
    ],
    miniCorrect: 0,
    miniExplanation: 'Dünnflüssige, sehr heiße Lava fließt weit weg, bevor sie erstarrt – dadurch entsteht eine breite Schildform.',
    linkedTopicId: 'tektonik'
  },
  {
    id: 'manaus',
    name: 'Manaus & Amazonas',
    region: 'Bundesstaat Amazonas · Brasilien',
    category: 'welt',
    lat: -3.1,
    lon: -60.0,
    pinColor: '#2e7d5b',
    climateZone: 'Tropische Zone (Regenwald)',
    avgTemp: '26,9 °C',
    annualRain: '2.286 mm',
    statLabel: 'Regenwald',
    statValue: '„Grüne Lunge“',
    whatHappensHere:
      'Willkommen fast direkt am Äquator (3° S)! Hier fallen die Sonnenstrahlen das ganze Jahr fast senkrecht ein. Es ist immer um 27 °C heiß, jeden Nachmittag regnet es kräftig, und im Stockwerkbau des tropischen Regenwaldes leben Millionen Tier- und Pflanzenarten.',
    keyFacts: [
      'Tageszeitenklima: Kaum Unterschied zwischen Januar und Juli (< 2 °C!)',
      'Stockwerkbau: Urwaldriesen bis 60 m, dichtes Kronendach, dunkler Boden',
      'Wichtig für das Weltklima – bedroht durch Abholzung für Weiden und Soja'
    ],
    searchClue: 'Reise nach Südamerika direkt an den Äquator (3° S / 60° W) mitten in den größten tropischen Regenwald der Erde!',
    miniQuestion: 'Wie hoch ist die jährliche Temperatur-Schwankung (Jahresamplitude) in Manaus ungefähr?',
    miniOptions: ['Über 30 °C', 'Etwa 20 °C', 'Nur etwa 2 °C (Tageszeitenklima)', 'Es hat dort im Juli -10 °C'],
    miniCorrect: 2,
    miniExplanation: 'Nahe am Äquator scheint die Sonne das ganze Jahr fast gleich steil → ganzjährig 26–28 °C!',
    linkedTopicId: 'klima'
  },
  {
    id: 'kairo',
    name: 'Kairo & Sahara-Rand',
    region: 'Ägypten · Nordafrika',
    category: 'welt',
    lat: 30.0,
    lon: 31.2,
    pinColor: '#d97706',
    climateZone: 'Subtropische Wüste (arid)',
    avgTemp: '21,8 °C',
    annualRain: '26 mm',
    statLabel: 'Aride Monate',
    statValue: '12 von 12!',
    whatHappensHere:
      'Hier am Rand der Sahara regnet es fast gar nicht (nur 26 mm im ganzen Jahr!). Trotzdem leben hier über 20 Millionen Menschen – allein dank des Nils, einer gigantischen Flussoase, die Wasser aus dem regenreichen Zentralafrika bringt!',
    keyFacts: [
      '12 aride Monate: extreme Verdunstung, kaum Niederschlag',
      'Der Nil ist ein „Fremdlingsfluss“ und bildet eine grüne Flussoase',
      'Fruchtbarer Boden im Nildelta ermöglicht Landwirtschaft mitten in der Wüste'
    ],
    searchClue: 'Finde die Millionenstadt am Nil in Nordafrika (30° N / 31° O) mit Wüstenklima und nur 26 mm Regen im Jahr!',
    miniQuestion: 'Warum können in Kairo trotz extremem Wüstenklima über 20 Millionen Menschen leben?',
    miniOptions: [
      'Wegen häufiger Schneefälle',
      'Dank des Nils, der Wasser aus regenreichen Gebieten durch die Wüste bringt',
      'Weil es im Juli 400 mm regnet',
      'Weil Kairo auf 4.000 m Höhe liegt'
    ],
    miniCorrect: 1,
    miniExplanation: 'Der Nil versorgt Ägypten als gewaltige Flussoase mit Trinkwasser und Bewässerung für Felder.',
    linkedTopicId: 'klima'
  },
  {
    id: 'tokio',
    name: 'Tokio & Mount Fuji',
    region: 'Japan · Pazifischer Feuerring',
    category: 'naturwunder',
    lat: 35.7,
    lon: 139.7,
    pinColor: '#c84b31',
    climateZone: 'Subtropisch-feucht / Monsun',
    avgTemp: '15,8 °C',
    annualRain: '1.530 mm',
    statLabel: 'Metropolregion',
    statValue: '37 Mio. Einw.',
    whatHappensHere:
      'Japan liegt genau am Pazifischen Feuerring, wo gleich mehrere Erdplatten aufeinanderstoßen und abtauchen (Subduktion)! Deshalb gibt es hier den perfekt geformten Schichtvulkan Mount Fuji, häufige Erdbeben und Tsunami-Warnsysteme.',
    keyFacts: [
      'Subduktionszone: Schwere ozeanische Platte taucht ab → Magma steigt auf',
      'Mount Fuji (3.776 m): berühmter, steiler Schichtvulkan',
      'Größter Ballungsraum der Welt mit hochmoderner Erdbebentechnik'
    ],
    searchClue: 'Fliege weit nach Ostasien an den Pazifischen Feuerring (36° N / 140° O) zum Schichtvulkan Mount Fuji!',
    miniQuestion: 'Wie nennt man das Abtauchen einer schwereren ozeanischen Erdplatte unter eine leichtere Platte?',
    miniOptions: ['Fruchtfolge', 'Subduktion', 'Verdunstung', 'Maßstab'],
    miniCorrect: 1,
    miniExplanation: 'Bei der Subduktion taucht eine schwere ozeanische Platte in den Erdmantel ab – typisch für Japan!',
    linkedTopicId: 'tektonik'
  },
  {
    id: 'sydney',
    name: 'Sydney',
    region: 'New South Wales · Australien',
    category: 'welt',
    lat: -33.9,
    lon: 151.2,
    pinColor: '#7c3aed',
    climateZone: 'Subtropische Zone (Südhalbkugel)',
    avgTemp: '18,3 °C',
    annualRain: '1.210 mm',
    statLabel: 'Halbkugel',
    statValue: 'Süd & Ost (34° S)',
    whatHappensHere:
      'Auf der Südhalbkugel stehen die Jahreszeiten genau auf dem Kopf! Wenn Kinder in Deutschland im Dezember Schlitten fahren, feiern Familien in Sydney Weihnachten am Strand bei 26 °C. Im Juli dagegen ist hier der kühlste Monat!',
    keyFacts: [
      'Im Klimadiagramm der Südhalbkugel hängt die rote Temperaturkurve im Juli nach UNTEN!',
      'Koordinaten: 34° S / 151° O (Süd- und Osthalbkugel)',
      'Wichtiger Pazifik-Hafen an der Ostküste Australiens'
    ],
    searchClue: 'Dreh den Globus ganz nach Südosten (34° S / 151° O): Hier wird Weihnachten mitten im Sommer gefeiert!',
    miniQuestion: 'Woran erkennt man ein Klimadiagramm der Südhalbkugel (wie Sydney) sofort?',
    miniOptions: [
      'Die Temperaturkurve hat ihr Tief im Juni/Juli und ihr Hoch im Dezember/Januar',
      'Es gibt keine Monate',
      'Der Niederschlag ist rot gezeichnet',
      'Die Temperatur ist immer unter 0 °C'
    ],
    miniCorrect: 0,
    miniExplanation: 'Weil auf der Südhalbkugel im Juni/Juli Winter herrscht, bildet die Temperaturkurve dort eine nach unten gewölbte Mulde!',
    linkedTopicId: 'klima'
  }
];
