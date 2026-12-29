import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  Sparkles,
  Wrench
} from 'lucide-react';
import { CURRICULUM_TOPICS } from '../data/curriculum';
import { MethodTab } from './MethodenLab';
import { renderTopicIcon } from './AtlasHome';

interface Props {
  selectedTopicId: string;
  completedTopics: string[];
  onSelectTopic: (id: string) => void;
  onCompleteTopic: (id: string) => void;
  onOpenMethod: (tab: MethodTab) => void;
  onReward: (xp: number, reason: string, badgeId?: string) => void;
}

export const TopicExplorer: React.FC<Props> = ({
  selectedTopicId,
  completedTopics,
  onSelectTopic,
  onCompleteTopic,
  onOpenMethod,
  onReward
}) => {
  const topic = CURRICULUM_TOPICS.find((t) => t.id === selectedTopicId) ?? CURRICULUM_TOPICS[0];
  const [showModelAnswer, setShowModelAnswer] = useState(false);
  const [checkAnswers, setCheckAnswers] = useState<Record<string, number[]>>({});

  const topicAnswers = checkAnswers[topic.id] ?? [];
  const allAnswered = topic.miniCheck.every((_, i) => topicAnswers[i] !== undefined);
  const correctCount = topic.miniCheck.reduce(
    (sum, q, i) => sum + (topicAnswers[i] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSelectOption = (qIdx: number, optIdx: number) => {
    if (topicAnswers[qIdx] !== undefined) return;
    const updated = [...topicAnswers];
    updated[qIdx] = optIdx;
    setCheckAnswers((prev) => ({ ...prev, [topic.id]: updated }));

    const isRight = topic.miniCheck[qIdx].correctIndex === optIdx;
    if (isRight) {
      onReward(15, `Richtige Antwort im Kapitel „${topic.title}“!`);
    }

    const nowComplete = topic.miniCheck.every((_, i) => updated[i] !== undefined);
    if (nowComplete && !completedTopics.includes(topic.id)) {
      onCompleteTopic(topic.id);
      onReward(30, `Kapitel „${topic.title}“ abgeschlossen!`, 'first-topic');
    }
  };

  return (
    <div style={{ display: 'grid', gap: '1.35rem' }}>
      {/* Topic Selector Ribbon */}
      <div className="subtabs" style={{ marginBottom: 0 }}>
        {CURRICULUM_TOPICS.map((t) => {
          const isDone = completedTopics.includes(t.id);
          return (
            <button
              key={t.id}
              className={`subtab-btn ${t.id === topic.id ? 'active' : ''}`}
              onClick={() => {
                onSelectTopic(t.id);
                setShowModelAnswer(false);
              }}
            >
              {isDone && <CheckCircle2 size={15} color={t.id === topic.id ? '#fde68a' : '#2e7d5b'} />}
              <span>{t.title}</span>
              <span style={{ fontSize: '0.72rem', opacity: 0.8 }}>({t.grade})</span>
            </button>
          );
        })}
      </div>

      {/* Main Topic Sheet */}
      <article className="atlas-card" style={{ padding: '1.75rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '1rem',
            flexWrap: 'wrap',
            borderBottom: '2px solid var(--parchment-border)',
            paddingBottom: '1.15rem',
            marginBottom: '1.35rem'
          }}
        >
          <div style={{ display: 'flex', gap: '0.95rem', alignItems: 'center' }}>
            <div className="topic-icon-box" style={{ width: 52, height: 52, background: topic.accentColor }}>
              {renderTopicIcon(topic.badgeIcon, 26)}
            </div>
            <div>
              <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', marginBottom: '0.3rem', flexWrap: 'wrap' }}>
                <span className="grade-pill">{topic.grade}</span>
                <span className="grade-pill">Lesezeit: {topic.readingTime}</span>
                {completedTopics.includes(topic.id) && (
                  <span className="done-pill">
                    <CheckCircle2 size={14} /> Kapitel erledigt
                  </span>
                )}
              </div>
              <h2 style={{ fontSize: '1.75rem' }}>{topic.title}</h2>
              <p style={{ margin: '0.2rem 0 0', color: 'var(--ink-soft)' }}>{topic.subtitle}</p>
            </div>
          </div>

          {topic.linkedMethodTab && (
            <button className="btn-ocean" onClick={() => onOpenMethod(topic.linkedMethodTab!)}>
              <Wrench size={16} /> Passende Methoden-Werkstatt öffnen
            </button>
          )}
        </div>

        {/* Intro callout */}
        <p
          style={{
            fontSize: '1.03rem',
            fontWeight: 500,
            background: 'var(--parchment-bg)',
            padding: '1rem 1.2rem',
            borderRadius: '14px',
            border: '1px solid var(--parchment-border)',
            marginTop: 0
          }}
        >
          {topic.intro}
        </p>

        {/* Sachtext Sections */}
        <div style={{ display: 'grid', gap: '1.35rem', margin: '1.4rem 0' }}>
          {topic.sections.map((sec, idx) => (
            <section key={idx}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--ocean-dark)', marginBottom: '0.55rem' }}>
                {idx + 1}. {sec.heading}
              </h3>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} style={{ margin: '0 0 0.7rem', color: 'var(--ink)' }}>
                  {p}
                </p>
              ))}
              {sec.bulletPoints && (
                <ul
                  style={{
                    margin: '0.5rem 0 0',
                    padding: '0.85rem 1.15rem 0.85rem 2rem',
                    background: '#faf6ec',
                    borderRadius: '12px',
                    border: '1px solid var(--parchment-border)'
                  }}
                >
                  {sec.bulletPoints.map((bp, bIdx) => (
                    <li key={bIdx} style={{ marginBottom: '0.35rem', fontWeight: 500 }}>
                      {bp}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Gymnasium Comparison Tables */}
        {topic.tables.map((tbl, tIdx) => (
          <div key={tIdx} style={{ margin: '1.5rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.4rem' }}>
              <h3 style={{ fontSize: '1.16rem' }}>📊 {tbl.title}</h3>
              <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>{tbl.caption}</span>
            </div>
            <div className="table-wrap">
              <table className="geo-table">
                <thead>
                  <tr>
                    {tbl.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tbl.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        {/* Merke-Box */}
        <div className="merke-box">
          <div className="merke-title">
            <Lightbulb size={19} />
            Merke! – Das Wichtigste für dein Heft
          </div>
          <ul>
            {topic.merksaetze.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </div>

        {/* Key Terms Glossary */}
        <div style={{ margin: '1.5rem 0' }}>
          <h3 style={{ fontSize: '1.18rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <BookOpen size={18} color="var(--ocean)" />
            Wichtige Fachbegriffe
          </h3>
          <div className="grid-2" style={{ gap: '0.75rem' }}>
            {topic.keyTerms.map((kt) => (
              <div
                key={kt.term}
                style={{
                  background: '#fff',
                  border: '1.5px solid var(--parchment-border)',
                  borderRadius: '12px',
                  padding: '0.85rem 1rem'
                }}
              >
                <div style={{ fontWeight: 800, color: 'var(--ocean-dark)', marginBottom: '0.2rem' }}>{kt.term}</div>
                <div style={{ fontSize: '0.89rem', color: 'var(--ink-soft)' }}>{kt.definition}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Gymnasium Operator Practice Box */}
        <div className="operator-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.5rem' }}>
            <div>
              <span className="operator-chip">{topic.operatorExample.operator}</span>
              <strong style={{ color: 'var(--ocean-dark)' }}>Typische Gymnasium-Aufgabe</strong>
            </div>
            <button
              className="btn-outline"
              style={{ fontSize: '0.82rem', padding: '0.4rem 0.8rem' }}
              onClick={() => setShowModelAnswer((v) => !v)}
            >
              {showModelAnswer ? <EyeOff size={15} /> : <Eye size={15} />}
              {showModelAnswer ? 'Musterlösung verstecken' : 'Musterlösung ansehen'}
            </button>
          </div>
          <p style={{ margin: 0, fontWeight: 700 }}>{topic.operatorExample.task}</p>
          {showModelAnswer && (
            <div
              style={{
                marginTop: '0.75rem',
                padding: '0.85rem 1rem',
                background: '#fff',
                borderRadius: '10px',
                border: '1px solid #9bd1d6',
                fontSize: '0.92rem'
              }}
            >
              <strong style={{ color: 'var(--forest)' }}>So lautet eine starke Antwort: </strong>
              {topic.operatorExample.modelAnswer}
            </div>
          )}
        </div>

        {/* Mini-Check */}
        <div
          style={{
            marginTop: '1.75rem',
            background: 'var(--parchment-bg)',
            border: '2px solid var(--parchment-border)',
            borderRadius: '16px',
            padding: '1.3rem'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.9rem' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--terracotta)' }}>
              <Sparkles size={19} />
              Kapitel-Check: Hast du alles verstanden?
            </h3>
            {allAnswered && (
              <span className="done-pill">
                Ergebnis: {correctCount} / {topic.miniCheck.length} richtig
              </span>
            )}
          </div>

          <div style={{ display: 'grid', gap: '1.15rem' }}>
            {topic.miniCheck.map((q, qIdx) => {
              const chosen = topicAnswers[qIdx];
              const answered = chosen !== undefined;
              const isOk = chosen === q.correctIndex;
              return (
                <div key={qIdx} style={{ background: '#fff', padding: '1rem', borderRadius: '12px', border: '1px solid var(--parchment-border)' }}>
                  <div style={{ fontWeight: 700, marginBottom: '0.55rem' }}>
                    {qIdx + 1}. {q.question}
                  </div>
                  <div className="option-list" style={{ margin: 0 }}>
                    {q.options.map((opt, optIdx) => {
                      const showRight = answered && optIdx === q.correctIndex;
                      const showWrong = answered && chosen === optIdx && !isOk;
                      return (
                        <button
                          key={optIdx}
                          disabled={answered}
                          onClick={() => handleSelectOption(qIdx, optIdx)}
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
                      {isOk ? 'Super! ' : 'Nicht schlimm! '}
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </article>
    </div>
  );
};
