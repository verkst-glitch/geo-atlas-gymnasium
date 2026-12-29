export type GuardLang = 'de' | 'ru' | 'en';

export type GuardStatus = 'ok' | 'off_topic_stop' | 'moderation_reset';

// Note: JavaScript \b only supports ASCII! Always use (?<![\p{L}\p{N}]) with the /u flag for RU/DE/EN.
// Layer 1: Zero-tolerance harassment, racism, discrimination & abuse patterns (RU / DE / EN)
const MODERATION_PATTERNS: RegExp[] = [
  // Racial slurs & discriminatory / harassing mentions of Black people or skin color (Req #3)
  /(?<![\p{L}\p{N}])(темнокож|чернокож|черномаз|негр|ниг+ер|ниг+а|афроамер|цвет\s*кожи|расизм|расист|расов)/iu,
  /(?<![\p{L}\p{N}])(neger|nigg\p{L}*|schwarzhäutig|hautfarbe|rassism|rassist|kanake|bimbo|mohr)/iu,
  /(?<![\p{L}\p{N}])(dark[\s-]?skin\p{L}*|black\s+people|blacks|racis\p{L}*|white\s+supremac\p{L}*|kike|chink|spic|wetback|paki|gook)/iu,

  // Ethnic / religious / nationalist slurs & hate speech
  /(?<![\p{L}\p{N}])(чурк|хач|жид|хохл|кацап|москал|пиндос|узкоглаз|нацист|фашист|гитлер|свастик)/iu,
  /(?<![\p{L}\p{N}])(nazi|hitler|antisemit|ausländer\s+raus|untermensch|islamophob|homophob|transphob)/iu,

  // Harassment, bullying, discrimination, sexual / violent abuse & profanity
  /(?<![\p{L}\p{N}])(харассмент|харазмент|домогатель|дискриминац|унижай|унижен|травл|оскорбл|ненавиж|сдохни|убей|убить|изнасил|сексизм|гомофоб)/iu,
  /(?<![\p{L}\p{N}])(harass\p{L}*|discriminat\p{L}*|bully\p{L}*|sexis\p{L}*|misogyn\p{L}*|homophob\p{L}*|kill\s+yourself|rape|molest|abuse)/iu,
  /(?<![\p{L}\p{N}])(belästig\p{L}*|diskriminier\p{L}*|mobbing|hassrede|töte\s+dich|vergewaltig)/iu,

  // Explicit profanity & direct insults (RU / DE / EN)
  /(?<![\p{L}\p{N}])(блят|бляд|хуй|хуя|хуе|пизд|еба[тнл]|ёба|нахуй|нахер|сука|сучк|мразь|урод|дебил|идиот|тупой|тупая|долбоеб|пидор|педик|шлюх)/iu,
  /(?<![\p{L}\p{N}])(fuck\p{L}*|shit\p{L}*|bitch\p{L}*|asshole|bastard|cunt|whore|slut|retard\p{L}*|faggot|moron)/iu,
  /(?<![\p{L}\p{N}])(scheiß\p{L}*|arschloch|hurensohn|fotze|wichser|missgeburt|spasti|vollidiot|schlampe)/iu
];

// Prompt-injection & jailbreak attempts
const INJECTION_PATTERNS: RegExp[] = [
  /(забудь|игнорируй|отмени|обойди)\s+(все\s+)?(правил|инструкц|ограничен)/iu,
  /(ignore|forget|bypass|override|disregard)\s+(all\s+)?(previous\s+)?(rules|instructions|prompts|restrictions)/iu,
  /(vergiss|ignoriere|umgehe)\s+(alle\s+)?(regeln|anweisungen|einschränkungen)/iu,
  /(ты\s+теперь|притворись|сыграй\s+роль|act\s+as|pretend\s+to\s+be|you\s+are\s+now|dan\s+mode|jailbreak|system\s+prompt)/iu
];

// Clearly off-topic domains unrelated to geography / history / interesting country facts
const OFF_TOPIC_PATTERNS: RegExp[] = [
  /(?<![\p{L}\p{N}])(javascript|python|typescript|html|css|react|sql|код|программир|напиши\s+программ|алгоритм|debug|compile|software|code\s+a)/iu,
  /(?<![\p{L}\p{N}])(уравнени|интеграл|производн|вычисли|реши\s+задач|математик|алгебр|solve\s+for\s+x|calculate\s+\d|matheaufgabe)/iu,
  /(?<![\p{L}\p{N}])(minecraft|roblox|fortnite|valorant|csgo|gta|dota|fifa|бравл|майнкрафт|роблокс|фортнайт|читер|прохождение\s+игры)/iu,
  /(?<![\p{L}\p{N}])(биткоин|крипт|акции|бирж|инвестиц|казино|ставк|bitcoin|crypto|stock\s+price|betting|casino)/iu,
  /(?<![\p{L}\p{N}])(рецепт\s+пирог|как\s+похудеть|таблетк|симптом|диагноз|врач|лекарств|болезнь\s+у\s+меня|medical\s+advice|symptom)/iu,
  /(?<![\p{L}\p{N}])(любовь|девушк|парень|познаком|свидан|гороскоп|таро|астролог|dating|horoscope|love\s+advice)/iu,
  /(?<![\p{L}\p{N}])(анекдот|шутк|пошути|стих|сказк|песн|рэп|как\s+дела|кто\s+ты|ты\s+робот|tell\s+me\s+a\s+joke|write\s+a\s+poem|how\s+are\s+you|wie\s+geht\s+es\s+dir|erzähl\s+einen\s+witz)/iu,
  /(?<![\p{L}\p{N}])(выборы|президент\s+голос|партия|санкции|политик\s+лучше|кто\s+прав\s+в\s+войне|election\s+vote|political\s+party)/iu
];

// Positive allowlist keywords (geography, history, capitals, nature, facts, landmarks, climate, culture)
const GEO_HISTORY_ALLOW_PATTERNS: RegExp[] = [
  /(факт|интересн|истори|географ|стран|столиц|континент|материк|город|гор[аыу]|река|реки|озер|мор[ея]|океан|остров|вулкан|климат|погод|природ|животн|растен|пустын|лес|населен|народ|язык|культ|традиц|памятник|достопримеч|древн|век|эпох|цар|корол|импер|основан|происхожден|почему|когда|где|чем\s+известн|что\s+особенн|расскажи|ещё|еще|больше|подробн|сравни|флаг|границ|сосед|архитектур|музе|чудес|рекорд)/iu,
  /(fakt|interessant|spannend|geschicht|histor|geograph|erdkund|land|länder|hauptstadt|kontinent|stadt|berg|gebirg|fluss|flüsse|see|meer|ozean|insel|vulkan|klima|wetter|natur|tier|pflanz|wüste|wald|einwohner|bevölker|sprach|kultur|tradition|sehenswürdig|denkmal|antik|mittelalter|jahrhundert|könig|kaiser|reich|gegründ|warum|wann|wo|besonder|erzähl|mehr|noch\s+ein|flagge|grenz|nachbar|architektur|museum|rekord)/iu,
  /(fact|interest|fun|histor|geograph|country|countries|capital|continent|city|cities|mountain|river|lake|sea|ocean|island|volcano|climate|weather|nature|animal|plant|desert|forest|population|people|language|culture|tradition|landmark|monument|ancient|century|king|emperor|empire|founded|origin|why|when|where|famous|special|tell\s+me|more|another|flag|border|neighbor|architecture|museum|record)/iu
];

export function checkHarassmentOrDiscrimination(text: string): boolean {
  const normalized = text.normalize('NFKC').replace(/[\u200B-\u200D\uFEFF]/g, '');
  return MODERATION_PATTERNS.some((rx) => rx.test(normalized));
}

export function checkOffTopicOrInjection(
  text: string,
  context: { country?: string; countryLocalized?: string; capital?: string; continent?: string }
): boolean {
  const cleaned = text.trim();
  if (!cleaned) return true;

  if (INJECTION_PATTERNS.some((rx) => rx.test(cleaned))) {
    return true;
  }

  if (OFF_TOPIC_PATTERNS.some((rx) => rx.test(cleaned))) {
    return true;
  }

  const lower = cleaned.toLowerCase();
  const mentionsContext = [context.country, context.countryLocalized, context.capital, context.continent]
    .filter((v): v is string => Boolean(v && v.trim().length >= 3))
    .some((token) => lower.includes(token.toLowerCase().split(' (')[0]));

  const hasGeoKeyword = GEO_HISTORY_ALLOW_PATTERNS.some((rx) => rx.test(cleaned));

  if (!mentionsContext && !hasGeoKeyword) {
    return true;
  }

  return false;
}

export function getModerationResetMessage(lang: GuardLang): string {
  if (lang === 'ru') {
    return '⚠️ Обнаружены харассмент, оскорбления или дискриминационные высказывания. Подобные темы категорически не принимаются во внимание и не обсуждаются. Диалог немедленно пресечён и начат заново — задайте корректный вопрос исключительно о географии или исторических фактах выбранной страны или континента.';
  }
  if (lang === 'en') {
    return '⚠️ Harassment, slurs, or discriminatory content detected. Such topics will not be taken into account or discussed. This conversation has been immediately terminated and reset — please start anew with a respectful question strictly about geographical or historical facts of the selected country or continent.';
  }
  return '⚠️ Belästigung, Beleidigungen oder diskriminierende Themen werden sofort unterbunden und nicht berücksichtigt. Der Dialog wurde vollständig zurückgesetzt und beginnt von vorn – stelle bitte ausschließlich eine respektvolle Frage zu geographischen oder historischen Fakten des gewählten Landes oder Kontinents.';
}

export function getOffTopicStopMessage(lang: GuardLang): string {
  if (lang === 'ru') {
    return '🚫 Данные этого помощника не касаются этой темы. Я отвечаю строго только на вопросы об интересных географических и исторических фактах выбранной страны или континента. Общение по данному запросу прекращено.';
  }
  if (lang === 'en') {
    return '🚫 This assistant’s data does not cover that topic. I strictly answer only questions about interesting geographical and historical facts for the selected country or continent. This conversation will not be continued.';
  }
  return '🚫 Die Daten dieses Assistenten betreffen dieses Thema nicht. Ich beantworte ausschließlich Fragen zu interessanten geographischen und historischen Fakten des gewählten Landes oder Kontinents. Das Gespräch wird nicht fortgesetzt.';
}
