import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  Gamepad2,
  Layers,
  Map,
  Mountain,
  Ruler,
  Sprout,
  Sun,
  Thermometer,
  Wrench
} from 'lucide-react';
import { CURRICULUM_TOPICS, OPERATOREN_GUIDE } from '../data/curriculum';
import { MethodTab } from './MethodenLab';
import { PageView } from './HeaderNav';

interface Props {
  completedTopics: string[];
  onOpenTopic: (topicId: string) => void;
  onOpenMethod: (tab: MethodTab) => void;
  onNavigate: (page: PageView) => void;
}

export function renderTopicIcon(icon: string, size = 20) {
  switch (icon) {
    case 'compass':
      return <Compass size={size} />;
    case 'sun':
      return <Sun size={size} />;
    case 'map':
      return <Map size={size} />;
    case 'flame':
      return <Flame size={size} />;
    case 'sprout':
      return <Sprout size={size} />;
    case 'mountain':
      return <Mountain size={size} />;
    default:
      return <BookOpen size={size} />;
  }
}

export const AtlasHome: React.FC<Props> = ({
  completedTopics,
  onOpenTopic,
  onOpenMethod,
  onNavigate
}) => {
  return (
    <div style={{ display: 'grid', gap: '2.25rem' }}>
      {/* Hero Banner */}
      <section className="hero-atlas" style={{ marginBottom: 0 }}>
        <div className="hero-grid">
          <div>
            <div className="hero-kicker">
              <Compass size={15} />
              Geographie / Erdkunde · 6. &amp; 7. Klasse Gymnasium
            </div>
            <h1>Entdecke die Welt wie im deutschen Gymnasium!</h1>
            <p>
              Welche Themen lernt man in Klasse 6 und 7? Wie wertet man ein Klimadiagramm aus,
              rechnet Maßstäbe um oder liest Tabellen und Karten? Hier kannst du alles interaktiv
              ausprobieren, verstehen und spielerisch Punkte sammeln!
            </p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => onOpenMethod('klima')}>
                <Wrench size={18} /> Zur Methoden-Werkstatt
              </button>
              <button className="btn-secondary" onClick={() => onOpenTopic('europa')}>
                <BookOpen size={18} /> Themen-Atlas öffnen
              </button>
              <button className="btn-secondary" onClick={() => onNavigate('spiele')}>
                <Gamepad2 size={18} /> Direkt spielen
              </button>
            </div>
          </div>

          <div className="hero-card-panel">
            <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#fde68a' }}>
              Deine Expeditions-Ausrüstung
            </div>
            <div className="hero-stat-list">
              <div className="hero-stat-item">
                <Thermometer size={20} color="#fde68a" />
                <div>
                  <strong>Klimadiagramm-Labor</strong>
                  <div style={{ fontSize: '0.78rem', opacity: 0.85 }}>5 Weltstädte, Arid/Humid &amp; 4-Schritte-Plan</div>
                </div>
              </div>
              <div className="hero-stat-item">
                <Ruler size={20} color="#86efac" />
                <div>
                  <strong>Maßstab &amp; Gradnetz-Navigator</strong>
                  <div style={{ fontSize: '0.78rem', opacity: 0.85 }}>5-Nullen-Trick &amp; Koordinaten-Suche</div>
                </div>
              </div>
              <div className="hero-stat-item">
                <BookOpen size={20} color="#7dd3fc" />
                <div>
                  <strong>6 Gymnasium-Kapitel + Tabellen</strong>
                  <div style={{ fontSize: '0.78rem', opacity: 0.85 }}>Sachtexte, Vergleiche, Merksätze &amp; Operatoren</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methoden-Werkstatt Quick Cards */}
      <section>
        <div className="section-head">
          <div>
            <h2>Interaktives Methoden-Praktikum</h2>
            <p>
              Im Gymnasium zählt nicht nur Auswendiglernen – sondern die richtige Arbeitsmethode!
              Starte direkt in einem der vier Mitmach-Labore:
            </p>
          </div>
          <button className="btn-outline" onClick={() => onNavigate('methoden')}>
            Alle Werkzeuge <ArrowRight size={15} />
          </button>
        </div>

        <div className="grid-4">
          <button className="topic-card" onClick={() => onOpenMethod('klima')}>
            <div className="topic-icon-box" style={{ background: '#c84b31' }}>
              <Thermometer size={21} />
            </div>
            <h3>Klimadiagramme</h3>
            <p>Walter-Lieth-Diagramme anklicken, Temperatur &amp; Niederschlag ablesen und aride Monate finden.</p>
            <div className="topic-meta">
              <span>5 Städte testen</span>
              <ArrowRight size={16} />
            </div>
          </button>

          <button className="topic-card" onClick={() => onOpenMethod('massstab')}>
            <div className="topic-icon-box" style={{ background: '#2e7d5b' }}>
              <Ruler size={21} />
            </div>
            <h3>Maßstab-Lineal</h3>
            <p>Strecken messen, 5-Nullen-Trick anwenden und echte Entfernungen in m und km berechnen.</p>
            <div className="topic-meta">
              <span>5 Rechen-Missionen</span>
              <ArrowRight size={16} />
            </div>
          </button>

          <button className="topic-card" onClick={() => onOpenMethod('gradnetz')}>
            <div className="topic-icon-box" style={{ background: '#0f6b74' }}>
              <Compass size={21} />
            </div>
            <h3>Gradnetz-Navigator</h3>
            <p>Mit Äquator, Nullmeridian, Breiten- und Längengraden Städte auf der ganzen Erde aufspüren.</p>
            <div className="topic-meta">
              <span>8 Weltziele suchen</span>
              <ArrowRight size={16} />
            </div>
          </button>

          <button className="topic-card" onClick={() => onOpenMethod('karten')}>
            <div className="topic-icon-box" style={{ background: '#c9821d' }}>
              <Layers size={21} />
            </div>
            <h3>Karten &amp; Höhenprofil</h3>
            <p>Physische, thematische und topografische Karten vergleichen und über das Alpenprofil wandern.</p>
            <div className="topic-meta">
              <span>3 Karten-Ebenen</span>
              <ArrowRight size={16} />
            </div>
          </button>
        </div>
      </section>

      {/* Curriculum Topics */}
      <section>
        <div className="section-head">
          <div>
            <h2>Lehrplan-Atlas: Themen der 6. &amp; 7. Klasse</h2>
            <p>
              Jedes Kapitel zeigt dir Sachtexte, Vergleichstabellen, Merksätze, Fachbegriffe und
              einen kleinen Wissenstest ({completedTopics.length} von {CURRICULUM_TOPICS.length} abgeschlossen).
            </p>
          </div>
        </div>

        <div className="grid-3">
          {CURRICULUM_TOPICS.map((topic) => {
            const done = completedTopics.includes(topic.id);
            return (
              <button
                key={topic.id}
                className="topic-card"
                onClick={() => onOpenTopic(topic.id)}
              >
                <div className="topic-card-top">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div className="topic-icon-box" style={{ background: topic.accentColor }}>
                      {renderTopicIcon(topic.badgeIcon, 20)}
                    </div>
                    <span className="grade-pill">{topic.grade}</span>
                  </div>
                  {done && (
                    <span className="done-pill">
                      <CheckCircle2 size={14} /> Geschafft
                    </span>
                  )}
                </div>

                <h3>{topic.title}</h3>
                <p>{topic.subtitle}</p>

                <div className="topic-meta">
                  <span>{topic.tables.length} Tabelle{topic.tables.length > 1 ? 'n' : ''} · {topic.readingTime}</span>
                  <span>Öffnen <ArrowRight size={14} style={{ verticalAlign: 'middle' }} /></span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* How Gymnasium teaches: Operatoren overview */}
      <section className="atlas-card">
        <div className="section-head" style={{ marginBottom: '0.85rem' }}>
          <div>
            <h2>So funktionieren Aufgaben im Gymnasium (Operatoren)</h2>
            <p>
              In deutschen Gymnasien beginnt fast jede Frage mit einem Signalwort (Operator).
              Wenn du diese 5 Wörter kennst, weißt du in jeder Klassenarbeit genau, was gefragt ist!
            </p>
          </div>
        </div>

        <div className="table-wrap" style={{ marginBottom: 0 }}>
          <table className="geo-table">
            <thead>
              <tr>
                <th>Operator</th>
                <th>Anforderung</th>
                <th>Was wird verlangt?</th>
                <th>Beispiel aus dem Unterricht</th>
              </tr>
            </thead>
            <tbody>
              {OPERATOREN_GUIDE.map((op) => (
                <tr key={op.operator}>
                  <td>{op.operator}</td>
                  <td>
                    <span className="grade-pill">{op.level}</span>
                  </td>
                  <td>{op.meaning}</td>
                  <td style={{ color: 'var(--ink-soft)' }}>{op.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
