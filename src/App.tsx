import React, { useEffect, useState } from 'react';
import { ArrowRight, Award, Flame, Gamepad2, Layers, Ruler, Sun, Table2, Thermometer } from 'lucide-react';
import { HeaderNav, PageView } from './components/HeaderNav';
import { Globe3D } from './components/Globe3D';
import { Lab3D, Lab3DTab } from './components/Lab3D';
import { TabellenLab } from './components/TabellenLab';
import { TopicExplorer } from './components/TopicExplorer';
import { MethodenLab, MethodTab } from './components/MethodenLab';
import { SpielArena } from './components/SpielArena';
import { Forscherpass } from './components/Forscherpass';
import { BADGES } from './data/gamesData';
import { CURRICULUM_TOPICS, OPERATOREN_GUIDE } from './data/curriculum';
import { renderTopicIcon } from './components/AtlasHome';

const STORAGE_KEY = 'geoatlas_gymnasium_progress_v1';

interface SavedState {
  xp: number;
  badges: string[];
  completedTopics: string[];
}

function loadProgress(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { xp: 0, badges: [], completedTopics: [] };
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    return {
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : []
    };
  } catch {
    return { xp: 0, badges: [], completedTopics: [] };
  }
}

export default function App() {
  const [page, setPage] = useState<PageView>('globus');
  const [selectedTopicId, setSelectedTopicId] = useState('europa');
  const [methodTab, setMethodTab] = useState<MethodTab>('klima');
  const [lab3dTab, setLab3dTab] = useState<Lab3DTab>('volcano');
  const [progress, setProgress] = useState<SavedState>(() => loadProgress());
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(t);
  }, [toast]);

  const handleReward = (xpGain: number, reason: string, badgeId?: string) => {
    setProgress((prev) => {
      let extraXp = 0;
      const nextBadges = [...prev.badges];
      let badgeMsg = '';

      if (badgeId && !nextBadges.includes(badgeId)) {
        nextBadges.push(badgeId);
        const def = BADGES.find((b) => b.id === badgeId);
        if (def) {
          extraXp = def.xpReward;
          badgeMsg = ` · Neuer Stempel: „${def.title}“!`;
        }
      }

      setToast(`+${xpGain + extraXp} XP: ${reason}${badgeMsg}`);
      return {
        ...prev,
        xp: prev.xp + xpGain + extraXp,
        badges: nextBadges
      };
    });
  };

  const handleCompleteTopic = (topicId: string) => {
    setProgress((prev) =>
      prev.completedTopics.includes(topicId)
        ? prev
        : { ...prev, completedTopics: [...prev.completedTopics, topicId] }
    );
  };

  const handleOpenTopic = (topicId: string) => {
    setSelectedTopicId(topicId);
    setPage('themen');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMethod = (tab: MethodTab) => {
    setMethodTab(tab);
    setPage('methoden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLab3D = (tab: Lab3DTab) => {
    setLab3dTab(tab);
    setPage('lab3d');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (next: PageView) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setProgress({ xp: 0, badges: [], completedTopics: [] });
    setToast('Forscherpass wurde zurückgesetzt.');
  };

  return (
    <div className="app-shell">
      <HeaderNav
        activePage={page}
        onNavigate={handleNavigate}
        xp={progress.xp}
        badgeCount={progress.badges.length}
      />

      <main className="atlas-main">
        {page === 'globus' && (
          <div style={{ display: 'grid', gap: '2rem' }}>
            {/* Live Interactive 3D Explorer Globe right on landing! */}
            <Globe3D onReward={handleReward} onOpenTopic={handleOpenTopic} />

            {/* Quick-launch Interactive 3D Toys & Playable Labs */}
            <section>
              <div className="section-head">
                <div>
                  <h2>Noch mehr zum Drehen, Ausprobieren &amp; Spielen</h2>
                  <p>
                    Springe direkt in unsere 3D-Simulatoren, interaktiven Methoden-Werkzeuge oder die Spiel-Arena!
                  </p>
                </div>
              </div>

              <div className="grid-4">
                <button className="topic-card" onClick={() => handleOpenLab3D('volcano')}>
                  <div className="topic-icon-box" style={{ background: '#c84b31' }}>
                    <Flame size={21} />
                  </div>
                  <h3>3D-Vulkan &amp; Erde</h3>
                  <p>Vulkanausbruch starten, Vulkan &amp; Erde in 3D aufschneiden und Schichten erforschen!</p>
                  <div className="topic-meta">
                    <span>3D-Simulator öffnen</span>
                    <ArrowRight size={16} />
                  </div>
                </button>

                <button className="topic-card" onClick={() => handleOpenLab3D('seasons')}>
                  <div className="topic-icon-box" style={{ background: '#d97706' }}>
                    <Sun size={21} />
                  </div>
                  <h3>3D-Sonne &amp; Jahreszeiten</h3>
                  <p>Steuere die geneigte Erde um die Sonne und sieh live, warum Sommer &amp; Winter entstehen.</p>
                  <div className="topic-meta">
                    <span>Im 3D-Labor starten</span>
                    <ArrowRight size={16} />
                  </div>
                </button>

                <button className="topic-card" onClick={() => handleNavigate('tabellen')}>
                  <div className="topic-icon-box" style={{ background: '#0f6b74' }}>
                    <Table2 size={21} />
                  </div>
                  <h3>Tabellen-Werkstatt (10×)</h3>
                  <p>Alle Gymnasium-Tabellen anklicken, Aufbau verstehen &amp; lernen, wie man darüber schreibt!</p>
                  <div className="topic-meta">
                    <span>Tabellen &amp; Schreib-Trainer</span>
                    <ArrowRight size={16} />
                  </div>
                </button>

                <button className="topic-card" onClick={() => handleOpenMethod('klima')}>
                  <div className="topic-icon-box" style={{ background: '#2e7d5b' }}>
                    <Thermometer size={21} />
                  </div>
                  <h3>Methoden &amp; Spiel-Arena</h3>
                  <p>Klimadiagramme, Maßstab-Lineal, Gradnetz, Höhenprofil, Quiz &amp; Klimazonen-Sortierer!</p>
                  <div className="topic-meta">
                    <span>Methoden-Werkstatt</span>
                    <ArrowRight size={16} />
                  </div>
                </button>
              </div>
            </section>

            {/* Quick row for Maßstab + Karten/Höhenprofil + Lehrplan chapters */}
            <section>
              <div className="section-head">
                <div>
                  <h2>Lehrplan 6. &amp; 7. Klasse Gymnasium – Themen &amp; Tabellen</h2>
                  <p>
                    Alle wichtigen Schulbuch-Texte, Vergleichstabellen, Merksätze und Operatoren-Beispiele im Überblick:
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button className="btn-ocean" onClick={() => handleNavigate('tabellen')}>
                    <Table2 size={15} /> Alle 10 Tabellen verstehen
                  </button>
                  <button className="btn-outline" onClick={() => handleOpenMethod('massstab')}>
                    <Ruler size={15} /> Maßstab-Lineal
                  </button>
                  <button className="btn-outline" onClick={() => handleOpenMethod('karten')}>
                    <Layers size={15} /> Karten &amp; Höhenprofil
                  </button>
                  <button className="btn-outline" onClick={() => handleNavigate('spiele')}>
                    <Gamepad2 size={15} /> Spiel-Arena
                  </button>
                </div>
              </div>

              <div className="grid-3">
                {CURRICULUM_TOPICS.map((topic) => (
                  <button key={topic.id} className="topic-card" onClick={() => handleOpenTopic(topic.id)}>
                    <div className="topic-card-top">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <div className="topic-icon-box" style={{ background: topic.accentColor }}>
                          {renderTopicIcon(topic.badgeIcon, 20)}
                        </div>
                        <span className="grade-pill">{topic.grade}</span>
                      </div>
                      {progress.completedTopics.includes(topic.id) && (
                        <span className="done-pill">✓ Geschafft</span>
                      )}
                    </div>
                    <h3>{topic.title}</h3>
                    <p>{topic.subtitle}</p>
                    <div className="topic-meta">
                      <span>{topic.tables.length} Tabelle{topic.tables.length > 1 ? 'n' : ''} · {topic.readingTime}</span>
                      <span>Öffnen <ArrowRight size={14} style={{ verticalAlign: 'middle' }} /></span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Gymnasium Operatoren Table */}
            <section className="atlas-card">
              <div className="section-head" style={{ marginBottom: '0.85rem' }}>
                <div>
                  <h2>So funktionieren Aufgaben im Gymnasium (Operatoren)</h2>
                  <p>
                    Mit diesen 5 Signalwörtern weißt du bei jeder Klassenarbeit und Aufgabe genau, wie man im Gymnasium antwortet:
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
                        <td><span className="grade-pill">{op.level}</span></td>
                        <td>{op.meaning}</td>
                        <td style={{ color: 'var(--ink-soft)' }}>{op.example}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {page === 'lab3d' && <Lab3D activeTab={lab3dTab} onTabChange={setLab3dTab} onReward={handleReward} />}

        {page === 'tabellen' && <TabellenLab onReward={handleReward} onOpenTopic={handleOpenTopic} />}

        {page === 'themen' && (
          <TopicExplorer
            selectedTopicId={selectedTopicId}
            completedTopics={progress.completedTopics}
            onSelectTopic={setSelectedTopicId}
            onCompleteTopic={handleCompleteTopic}
            onOpenMethod={handleOpenMethod}
            onReward={handleReward}
          />
        )}

        {page === 'methoden' && (
          <MethodenLab
            activeTab={methodTab}
            onTabChange={setMethodTab}
            onReward={handleReward}
          />
        )}

        {page === 'spiele' && <SpielArena onReward={handleReward} />}

        {page === 'pass' && (
          <Forscherpass
            xp={progress.xp}
            unlockedBadges={progress.badges}
            completedTopics={progress.completedTopics}
            onResetProgress={handleReset}
          />
        )}
      </main>

      <footer className="atlas-footer">
        <strong>GeoAtlas 6/7</strong> – Interaktives 3D-Entdecker-Spiel für Geographie am deutschen Gymnasium (6. &amp; 7. Klasse) · Lokal &amp; werbefrei
      </footer>

      {toast && (
        <div className="xp-toast" role="status">
          <Award size={20} color="#f59e0b" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
