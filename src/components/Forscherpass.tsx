import React from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Flame,
  Globe,
  Mountain,
  RotateCcw,
  Ruler,
  Sun,
  Table2,
  Thermometer
} from 'lucide-react';
import { BADGES, getExplorerRank } from '../data/gamesData';
import { CURRICULUM_TOPICS, OPERATOREN_GUIDE } from '../data/curriculum';

interface Props {
  xp: number;
  unlockedBadges: string[];
  completedTopics: string[];
  onResetProgress: () => void;
}

function renderBadgeIcon(icon: string) {
  switch (icon) {
    case 'globe':
      return <Globe size={22} />;
    case 'flame':
      return <Flame size={22} />;
    case 'book':
      return <BookOpen size={22} />;
    case 'thermometer':
      return <Thermometer size={22} />;
    case 'ruler':
      return <Ruler size={22} />;
    case 'compass':
      return <Compass size={22} />;
    case 'mountain':
      return <Mountain size={22} />;
    case 'sun':
      return <Sun size={22} />;
    case 'table':
      return <Table2 size={22} />;
    default:
      return <Award size={22} />;
  }
}

export const Forscherpass: React.FC<Props> = ({
  xp,
  unlockedBadges,
  completedTopics,
  onResetProgress
}) => {
  const rank = getExplorerRank(xp);
  const progressPct = Math.min(100, Math.round((xp / rank.nextXp) * 100));

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      {/* Passport Summary */}
      <div className="atlas-card" style={{ background: 'linear-gradient(135deg, #fffdf8 0%, #f5ebd4 100%)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="grade-pill">Stufe {rank.level} · Offizieller GeoAtlas-Forscherpass</span>
            <h2 style={{ fontSize: '1.85rem', marginTop: '0.45rem' }}>{rank.title}</h2>
            <p style={{ margin: '0.3rem 0 0', color: 'var(--ink-soft)' }}>
              Sammle XP und Expeditions-Stempel durch Kapitel-Checks, Methoden-Missionen und Spiele!
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="mono" style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--ocean-dark)' }}>
              {xp} XP
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
              Nächster Rang bei {rank.nextXp} XP
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{ marginTop: '1rem', background: '#e5d8bc', height: '14px', borderRadius: '999px', overflow: 'hidden' }}>
          <div
            style={{
              width: `${progressPct}%`,
              height: '100%',
              background: 'linear-gradient(90deg, var(--ocean), var(--gold-bright))',
              borderRadius: '999px',
              transition: 'width 0.35s ease'
            }}
          />
        </div>

        <div className="kpi-strip" style={{ marginBottom: 0 }}>
          <div className="kpi-tile">
            <div className="kpi-label">Abgeschlossene Kapitel</div>
            <div className="kpi-value">
              {completedTopics.length} / {CURRICULUM_TOPICS.length}
            </div>
          </div>
          <div className="kpi-tile">
            <div className="kpi-label">Gesammelte Stempel</div>
            <div className="kpi-value">
              {unlockedBadges.length} / {BADGES.length}
            </div>
          </div>
          <div className="kpi-tile">
            <div className="kpi-label">Aktueller Rang</div>
            <div className="kpi-value" style={{ fontSize: '1rem' }}>
              {rank.title}
            </div>
          </div>
        </div>
      </div>

      {/* Stamp Collection */}
      <div className="atlas-card">
        <div className="section-head" style={{ marginBottom: '1rem' }}>
          <div>
            <h3>Deine Expeditions-Stempel (Abzeichen)</h3>
            <p>Löse Missionen auf dem 3D-Globus, im 3D-Labor, in der Methoden-Werkstatt und Spiel-Arena, um alle {BADGES.length} Stempel freizuschalten!</p>
          </div>
        </div>
        <div className="grid-2">
          {BADGES.map((b) => {
            const unlocked = unlockedBadges.includes(b.id);
            return (
              <div key={b.id} className={`badge-card ${unlocked ? 'unlocked' : ''}`}>
                <div className="badge-stamp">{renderBadgeIcon(b.icon)}</div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1rem' }}>
                    {b.title} {unlocked ? '✓' : '🔒'}
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--ink-soft)' }}>{b.desc}</div>
                  <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--gold)', fontWeight: 700, marginTop: '0.2rem' }}>
                    +{b.xpReward} Bonus-XP
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Cheat Sheet */}
      <div className="atlas-card">
        <div className="section-head" style={{ marginBottom: '0.8rem' }}>
          <div>
            <h3>Spickzettel für die nächste Geographie-Klassenarbeit</h3>
            <p>Die 5 wichtigsten Operatoren kurz zusammengefasst:</p>
          </div>
          <button className="btn-outline" onClick={onResetProgress} style={{ fontSize: '0.8rem' }}>
            <RotateCcw size={14} /> Fortschritt zurücksetzen
          </button>
        </div>
        <div style={{ display: 'grid', gap: '0.6rem' }}>
          {OPERATOREN_GUIDE.map((op) => (
            <div
              key={op.operator}
              style={{
                background: 'var(--parchment-bg)',
                border: '1px solid var(--parchment-border)',
                borderRadius: '12px',
                padding: '0.75rem 1rem',
                fontSize: '0.9rem'
              }}
            >
              <span className="operator-chip">{op.operator}</span>
              <strong>{op.meaning}</strong> — <span style={{ color: 'var(--ink-soft)' }}>Tipp: {op.tip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
