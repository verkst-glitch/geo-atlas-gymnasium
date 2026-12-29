import { CountryEntry } from './countriesEurope';

// All 23 North & Central American/Caribbean + 12 South American + 14 Oceanian sovereign states = 49 states
// Total across all 4 files: 45 + 49 + 54 + 49 = 197 (all 193 UN members + Vatican + Palestine + Kosovo + Taiwan? Wait: 45 incl Kosovo + Vatican, 49 Asia incl Palestine, 54 Africa, 49 Americas+Oceania -> 196 sovereign states! Complete!)
export const COUNTRIES_AMERICAS_OCEANIA: CountryEntry[] = [
  // --- NORD- & MITTELAMERIKA + KARIBIK (23) ---
  {
    id: 'ag', name: 'Antigua und Barbuda', capital: 'Saint John’s', continent: 'Nordamerika', lat: 17.12, lon: -61.85, climateZone: 'Tropisches Inselklima',
    capitalFact: 'Auf der Karibikinsel Antigua gibt es angeblich 365 Strände – einen für jeden Tag des Jahres! Saint John’s leuchtet mit bunten Holzhäusern am Hafen.',
    historyFact: '1632 von britischen Siedlern gegründet, war die Insel im 18. Jahrhundert ein wichtiger Flottenstützpunkt von Admiral Nelson.'
  },
  {
    id: 'bs', name: 'Bahamas', capital: 'Nassau', continent: 'Nordamerika', lat: 25.05, lon: -77.35, climateZone: 'Tropisches Inselklima',
    capitalFact: 'Nassau auf der Insel New Providence ist umgeben von flachem, kristallklarem türkisfarbenem Korallenmeer und pastellfarbenen Kolonialhäusern.',
    historyFact: 'Um 1700 war Nassau eine berüchtigte „Piratenrepublik“, in der sogar der legendäre Pirat Blackbeard verkehrte!'
  },
  {
    id: 'bb', name: 'Barbados', capital: 'Bridgetown', continent: 'Nordamerika', lat: 13.1, lon: -59.61, climateZone: 'Tropisches Inselklima',
    capitalFact: 'Bridgetown liegt an einer sonnigen Korallenbucht und bewahrt das drittälteste Parlament des gesamten Commonwealth (seit 1639!).',
    historyFact: '1628 von englischen Siedlern gegründet, wurde Bridgetown nach einer alten hölzernen Indianerbrücke über den Fluss benannt.'
  },
  {
    id: 'bz', name: 'Belize', capital: 'Belmopan', continent: 'Nordamerika', lat: 17.25, lon: -88.77, climateZone: 'Tropisches Monsunklima',
    capitalFact: 'Belmopan ist eine der kleinsten Hauptstädte Amerikas (ca. 25.000 Einwohner) – mitten im tropischen Grün und nahe dem zweitgrößten Korallenriff der Erde!',
    historyFact: 'Nachdem ein verheerender Hurrikan 1961 die Küstenstadt Belize City zerstört hatte, baute das Land 1970 Belmopan sicher im Landesinneren neu.'
  },
  {
    id: 'cr', name: 'Costa Rica', capital: 'San José', continent: 'Nordamerika', lat: 9.93, lon: -84.09, climateZone: 'Tropisches Hochlandklima',
    capitalFact: 'San José liegt im fruchtbaren Zentraltal auf 1.170 m Höhe umgeben von aktiven Vulkanen – Costa Rica hat keine Armee und erzeugt fast 100 % Ökostrom!',
    historyFact: '1737 als kleine Kirchensiedlung gegründet, wuchs San José im 19. Jahrhundert durch den weltberühmten Kaffeeanbau rasant.'
  },
  {
    id: 'dm', name: 'Dominica', capital: 'Roseau', continent: 'Nordamerika', lat: 15.3, lon: -61.39, climateZone: 'Tropischer Regenwald',
    capitalFact: 'Dominica heißt „Naturinsel der Karibik“: Nahe der Hauptstadt Roseau liegt der zweitgrößte kochende Vulkansee der Erde (Boiling Lake)!',
    historyFact: 'Auf dem ehemaligen Siedlungsplatz der indigenen Kalinago errichteten französische Siedler im 17. Jahrhundert die Küstenstadt Roseau.'
  },
  {
    id: 'do', name: 'Dominikanische Republik', capital: 'Santo Domingo', continent: 'Nordamerika', lat: 18.49, lon: -69.93, climateZone: 'Tropisches Inselklima',
    capitalFact: 'In der Altstadt von Santo Domingo stehen die älteste Kathedrale, das älteste Krankenhaus und die älteste Universität (1538) ganz Amerikas!',
    historyFact: '1496 von Bartholomäus Kolumbus (dem Bruder von Christoph Kolumbus) gegründet, ist sie die älteste durchgehend bewohnte europäische Stadt Amerikas.'
  },
  {
    id: 'sv', name: 'El Salvador', capital: 'San Salvador', continent: 'Nordamerika', lat: 13.69, lon: -89.22, climateZone: 'Tropisches Savannenklima',
    capitalFact: 'San Salvador liegt direkt am Fuß des mächtigen Schichtvulkans San Salvador – El Salvador wird auch „Land der Vulkane“ genannt!',
    historyFact: '1525 von spanischen Eroberern gegründet, wurde die Stadt wegen schwerer Erdbeben im Laufe der Jahrhunderte mehrfach wieder aufgebaut.'
  },
  {
    id: 'gd', name: 'Grenada', capital: 'St. George’s', continent: 'Nordamerika', lat: 12.06, lon: -61.75, climateZone: 'Tropisches Inselklima',
    capitalFact: 'St. George’s schmiegt sich hufeisenförmig um einen ehemaligen Vulkankrater-Hafen und duftet nach Muskatnuss („Gewürzinsel“)!',
    historyFact: '1650 von den Franzosen gegründet, schützen die alten Forts George und Frederick noch heute die malerische Bucht.'
  },
  {
    id: 'gt', name: 'Guatemala', capital: 'Guatemala-Stadt', continent: 'Nordamerika', lat: 14.63, lon: -90.51, climateZone: 'Tropisches Hochlandklima',
    capitalFact: 'Auf 1.500 m Höhe gelegen, herrscht in Guatemala-Stadt das ganze Jahr über „ewiger Frühling“ – umringt von gleich mehreren rauchenden Vulkanen!',
    historyFact: 'Erst 1776 neu gegründet, nachdem ein schweres Erdbeben die prachtvolle alte Hauptstadt Antigua zerstört hatte.'
  },
  {
    id: 'ht', name: 'Haiti', capital: 'Port-au-Prince', continent: 'Nordamerika', lat: 18.59, lon: -72.31, climateZone: 'Tropisches Savannenklima',
    capitalFact: 'Port-au-Prince liegt an einer weiten karibischen Bucht mit steil aufsteigenden grünen Berghängen im Hintergrund.',
    historyFact: '1749 gegründet, wurde Port-au-Prince 1804 Hauptstadt von Haiti – der allerersten freien schwarzen Republik der Weltgeschichte!'
  },
  {
    id: 'hn', name: 'Honduras', capital: 'Tegucigalpa', continent: 'Nordamerika', lat: 14.07, lon: -87.19, climateZone: 'Tropisches Hochlandklima',
    capitalFact: 'Tegucigalpa liegt fast 1.000 m hoch in einem engen Bergkessel – ihr Name bedeutet in der indigenen Sprache wahrscheinlich „Silberberg“.',
    historyFact: '1578 als reiche Silber- und Goldminen-Siedlung gegründet, wurde sie 1880 offizielle Hauptstadt von Honduras.'
  },
  {
    id: 'jm', name: 'Jamaika', capital: 'Kingston', continent: 'Nordamerika', lat: 18.0, lon: -76.79, climateZone: 'Tropisches Savannenklima',
    capitalFact: 'Kingston liegt zwischen dem riesigen Naturhafen und den Blue Mountains (berühmt für Kaffee!) – und ist der Geburtsort der Reggae-Musik (Bob Marley Museum).',
    historyFact: '1692 entstand Kingston, nachdem ein schweres Erdbeben die nahe gelegene legendäre Piratenstadt Port Royal teilweise im Meer versenkte!'
  },
  {
    id: 'ca', name: 'Kanada', capital: 'Ottawa', continent: 'Nordamerika', lat: 45.42, lon: -75.7, climateZone: 'Gemäßigt (kalte Winter)',
    capitalFact: 'Im Winter gefriert der 7,8 km lange Rideau-Kanal mitten in Ottawa zur größten natürlichen Schlittschuhbahn der Welt – viele fahren auf Kufen zur Schule!',
    historyFact: '1857 wählte Königin Victoria das damals beschauliche Ottawa bewusst als Hauptstadt genau zwischen dem englisch- und französischsprachigen Teil Kanadas.'
  },
  {
    id: 'cu', name: 'Kuba', capital: 'Havanna', continent: 'Nordamerika', lat: 23.11, lon: -82.37, climateZone: 'Tropisches Savannenklima',
    capitalFact: 'Durch Havanna rollen tausende bunt lackierte amerikanische Oldtimer aus den 1950er Jahren entlang der 8 km langen Ufermauer Malecón!',
    historyFact: '1519 gegründet, war Havannas stark befestigter Hafen jahrhundertelang der Sammelpunkt der spanischen Schatzflotten auf dem Weg nach Europa.'
  },
  {
    id: 'mx', name: 'Mexiko', capital: 'Mexiko-Stadt', continent: 'Nordamerika', lat: 19.43, lon: -99.13, climateZone: 'Subtropisches Hochland',
    capitalFact: 'Über 22 Millionen Menschen leben im Hochtal von Mexiko-Stadt auf 2.240 m Höhe – direkt neben den über 5.000 m hohen Vulkanen Popocatépetl und Iztaccíhuatl!',
    historyFact: 'Die Stadt steht direkt auf den Ruinen von Tenochtitlán, der gewaltigen Insel-Hauptstadt der Azteken, die 1325 mitten in einem See erbaut wurde!'
  },
  {
    id: 'ni', name: 'Nicaragua', capital: 'Managua', continent: 'Nordamerika', lat: 12.11, lon: -86.24, climateZone: 'Tropisches Savannenklima',
    capitalFact: 'Managua liegt am Südufer des riesigen Managuasees – und im Landesinneren besitzt der Nicaraguasee sogar seltene Süßwasser-Haie und zwei Vulkane!',
    historyFact: '1852 wählte man das dazwischen liegende Managua als Kompromiss-Hauptstadt, um den langen Streit zwischen den Rivalenstädten León und Granada zu beenden.'
  },
  {
    id: 'pa', name: 'Panama', capital: 'Panama-Stadt', continent: 'Nordamerika', lat: 8.98, lon: -79.52, climateZone: 'Tropisches Monsunklima',
    capitalFact: 'Direkt neben der funkelnden Wolkenkratzer-Skyline von Panama-Stadt fahren riesige Containerschiffe durch den berühmten Panamakanal vom Pazifik zum Atlantik!',
    historyFact: '1519 als erste europäische Stadt an der Pazifikküste Amerikas gegründet; 1914 veränderte die Eröffnung des Panamakanals die gesamte Weltschifffahrt.'
  },
  {
    id: 'kn', name: 'St. Kitts und Nevis', capital: 'Basseterre', continent: 'Nordamerika', lat: 17.3, lon: -62.72, climateZone: 'Tropisches Inselklima',
    capitalFact: 'Basseterre ist Hauptstadt des kleinsten souveränen Staates ganz Amerikas – umgeben von grünen Vulkanhängen und türkisblauem Meer.',
    historyFact: '1627 von den Franzosen gegründet, gilt St. Kitts als älteste europäische Inselkolonie in der Karibik.'
  },
  {
    id: 'lc', name: 'St. Lucia', capital: 'Castries', continent: 'Nordamerika', lat: 14.01, lon: -60.99, climateZone: 'Tropisches Inselklima',
    capitalFact: 'Auf der tropischen Vulkaninsel St. Lucia ragen zwei weltberühmte grüne Vulkankegel (die Pitons) steil aus dem Meer – und Castries bietet einen geschützten Naturhafen.',
    historyFact: 'Weil die Insel strategisch so wertvoll war, wechselte sie im 17./18. Jahrhundert insgesamt 14-mal zwischen Frankreich und Großbritannien!'
  },
  {
    id: 'vc', name: 'St. Vincent und die Grenadinen', capital: 'Kingstown', continent: 'Nordamerika', lat: 13.16, lon: -61.23, climateZone: 'Tropisches Inselklima',
    capitalFact: 'Kingstown heißt „Stadt der Bögen“ wegen seiner alten Steinarkaden und besitzt einen der ältesten Botanischen Gärten Amerikas (seit 1765!).',
    historyFact: '1793 brachte der berühmte Kapitän Bligh (bekannt von der „Meuterei auf der Bounty“) hier die ersten Brotfruchtbäume in die Karibik!'
  },
  {
    id: 'tt', name: 'Trinidad und Tobago', capital: 'Port of Spain', continent: 'Nordamerika', lat: 10.66, lon: -61.51, climateZone: 'Tropisches Monsunklima',
    capitalFact: 'Port of Spain ist berühmt für einen der größten Karnevals der Welt und als Erfinderort der fröhlichen Steelpan-Musikinstrumente (aus Ölfässern)!',
    historyFact: '1757 machten die Spanier die Hafenstadt zur Hauptstadt Trinidads; ganz in der Nähe liegt der größte natürliche Asphaltsee der Erde (Pitch Lake).'
  },
  {
    id: 'us', name: 'USA (Vereinigte Staaten)', capital: 'Washington, D.C.', continent: 'Nordamerika', lat: 38.91, lon: -77.04, climateZone: 'Gemäßigt-feucht',
    capitalFact: 'Washington, D.C. gehört zu keinem der 50 US-Bundesstaaten! Hier stehen das Weiße Haus, das Kapitol und die kostenlosen Smithsonian-Museen (mit der Apollo-11-Kapsel!).',
    historyFact: '1790 neu als Planstadt am Potomac-Fluss gegründet und nach dem ersten US-Präsidenten George Washington benannt.'
  },

  // --- SÜDAMERIKA (12) ---
  {
    id: 'ar', name: 'Argentinien', capital: 'Buenos Aires', continent: 'Südamerika', lat: -34.6, lon: -58.38, climateZone: 'Subtropisch-feucht (Südhalbkugel)',
    capitalFact: 'Buenos Aires liegt an der riesigen Mündung des Río de la Plata, hat mit der Avenida 9 de Julio eine der breitesten Straßen der Welt und ist die Heimat des Tangos!',
    historyFact: '1536 und endgültig 1580 von spanischen Siedlern gegründet, wuchs die Stadt um 1900 durch Millionen europäische Einwanderer zum „Paris Südamerikas“.'
  },
  {
    id: 'bo', name: 'Bolivien', capital: 'Sucre (Regierungssitz: La Paz)', continent: 'Südamerika', lat: -19.03, lon: -65.26, climateZone: 'Hochgebirgsklima (Anden)',
    capitalFact: 'Sucre ist die schneeweiße Verfassungs-Hauptstadt auf 2.800 m – während der Regierungssitz La Paz auf über 3.600 m der höchste Regierungssitz der Erde ist (mit Seilbahnen statt U-Bahn)!',
    historyFact: '1825 wurde in Sucre die Unabhängigkeit Boliviens ausgerufen; ganz in der Nähe entdeckte man tausende echte Dinosaurier-Fußspuren an einer steilen Felswand!'
  },
  {
    id: 'br', name: 'Brasilien', capital: 'Brasília', continent: 'Südamerika', lat: -15.79, lon: -47.88, climateZone: 'Tropisches Savannenklima',
    capitalFact: 'Schaut man aus dem Flugzeug auf Brasília, hat die gesamte Stadt den Grundriss eines riesigen Flugzeugs – entworfen von Star-Architekt Oscar Niemeyer!',
    historyFact: 'Um das riesige Landesinnere zu erschließen, wurde Brasília ab 1956 in nur 41 Monaten komplett neu erbaut und löste 1960 Rio de Janeiro als Hauptstadt ab.'
  },
  {
    id: 'cl', name: 'Chile', capital: 'Santiago de Chile', continent: 'Südamerika', lat: -33.45, lon: -70.67, climateZone: 'Subtropisch (Mittelmeerklima)',
    capitalFact: 'Hinter den gläsernen Hochhäusern von Santiago ragen unmittelbar die über 5.000 m hohen, schneebedeckten Gipfel der Anden in den Himmel!',
    historyFact: '1541 vom spanischen Eroberer Pedro de Valdivia am Fuß des Hügels Santa Lucía gegründet.'
  },
  {
    id: 'ec', name: 'Ecuador', capital: 'Quito', continent: 'Südamerika', lat: -0.18, lon: -78.47, climateZone: 'Tropisches Hochgebirgsklima',
    capitalFact: 'Quito liegt auf 2.850 m Höhe in den Anden nur 25 km südlich des Äquators – dort am Denkmal „Mitad del Mundo“ kann man mit je einem Fuß auf der Nord- und Südhalbkugel stehen!',
    historyFact: 'Auf einer alten Inka-Stadt erbaut, gehörte Quitos prächtige Altstadt 1978 zu den allerersten UNESCO-Welterbestätten der Erde.'
  },
  {
    id: 'gy', name: 'Guyana', capital: 'Georgetown', continent: 'Südamerika', lat: 6.8, lon: -58.16, climateZone: 'Tropischer Regenwald',
    capitalFact: 'Georgetown liegt teilweise unter dem Meeresspiegel, geschützt von einer langen Kaimauer, und besitzt mit der St.-George’s-Kathedrale eine der höchsten Holzkirchen der Welt!',
    historyFact: 'Im 18. Jahrhundert von den Niederländern mit Kanälen angelegt und später von den Briten nach König Georg III. benannt.'
  },
  {
    id: 'co', name: 'Kolumbien', capital: 'Bogotá', continent: 'Südamerika', lat: 4.71, lon: -74.07, climateZone: 'Tropisches Hochlandklima',
    capitalFact: 'Bogotá auf 2.640 m Höhe besitzt das weltberühmte Goldmuseum (mit über 55.000 präkolumbianischen Goldschätzen!) und jeden Sonntag 120 km autofreie Fahrradstraßen.',
    historyFact: '1538 auf dem Hochplateau des indigenen Muisca-Volkes gegründet, dessen goldene Rituale die Legende vom Goldland „El Dorado“ schufen!'
  },
  {
    id: 'py', name: 'Paraguay', capital: 'Asunción', continent: 'Südamerika', lat: -25.26, lon: -57.58, climateZone: 'Subtropisch-feucht',
    capitalFact: 'Asunción liegt am großen Paraguay-Fluss und ist eine der grünsten Städte Südamerikas – hier trinken fast alle eiskalten Kräutertee (Tereré) gegen die Hitze.',
    historyFact: '1537 gegründet, gilt Asunción als „Mutter der Städte“, weil von hier aus Expeditionen sogar Buenos Aires neu gründeten.'
  },
  {
    id: 'pe', name: 'Peru', capital: 'Lima', continent: 'Südamerika', lat: -12.05, lon: -77.04, climateZone: 'Kühles Küstenwüstenklima',
    capitalFact: 'Lima liegt auf hohen Steilklippen über dem Pazifik mitten in einer Küstenwüste – durch den kalten Humboldtstrom regnet es dort fast nie, aber oft hängt feiner Nebel über der Stadt!',
    historyFact: '1535 von Francisco Pizarro als „Stadt der Könige“ gegründet, war Lima fast 300 Jahre lang die mächtigste Metropole des spanischen Südamerika.'
  },
  {
    id: 'sr', name: 'Suriname', capital: 'Paramaribo', continent: 'Südamerika', lat: 5.85, lon: -55.2, climateZone: 'Tropischer Regenwald',
    capitalFact: 'In Paramaribo stehen weiße historische Holzhäuser direkt neben Palmen, einer Synagoge und einer Moschee Seite an Seite (UNESCO-Welterbe).',
    historyFact: '1667 tauschten die Niederländer das damalige Neu-Amsterdam (heute New York!) gegen das zuckerreiche Suriname mit den Briten!'
  },
  {
    id: 'uy', name: 'Uruguay', capital: 'Montevideo', continent: 'Südamerika', lat: -34.9, lon: -56.16, climateZone: 'Subtropisch-gemäßigt',
    capitalFact: 'Montevideo besitzt eine 22 km lange Strandpromenade („Rambla“) direkt am Río de la Plata und ist die südlichste Hauptstadt ganz Amerikas.',
    historyFact: '1930 fand im Estadio Centenario von Montevideo die allererste Fußball-Weltmeisterschaft der Geschichte statt – und Uruguay gewann sie!'
  },
  {
    id: 've', name: 'Venezuela', capital: 'Caracas', continent: 'Südamerika', lat: 10.48, lon: -66.9, climateZone: 'Tropisches Hochtalklima',
    capitalFact: 'Caracas liegt in einem grünen Bergtal nur durch den über 2.700 m hohen Küstenberg El Ávila vom Karibischen Meer getrennt.',
    historyFact: '1567 gegründet, wurde hier 1783 Simón Bolívar geboren – der berühmte Freiheitskämpfer, der weite Teile Südamerikas befreite.'
  },

  // --- OZEANIEN (14) ---
  {
    id: 'au', name: 'Australien', capital: 'Canberra', continent: 'Ozeanien', lat: -35.28, lon: 149.13, climateZone: 'Gemäßigt (Südhalbkugel)',
    capitalFact: 'Viele denken an Sydney oder Melbourne – doch Canberra ist Australiens Hauptstadt! Auf dem grasbewachsenen Dach des Parlamentsgebäudes darf jeder spazieren gehen.',
    historyFact: 'Weil sich Sydney und Melbourne nicht einigen konnten, wer Hauptstadt wird, plante man ab 1913 einfach genau dazwischen die neue Gartenstadt Canberra!'
  },
  {
    id: 'fj', name: 'Fidschi', capital: 'Suva', continent: 'Ozeanien', lat: -18.14, lon: 178.44, climateZone: 'Tropischer Regenwald',
    capitalFact: 'Suva liegt auf der größten Fidschi-Insel Viti Levu, umgeben von Korallenriffen und üppigen Regenwaldbergen mitten im Südpazifik.',
    historyFact: '1877 verlegten die Briten die Hauptstadt von der winzigen Insel Ovalau in den größeren Naturhafen von Suva.'
  },
  {
    id: 'ki', name: 'Kiribati', capital: 'South Tarawa', continent: 'Ozeanien', lat: 1.33, lon: 172.98, climateZone: 'Tropisches Inselklima',
    capitalFact: 'Kiribati ist das EINZIGE Land der Erde, das in allen vier Halbkugeln (Nord, Süd, Ost UND West!) liegt – und feiert dank der Datumsgrenze als erstes Land weltweit Silvester!',
    historyFact: 'Das schmale Korallenatoll Tarawa war im Zweiten Weltkrieg (1943) Schauplatz einer berühmten Pazifikschlacht; heute kämpft die flache Insel gegen den steigenden Meeresspiegel.'
  },
  {
    id: 'mh', name: 'Marshallinseln', capital: 'Majuro', continent: 'Ozeanien', lat: 7.09, lon: 171.38, climateZone: 'Tropisches Inselklima',
    capitalFact: 'Die Hauptstadt Majuro liegt auf einem hauchdünnen Ring aus 64 Koralleninselchen – an vielen Stellen sieht man links den Pazifik und rechts die Lagune gleichzeitig!',
    historyFact: 'Jahrhundertelang navigierten mikronesische Seefahrer hier mithilfe meisterhafter „Stabkarten“ aus Palmenrippen und Muscheln über den offenen Ozean!'
  },
  {
    id: 'fm', name: 'Mikronesien', capital: 'Palikir', continent: 'Ozeanien', lat: 6.92, lon: 158.16, climateZone: 'Tropischer Regenwald',
    capitalFact: 'Palikir liegt mitten im grünen Regenwald der Vulkaninsel Pohnpei – unweit der geheimnisvollen Ruinenstadt Nan Madol aus riesigen Basaltsäulen im Meer!',
    historyFact: '1989 löste das ruhige Palikir die ältere Küstenstadt Kolonia als neue Hauptstadt der Föderierten Staaten von Mikronesien ab.'
  },
  {
    id: 'nr', name: 'Nauru', capital: 'Yaren (Regierungssitz)', continent: 'Ozeanien', lat: -0.55, lon: 166.92, climateZone: 'Tropisches Inselklima',
    capitalFact: 'Nauru ist der kleinste Inselstaat der Welt (nur 21 km² – eine Straße rund um die ganze Insel ist nur 19 km lang!) und hat offiziell gar keine Hauptstadt, sondern den Regierungsbezirk Yaren.',
    historyFact: 'Im 20. Jahrhundert machte der Abbau von Vogel-Phosphat die winzige Pazifikinsel zeitweise zu einem der reichsten Länder pro Kopf.'
  },
  {
    id: 'nz', name: 'Neuseeland', capital: 'Wellington', continent: 'Ozeanien', lat: -41.29, lon: 174.78, climateZone: 'Gemäßigt (windiges Seeklima)',
    capitalFact: 'Wellington ist die SÜDLICHSTE Hauptstadt eines souveränen Staates der Erde und heißt wegen der frischen Meeresbrise an der Cookstraße „Windy Wellington“!',
    historyFact: '1865 löste das zentral zwischen Nord- und Südinsel gelegene Wellington das nördlichere Auckland als Hauptstadt Neuseelands ab.'
  },
  {
    id: 'pw', name: 'Palau', capital: 'Ngerulmud', continent: 'Ozeanien', lat: 7.5, lon: 134.62, climateZone: 'Tropischer Regenwald',
    capitalFact: 'Mit unter 400 Einwohnern ist Ngerulmud die kleinste Hauptstadt der Welt nach Einwohnerzahl – berühmt für sein weißes Kapitol mitten im tropischen Grün und den Quallen-See der Rock Islands!',
    historyFact: 'Erst 2006 zog die Regierung aus der Stadt Koror in den neu gebauten Regierungskomplex Ngerulmud um.'
  },
  {
    id: 'pg', name: 'Papua-Neuguinea', capital: 'Port Moresby', continent: 'Ozeanien', lat: -9.44, lon: 147.18, climateZone: 'Tropisches Savannenklima',
    capitalFact: 'Papua-Neuguinea ist der sprachenreichste Staat der Erde (über 800 Sprachen!), und Port Moresby ist nur per Flugzeug oder Schiff mit vielen Landesteilen verbunden.',
    historyFact: '1873 benannte der britische Kapitän John Moresby die Naturbucht nach seinem Vater; 1975 wurde sie Hauptstadt des unabhängigen Staates.'
  },
  {
    id: 'sb', name: 'Salomonen', capital: 'Honiara', continent: 'Ozeanien', lat: -9.43, lon: 159.95, climateZone: 'Tropischer Regenwald',
    capitalFact: 'Honiara liegt auf der tropischen Insel Guadalcanal – in den umliegenden Lagunen liegen kristallklare Korallenriffe und historische Schiffswracks.',
    historyFact: 'Erst nach dem Zweiten Weltkrieg (ab 1945) aus einem Versorgungsstützpunkt entstanden, ersetzte Honiara die zerstörte frühere Hauptstadt Tulagi.'
  },
  {
    id: 'ws', name: 'Samoa', capital: 'Apia', continent: 'Ozeanien', lat: -13.83, lon: -171.76, climateZone: 'Tropischer Regenwald',
    capitalFact: 'Apia liegt an einer grünen Vulkanbucht im Südpazifik – auf dem Berg Mount Vaea über der Stadt liegt das Grab des weltberühmten „Schatzinsel“-Autors Robert Louis Stevenson!',
    historyFact: 'Von 1900 bis 1914 war Apia die Hauptstadt der Kolonie Deutsch-Samoa; 1962 wurde Samoa der erste unabhängige Inselstaat Polynesiens.'
  },
  {
    id: 'to', name: 'Tonga', capital: 'Nukuʻalofa', continent: 'Ozeanien', lat: -21.14, lon: -175.2, climateZone: 'Tropisches Inselklima',
    capitalFact: 'In Nukuʻalofa steht der strahlend weiße hölzerne Königspalast direkt am Pazifik – Tonga ist das einzige polynesische Königreich, das nie formell kolonisiert wurde!',
    historyFact: 'Der Name bedeutet „Wohnstatt der Liebe“; seit 1875 ist Nukuʻalofa die offizielle Hauptstadt des über 1.000 Jahre alten Königreichs.'
  },
  {
    id: 'tv', name: 'Tuvalu', capital: 'Funafuti', continent: 'Ozeanien', lat: -8.52, lon: 179.2, climateZone: 'Tropisches Inselklima',
    capitalFact: 'Funafuti ist ein schmales Korallenatoll: Die Landebahn des kleinen Flughafens dient abends, wenn kein Flugzeug landet, einfach als Fußball- und Spielplatz der ganzen Stadt!',
    historyFact: '1978 wurde Tuvalu unabhängig – weil das Land nur wenige Meter über dem Meer liegt, gilt es weltweit als Symbol für den Klimaschutz.'
  },
  {
    id: 'vu', name: 'Vanuatu', capital: 'Port Vila', continent: 'Ozeanien', lat: -17.73, lon: 168.32, climateZone: 'Tropischer Regenwald',
    capitalFact: 'Port Vila liegt an einer blauen Lagune im Pazifik – und vor der Küste gibt es sogar das weltbekannte Unterwasser-Postamt, wo man beim Schnorcheln Postkarten einwirft!',
    historyFact: 'Bis 1980 wurde Vanuatu gemeinsam von Großbritannien UND Frankreich regiert – darum sprechen viele Menschen in Port Vila heute Englisch, Französisch und Bislama.'
  }
];
