import React, { useEffect, useState } from 'react';
import { Bot, Globe, RotateCcw, Send, ShieldAlert, ShieldCheck, Sparkles } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import {
  checkHarassmentOrDiscrimination,
  checkOffTopicOrInjection,
  getModerationResetMessage,
  getOffTopicStopMessage
} from '../utils/geoGuardrails';

interface Props {
  countryIsoId: string;
  countryNameDe: string;
  capitalName: string;
  continentDe: string;
  climateZone: string;
  capitalFact: string;
  historyFact: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'moderation' | 'stopped';
  text: string;
  meta?: string;
}

const LABELS = {
  de: {
    badge: 'KOSTENLOSES KI-MODELL · STRENG GESCHÜTZT',
    title: 'KI-Fakten-Assistent für Länder & Kontinente',
    sub: 'Frage ausschließlich nach spannenden geographischen oder historischen Fakten zum gewählten Land oder Kontinent.',
    scopeCountry: 'Land:',
    scopeContinent: 'Kontinent:',
    rulesHint:
      'Strenge Regeln: Nur Fakten & Geschichte zum gewählten Land/Kontinent. Themenfremde Fragen beenden das Gespräch sofort; Belästigung & Diskriminierung werden blockiert und der Dialog startet von vorn.',
    placeholder: 'Frage nach einem geographischen oder historischen Fakt...',
    placeholderStopped: 'Gespräch wegen fremdem Thema beendet. Starte unten einen neuen Geographie-Dialog.',
    send: 'Fragen',
    thinking: 'Suche spannende Fakten…',
    newChat: 'Neues Geographie-Gespräch starten',
    chipsCountry: [
      'Spannender Fakt über {target}',
      'Historischer Fakt über {capital}',
      'Natur & Geographie von {target}'
    ],
    chipsContinent: [
      'Spannender Fakt über {target}',
      'Geschichte von {target}',
      'Naturrekorde in {target}'
    ],
    welcome:
      'Hallo! Stelle mir eine Frage zu spannenden geographischen oder historischen Fakten über {target}.'
  },
  ru: {
    badge: 'БЕСПЛАТНАЯ ИИ-МОДЕЛЬ · СТРОГАЯ МОДЕРАЦИЯ',
    title: 'ИИ-гид по интересным фактам о стране и континенте',
    sub: 'Задавай вопросы строго только об интересных географических и исторических фактах выбранной страны или континента.',
    scopeCountry: 'Страна:',
    scopeContinent: 'Континент:',
    rulesHint:
      'Строгие правила: только география и исторические факты. Вопросы не по теме сразу прекращают общение; любой харассмент и дискриминация мгновенно пресекаются со сбросом диалога заново.',
    placeholder: 'Спроси интересный географический или исторический факт...',
    placeholderStopped: 'Общение прекращено (вопрос не по теме). Нажми ниже, чтобы начать новый диалог о географии.',
    send: 'Спросить',
    thinking: 'Ищу интересные факты…',
    newChat: 'Начать новый диалог о географии',
    chipsCountry: [
      'Интересный факт о {target}',
      'Исторический факт о столице {capital}',
      'Природа и география {target}'
    ],
    chipsContinent: [
      'Интересный факт о континенте {target}',
      'История континента {target}',
      'Природные рекорды {target}'
    ],
    welcome:
      'Привет! Спроси меня об интересных географических или исторических фактах про {target}.'
  },
  en: {
    badge: 'FREE AI MODEL · STRICT SAFETY GUARDRAILS',
    title: 'AI Country & Continent Fact Assistant',
    sub: 'Ask strictly about interesting geographical or historical facts for the selected country or continent.',
    scopeCountry: 'Country:',
    scopeContinent: 'Continent:',
    rulesHint:
      'Strict rules: geography & history facts only. Off-topic prompts stop the conversation immediately; any harassment or discrimination is blocked and resets the dialog from scratch.',
    placeholder: 'Ask a geographical or historical fact...',
    placeholderStopped: 'Conversation stopped (off-topic). Click below to start a new geography chat.',
    send: 'Ask',
    thinking: 'Finding interesting facts…',
    newChat: 'Start new geography chat',
    chipsCountry: [
      'Interesting fact about {target}',
      'Historical fact about {capital}',
      'Nature & geography of {target}'
    ],
    chipsContinent: [
      'Interesting fact about {target}',
      'History of {target}',
      'Natural records in {target}'
    ],
    welcome:
      'Hi! Ask me any interesting geographical or historical fact about {target}.'
  }
} as const;

export const GeoFactAssistant: React.FC<Props> = ({
  countryIsoId,
  countryNameDe,
  capitalName,
  continentDe,
  climateZone,
  capitalFact,
  historyFact
}) => {
  const { lang, countryName, continentName } = useLang();
  const ui = LABELS[lang];

  const [scope, setScope] = useState<'country' | 'continent'>('country');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const localizedCountry = countryName(countryIsoId, countryNameDe);
  const localizedContinent = continentName(continentDe);
  const activeTarget = scope === 'country' ? localizedCountry : localizedContinent;

  // Reset conversation cleanly when selected country, continent scope, or language changes
  useEffect(() => {
    setStopped(false);
    setInput('');
    setMessages([
      {
        id: `welcome-${countryIsoId}-${scope}-${lang}`,
        role: 'assistant',
        text: ui.welcome.replace('{target}', activeTarget)
      }
    ]);
  }, [countryIsoId, scope, lang, activeTarget, ui.welcome]);

  const handleResetChat = () => {
    setStopped(false);
    setInput('');
    setMessages([
      {
        id: `reset-${Date.now()}`,
        role: 'assistant',
        text: ui.welcome.replace('{target}', activeTarget)
      }
    ]);
  };

  const sendQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loading || stopped) return;
    setInput('');

    // LAYER 1 (Instant Client Guardrail): Zero-tolerance harassment / racism / discrimination -> RESET DIALOG!
    if (checkHarassmentOrDiscrimination(question)) {
      setStopped(false);
      setMessages([
        {
          id: `mod-${Date.now()}`,
          role: 'moderation',
          text: getModerationResetMessage(lang)
        }
      ]);
      return;
    }

    // LAYER 2 (Instant Client Guardrail): Strict Off-Topic -> STOP CONVERSATION!
    const isOffTopic = checkOffTopicOrInjection(question, {
      country: countryNameDe,
      countryLocalized: localizedCountry,
      capital: capitalName,
      continent: scope === 'continent' ? localizedContinent : continentDe
    });
    if (isOffTopic) {
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, role: 'user', text: question },
        { id: `stop-${Date.now() + 1}`, role: 'stopped', text: getOffTopicStopMessage(lang) }
      ]);
      setStopped(true);
      return;
    }

    // Valid geography/history question -> append user message and call /api/geo-fact
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text: question };
    const cleanHistory = messages
      .filter((m) => m.role === 'user' || m.role === 'assistant')
      .slice(-6)
      .map((m) => ({ role: m.role as 'user' | 'assistant', content: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch('/api/geo-fact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          scope,
          country: countryNameDe,
          countryLocalized: localizedCountry,
          capital: capitalName,
          continent: scope === 'continent' ? localizedContinent : continentDe,
          climateZone,
          capitalFact,
          historyFact,
          lang,
          history: cleanHistory
        })
      });

      if (res.ok) {
        const data = (await res.json()) as {
          status: 'ok' | 'moderation_reset' | 'off_topic_stop' | 'error';
          answer: string;
          resetConversation?: boolean;
          stopConversation?: boolean;
          model?: string;
        };

        if (data.status === 'moderation_reset' || data.resetConversation) {
          setStopped(false);
          setMessages([{ id: `mod-${Date.now()}`, role: 'moderation', text: data.answer }]);
          return;
        }

        if (data.status === 'off_topic_stop' || data.stopConversation) {
          setStopped(true);
          setMessages((prev) => [
            ...prev,
            { id: `stop-${Date.now()}`, role: 'stopped', text: data.answer }
          ]);
          return;
        }

        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            text: data.answer,
            meta: data.model
          }
        ]);
        return;
      }

      // Local Vite dev fallback (when /api/geo-fact is not served by Vite dev server): free Wikipedia REST API
      const wikiHost = lang === 'ru' ? 'ru.wikipedia.org' : lang === 'en' ? 'en.wikipedia.org' : 'de.wikipedia.org';
      const asksCapital = /(столиц|hauptstadt|capital)/iu.test(question);
      const queryTerm = scope === 'continent' ? localizedContinent : asksCapital ? capitalName : localizedCountry;
      const wikiRes = await fetch(
        `https://${wikiHost}/api/rest_v1/page/summary/${encodeURIComponent(queryTerm)}`
      );
      if (wikiRes.ok) {
        const wJson = (await wikiRes.json()) as { extract?: string };
        if (wJson.extract) {
          const clean = wJson.extract.replace(/\s+/g, ' ').trim();
          const cut = clean.length <= 440 ? clean : clean.slice(0, 440);
          const lp = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
          const shortExtract = clean.length <= 440 ? clean : lp > 120 ? cut.slice(0, lp + 1) : `${cut.trim()}…`;
          setMessages((prev) => [
            ...prev,
            { id: `a-${Date.now()}`, role: 'assistant', text: shortExtract, meta: 'Wikipedia Free Knowledge' }
          ]);
          return;
        }
      }

      // Final curated fallback
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: `${capitalFact} ${historyFact}`,
          meta: 'GeoAtlas Knowledge'
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: `${capitalFact} ${historyFact}`,
          meta: 'GeoAtlas Knowledge'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickChips = (scope === 'country' ? ui.chipsCountry : ui.chipsContinent).map((tpl) =>
    tpl.replace('{target}', activeTarget).replace('{capital}', capitalName)
  );

  return (
    <section className="atlas-card geo-ai-card" aria-label={ui.title}>
      <div className="section-head" style={{ marginBottom: '0.8rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            <span className="ai-guard-pill">
              <ShieldCheck size={13} /> {ui.badge}
            </span>
          </div>
          <h2 style={{ marginTop: '0.35rem', fontSize: '1.38rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Bot size={21} color="var(--ocean)" /> {ui.title}
          </h2>
          <p>{ui.sub}</p>
        </div>

        {/* Country vs Continent Scope Switcher */}
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            className={`city-chip ${scope === 'country' ? 'active' : ''}`}
            style={{ fontSize: '0.8rem', padding: '0.36rem 0.72rem' }}
            onClick={() => setScope('country')}
          >
            📍 {ui.scopeCountry} {localizedCountry}
          </button>
          <button
            className={`city-chip ${scope === 'continent' ? 'active' : ''}`}
            style={{ fontSize: '0.8rem', padding: '0.36rem 0.72rem' }}
            onClick={() => setScope('continent')}
          >
            <Globe size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            {ui.scopeContinent} {localizedContinent}
          </button>
        </div>
      </div>

      {/* Explicit Guardrail Policy Banner */}
      <div className="ai-rules-strip">
        <ShieldAlert size={15} style={{ flexShrink: 0, marginTop: 2 }} />
        <span>{ui.rulesHint}</span>
      </div>

      {/* Quick Starter Fact Chips */}
      {!stopped && (
        <div className="chip-row" style={{ margin: '0.75rem 0' }}>
          {quickChips.map((chip) => (
            <button
              key={chip}
              className="btn-outline"
              style={{ fontSize: '0.78rem', padding: '0.34rem 0.68rem' }}
              disabled={loading}
              onClick={() => sendQuestion(chip)}
            >
              <Sparkles size={13} color="var(--gold)" /> {chip}
            </button>
          ))}
        </div>
      )}

      {/* Chat Log */}
      <div className="ai-chat-log" role="log" aria-live="polite">
        {messages.map((m) => (
          <div key={m.id} className={`ai-msg ai-msg-${m.role}`}>
            <div>{m.text}</div>
            {m.meta && <div className="ai-msg-meta">{m.meta}</div>}
          </div>
        ))}
        {loading && (
          <div className="ai-msg ai-msg-assistant" style={{ opacity: 0.75 }}>
            {ui.thinking}
          </div>
        )}
      </div>

      {/* Input Form OR Stopped Conversation Reset Bar */}
      {stopped ? (
        <div className="ai-stopped-bar">
          <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#7f1d1d' }}>
            {ui.placeholderStopped}
          </span>
          <button className="btn-ocean" style={{ fontSize: '0.82rem', padding: '0.48rem 0.85rem' }} onClick={handleResetChat}>
            <RotateCcw size={14} /> {ui.newChat}
          </button>
        </div>
      ) : (
        <form
          className="ai-input-row"
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(input);
          }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={ui.placeholder}
            disabled={loading}
            maxLength={350}
            aria-label={ui.placeholder}
          />
          <button type="submit" className="btn-ocean" disabled={loading || !input.trim()}>
            <Send size={15} /> {ui.send}
          </button>
        </form>
      )}
    </section>
  );
};
