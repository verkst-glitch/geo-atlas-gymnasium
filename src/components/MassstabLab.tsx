import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, Ruler, Sparkles } from 'lucide-react';
import { SCALE_MISSIONS } from '../data/methodsData';

interface Props {
  onReward: (xp: number, reason: string, badgeId?: string) => void;
}

const PRESET_SCALES = [
  { value: 10000, label: '1 : 10.000', kind: 'Stadtplan (großer Maßstab)' },
  { value: 25000, label: '1 : 25.000', kind: 'Wanderkarte (großer Maßstab)' },
  { value: 50000, label: '1 : 50.000', kind: 'Radkarte (großer Maßstab)' },
  { value: 200000, label: '1 : 200.000', kind: 'Regionalkarte (mittlerer Maßstab)' },
  { value: 1000000, label: '1 : 1.000.000', kind: 'Länderkarte (kleiner Maßstab)' },
  { value: 5000000, label: '1 : 5.000.000', kind: 'Europakarte (sehr kleiner Maßstab)' }
];

export const MassstabLab: React.FC<Props> = ({ onReward }) => {
  const [scale, setScale] = useState(50000);
  const [cm, setCm] = useState(6);
  const [missionIdx, setMissionIdx] = useState(0);
  const [inputVal, setInputVal] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const realCm = cm * scale;
  const realMeters = realCm / 100;
  const realKm = realCm / 100000;
  const cmPerKm = scale / 100000;

  const mission = SCALE_MISSIONS[missionIdx];
  const isSolved = solvedIds.includes(mission.id);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(inputVal.replace(',', '.').trim());
    if (Number.isNaN(parsed)) {
      setFeedback({ ok: false, msg: 'Bitte gib eine Zahl ein!' });
      return;
    }
    if (Math.abs(parsed - mission.correctAnswer) < 0.01) {
      setFeedback({
        ok: true,
        msg: `Perfekt gerechnet! ${mission.cmOnMap} cm im Maßstab 1 : ${mission.scale.toLocaleString('de-DE')} entsprechen genau ${mission.correctAnswer} ${mission.unit}.`
      });
      if (!isSolved) {
        setSolvedIds((prev) => [...prev, mission.id]);
        onReward(25, `Maßstab-Mission „${mission.title}“ gelöst!`, 'massstab-profi');
      }
    } else {
      setFeedback({
        ok: false,
        msg: `Noch nicht ganz richtig (${parsed} ${mission.unit}). Schau dir den Tipp an oder probiere den 5-Nullen-Trick!`
      });
    }
  };

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      {/* Interactive Scale Ruler */}
      <div className="atlas-card">
        <div className="section-head" style={{ marginBottom: '0.9rem' }}>
          <div>
            <h3>Interaktives Maßstab-Lineal &amp; Umrechner</h3>
            <p>
              Wähle einen Kartenmaßstab und schiebe das Lineal, um zu sehen, wie aus Zentimetern
              auf der Karte echte Meter und Kilometer werden.
            </p>
          </div>
          <span className="grade-pill">1 cm = {cmPerKm >= 1 ? `${cmPerKm} km` : `${scale / 100} m`}</span>
        </div>

        <div className="chip-row" style={{ marginBottom: '1rem' }}>
          {PRESET_SCALES.map((s) => (
            <button
              key={s.value}
              className={`city-chip ${scale === s.value ? 'active' : ''}`}
              onClick={() => setScale(s.value)}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Visual Map Strip & Ruler */}
        <div
          style={{
            background: 'linear-gradient(180deg, #e5f3ee 0%, #f5efdf 100%)',
            border: '1.5px solid var(--parchment-border)',
            borderRadius: '16px',
            padding: '1.1rem'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <strong style={{ color: 'var(--ocean-dark)' }}>
              {PRESET_SCALES.find((s) => s.value === scale)?.kind}
            </strong>
            <span className="mono" style={{ fontWeight: 700, color: 'var(--terracotta)' }}>
              Gemessene Strecke: {cm} cm auf der Karte
            </span>
          </div>

          {/* Visual SVG Ruler Bar */}
          <svg viewBox="0 0 600 92" style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '0.6rem' }}>
            {/* Road/Path between Point A and Point B */}
            <rect x="20" y="14" width="560" height="24" rx="12" fill="#fffdf8" stroke="#dfd1b5" strokeWidth="1.5" />
            <line
              x1="30"
              y1="26"
              x2={30 + (cm / 15) * 540}
              y2="26"
              stroke="#c84b31"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="30" cy="26" r="7" fill="#0f6b74" stroke="#fff" strokeWidth="2" />
            <circle cx={30 + (cm / 15) * 540} cy="26" r="7" fill="#c84b31" stroke="#fff" strokeWidth="2" />
            <text x="30" y="10" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f6b74">A</text>
            <text x={30 + (cm / 15) * 540} y="10" textAnchor="middle" fontSize="10" fontWeight="800" fill="#c84b31">B</text>

            {/* Ruler */}
            <rect x="20" y="48" width="560" height="32" rx="6" fill="#fef3c7" stroke="#c9821d" strokeWidth="1.5" />
            {Array.from({ length: 16 }).map((_, i) => {
              const x = 30 + (i / 15) * 540;
              return (
                <g key={i}>
                  <line x1={x} y1="48" x2={x} y2={i % 5 === 0 ? 64 : 58} stroke="#784708" strokeWidth={i % 5 === 0 ? 2 : 1.2} />
                  <text x={x} y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="#784708">
                    {i}
                  </text>
                </g>
              );
            })}
          </svg>

          <input
            type="range"
            min={1}
            max={15}
            step={1}
            value={cm}
            onChange={(e) => setCm(Number(e.target.value))}
            className="atlas-range"
            aria-label="Kartenstrecke in Zentimetern"
          />

          {/* Step-by-step calculation */}
          <div className="kpi-strip" style={{ marginBottom: 0 }}>
            <div className="kpi-tile">
              <div className="kpi-label">1. Rechnung in cm</div>
              <div className="kpi-value" style={{ fontSize: '0.94rem' }}>
                {cm} × {scale.toLocaleString('de-DE')} = {realCm.toLocaleString('de-DE')} cm
              </div>
            </div>
            <div className="kpi-tile">
              <div className="kpi-label">2. In Metern (÷ 100)</div>
              <div className="kpi-value" style={{ fontSize: '0.94rem' }}>
                {realMeters.toLocaleString('de-DE')} m
              </div>
            </div>
            <div className="kpi-tile" style={{ background: '#e3f3f4', borderColor: '#9bd1d6' }}>
              <div className="kpi-label" style={{ color: '#0a4e55' }}>3. In Kilometern (÷ 100.000)</div>
              <div className="kpi-value" style={{ color: '#0a4e55' }}>
                {realKm.toLocaleString('de-DE', { maximumFractionDigits: 2 })} km
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Playable Scale Missions */}
      <div className="grid-2">
        <div className="atlas-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--terracotta)', fontWeight: 800 }}>
              <Sparkles size={17} />
              Maßstab-Mission {missionIdx + 1} / {SCALE_MISSIONS.length}
            </div>
            <span className="done-pill">{solvedIds.length} / {SCALE_MISSIONS.length} gelöst</span>
          </div>

          <h3 style={{ marginBottom: '0.4rem' }}>{mission.title}</h3>
          <p style={{ margin: '0 0 0.85rem', color: 'var(--ink-soft)', fontSize: '0.94rem' }}>{mission.story}</p>

          <div
            className="mono"
            style={{
              background: 'var(--parchment-bg)',
              border: '1px solid var(--parchment-border)',
              borderRadius: '12px',
              padding: '0.75rem 1rem',
              marginBottom: '0.9rem',
              fontSize: '0.9rem'
            }}
          >
            Kartenart: <strong>{mission.mapType}</strong> · Maßstab:{' '}
            <strong>1 : {mission.scale.toLocaleString('de-DE')}</strong> · Strecke: <strong>{mission.cmOnMap} cm</strong>
          </div>

          <form onSubmit={handleCheck} style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={`Ergebnis in ${mission.unit}...`}
              style={{
                flex: '1 1 160px',
                padding: '0.68rem 0.9rem',
                borderRadius: '10px',
                border: '1.5px solid var(--parchment-border)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.96rem',
                fontWeight: 700
              }}
            />
            <span className="mono" style={{ fontWeight: 800 }}>{mission.unit}</span>
            <button type="submit" className="btn-ocean">
              <Ruler size={16} /> Prüfen
            </button>
          </form>

          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
            <button className="btn-outline" style={{ fontSize: '0.8rem' }} onClick={() => setShowHint((v) => !v)}>
              <HelpCircle size={14} /> {showHint ? 'Tipp verstecken' : 'Rechen-Tipp zeigen'}
            </button>
            {SCALE_MISSIONS.map((m, idx) => (
              <button
                key={m.id}
                className="btn-outline"
                style={{
                  fontSize: '0.8rem',
                  padding: '0.4rem 0.7rem',
                  borderColor: idx === missionIdx ? 'var(--ocean)' : undefined,
                  background: solvedIds.includes(m.id) ? 'var(--forest-soft)' : undefined
                }}
                onClick={() => {
                  setMissionIdx(idx);
                  setInputVal('');
                  setFeedback(null);
                  setShowHint(false);
                }}
              >
                {solvedIds.includes(m.id) && <CheckCircle2 size={13} color="#15803d" />} #{idx + 1}
              </button>
            ))}
          </div>

          {showHint && (
            <div style={{ marginTop: '0.75rem', padding: '0.7rem 0.9rem', background: '#fffbeb', borderRadius: '10px', border: '1px solid #facc15', fontSize: '0.86rem' }}>
              <strong>Tipp:</strong> {mission.hint}
            </div>
          )}

          {feedback && <div className={`feedback-banner ${feedback.ok ? 'ok' : 'err'}`}>{feedback.msg}</div>}
        </div>

        {/* Gymnasium Cheat Sheet: 5-Nullen-Trick */}
        <div className="merke-box" style={{ margin: 0 }}>
          <div className="merke-title">
            <Ruler size={18} />
            Der geniale 5-Nullen-Trick für die Klassenarbeit
          </div>
          <ul>
            <li>
              <strong>Von cm zu Metern (m):</strong> Streiche <strong>2 Nullen</strong> weg!
              <br />
              Beispiel: <span className="mono">1 : 25.000</span> → 1 cm = <strong>250 m</strong>.
            </li>
            <li>
              <strong>Von cm zu Kilometern (km):</strong> Streiche <strong>5 Nullen</strong> weg!
              <br />
              Beispiel: <span className="mono">1 : 500.000</span> → 1 cm = <strong>5 km</strong>.
            </li>
            <li>
              <strong>Vorsicht Falle:</strong> Ein <em>großer</em> Maßstab (<span className="mono">1 : 25.000</span>) zeigt ein <em>kleines</em> Gebiet mit vielen Details. Ein <em>kleiner</em> Maßstab (<span className="mono">1 : 10.000.000</span>) zeigt ein riesiges Gebiet!
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
