import { Lang } from '../i18n/translations';
import { Continent } from './allCountries';

export interface MovieLocation {
  id: string;
  year: number; // strictly >= 2000
  imdb: number; // strictly >= 8.0
  continent: Continent;
  countryIsoId: string;
  lat: number;
  lon: number;
  focusZoom: number;
  title: Record<Lang, string>;
  locationName: Record<Lang, string>;
  director: string;
  plot: Record<Lang, string>;
  filmingHistory: Record<Lang, string>;
}

export const MOVIE_LOCATIONS: MovieLocation[] = [
  {
    id: 'lotr-fellowship',
    year: 2001,
    imdb: 8.9,
    continent: 'Ozeanien',
    countryIsoId: 'nz',
    lat: -37.8721,
    lon: 175.6829,
    focusZoom: 13.5,
    director: 'Peter Jackson',
    title: {
      de: 'Der Herr der Ringe: Die Gefährten',
      ru: 'Властелин колец: Братство кольца',
      en: 'The Lord of the Rings: The Fellowship of the Ring'
    },
    locationName: {
      de: 'Matamata (Hobbiton), Neuseeland',
      ru: 'Матамата (Хоббитон), Новая Зеландия',
      en: 'Matamata (Hobbiton), New Zealand'
    },
    plot: {
      de: 'Der junge Hobbit Frodo erbt einen mächtigen, gefährlichen Ring und macht sich mit acht Gefährten quer durch Mittelerde auf den Weg, um ihn im Feuer des Schicksalsbergs zu vernichten.',
      ru: 'Юный хоббит Фродо получает могущественное Кольцо Всевластья и вместе с восемью спутниками отправляется через всё Средиземье, чтобы уничтожить его в огне Роковой горы.',
      en: 'Young hobbit Frodo inherits a powerful Ring and journeys across Middle-earth with eight companions to destroy it in the fires of Mount Doom.'
    },
    filmingHistory: {
      de: 'Peter Jackson entdeckte die grüne Schaffarm der Familie Alexander aus dem Hubschrauber! Die neuseeländische Armee baute eine 1,5 km lange Zufahrtsstraße, und 39 Hobbithöhlen wurden direkt in die Hügel gegraben – später aus echtem Holz und Stein dauerhaft neu aufgebaut.',
      ru: 'Питер Джексон заметил зелёную овечью ферму семьи Александр с вертолёта! Армия Новой Зеландии проложила туда 1,5-километровую дорогу, а в холмах вырыли 39 нор хоббитов — позже их перестроили из настоящего дерева и камня как постоянный музей под открытым небом.',
      en: 'Peter Jackson spotted the lush Alexander sheep farm from a helicopter! The New Zealand Army built a 1.5 km road to the site, and 39 hobbit holes were dug right into the rolling hills — later rebuilt permanently out of real timber and stone.'
    }
  },
  {
    id: 'the-dark-knight',
    year: 2008,
    imdb: 9.0,
    continent: 'Nordamerika',
    countryIsoId: 'us',
    lat: 41.8807,
    lon: -87.6324,
    focusZoom: 15,
    director: 'Christopher Nolan',
    title: {
      de: 'The Dark Knight',
      ru: 'Тёмный рыцарь',
      en: 'The Dark Knight'
    },
    locationName: {
      de: 'LaSalle Street, Chicago, USA',
      ru: 'Ла-Саль-стрит, Чикаго, США',
      en: 'LaSalle Street, Chicago, USA'
    },
    plot: {
      de: 'Batman, Lieutenant Gordon und Staatsanwalt Harvey Dent versuchen Gotham City vom Verbrechen zu befreien, als der unberechenbare Joker die Stadt ins Chaos stürzt.',
      ru: 'Бэтмен, лейтенант Гордон и прокурор Харви Дент очищают Готэм от преступности, но их планам бросает вызов непредсказуемый и гениальный Джокер.',
      en: 'Batman, Lieutenant Gordon, and District Attorney Harvey Dent fight crime in Gotham City until the unpredictable Joker plunges the city into chaos.'
    },
    filmingHistory: {
      de: 'Christopher Nolan drehte die berühmte Lkw-Überschlagszene mitten im echten Finanzviertel von Chicago – ganz ohne Computeranimation! Ein gigantischer Dampfkolben kippte den echten 18-Rad-Truck direkt auf der abgesperrten LaSalle Street mit IMAX-Kameras.',
      ru: 'Кристофер Нолан снял знаменитую сцену переворота фуры прямо на настоящей улице финансового центра Чикаго — без компьютерной графики! Огромный паровой поршень перевернул реальный 18-колёсный грузовик на перекрытой Ла-Саль-стрит перед IMAX-камерами.',
      en: 'Christopher Nolan filmed the iconic 18-wheeler flip practically right on Chicago’s real LaSalle Street — using a giant steam piston with zero CGI, captured directly on 70mm IMAX cameras.'
    }
  },
  {
    id: 'inception',
    year: 2010,
    imdb: 8.8,
    continent: 'Europa',
    countryIsoId: 'fr',
    lat: 48.8557,
    lon: 2.2877,
    focusZoom: 15.2,
    director: 'Christopher Nolan',
    title: {
      de: 'Inception',
      ru: 'Начало',
      en: 'Inception'
    },
    locationName: {
      de: 'Pont de Bir-Hakeim, Paris, Frankreich',
      ru: 'Мост Бир-Хакейм, Париж, Франция',
      en: 'Pont de Bir-Hakeim, Paris, France'
    },
    plot: {
      de: 'Ein Team von Spezialisten dringt in fremde Träume ein, um eine einzige Idee tief im Unterbewusstsein eines Firmenerben einzupflanzen – und kämpft dabei gegen die Grenzen der Realität.',
      ru: 'Команда специалистов проникает в чужие сны, чтобы внедрить одну идею в подсознание наследника корпорации, балансируя на грани между сном и реальностью.',
      en: 'A skilled team enters people’s dreams to plant a single idea deep inside an heir’s subconscious while navigating layered dream worlds.'
    },
    filmingHistory: {
      de: 'Auf der doppelstöckigen Stahlbrücke Pont de Bir-Hakeim direkt an der Seine (mit Blick auf den Eiffelturm) drehte die Crew die berühmte Spiegel-Szene, in der Ariadne lernt, wie man Traumstädte verbiegt. Das Filmteam drehte insgesamt in 6 Ländern auf 4 Kontinenten!',
      ru: 'На двухъярусном стальном мосту Бир-Хакейм через Сену (с видом на Эйфелеву башню) сняли знаменитую сцену с бесконечными зеркалами, где Ариадна учится менять архитектуру сна. Всего фильм снимали в 6 странах на 4 континентах!',
      en: 'On Paris’s double-deck steel Pont de Bir-Hakeim overlooking the Eiffel Tower, the crew filmed the iconic mirror scene where Ariadne learns to bend dream architecture. In total, the film shot across 6 countries on 4 continents.'
    }
  },
  {
    id: 'interstellar',
    year: 2014,
    imdb: 8.7,
    continent: 'Europa',
    countryIsoId: 'is',
    lat: 64.0082,
    lon: -16.8781,
    focusZoom: 12.2,
    director: 'Christopher Nolan',
    title: {
      de: 'Interstellar',
      ru: 'Интерстеллар',
      en: 'Interstellar'
    },
    locationName: {
      de: 'Svínafellsjökull-Gletscher, Island',
      ru: 'Ледник Свинафедльсйёкюдль, Исландия',
      en: 'Svínafellsjökull Glacier, Iceland'
    },
    plot: {
      de: 'Als die Erde von Staubstürmen bedroht wird, reist eine Crew von Astronauten durch ein Wurmloch in eine fremde Galaxie, um einen neuen bewohnbaren Planeten für die Menschheit zu finden.',
      ru: 'Когда Земле угрожают пылевые бури и гибель урожая, команда астронавтов отправляется через червоточину в другую галактику, чтобы найти новый дом для человечества.',
      en: 'As dust storms threaten life on Earth, a crew of astronauts travels through a wormhole to another galaxy in search of a new habitable home for humanity.'
    },
    filmingHistory: {
      de: 'Um den vereisten Planeten von Dr. Mann echt aussehen zu lassen, schleppte das Team riesige IMAX-Kameras und 4,5 Tonnen schwere Raumschiff-Teile auf den echten isländischen Gletscher Svínafellsjökull – bei eisigem Wind und Temperaturen weit unter null!',
      ru: 'Чтобы ледяная планета доктора Манна выглядела абсолютно реальной, съёмочная группа подняла тяжёлые IMAX-камеры и макет корабля весом 4,5 тонны прямо на исландский ледник Свинафедльсйёкюдль под пронизывающим ветром!',
      en: 'To make Dr. Mann’s ice planet feel completely real, the crew hauled heavy IMAX cameras and a 4.5-ton spacecraft mock-up directly onto Iceland’s Svínafellsjökull Glacier amid freezing Arctic winds.'
    }
  },
  {
    id: 'dune-part-two',
    year: 2024,
    imdb: 8.5,
    continent: 'Asien',
    countryIsoId: 'jo',
    lat: 29.5765,
    lon: 35.4194,
    focusZoom: 12,
    director: 'Denis Villeneuve',
    title: {
      de: 'Dune: Part Two',
      ru: 'Дюна: Часть вторая',
      en: 'Dune: Part Two'
    },
    locationName: {
      de: 'Wadi Rum (Wüste), Jordanien',
      ru: 'Пустыня Вади-Рам, Иордания',
      en: 'Wadi Rum Desert, Jordan'
    },
    plot: {
      de: 'Paul Atreides verbündet sich mit dem Wüstenvolk der Fremen auf dem trockenen Planeten Arrakis, lernt auf gigantischen Sandwürmern zu reiten und kämpft für die Zukunft der Wüstenwelt.',
      ru: 'Пол Атрейдес объединяется с пустынным народом фременов на засушливой планете Арракис, учится оседлывать гигантских песчаных червей и борется за будущее планеты.',
      en: 'Paul Atreides unites with the desert Fremen on arid Arrakis, learns to ride giant sandworms, and fights for the future of the desert planet.'
    },
    filmingHistory: {
      de: 'Die roten Sandsteinfelsen und Dünen von Wadi Rum in Jordanien dienten als echtes Vorbild für Arrakis! Gedreht wurde oft im Morgengrauen und bei Sonnenuntergang, weil mittags über 45 °C herrschten und feiner Wüstensand jede Kamera bedrohte.',
      ru: 'Красные песчаниковые скалы и дюны Вади-Рам в Иордании стали реальным Арракисом! Снимали на рассвете и закате, потому что днём жара превышала +45 °C, а мельчайший песок проникал внутрь объективов.',
      en: 'Jordan’s crimson sandstone cliffs and dunes in Wadi Rum brought Arrakis to life. Filming took place mostly at dawn and dusk to escape +45 °C midday heat and fine desert sand.'
    }
  },
  {
    id: 'gladiator',
    year: 2000,
    imdb: 8.5,
    continent: 'Afrika',
    countryIsoId: 'ma',
    lat: 31.047,
    lon: -7.1319,
    focusZoom: 14,
    director: 'Ridley Scott',
    title: {
      de: 'Gladiator',
      ru: 'Гладиатор',
      en: 'Gladiator'
    },
    locationName: {
      de: 'Aït-Ben-Haddou, Marokko',
      ru: 'Айт-Бен-Хадду, Марокко',
      en: 'Aït Benhaddou, Morocco'
    },
    plot: {
      de: 'Der römische General Maximus wird verraten und versklavt, kämpft sich als Gladiator bis ins berühmte Kolosseum in Rom zurück und stellt sich dem ungerechten Kaiser Commodus.',
      ru: 'Римский полководец Максимус в результате предательства становится гладиатором, проходит путь до великого Колизея в Риме и бросает вызов жестокому императору Коммоду.',
      en: 'Betrayed Roman general Maximus rises through the arena as a gladiator all the way back to Rome’s Colosseum to confront the corrupt Emperor Commodus.'
    },
    filmingHistory: {
      de: 'Die tausend Jahre alte Lehmziegel-Festungsstadt Aït-Ben-Haddou (UNESCO-Welterbe) am Rand des Atlasgebirges diente als Kulisse für die Wüstenarena Zucchabar! Über 1.000 Statisten aus der Umgebung halfen in handgefertigten antiken Kostümen mit.',
      ru: 'Древний глинобитный город-крепость Айт-Бен-Хадду (объект ЮНЕСКО) у подножия Атласских гор стал декорацией для пустынной арены Зуккабар! Более 1000 местных жителей участвовали в массовке в античных костюмах.',
      en: 'The centuries-old earthen clay fortress of Aït Benhaddou (a UNESCO site by Morocco’s Atlas Mountains) doubled as the desert arena of Zucchabar, with over 1,000 local extras.'
    }
  },
  {
    id: 'spirited-away',
    year: 2001,
    imdb: 8.6,
    continent: 'Asien',
    countryIsoId: 'jp',
    lat: 33.8521,
    lon: 132.7864,
    focusZoom: 15,
    director: 'Hayao Miyazaki',
    title: {
      de: 'Chihiros Reise ins Zauberland',
      ru: 'Унесённые призраками',
      en: 'Spirited Away'
    },
    locationName: {
      de: 'Dōgo Onsen (Matsuyama), Japan',
      ru: 'Дого Онсэн (Мацуяма), Япония',
      en: 'Dōgo Onsen (Matsuyama), Japan'
    },
    plot: {
      de: 'Die zehnjährige Chihiro gerät mit ihren Eltern in eine magische Geisterwelt und muss mutig in einem gigantischen Badehaus arbeiten, um ihre verwandelten Eltern zu retten.',
      ru: 'Десятилетняя Тихиро попадает в волшебный мир духов и проявляет невероятную смелость, работая в огромной купальне, чтобы расколдовать своих родителей и вернуться домой.',
      en: 'Ten-year-old Chihiro wanders into a magical spirit world and must bravely work in a grand bathhouse to save her transformed parents and find her way home.'
    },
    filmingHistory: {
      de: 'Das über 130 Jahre alte Holz-Badehaus Dōgo Onsen auf der japanischen Insel Shikoku war das wichtigste architektonische Vorbild für Yubabas magisches Badehaus! Hayao Miyazaki skizzierte unzählige Details alter japanischer Bauten direkt vor Ort.',
      ru: 'Знаменитая деревянная купальня Дого Онсэн (построенная в 1894 году на острове Сикоку) стала главным архитектурным прообразом волшебной купальни Юбабы! Хаяо Миядзаки лично зарисовывал детали старинных зданий Японии с натуры.',
      en: 'Built in 1894 on Shikoku Island, the historic wooden Dōgo Onsen bathhouse was the prime architectural inspiration for Yubaba’s bathhouse, sketched directly by Studio Ghibli artists.'
    }
  },
  {
    id: 'parasite',
    year: 2019,
    imdb: 8.5,
    continent: 'Asien',
    countryIsoId: 'kr',
    lat: 37.5898,
    lon: 126.9685,
    focusZoom: 15,
    director: 'Bong Joon-ho',
    title: {
      de: 'Parasite',
      ru: 'Паразиты',
      en: 'Parasite'
    },
    locationName: {
      de: 'Jahamun-Tunnel & Treppen, Seoul, Südkorea',
      ru: 'Тоннель Джахамун и лестницы, Сеул, Южная Корея',
      en: 'Jahamun Tunnel & Stairs, Seoul, South Korea'
    },
    plot: {
      de: 'Eine arme Familie aus einer Kellerwohnung in Seoul verschafft sich geschickt Arbeit im luxuriösen Designerhaus einer reichen Familie – doch das Haus birgt ein überraschendes Geheimnis.',
      ru: 'Бедная семья из полуподвальной квартиры в Сеуле хитростью устраивается работать в роскошный особняк богачей, но вскоре обнаруживает, что дом хранит неожиданную тайну.',
      en: 'A struggling family living in a semi-basement apartment in Seoul cleverly lands jobs in a wealthy family’s hilltop mansion — only to uncover an unexpected secret.'
    },
    filmingHistory: {
      de: 'Regisseur Bong Joon-ho nutzte die echte steile Geographie Seouls als Symbol: Reiche Viertel liegen hoch oben auf Hügeln, arme Kellerwohnungen tief im Tal. Die berühmte Regenflucht führt genau über die langen Treppen am Jahamun-Tunnel hinab!',
      ru: 'Режиссёр Пон Чжун Хо использовал реальный горный рельеф Сеула как символ: богатые виллы стоят на холмах, а бедные полуподвалы — в низинах. Знаменитая сцена бегства под ливнем снята на настоящих длинных лестницах у тоннеля Джахамун!',
      en: 'Director Bong Joon-ho used Seoul’s real hillside geography as storytelling: wealthy homes sit atop hills while semi-basements lie low in valleys — linked by the iconic rain-soaked descent down Jahamun Tunnel’s stairs.'
    }
  },
  {
    id: 'pianist',
    year: 2002,
    imdb: 8.5,
    continent: 'Europa',
    countryIsoId: 'pl',
    lat: 52.2512,
    lon: 21.0352,
    focusZoom: 14.5,
    director: 'Roman Polański',
    title: {
      de: 'Der Pianist',
      ru: 'Пианист',
      en: 'The Pianist'
    },
    locationName: {
      de: 'Praga-Viertel, Warschau, Polen',
      ru: 'Район Прага, Варшава, Польша',
      en: 'Praga District, Warsaw, Poland'
    },
    plot: {
      de: 'Die wahre Geschichte des berühmten polnischen Pianisten Władysław Szpilman, der im Zweiten Weltkrieg im zerstörten Warschau dank Mut, Glück und seiner Liebe zur Musik überlebt.',
      ru: 'Реальная история выдающегося польского пианиста Владислава Шпильмана, который сумел выжить в разрушенной Варшаве во время Второй мировой войны благодаря мужеству и музыке.',
      en: 'The true story of acclaimed Polish pianist Władysław Szpilman surviving the destruction of Warsaw during World War II through courage and his devotion to music.'
    },
    filmingHistory: {
      de: 'Weil Warschaus Altstadt im Krieg fast völlig zerstört und später neu aufgebaut wurde, drehte man viele historische Szenen im Stadtteil Praga östlich der Weichsel – dort standen noch originale Backsteinhäuser aus der Vorkriegszeit.',
      ru: 'Поскольку исторический центр Варшавы был разрушен в войну и восстановлен заново, основные сцены снимали в районе Прага на восточном берегу Вислы, где сохранились подлинные довоенные кирпичные улицы.',
      en: 'Because central Warsaw was rebuilt after WWII, filmmakers shot key historical street scenes in the Praga district east of the Vistula, where authentic pre-war brick buildings still stood.'
    }
  },
  {
    id: 'three-idiots',
    year: 2009,
    imdb: 8.4,
    continent: 'Asien',
    countryIsoId: 'in',
    lat: 33.7595,
    lon: 78.6674,
    focusZoom: 11.5,
    director: 'Rajkumar Hirani',
    title: {
      de: '3 Idiots',
      ru: 'Три идиота',
      en: '3 Idiots'
    },
    locationName: {
      de: 'Pangong-Tso-See (Ladakh, 4.350 m), Indien',
      ru: 'Озеро Пангонг-Цо (Ладакх, 4350 м), Индия',
      en: 'Pangong Tso Lake (Ladakh, 4,350 m), India'
    },
    plot: {
      de: 'Zwei Freunde reisen quer durch Indien auf der Suche nach ihrem genialen Studienfreund Rancho, der ihnen einst zeigte, dass echtes Lernen aus Neugier statt aus bloßem Auswendiglernen entsteht.',
      ru: 'Двое друзей отправляются в путешествие через всю Индию на поиски своего гениального однокурсника Ранчо, который научил их учиться с интересом, а не ради зубрёжки.',
      en: 'Two friends journey across India searching for their brilliant college friend Rancho, who taught them that true learning comes from curiosity rather than rote memorization.'
    },
    filmingHistory: {
      de: 'Das unvergessliche Finale entstand am leuchtend blauen Himalaya-Salzsee Pangong Tso auf extremen 4.350 m Höhe! Wegen der dünnen Höhenluft musste sich die gesamte Crew tagelang akklimatisieren; seit dem Film reisen Millionen Menschen zu diesem See.',
      ru: 'Знаменитый финал сняли у ярко-синего высокогорного солёного озера Пангонг-Цо в Гималаях на высоте 4350 метров! Из-за разреженного воздуха съёмочная группа проходила акклиматизацию, а после премьеры озеро стало культовым местом туризма.',
      en: 'The unforgettable finale was filmed at the vivid blue Himalayan saltwater lake Pangong Tso at 4,350 m elevation! The crew had to acclimatize to the thin mountain air, and the film sparked a massive tourism boom to Ladakh.'
    }
  },
  {
    id: 'oppenheimer',
    year: 2023,
    imdb: 8.3,
    continent: 'Nordamerika',
    countryIsoId: 'us',
    lat: 35.88,
    lon: -106.3031,
    focusZoom: 12.5,
    director: 'Christopher Nolan',
    title: {
      de: 'Oppenheimer',
      ru: 'Оппенгеймер',
      en: 'Oppenheimer'
    },
    locationName: {
      de: 'Los Alamos & Ghost Ranch, New Mexico, USA',
      ru: 'Лос-Аламос и Гост-Ранч, Нью-Мексико, США',
      en: 'Los Alamos & Ghost Ranch, New Mexico, USA'
    },
    plot: {
      de: 'Das historische Biografie-Drama erzählt vom Physiker J. Robert Oppenheimer, der während des Zweiten Weltkriegs ein geheimes Forschungslabor in der Wüste von New Mexico leitete.',
      ru: 'Историческая биографическая драма о физике Роберте Оппенгеймере, возглавившем в годы Второй мировой войны секретную научную лабораторию в пустынном высокогорье Нью-Мексико.',
      en: 'The historical biography of physicist J. Robert Oppenheimer, who led a top-secret scientific laboratory in the high desert of New Mexico during World War II.'
    },
    filmingHistory: {
      de: 'Das Team drehte an echten historischen Orten in Los Alamos – darunter in Oppenheimers originalem Wohnhaus und auf dem roten Tafelberg-Plateau der Ghost Ranch auf über 2.000 m Höhe. Für die Schwarz-Weiß-Szenen ließ Kodak eigens neuen IMAX-Film herstellen!',
      ru: 'Фильм снимали в подлинных исторических местах Лос-Аламоса, включая настоящий дом Оппенгеймера и высокогорное плато Гост-Ранч на высоте более 2000 метров. Специально для съёмок Kodak впервые создала чёрно-белую 65-мм плёнку IMAX!',
      en: 'Filmmakers shot in real Los Alamos landmarks — including Oppenheimer’s actual preserved house and Ghost Ranch’s 2,000 m red-rock plateau — using brand-new black-and-white 65mm IMAX film made specially by Kodak.'
    }
  },
  {
    id: 'amelie',
    year: 2001,
    imdb: 8.3,
    continent: 'Europa',
    countryIsoId: 'fr',
    lat: 48.8849,
    lon: 2.3336,
    focusZoom: 15.5,
    director: 'Jean-Pierre Jeunet',
    title: {
      de: 'Die fabelhafte Welt der Amélie',
      ru: 'Амели',
      en: 'Amélie'
    },
    locationName: {
      de: 'Montmartre (Café des 2 Moulins), Paris, Frankreich',
      ru: 'Монмартр (Кафе «Две мельницы»), Париж, Франция',
      en: 'Montmartre (Café des 2 Moulins), Paris, France'
    },
    plot: {
      de: 'Die fantasievolle Kellnerin Amélie entdeckt in ihrer Pariser Wohnung eine alte Blechdose mit Kindheitsschätzen und beschließt fortan heimlich, das Leben ihrer Nachbarn glücklicher zu machen.',
      ru: 'Мечтательная официантка Амели находит в своей парижской квартире старую коробку с детскими сокровищами и решает тайно делать жизнь окружающих людей счастливее.',
      en: 'Imaginative Parisian waitress Amélie finds a hidden childhood treasure box in her apartment and secretly sets out to brighten the lives of everyone around her.'
    },
    filmingHistory: {
      de: 'Über 80 echte Drehorte im Pariser Künstlerviertel Montmartre wurden genutzt! Das echte Café des 2 Moulins an der Rue Lepic war vorher kaum bekannt – heute kommen Fans aus der ganzen Welt dort vorbei, um Crème brûlée zu essen.',
      ru: 'Съёмки проходили более чем в 80 реальных точках парижского холма Монмартр! Настоящее кафе «Две мельницы» на улице Лепик раньше было обычным районным бистро, а после фильма стало мировой достопримечательностью.',
      en: 'Shot across more than 80 real locations around Paris’s hilltop Montmartre neighborhood! The real Café des 2 Moulins on Rue Lepic was a quiet local bistro before becoming a global landmark.'
    }
  },
  {
    id: 'spiderman-nwh',
    year: 2021,
    imdb: 8.2,
    continent: 'Nordamerika',
    countryIsoId: 'us',
    lat: 40.757,
    lon: -73.9546,
    focusZoom: 14.5,
    director: 'Jon Watts',
    title: {
      de: 'Spider-Man: No Way Home',
      ru: 'Человек-паук: Нет пути домой',
      en: 'Spider-Man: No Way Home'
    },
    locationName: {
      de: 'Queensboro Bridge & Manhattan, New York, USA',
      ru: 'Мост Куинсборо и Манхэттен, Нью-Йорк, США',
      en: 'Queensboro Bridge & Manhattan, New York, USA'
    },
    plot: {
      de: 'Als Peter Parkers geheime Identität als Spider-Man enthüllt wird, geht ein Zauber von Doctor Strange schief und öffnet das Multiversum über New York City.',
      ru: 'После того как тайну личности Питера Паркера раскрывают всему миру, заклинание Доктора Стрэнджа открывает мультивселенную прямо над Нью-Йорком.',
      en: 'When Peter Parker’s secret identity is exposed, a spell by Doctor Strange accidentally cracks open the multiverse above New York City.'
    },
    filmingHistory: {
      de: 'New Yorks Stadtteile Queens und Manhattan prägen den gesamten Film: Die berühmte Brücken-Begegnung spielt an der Alexander-Hamilton- & Queensboro-Brücke über dem East River, ergänzt durch riesige 360°-LED-Wände im Studio.',
      ru: 'География Нью-Йорка — от Квинса до Манхэттена — играет главную роль: ключевые сцены привязаны к мостам через пролив Ист-Ривер и настоящим улицам Нью-Йорка, дополненным гигантскими LED-декорациями.',
      en: 'New York’s boroughs of Queens and Manhattan anchor the story, combining real bridges over the East River and city street photography with massive studio sets.'
    }
  },
  {
    id: 'harry-potter-dh2',
    year: 2011,
    imdb: 8.1,
    continent: 'Europa',
    countryIsoId: 'gb',
    lat: 56.8762,
    lon: -5.4317,
    focusZoom: 13.8,
    director: 'David Yates',
    title: {
      de: 'Harry Potter und die Heiligtümer des Todes – Teil 2',
      ru: 'Гарри Поттер и Дары Смерти: Часть 2',
      en: 'Harry Potter and the Deathly Hallows: Part 2'
    },
    locationName: {
      de: 'Glenfinnan-Viadukt & Highlands, Schottland (UK)',
      ru: 'Виадук Гленфиннан и Хайлендс, Шотландия (Великобритания)',
      en: 'Glenfinnan Viaduct & Highlands, Scotland (UK)'
    },
    plot: {
      de: 'Im großen Finale kehren Harry, Hermine und Ron nach Hogwarts in den schottischen Highlands zurück, um die letzten Horkruxe zu finden und Voldemort endgültig zu besiegen.',
      ru: 'В грандиозном финале Гарри, Гермиона и Рон возвращаются в Хогвартс среди шотландских гор, чтобы найти последние крестражи и победить Волан-де-Морта.',
      en: 'In the grand finale, Harry, Hermione, and Ron return to Hogwarts in the Scottish Highlands to destroy the final Horcruxes and defeat Voldemort.'
    },
    filmingHistory: {
      de: 'Das 380 Meter lange, 21-bogige Glenfinnan-Viadukt (erbaut 1901) inmitten der schottischen Highlands wurde weltberühmt als Brücke des Hogwarts-Express! Noch heute fährt dort im Sommer der echte Dampfzug „The Jacobite“ entlang.',
      ru: '380-метровый 21-арочный виадук Гленфиннан (построенный в 1901 году среди озёр и гор Шотландии) прославился как мост «Хогвартс-экспресса»! Летом по нему до сих пор ходит настоящий старинный паровоз The Jacobite.',
      en: 'Built in 1901 across Scotland’s dramatic Highlands, the 21-arch, 380 m Glenfinnan Viaduct became world-famous as the Hogwarts Express bridge — and still carries a real steam train every summer.'
    }
  },
  {
    id: 'grand-budapest',
    year: 2014,
    imdb: 8.1,
    continent: 'Europa',
    countryIsoId: 'de',
    lat: 51.1536,
    lon: 14.9873,
    focusZoom: 15.2,
    director: 'Wes Anderson',
    title: {
      de: 'Grand Budapest Hotel',
      ru: 'Отель «Гранд Будапешт»',
      en: 'The Grand Budapest Hotel'
    },
    locationName: {
      de: 'Görlitz (Jugendstil-Kaufhaus), Deutschland',
      ru: 'Гёрлиц (исторический универмаг), Германия',
      en: 'Görlitz (Art Nouveau Department Store), Germany'
    },
    plot: {
      de: 'Der charmante Concierge Monsieur Gustave und sein treuer junger Lobbyboy Zero geraten in einem märchenhaften Alpenhotel in ein turbulentes Abenteuer um ein gestohlenes Renaissance-Gemälde.',
      ru: 'Обаятельный консьерж месье Густав и его верный юный помощник Зеро попадают в головокружительное приключение вокруг похищенной картины эпохи Возрождения в сказочном альпийском отеле.',
      en: 'Charming concierge Monsieur Gustave and his loyal young lobby boy Zero embark on a whimsical Alpine adventure involving a stolen Renaissance painting.'
    },
    filmingHistory: {
      de: 'Die prachtvolle Lobby des Hotels wurde im echten Jugendstil-Kaufhaus von Görlitz (Sachsen, an der Grenze zu Polen) gedreht! Weil Görlitz im Krieg fast unversehrt blieb, nennen Filmfans die Stadt liebevoll „Görliwood“.',
      ru: 'Роскошный холл отеля сняли внутри подлинного универмага в стиле модерн в немецком городе Гёрлиц (Саксония, на границе с Польшей). Город почти не пострадал в войну, и киноманы прозвали его «Гёрливуд»!',
      en: 'The hotel’s dazzling lobby was filmed inside the real 1913 Art Nouveau department store in Görlitz, Germany — a remarkably preserved historic town nicknamed “Görliwood” by filmmakers.'
    }
  },
  {
    id: 'mad-max-fury-road',
    year: 2015,
    imdb: 8.1,
    continent: 'Afrika',
    countryIsoId: 'na',
    lat: -22.6784,
    lon: 14.5258,
    focusZoom: 11.8,
    director: 'George Miller',
    title: {
      de: 'Mad Max: Fury Road',
      ru: 'Безумный Макс: Дорога ярости',
      en: 'Mad Max: Fury Road'
    },
    locationName: {
      de: 'Namib-Wüste (bei Swakopmund), Namibia',
      ru: 'Пустыня Намиб (у Свакопмунда), Намибия',
      en: 'Namib Desert (near Swakopmund), Namibia'
    },
    plot: {
      de: 'In einer ausgetrockneten Zukunftswelt wagen Imperator Furiosa und Max eine waghalsige Flucht quer durch endlose Wüstendünen auf der Suche nach einem grünen Zufluchtsort.',
      ru: 'В засушливом мире будущего Фуриоса и Макс совершают отчаянный побег через бесконечные пески пустыни в поисках зелёного оазиса и свободы.',
      en: 'Across an arid desert world, Imperator Furiosa and Max race across vast sand dunes in search of a green sanctuary.'
    },
    filmingHistory: {
      de: 'Ursprünglich sollte der Film in Australien gedreht werden – doch seltene Regenfälle verwandelten das Outback plötzlich in ein Blumenmeer! Deshalb zog das gesamte Team mit über 150 Fahrzeugen in die älteste Wüste der Erde nach Namibia um.',
      ru: 'Изначально съёмки планировали в Австралии, но внезапные дожди превратили сухую пустыню в цветущий луг! Поэтому вся команда со 150 машинами переехала в древнейшую пустыню планеты — Намиб в Намибии.',
      en: 'Originally planned for Australia, freak rains turned the Outback into blooming wildflowers! Production relocated over 150 custom vehicles to Namibia’s Namib Desert — the oldest desert on Earth.'
    }
  },
  {
    id: 'wild-tales',
    year: 2014,
    imdb: 8.1,
    continent: 'Südamerika',
    countryIsoId: 'ar',
    lat: -25.8822,
    lon: -65.7204,
    focusZoom: 12.2,
    director: 'Damián Szifron',
    title: {
      de: 'Wild Tales – Jeder dreht mal durch!',
      ru: 'Дикие истории',
      en: 'Wild Tales'
    },
    locationName: {
      de: 'Quebrada de las Conchas (Salta), Argentinien',
      ru: 'Ущелье Кебрада-де-лас-Кончас (Сальта), Аргентина',
      en: 'Quebrada de las Conchas (Salta), Argentina'
    },
    plot: {
      de: 'Sechs geistreiche, überraschende Kurzgeschichten aus Argentinien zeigen humorvoll und dramatisch, wie alltägliche Missgeschicke plötzlich völlig aus dem Ruder laufen.',
      ru: 'Шесть остроумных и неожиданных новелл из Аргентины показывают, как обычные житейские ситуации на фоне ярких пейзажей страны превращаются в непредсказуемые приключения.',
      en: 'Six witty, surprising Argentinian short stories explore how everyday frustrations spiral into unforgettable twists across Argentina’s dramatic landscapes.'
    },
    filmingHistory: {
      de: 'Die berühmte Landstraßen-Episode wurde auf der malerischen Ruta 68 mitten durch die leuchtend roten Felsenschluchten von Salta im Nordwesten Argentiniens (nahe den Anden) gedreht – eine der spektakulärsten Wüstenstraßen Südamerikas!',
      ru: 'Знаменитую дорожную новеллу сняли на живописнейшем шоссе Ruta 68 посреди красных скалистых каньонов провинции Сальта у подножия Анд — на одной из самых красивых дорог Южной Америки!',
      en: 'The famous highway segment was filmed along scenic Route 68 winding through the vivid red sandstone canyons of Salta near the Argentinian Andes.'
    }
  },
  {
    id: 'lion',
    year: 2016,
    imdb: 8.0,
    continent: 'Ozeanien',
    countryIsoId: 'au',
    lat: -42.8821,
    lon: 147.3272,
    focusZoom: 13,
    director: 'Garth Davis',
    title: {
      de: 'Lion – Der lange Weg nach Hause',
      ru: 'Лев',
      en: 'Lion'
    },
    locationName: {
      de: 'Hobart, Tasmanien, Australien',
      ru: 'Хобарт, Тасмания, Австралия',
      en: 'Hobart, Tasmania, Australia'
    },
    plot: {
      de: 'Die wahre Geschichte von Saroo, der als Fünfjähriger in Indien verloren geht, in Tasmanien (Australien) liebevoll aufwächst und 25 Jahre später mithilfe von Google Earth sein Heimatdorf wiederfindet!',
      ru: 'Реальная история мальчика Сару, который в 5 лет потерялся в Индии, вырос в приёмной семье на острове Тасмания (Австралия) и спустя 25 лет нашёл родную деревню по спутниковым снимкам Google Earth!',
      en: 'The true story of Saroo, separated from his family in India at age 5, raised lovingly in Tasmania, Australia, who uses Google Earth 25 years later to track down his home village.'
    },
    filmingHistory: {
      de: 'Ein echter Geographie-Film! Der echte Saroo Brierley berechnete anhand der Zuggeschwindigkeit den Radius rund um Kalkutta und suchte jahrelang auf Satellitenbildern nach Wasserturm und Brücke – gedreht wurde an Originalschauplätzen in Hobart (Tasmanien) und Indien.',
      ru: 'Настоящий фильм о силе географии! Реальный Сару Брайерли рассчитал радиус поиска по скорости индийских поездов и годами изучал спутниковые карты, пока не узнал водонапорную башню и мост. Снимали на натуре в Хобарте (Тасмания) и в Индии.',
      en: 'A true triumph of geography! The real Saroo Brierley calculated train speed radii around Kolkata and scanned satellite maps for years until he recognized his childhood water tower — filmed on location in Hobart, Tasmania and India.'
    }
  },
  {
    id: 'the-revenant',
    year: 2015,
    imdb: 8.0,
    continent: 'Nordamerika',
    countryIsoId: 'ca',
    lat: 50.916,
    lon: -115.143,
    focusZoom: 12,
    director: 'Alejandro G. Iñárritu',
    title: {
      de: 'The Revenant – Der Rückkehrer',
      ru: 'Выживший',
      en: 'The Revenant'
    },
    locationName: {
      de: 'Kananaskis Country (Rocky Mountains), Kanada',
      ru: 'Кананаскис (Скалистые горы), Канада',
      en: 'Kananaskis Country (Rocky Mountains), Canada'
    },
    plot: {
      de: 'Im Jahr 1823 kämpft sich der Trapper Hugh Glass im eisigen Winter allein durch die unberührte Wildnis Nordamerikas zurück zur Zivilisation.',
      ru: 'Зимой 1823 года охотник Хью Гласс в одиночку преодолевает сотни километров суровой заснеженной дикой природы Северной Америки, чтобы выжить.',
      en: 'In the freezing winter of 1823, frontiersman Hugh Glass fights to survive across hundreds of miles of untamed North American wilderness.'
    },
    filmingHistory: {
      de: 'Die Crew drehte ausschließlich bei echtem natürlichem Tageslicht in der eisigen Bergwildnis der kanadischen Rocky Mountains (oft bei -25 °C!) – als der Schnee in Kanada unerwartet schmolz, flog das ganze Team bis nach Feuerland in Südargentinien weiter!',
      ru: 'Фильм снимали исключительно при естественном дневном свете в ледяных Скалистых горах Канады (иногда при −25 °C!). Когда весной в Канаде растаял снег, вся группа перелетела на другой край планеты — в южную Аргентину (Огненная Земля), где тогда стояла зима!',
      en: 'Shot strictly in natural daylight across the freezing Canadian Rockies (often at −25 °C!). When Canadian snow melted early, the entire production flew to the opposite hemisphere — Ushuaia, Argentina — where winter had just begun!'
    }
  }
];
