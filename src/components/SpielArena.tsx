import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  FlipHorizontal,
  Gamepad2,
  RotateCcw,
  Sparkles,
  Sun,
  Table2
} from 'lucide-react';
import {
  EXPEDITION_QUIZ,
  FLASHCARDS,
  SORT_ITEMS,
  SORT_ZONES,
  TABLE_DETECTIVE_DATA
} from '../data/gamesData';

interface Props {
  onReward: (xp: number, reason: string, badgeId?: string) => void;
}

type GameTab = 'sort' | 'table' | 'cards' | 'quiz';

export const SpielArena: React.FC<Props> = ({ onReward }) => {
  const [tab, setTab] = useState<GameTab>('sort');

  // 1. Klimazonen-Sortierer State
  const [sortIdx, setSortIdx] = useState(0);
  const [sortScore, setSortScore] = useState(0);
  const [sortFeedback, setSortFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [sortDone, setSortDone] = useState(false);

  // 2. Tabellen-Detektiv State
  const [tdAnswers, setTdAnswers] = useState<Record<string, number>>({});

  // 3. Flashcards State
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [knownCards, setKnownCards] = useState<string[]>([]);

  // 4. Expedition Quiz State
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPicked, setQuizPicked] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentSortItem = SORT_ITEMS[sortIdx];

  const handleSortGuess = (zoneId: string) => {
    if (sortDone || !currentSortItem) return;
    const isOk = currentSortItem.zone === zoneId;
    const nextScore = isOk ? sortScore + 1 : sortScore;
    if (isOk) setSortScore(nextScore);

    const correctZoneTitle = SORT_ZONES.find((z) => z.id === currentSortItem.zone)?.title ?? '';
    setSortFeedback({
      ok: isOk,
      msg: isOk
        ? `Richtig! „${currentSortItem.label}“ gehört in die ${correctZoneTitle}.`
        : `Fast! „${currentSortItem.label}“ gehört in die ${correctZoneTitle} (${currentSortItem.hint})`
    });

    if (sortIdx + 1 >= SORT_ITEMS.length) {
      setSortDone(true);
      if (nextScore >= 6) {
        onReward(40, `Klimazonen-Sortierer mit ${nextScore}/${SORT_ITEMS.length} gemeistert!`, 'sort-profi');
      } else {
        onReward(15, `Klimazonen-Sortierer gespielt (${nextScore}/${SORT_ITEMS.length})!`);
      }
    } else {
      setSortIdx((i) => i + 1);
    }
  };

  const resetSort = () => {
    setSortIdx(0);
    setSortScore(0);
    setSortFeedback(null);
    setSortDone(false);
  };

  const handleTdAnswer = (qId: string, optIdx: number, correctIdx: number) => {
    if (tdAnswers[qId] !== undefined) return;
    const next = { ...tdAnswers, [qId]: optIdx };
    setTdAnswers(next);
    if (optIdx === correctIdx) {
      onReward(15, 'Tabellen-Detektiv-Frage gelöst!');
    }
    const allDone = TABLE_DETECTIVE_DATA.questions.every((q) => next[q.id] !== undefined);
    const totalOk = TABLE_DETECTIVE_DATA.questions.filter((q) => next[q.id] === q.correctIndex).length;
    if (allDone && totalOk >= 2) {
      onReward(30, 'Tabellen-Detektiv erfolgreich abgeschlossen!', 'table-profi');
    }
  };

  const currentCard = FLASHCARDS[cardIdx];

  const handleQuizPick = (optIdx: number) => {
    if (quizPicked !== null) return;
    setQuizPicked(optIdx);
    const q = EXPEDITION_QUIZ[quizIdx];
    if (optIdx === q.correctIndex) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleQuizNext = () => {
    if (quizIdx + 1 >= EXPEDITION_QUIZ.length) {
      setQuizFinished(true);
      if (quizScore >= 6) {
        onReward(50, `Expeditions-Quiz mit ${quizScore}/${EXPEDITION_QUIZ.length} bestanden!`, 'quiz-profi');
      } else {
        onReward(20, `Expeditions-Quiz beendet (${quizScore}/${EXPEDITION_QUIZ.length})!`);
      }
    } else {
      setQuizIdx((i) => i + 1);
      setQuizPicked(null);
    }
  };

  const resetQuiz = () => {
    setQuizIdx(0);
    setQuizPicked(null);
    setQuizScore(0);
    setQuizFinished(false);
  };

  return (
    <div>
      <div className="section-head">
        <div>
          <h2>Spiel-Arena: Lernen &amp; Entdecken mit Spaß</h2>
          <p>
            Trainiere Klimazonen, lies knifflige Tabellen aus, pauke Fachbegriffe mit Lernkarten
            und hol dir Stempel für deinen Forscherpass!
          </p>
        </div>
      </div>

      <div className="subtabs">
        <button className={`subtab-btn ${tab === 'sort' ? 'active' : ''}`} onClick={() => setTab('sort')}>
          <Sun size={17} /> Klimazonen-Sortierer
        </button>
        <button className={`subtab-btn ${tab === 'table' ? 'active' : ''}`} onClick={() => setTab('table')}>
          <Table2 size={17} /> Tabellen-Detektiv
        </button>
        <button className={`subtab-btn ${tab === 'cards' ? 'active' : ''}`} onClick={() => setTab('cards')}>
          <FlipHorizontal size={17} /> Fachbegriffe-Karten
        </button>
        <button className={`subtab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <Gamepad2 size={17} /> Großes Expeditions-Quiz
        </button>
      </div>

      {/* GAME 1: Klimazonen-Sortierer */}
      {tab === 'sort' && (
        <div className="atlas-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
            <div>
              <h3>Klimazonen-Sortierer</h3>
              <p style={{ margin: '0.2rem 0 0', color: 'var(--ink-soft)' }}>
                Ordne jede Karte der richtigen Klimazone zu! Ab 6 von 8 Treffern bekommst du das Abzeichen „Zonen-Sortierer“.
              </p>
            </div>
            <span className="done-pill">Punkte: {sortScore} / {SORT_ITEMS.length}</span>
          </div>

          {!sortDone ? (
            <>
              <div
                style={{
                  background: 'linear-gradient(135deg, #fffdf8 0%, #fef3c7 100%)',
                  border: '2px solid #eab308',
                  borderRadius: '16px',
                  padding: '1.4rem',
                  textAlign: 'center',
                  marginBottom: '1.1rem'
                }}
              >
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#92400e', textTransform: 'uppercase' }}>
                  Karte {sortIdx + 1} von {SORT_ITEMS.length}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 800, margin: '0.35rem 0' }}>
                  {currentSortItem.label}
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--ink-soft)' }}>Hinweis: {currentSortItem.hint}</div>
              </div>

              <div className="grid-4">
                {SORT_ZONES.map((z) => (
                  <button
                    key={z.id}
                    className="topic-card"
                    style={{ borderColor: z.color, textAlign: 'center', alignItems: 'center' }}
                    onClick={() => handleSortGuess(z.id)}
                  >
                    <span
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: '50%',
                        background: z.color,
                        display: 'inline-block'
                      }}
                    />
                    <h4 style={{ fontSize: '1.05rem', color: z.color }}>{z.title}</h4>
                    <p style={{ fontSize: '0.83rem' }}>{z.desc}</p>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '1.5rem 1rem' }}>
              <Award size={44} color="#c9821d" />
              <h3 style={{ marginTop: '0.5rem', fontSize: '1.5rem' }}>
                Runde beendet: {sortScore} von {SORT_ITEMS.length} richtig!
              </h3>
              <p style={{ color: 'var(--ink-soft)' }}>
                {sortScore >= 6
                  ? 'Stark! Du kennst dich in den Klimazonen der Erde richtig gut aus.'
                  : 'Guter Versuch! Spiel einfach noch eine Runde, um mindestens 6 Treffer zu erreichen.'}
              </p>
              <button className="btn-ocean" onClick={resetSort}>
                <RotateCcw size={16} /> Nochmal spielen
              </button>
            </div>
          )}

          {sortFeedback && <div className={`feedback-banner ${sortFeedback.ok ? 'ok' : 'err'}`}>{sortFeedback.msg}</div>}
        </div>
      )}

      {/* GAME 2: Tabellen-Detektiv */}
      {tab === 'table' && (
        <div className="atlas-card">
          <div style={{ marginBottom: '0.8rem' }}>
            <h3>📊 Tabellen-Detektiv: Daten vergleichen wie im Gymnasium</h3>
            <p style={{ margin: '0.25rem 0 0', color: 'var(--ink-soft)' }}>
              Im Geographieunterricht bekommst du oft eine Datentabelle und musst daraus clever Schlüsse ziehen. Lies die Tabelle genau und löse die 3 Fälle!
            </p>
          </div>

          <div className="table-wrap">
            <table className="geo-table">
              <thead>
                <tr>
                  {TABLE_DETECTIVE_DATA.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TABLE_DETECTIVE_DATA.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ display: 'grid', gap: '1rem', marginTop: '1.15rem' }}>
            {TABLE_DETECTIVE_DATA.questions.map((q, idx) => {
              const chosen = tdAnswers[q.id];
              const answered = chosen !== undefined;
              const isOk = chosen === q.correctIndex;
              return (
                <div key={q.id} style={{ background: 'var(--parchment-bg)', padding: '1rem', borderRadius: '14px', border: '1px solid var(--parchment-border)' }}>
                  <div style={{ fontWeight: 800, marginBottom: '0.5rem' }}>
                    Fall {idx + 1}: {q.question}
                  </div>
                  <div className="option-list" style={{ margin: 0 }}>
                    {q.options.map((opt, optIdx) => {
                      const showRight = answered && optIdx === q.correctIndex;
                      const showWrong = answered && chosen === optIdx && !isOk;
                      return (
                        <button
                          key={optIdx}
                          disabled={answered}
                          onClick={() => handleTdAnswer(q.id, optIdx, q.correctIndex)}
                          className={`option-btn ${showRight ? 'correct' : ''} ${showWrong ? 'wrong' : ''}`}
                        >
                          <span>{opt}</span>
                          {showRight && <CheckCircle2 size={17} color="#15803d" />}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div className={`feedback-banner ${isOk ? 'ok' : 'err'}`}>
                      {isOk ? 'Richtig kombiniert! ' : 'Schau nochmal in die Spalten: '}
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* GAME 3: Fachbegriffe-Lernkarten */}
      {tab === 'cards' && (
        <div className="atlas-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div>
              <h3>Fachbegriffe-Trainer (Klicke auf die Karte zum Umdrehen)</h3>
              <p style={{ margin: '0.2rem 0 0', color: 'var(--ink-soft)' }}>
                Diese 12 Begriffe tauchen in fast jeder Geographie-Arbeit der 6. und 7. Klasse auf!
              </p>
            </div>
            <span className="done-pill">
              Gewusst: {knownCards.length} / {FLASHCARDS.length}
            </span>
          </div>

          <div className="flashcard-scene">
            <div className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped((f) => !f)}>
              <span className="grade-pill" style={{ marginBottom: '0.7rem' }}>
                {currentCard.category} · Karte {cardIdx + 1}/{FLASHCARDS.length}
              </span>
              {!flipped ? (
                <>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: 'var(--ocean-dark)' }}>
                    {currentCard.term}
                  </div>
                  <p style={{ color: 'var(--ink-muted)', marginTop: '0.8rem', fontSize: '0.88rem' }}>
                    Klicke hier, um Erklärung &amp; Beispiel aufzudecken →
                  </p>
                </>
              ) : (
                <>
                  <div style={{ fontWeight: 800, fontSize: '1.12rem', color: 'var(--ink)', marginBottom: '0.5rem' }}>
                    {currentCard.definition}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--ocean-dark)', background: '#fff', padding: '0.55rem 0.9rem', borderRadius: '10px', border: '1px solid #9bd1d6' }}>
                    <strong>Beispiel:</strong> {currentCard.example}
                  </div>
                </>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              <button
                className="btn-outline"
                onClick={() => {
                  setCardIdx((i) => (i - 1 + FLASHCARDS.length) % FLASHCARDS.length);
                  setFlipped(false);
                }}
              >
                ← Zurück
              </button>
              <button
                className="btn-ocean"
                onClick={() => {
                  if (!knownCards.includes(currentCard.id)) {
                    setKnownCards((prev) => [...prev, currentCard.id]);
                    onReward(10, `Fachbegriff „${currentCard.term}“ gemeistert!`);
                  }
                  setCardIdx((i) => (i + 1) % FLASHCARDS.length);
                  setFlipped(false);
                }}
              >
                <CheckCircle2 size={16} /> Gewusst! (+10 XP)
              </button>
              <button
                className="btn-outline"
                onClick={() => {
                  setCardIdx((i) => (i + 1) % FLASHCARDS.length);
                  setFlipped(false);
                }}
              >
                Nächste →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GAME 4: Großes Expeditions-Quiz */}
      {tab === 'quiz' && (
        <div className="atlas-card">
          {!quizFinished ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--terracotta)', fontWeight: 800 }}>
                  <Sparkles size={17} />
                  Frage {quizIdx + 1} von {EXPEDITION_QUIZ.length} · Thema: {EXPEDITION_QUIZ[quizIdx].topic}
                </div>
                <span className="done-pill">Punkte: {quizScore}</span>
              </div>

              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.9rem' }}>
                {EXPEDITION_QUIZ[quizIdx].question}
              </h3>

              <div className="option-list">
                {EXPEDITION_QUIZ[quizIdx].options.map((opt, idx) => {
                  const answered = quizPicked !== null;
                  const showRight = answered && idx === EXPEDITION_QUIZ[quizIdx].correctIndex;
                  const showWrong = answered && quizPicked === idx && idx !== EXPEDITION_QUIZ[quizIdx].correctIndex;
                  return (
                    <button
                      key={idx}
                      disabled={answered}
                      onClick={() => handleQuizPick(idx)}
                      className={`option-btn ${showRight ? 'correct' : ''} ${showWrong ? 'wrong' : ''}`}
                    >
                      <span>{opt}</span>
                      {showRight && <CheckCircle2 size={18} color="#15803d" />}
                    </button>
                  );
                })}
              </div>

              {quizPicked !== null && (
                <>
                  <div
                    className={`feedback-banner ${
                      quizPicked === EXPEDITION_QUIZ[quizIdx].correctIndex ? 'ok' : 'err'
                    }`}
                  >
                    {quizPicked === EXPEDITION_QUIZ[quizIdx].correctIndex ? 'Richtig! ' : 'Leider falsch! '}
                    {EXPEDITION_QUIZ[quizIdx].explanation}
                  </div>
                  <div style={{ marginTop: '0.9rem' }}>
                    <button className="btn-ocean" onClick={handleQuizNext}>
                      {quizIdx + 1 >= EXPEDITION_QUIZ.length ? 'Ergebnis anzeigen' : 'Nächste Frage →'}
                    </button>
                  </div>
                </>
              )}
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '1.5rem 1rem' }}>
              <Award size={48} color="#c9821d" />
              <h3 style={{ marginTop: '0.5rem', fontSize: '1.6rem' }}>
                Expeditions-Quiz geschafft: {quizScore} / {EXPEDITION_QUIZ.length} Punkte!
              </h3>
              <p style={{ color: 'var(--ink-soft)', maxWidth: '50ch', margin: '0.5rem auto 1.2rem' }}>
                {quizScore >= 6
                  ? 'Hervorragend! Du bist bestens vorbereitet für Geographie in der 6. und 7. Klasse am Gymnasium.'
                  : 'Super Einsatz! Schau dir die Methoden-Werkstatt oder die Kapitel-Tabellen noch einmal an und probiere es erneut.'}
              </p>
              <button className="btn-ocean" onClick={resetQuiz}>
                <RotateCcw size={16} /> Neues Quiz starten
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
