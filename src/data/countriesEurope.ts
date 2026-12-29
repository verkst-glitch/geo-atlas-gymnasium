export type Continent =
  | 'Europa'
  | 'Asien'
  | 'Afrika'
  | 'Nordamerika'
  | 'Südamerika'
  | 'Ozeanien';

export interface CountryEntry {
  id: string;
  name: string;
  capital: string;
  continent: Continent;
  lat: number;
  lon: number;
  climateZone: string;
  capitalFact: string;
  historyFact: string;
}

export const CONTINENT_COLORS: Record<Continent, string> = {
  Europa: '#f59e0b',
  Asien: '#ef4444',
  Afrika: '#22c55e',
  Nordamerika: '#8b5cf6',
  Südamerika: '#14b8a6',
  Ozeanien: '#38bdf8'
};

// All 45 sovereign European states (including transcontinental states primarily grouped with Europe + Vatican)
export const COUNTRIES_EUROPE: CountryEntry[] = [
  {
    id: 'al', name: 'Albanien', capital: 'Tirana', continent: 'Europa', lat: 41.33, lon: 19.82, climateZone: 'Subtropisch (Mittelmeer)',
    capitalFact: 'Tirana ist berühmt für seine knallbunt bemalten Häuserfassaden und den riesigen Skanderbeg-Platz im Zentrum.',
    historyFact: '1614 gründete der osmanische Feldherr Sulejman Pascha die Stadt; 1920 wurde Tirana zur Hauptstadt Albaniens erklärt.'
  },
  {
    id: 'ad', name: 'Andorra', capital: 'Andorra la Vella', continent: 'Europa', lat: 42.51, lon: 1.52, climateZone: 'Hochgebirgsklima (Pyrenäen)',
    capitalFact: 'Mit 1.023 Metern über dem Meeresspiegel ist Andorra la Vella die höchstgelegene Hauptstadt Europas!',
    historyFact: 'Seit einem mittelalterlichen Vertrag von 1278 teilen sich der Bischof von Urgell und das französische Staatsoberhaupt die Regentschaft.'
  },
  {
    id: 'by', name: 'Belarus', capital: 'Minsk', continent: 'Europa', lat: 53.9, lon: 27.57, climateZone: 'Gemäßigt-kontinental',
    capitalFact: 'Minsk besitzt extrem breite Prachtboulevards und eine futuristische Nationalbibliothek in Form eines riesigen Diamanten.',
    historyFact: 'Erstmals 1067 in der Nestorchronik erwähnt, wurde Minsk im Zweiten Weltkrieg fast völlig zerstört und ab 1945 neu aufgebaut.'
  },
  {
    id: 'be', name: 'Belgien', capital: 'Brüssel', continent: 'Europa', lat: 50.85, lon: 4.35, climateZone: 'Gemäßigt (Seeklima)',
    capitalFact: 'Brüssel ist offiziell zweisprachig (Französisch & Niederländisch), Sitz der EU-Institutionen und berühmt für das 102 m hohe Atomium.',
    historyFact: 'Das Atomium entstand 1958 für die Weltausstellung; der vergoldete Grand-Place stammt nach einer Belagerung von 1695.'
  },
  {
    id: 'ba', name: 'Bosnien und Herzegowina', capital: 'Sarajevo', continent: 'Europa', lat: 43.86, lon: 18.41, climateZone: 'Gemäßigt-kontinental',
    capitalFact: 'In Sarajevos Altstadt Baščaršija stehen Moscheen, katholische und orthodoxe Kirchen sowie eine Synagoge nur wenige Gehminuten voneinander entfernt.',
    historyFact: '1914 fand an der Lateinerbrücke das Attentat auf Erzherzog Franz Ferdinand statt – der Auslöser des Ersten Weltkriegs; 1984 richtete Sarajevo die Olympischen Winterspiele aus.'
  },
  {
    id: 'bg', name: 'Bulgarien', capital: 'Sofia', continent: 'Europa', lat: 42.7, lon: 23.32, climateZone: 'Gemäßigt-kontinental',
    capitalFact: 'Sofia liegt direkt am Fuß des über 2.200 m hohen Witoscha-Gebirges und besitzt mitten in der Stadt heiße Thermalquellen.',
    historyFact: 'Unter dem Namen Serdica war die Stadt schon vor über 2.000 Jahren eine wichtige Römerstadt und Lieblingsresidenz von Kaiser Konstantin.'
  },
  {
    id: 'dk', name: 'Dänemark', capital: 'Kopenhagen', continent: 'Europa', lat: 55.68, lon: 12.57, climateZone: 'Gemäßigt (Seeklima)',
    capitalFact: 'In Kopenhagen gibt es mehr Fahrräder als Einwohner, und im sauberen Hafenwasser darf man mitten in der Stadt schwimmen!',
    historyFact: '1167 ließ Bischof Absalon hier eine Burg bauen; das bunte Hafenviertel Nyhavn entstand 1673 als Handelskanal.'
  },
  {
    id: 'de', name: 'Deutschland', capital: 'Berlin', continent: 'Europa', lat: 52.52, lon: 13.4, climateZone: 'Gemäßigte Zone',
    capitalFact: 'Berlin hat mehr Brücken als Venedig (über 900!), ist gleichzeitig Stadt und Bundesland und besitzt die berühmte Museumsinsel.',
    historyFact: 'Nach der Teilung durch die Berliner Mauer (1961–1989) wurde das vereinte Berlin 1990 wieder Hauptstadt Deutschlands.'
  },
  {
    id: 'ee', name: 'Estland', capital: 'Tallinn', continent: 'Europa', lat: 59.44, lon: 24.75, climateZone: 'Gemäßigt (Ostseeklima)',
    capitalFact: 'Tallinns Altstadt zählt zu den besterhaltenen mittelalterlichen Hansestädten Europas – gleichzeitig ist Estland Vorreiter bei der Digitalisierung.',
    historyFact: '1219 gründeten dänische Kreuzfahrer die Burg auf dem Domberg; im Mittelalter blühte Tallinn (Reval) als reiche Hansestadt.'
  },
  {
    id: 'fi', name: 'Finnland', capital: 'Helsinki', continent: 'Europa', lat: 60.17, lon: 24.94, climateZone: 'Kühlgemäßigt / Boreal',
    capitalFact: 'Helsinki erstreckt sich über mehr als 300 Schären-Inseln in der Ostsee und bietet öffentliche Saunen direkt am Meer.',
    historyFact: '1550 vom schwedischen König Gustav Wasa gegründet, wurde Helsinki 1812 zur Hauptstadt Finnlands erhoben.'
  },
  {
    id: 'fr', name: 'Frankreich', capital: 'Paris', continent: 'Europa', lat: 48.86, lon: 2.35, climateZone: 'Gemäßigt (Seeklima)',
    capitalFact: 'Paris wird „Stadt des Lichts“ genannt – der Eiffelturm (330 m) und der Louvre an der Seine gehören zu den meistbesuchten Orten der Welt.',
    historyFact: 'Aus der keltischen Siedlung Lutetia auf der Seine-Insel entstanden, war Paris 1789 Schauplatz der Französischen Revolution.'
  },
  {
    id: 'gr', name: 'Griechenland', capital: 'Athen', continent: 'Europa', lat: 37.98, lon: 23.73, climateZone: 'Subtropisch (Mittelmeer)',
    capitalFact: 'Über dem modernen Athen thront die antike Akropolis mit dem Parthenon-Tempel aus weißem Marmor.',
    historyFact: 'Vor rund 2.500 Jahren entstand in Athen die erste Demokratie der Weltgeschichte; 1896 fanden hier die ersten Olympischen Spiele der Neuzeit statt.'
  },
  {
    id: 'ie', name: 'Irland', capital: 'Dublin', continent: 'Europa', lat: 53.35, lon: -6.26, climateZone: 'Gemäßigt (starkes Seeklima)',
    capitalFact: 'Dublin liegt an der Mündung des Flusses Liffey und beherbergt im Trinity College das weltberühmte mittelalterliche „Book of Kells“.',
    historyFact: 'Wikinger gründeten im 9. Jahrhundert den Handelsplatz „Dubh Linn“ („Schwarzer Teich“), aus dem die heutige Hauptstadt wuchs.'
  },
  {
    id: 'is', name: 'Island', capital: 'Reykjavík', continent: 'Europa', lat: 64.15, lon: -21.94, climateZone: 'Subpolar (Golfstrom)',
    capitalFact: 'Reykjavík ist die nördlichste Hauptstadt eines souveränen Staates – fast alle Häuser und sogar einige Bürgersteige werden mit Erdwärme beheizt!',
    historyFact: 'Der Wikinger Ingólfur Arnarson benannte den Ort um 874 wegen des Dampfes heißer Quellen „Rauchbucht“ (Reykjavík).'
  },
  {
    id: 'it', name: 'Italien', capital: 'Rom', continent: 'Europa', lat: 41.9, lon: 12.5, climateZone: 'Subtropisch (Mittelmeer)',
    capitalFact: 'Rom heißt „Ewige Stadt“ und umschließt mit dem Vatikan einen kompletten eigenen Staat mitten im Stadtgebiet!',
    historyFact: 'Der Sage nach 753 v. Chr. gegründet, war Rom jahrhundertelang Zentrum des Römischen Weltreichs (Kolosseum, Forum Romanum).'
  },
  {
    id: 'xk', name: 'Kosovo', capital: 'Pristina', continent: 'Europa', lat: 42.66, lon: 21.17, climateZone: 'Gemäßigt-kontinental',
    capitalFact: 'Pristina hat eine der jüngsten Bevölkerungen Europas und ist bekannt für die markante Nationalbibliothek mit 99 weißen Kuppeln.',
    historyFact: 'Im Mittelalter war die Region ein Handelszentrum auf dem Balkan; 2008 erklärte Kosovo in Pristina seine Unabhängigkeit.'
  },
  {
    id: 'hr', name: 'Kroatien', capital: 'Zagreb', continent: 'Europa', lat: 45.81, lon: 15.98, climateZone: 'Gemäßigt-kontinental',
    capitalFact: 'In Zagreb verbindet eine der kürzesten Standseilbahnen der Welt (nur 66 Meter!) die Unterstadt mit der historischen Oberstadt.',
    historyFact: 'Zagreb entstand 1850 durch den Zusammenschluss zweier mittelalterlicher Nachbarsiedlungen (Kaptol und Gradec).'
  },
  {
    id: 'lv', name: 'Lettland', capital: 'Riga', continent: 'Europa', lat: 56.95, lon: 24.11, climateZone: 'Gemäßigt (Ostseeklima)',
    capitalFact: 'Riga besitzt die größte Sammlung prachtvoller Jugendstil-Gebäude in ganz Europa und liegt an der Mündung der Düna.',
    historyFact: '1201 von Bischof Albert gegründet, war Riga jahrhundertelang eine bedeutende Handelsmetropole der Hanse.'
  },
  {
    id: 'li', name: 'Liechtenstein', capital: 'Vaduz', continent: 'Europa', lat: 47.14, lon: 9.52, climateZone: 'Gemäßigt (Alpenklima)',
    capitalFact: 'Vaduz hat nur rund 5.800 Einwohner, keinen eigenen Flughafen, aber ein malerisches Fürstenschloss hoch über dem Rheintal.',
    historyFact: 'Das Fürstentum entstand 1719 im Heiligen Römischen Reich; Schloss Vaduz stammt in seinen ältesten Teilen aus dem 12. Jahrhundert.'
  },
  {
    id: 'lt', name: 'Litauen', capital: 'Vilnius', continent: 'Europa', lat: 54.69, lon: 25.28, climateZone: 'Gemäßigt-kontinental',
    capitalFact: 'Vilnius hat eine riesige barocke Altstadt (UNESCO-Welterbe) und ein kreatives Künstlerviertel namens Užupis mit eigener spaßiger „Verfassung“.',
    historyFact: '1323 erstmals in Briefen von Großfürst Gediminas erwähnt, war Vilnius Hauptstadt des mächtigen Großfürstentums Litauen.'
  },
  {
    id: 'lu', name: 'Luxemburg', capital: 'Luxemburg', continent: 'Europa', lat: 49.61, lon: 6.13, climateZone: 'Gemäßigte Zone',
    capitalFact: 'In der Stadt Luxemburg (und im ganzen Land!) sind Busse, Straßenbahnen und Züge für alle Menschen komplett kostenlos!',
    historyFact: '963 erbaute Graf Siegfried die Burg Lucilinburhuc auf dem Bockfelsen; ihre riesigen unterirdischen Kasematten machten sie einst zum „Gibraltar des Nordens“.'
  },
  {
    id: 'mt', name: 'Malta', capital: 'Valletta', continent: 'Europa', lat: 35.9, lon: 14.51, climateZone: 'Subtropisch (Mittelmeer)',
    capitalFact: 'Valletta ist flächenmäßig die kleinste Hauptstadt der EU (nur 0,8 km²), zählt aber über 300 historische Denkmäler aus honigfarbenem Kalkstein!',
    historyFact: 'Nach der Großen Belagerung von 1565 ließ der Malteserorden ab 1566 diese schachbrettartig geplante Festungsstadt errichten.'
  },
  {
    id: 'md', name: 'Moldau', capital: 'Chișinău', continent: 'Europa', lat: 47.01, lon: 28.86, climateZone: 'Gemäßigt-kontinental',
    capitalFact: 'Chișinău gehört zu den grünsten Hauptstädten Europas mit riesigen Parks und liegt nahe den größten unterirdischen Weinkellern der Welt.',
    historyFact: 'Erstmals 1436 urkundlich erwähnt, entwickelte sich die Stadt im 19. Jahrhundert zu einem wichtigen Handelszentrum zwischen Pruth und Dnister.'
  },
  {
    id: 'mc', name: 'Monaco', capital: 'Monaco', continent: 'Europa', lat: 43.74, lon: 7.43, climateZone: 'Subtropisch (Mittelmeer)',
    capitalFact: 'Der Stadtstaat Monaco ist nur 2 km² groß, aber extrem dicht besiedelt – berühmt für das Ozeanographische Museum und die Formel-1-Strecke mitten durch die Straßen.',
    historyFact: 'Seit 1297 regiert die Fürstenfamilie Grimaldi fast ununterbrochen den Felsen von Monaco an der Côte d’Azur.'
  },
  {
    id: 'me', name: 'Montenegro', capital: 'Podgorica', continent: 'Europa', lat: 42.44, lon: 19.26, climateZone: 'Subtropisch / Mittelmeer',
    capitalFact: 'Durch Podgorica fließen gleich sechs Flüsse, und die berühmte Millennium-Brücke spannt sich über die tiefe Morača-Schlucht.',
    historyFact: 'Von 1946 bis 1992 hieß die Stadt Titograd; ihre Wurzeln reichen bis zur antiken römischen Stadt Doclea zurück.'
  },
  {
    id: 'nl', name: 'Niederlande', capital: 'Amsterdam', continent: 'Europa', lat: 52.37, lon: 4.9, climateZone: 'Gemäßigt (Seeklima)',
    capitalFact: 'Amsterdam ist von über 160 Grachten (Kanälen) durchzogen, steht auf Millionen Holzpfählen und liegt teilweise unter dem Meeresspiegel!',
    historyFact: 'Im „Goldenen Zeitalter“ des 17. Jahrhunderts wurde der halbkreisförmige Grachtengürtel angelegt, als Amsterdam Europas reichster Seehafen war.'
  },
  {
    id: 'mk', name: 'Nordmazedonien', capital: 'Skopje', continent: 'Europa', lat: 42.0, lon: 21.43, climateZone: 'Gemäßigt-kontinental',
    capitalFact: 'In Skopje verbindet die osmanische Steinbrücke aus dem 15. Jahrhundert den modernen Hauptplatz mit dem historischen Basarviertel.',
    historyFact: '1910 wurde hier Friedensnobelpreisträgerin Mutter Teresa geboren; nach einem schweren Erdbeben 1963 wurde die Stadt international wiederaufgebaut.'
  },
  {
    id: 'no', name: 'Norwegen', capital: 'Oslo', continent: 'Europa', lat: 59.91, lon: 10.75, climateZone: 'Gemäßigt / Küstenklima',
    capitalFact: 'Oslo liegt am Ende des 100 km langen Oslofjords – über das weiße Marmordach des Opernhauses darf jeder bis ganz nach oben spazieren!',
    historyFact: 'Um 1048 von König Harald Hardråde gegründet, hieß die Stadt nach einem Brand 1624 dreihundert Jahre lang Christiania; hier wird jedes Jahr der Friedensnobelpreis verliehen.'
  },
  {
    id: 'at', name: 'Österreich', capital: 'Wien', continent: 'Europa', lat: 48.21, lon: 16.37, climateZone: 'Gemäßigt (Übergangsklima)',
    capitalFact: 'Wien liegt an der Donau, gilt als Welthauptstadt der klassischen Musik und hat sogar eigene Weinberge direkt innerhalb der Stadtgrenzen!',
    historyFact: 'Als Residenz der Habsburger (Schloss Schönbrunn, Hofburg) wirkten hier Mozart, Beethoven und Haydn; 1814/15 ordnete der Wiener Kongress Europa neu.'
  },
  {
    id: 'pl', name: 'Polen', capital: 'Warschau', continent: 'Europa', lat: 52.23, lon: 21.01, climateZone: 'Gemäßigt-kontinental',
    capitalFact: 'Warschau liegt an der Weichsel und vereint moderne Wolkenkratzer mit einer farbenfrohen historischen Altstadt.',
    historyFact: 'Nachdem Warschau im Zweiten Weltkrieg zu über 85 % zerstört wurde, bauten die Polen die Altstadt nach alten Gemälden originalgetreu wieder auf (UNESCO-Welterbe).'
  },
  {
    id: 'pt', name: 'Portugal', capital: 'Lissabon', continent: 'Europa', lat: 38.72, lon: -9.14, climateZone: 'Subtropisch (Atlantik)',
    capitalFact: 'Lissabon ist auf sieben steilen Hügeln am Fluss Tejo erbaut – historische gelbe Straßenbahnen klettern dort durch winzige Gassen.',
    historyFact: 'Im 15./16. Jahrhundert starteten hier berühmte Entdecker wie Vasco da Gama; nach dem großen Erdbeben von 1755 entstand die erste erdbebensichere Innenstadt Europas.'
  },
  {
    id: 'ro', name: 'Rumänien', capital: 'Bukarest', continent: 'Europa', lat: 44.43, lon: 26.1, climateZone: 'Gemäßigt-kontinental',
    capitalFact: 'In Bukarest steht der Parlamentspalast – eines der größten und schwersten Verwaltungsgebäude der gesamten Erde!',
    historyFact: '1459 erstmals in einer Urkunde von Fürst Vlad III. erwähnt, wurde Bukarest im 19. Jahrhundert wegen seiner Boulevards „Klein-Paris“ genannt.'
  },
  {
    id: 'ru', name: 'Russland', capital: 'Moskau', continent: 'Europa', lat: 55.76, lon: 37.62, climateZone: 'Gemäßigt (starkes Landklima)',
    capitalFact: 'Moskau ist die bevölkerungsreichste Stadt Europas (über 13 Mio. Einwohner) und bekannt für den Kreml, die bunte Basilius-Kathedrale und palastartige Metro-Stationen.',
    historyFact: '1147 erstmals in einer Chronik genannt, wuchs Moskau rund um die hölzerne und später steinerne Festung (Kreml) am Fluss Moskwa.'
  },
  {
    id: 'sm', name: 'San Marino', capital: 'San Marino', continent: 'Europa', lat: 43.94, lon: 12.45, climateZone: 'Subtropisch / Bergklima',
    capitalFact: 'Die mittelalterliche Hauptstadt klebt spektakulär mit drei Burgtürmen auf dem 739 m hohen Kalksteinberg Monte Titano – komplett umgeben von Italien!',
    historyFact: 'San Marino gilt als älteste bestehende Republik der Welt – der Legende nach bereits im Jahr 301 vom Steinmetz Marinus gegründet.'
  },
  {
    id: 'se', name: 'Schweden', capital: 'Stockholm', continent: 'Europa', lat: 59.33, lon: 18.07, climateZone: 'Kühlgemäßigt',
    capitalFact: 'Stockholm liegt auf 14 Inseln zwischen Mälarsee und Ostsee, verbunden durch 57 Brücken, und beherbergt das originale Kriegsschiff „Vasa“ von 1628.',
    historyFact: 'Um 1252 von Birger Jarl gegründet, ist Stockholm seit 1901 der Ort der feierlichen Nobelpreis-Verleihung.'
  },
  {
    id: 'ch', name: 'Schweiz', capital: 'Bern', continent: 'Europa', lat: 46.95, lon: 7.45, climateZone: 'Gemäßigt (Alpenvorland)',
    capitalFact: 'Die Altstadt von Bern liegt malerisch in einer engen Flussschleife der türkisfarbenen Aare – im Sommer lassen sich dort hunderte Menschen im Fluss treiben!',
    historyFact: '1191 von Herzog Berchtold V. von Zähringen gegründet; 1905 entwickelte Albert Einstein in Bern seine berühmte Relativitätstheorie.'
  },
  {
    id: 'rs', name: 'Serbien', capital: 'Belgrad', continent: 'Europa', lat: 44.79, lon: 20.45, climateZone: 'Gemäßigt-kontinental',
    capitalFact: 'Belgrad bedeutet „Weiße Stadt“ und liegt genau dort, wo der große Fluss Save in die Donau mündet.',
    historyFact: 'Mit über 7.000 Jahren Siedlungsgeschichte zählt Belgrad zu den ältesten Städten Europas – ihre Festung Kalemegdan wurde über 40-mal zerstört und neu aufgebaut.'
  },
  {
    id: 'sk', name: 'Slowakei', capital: 'Bratislava', continent: 'Europa', lat: 48.15, lon: 17.11, climateZone: 'Gemäßigt-kontinental',
    capitalFact: 'Bratislava ist die einzige Hauptstadt der Welt, die direkt an zwei andere Staaten grenzt (Österreich und Ungarn) – Wien liegt nur 60 km entfernt!',
    historyFact: 'Von 1536 bis 1783 war die Stadt (damals Pressburg) die offizielle Krönungsstadt der ungarischen Könige.'
  },
  {
    id: 'si', name: 'Slowenien', capital: 'Ljubljana', continent: 'Europa', lat: 46.06, lon: 14.51, climateZone: 'Gemäßigt (Übergangsklima)',
    capitalFact: 'Ljubljanas autofreie Altstadt am Fluss Ljubljanica ist bekannt für die Drachenbrücke – der grüne Drache ist das Wappentier der Stadt!',
    historyFact: 'An derselben Stelle gründeten die Römer bereits um 14 n. Chr. die befestigte Kolonie Emona.'
  },
  {
    id: 'es', name: 'Spanien', capital: 'Madrid', continent: 'Europa', lat: 40.42, lon: -3.7, climateZone: 'Subtropisch-kontinental',
    capitalFact: 'Madrid liegt auf einer 650 m hohen Hochebene genau im Zentrum Spaniens und besitzt mit dem Prado eines der bedeutendsten Kunstmuseen der Welt.',
    historyFact: '1561 machte König Philipp II. das damals noch kleine Madrid wegen seiner zentralen Lage zur Hauptstadt des spanischen Weltreichs.'
  },
  {
    id: 'cz', name: 'Tschechien', capital: 'Prag', continent: 'Europa', lat: 50.08, lon: 14.44, climateZone: 'Gemäßigt-kontinental',
    capitalFact: 'Prag heißt „Stadt der hundert Türme“, liegt an der Moldau und hat mit der Prager Burg das größte geschlossene Burgareal der Welt!',
    historyFact: 'Unter Kaiser Karl IV. entstand 1348 die erste Universität Mitteleuropas und ab 1357 die weltberühmte Karlsbrücke.'
  },
  {
    id: 'ua', name: 'Ukraine', capital: 'Kiew', continent: 'Europa', lat: 50.45, lon: 30.52, climateZone: 'Gemäßigt-kontinental',
    capitalFact: 'Kiew erstreckt sich auf grünen Hügeln am mächtigen Fluss Dnipro und glänzt mit goldenen Kuppeln wie der Sophienkathedrale.',
    historyFact: 'Schon im 9. Jahrhundert war Kiew das kulturelle und politische Zentrum der Kiewer Rus, eines der größten mittelalterlichen Reiche Europas.'
  },
  {
    id: 'hu', name: 'Ungarn', capital: 'Budapest', continent: 'Europa', lat: 47.5, lon: 19.04, climateZone: 'Gemäßigt-kontinental',
    capitalFact: 'Budapest besitzt über 120 natürliche heiße Thermalquellen und prachtvolle historische Badehäuser direkt an der Donau.',
    historyFact: 'Die Stadt entstand 1873 durch die Vereinigung des hügeligen Buda und des flachen Pest; 1896 fuhr hier die erste U-Bahn Kontinentaleuropas.'
  },
  {
    id: 'va', name: 'Vatikanstadt', capital: 'Vatikanstadt', continent: 'Europa', lat: 41.9029, lon: 12.4534, climateZone: 'Subtropisch (Mittelmeer)',
    capitalFact: 'Mit nur 0,44 km² und rund 800 Einwohnern ist Vatikanstadt der kleinste Staat der Welt – mit dem gigantischen Petersdom und der Sixtinischen Kapelle!',
    historyFact: '1929 entstand der unabhängige Staat durch die Lateranverträge; seit 1506 beschützt die bunt gekleidete Päpstliche Schweizergarde den Papst.'
  },
  {
    id: 'gb', name: 'Vereinigtes Königreich', capital: 'London', continent: 'Europa', lat: 51.51, lon: -0.13, climateZone: 'Gemäßigt (Seeklima)',
    capitalFact: 'Durch London-Greenwich verläuft der 0°-Nullmeridian der Erde – und die rote Doppeldecker-Flotte sowie die Themse prägen das Stadtbild.',
    historyFact: 'Um 43 n. Chr. von den Römern als „Londinium“ gegründet; 1863 eröffnete hier die allererste U-Bahn der Welt (London Underground).'
  }
];
