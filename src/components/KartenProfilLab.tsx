import React, { useState } from 'react';
import { Layers, Mountain, Sparkles } from 'lucide-react';
import { PROFILE_POINTS } from '../data/methodsData';

interface Props {
  onReward: (xp: number, reason: string, badgeId?: string) => void;
}

type MapMode = 'physisch' | 'thematisch' | 'topografisch';

export const KartenProfilLab: React.FC<Props> = ({ onReward }) => {
  const [mapMode, setMapMode] = useState<MapMode>('physisch');
  const [visitedModes, setVisitedModes] = useState<MapMode[]>(['physisch']);
  const [pointIdx, setPointIdx] = useState<number>(3);
  const [profileRewarded, setProfileRewarded] = useState(false);

  const handleModeChange = (mode: MapMode) => {
    setMapMode(mode);
    if (!visitedModes.includes(mode)) {
      const next = [...visitedModes, mode];
      setVisitedModes(next);
      if (next.length === 3 && !profileRewarded) {
        setProfileRewarded(true);
        onReward(30, 'Alle 3 Kartenarten & das Höhenprofil erforscht!', 'karten-profi');
      }
    }
  };

  const activePoint = PROFILE_POINTS[pointIdx];

  // SVG Profile geometry
  const PW = 640;
  const PH = 230;
  const pPadL = 54;
  const pPadR = 24;
  const pPadT = 26;
  const pPadB = 34;
  const pW = PW - pPadL - pPadR;
  const pH = PH - pPadT - pPadB;

  const kmToX = (km: number) => pPadL + (km / 170) * pW;
  const elevToY = (e: number) => pPadT + pH - (e / 3200) * pH;

  const profileLine = PROFILE_POINTS.map(
    (pt, i) => `${i === 0 ? 'M' : 'L'} ${kmToX(pt.km).toFixed(1)} ${elevToY(pt.elevation).toFixed(1)}`
  ).join(' ');

  const profileArea = `${profileLine} L ${kmToX(170)} ${elevToY(0)} L ${kmToX(0)} ${elevToY(0)} Z`;

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      {/* Part 1: Map Types Switcher */}
      <div className="atlas-card">
        <div className="section-head" style={{ marginBottom: '0.85rem' }}>
          <div>
            <h3>Kartenarten-Labor: Dieselbe Landschaft – drei verschiedene Karten!</h3>
            <p>
              Schalte zwischen physischer, thematischer und topografischer Karte um und beobachte,
              wie sich Farben, Symbole und Legende verändern.
            </p>
          </div>
          <span className="grade-pill">{visitedModes.length} / 3 Kartenarten erkundet</span>
        </div>

        <div className="chip-row" style={{ marginBottom: '1rem' }}>
          <button className={`city-chip ${mapMode === 'physisch' ? 'active' : ''}`} onClick={() => handleModeChange('physisch')}>
            1. Physische Karte (Höhenschichten)
          </button>
          <button className={`city-chip ${mapMode === 'thematisch' ? 'active' : ''}`} onClick={() => handleModeChange('thematisch')}>
            2. Thematische Karte (Wirtschaft &amp; Nutzung)
          </button>
          <button className={`city-chip ${mapMode === 'topografisch' ? 'active' : ''}`} onClick={() => handleModeChange('topografisch')}>
            3. Topografische Karte (Höhenlinien)
          </button>
        </div>

        <div className="grid-2" style={{ alignItems: 'center' }}>
          {/* Custom SVG Model Region */}
          <div
            style={{
              background: '#fff',
              border: '1.5px solid var(--parchment-border)',
              borderRadius: '16px',
              overflow: 'hidden'
            }}
          >
            <svg viewBox="0 0 440 260" style={{ width: '100%', height: 'auto', display: 'block' }}>
              {/* Sea */}
              <rect x="0" y="0" width="440" height="260" fill={mapMode === 'topografisch' ? '#eef6f8' : '#7ec4cf'} />
              <text x="42" y="40" fontSize="11" fontWeight="800" fill="#0a4e55">
                NORDMEER
              </text>

              {/* Landbase */}
              <path
                d="M 85 0 L 440 0 L 440 260 L 65 260 Q 95 190 75 130 Q 65 65 85 0 Z"
                fill={
                  mapMode === 'physisch'
                    ? '#8ac982'
                    : mapMode === 'thematisch'
                    ? '#f5f1e3'
                    : '#faf7ef'
                }
                stroke="#475569"
                strokeWidth="1.4"
              />

              {/* Physische Höhenschichten */}
              {mapMode === 'physisch' && (
                <g>
                  {/* Mittelgebirge (yellow/tan) */}
                  <ellipse cx="235" cy="128" rx="95" ry="72" fill="#e9d48b" />
                  <ellipse cx="235" cy="128" rx="64" ry="48" fill="#d9a86c" />
                  {/* Hochgebirge (dark brown + snow) */}
                  <path d="M 305 245 Q 325 140 375 80 Q 415 110 430 245 Z" fill="#a86a3d" />
                  <path d="M 340 220 Q 360 148 382 108 Q 405 145 415 220 Z" fill="#7c4723" />
                  <polygon points="382,110 368,140 396,140" fill="#ffffff" />
                  <text x="135" y="96" fontSize="10" fontWeight="800" fill="#14532d">Tiefland (0–200 m)</text>
                  <text x="235" y="132" textAnchor="middle" fontSize="10" fontWeight="800" fill="#5c3a11">Mittelgebirge</text>
                  <text x="380" y="200" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">Hochgebirge</text>
                  <text x="382" y="102" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e293b">▲ 2.960 m</text>
                </g>
              )}

              {/* Thematische Karte (Landwirtschaft / Tourismus / Hafen) */}
              {mapMode === 'thematisch' && (
                <g>
                  {/* Ackerbau zone */}
                  <rect x="95" y="42" width="115" height="90" rx="14" fill="#d9f99d" stroke="#65a30d" strokeDasharray="4 2" />
                  <text x="152" y="82" textAnchor="middle" fontSize="11" fontWeight="800" fill="#365314">🌾 Ackerbau</text>
                  <text x="152" y="98" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#4d7c0f">(Weizen, Gemüse)</text>

                  {/* Forst zone */}
                  <circle cx="255" cy="135" r="46" fill="#bbf7d0" stroke="#16a34a" />
                  <text x="255" y="132" textAnchor="middle" fontSize="11" fontWeight="800" fill="#14532d">🌲 Forstwirtschaft</text>
                  <text x="255" y="147" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#15803d">&amp; Wandern</text>

                  {/* Tourismus zone */}
                  <rect x="316" y="82" width="108" height="125" rx="16" fill="#ede9fe" stroke="#7c3aed" />
                  <text x="370" y="135" textAnchor="middle" fontSize="11" fontWeight="800" fill="#5b21b6">⛷️ Alpen-Tourismus</text>
                  <text x="370" y="152" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#6d28d9">&amp; Wasserkraft</text>

                  {/* Hafen symbol */}
                  <circle cx="96" cy="185" r="16" fill="#0f6b74" />
                  <text x="96" y="189" textAnchor="middle" fontSize="12" fill="#fff">⚓</text>
                  <text x="148" y="189" fontSize="10" fontWeight="800" fill="#0a4e55">Seehafen &amp; Handel</text>
                </g>
              )}

              {/* Topografische Höhenlinien */}
              {mapMode === 'topografisch' && (
                <g fill="none" stroke="#9a6b39">
                  {/* Mittelgebirge contour rings (wide spacing = gentle slope) */}
                  <ellipse cx="230" cy="128" rx="96" ry="70" strokeWidth="1.2" />
                  <ellipse cx="230" cy="128" rx="70" ry="50" strokeWidth="1.4" />
                  <ellipse cx="230" cy="128" rx="44" ry="30" strokeWidth="1.6" />
                  <text x="230" y="132" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#784708" stroke="none">1.100 m</text>
                  <text x="230" y="74" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#784708" stroke="none">500 m</text>

                  {/* Steep peak contour rings (tight spacing = steep slope!) */}
                  <ellipse cx="378" cy="152" rx="52" ry="62" strokeWidth="1.3" />
                  <ellipse cx="378" cy="152" rx="42" ry="50" strokeWidth="1.3" />
                  <ellipse cx="378" cy="152" rx="32" ry="38" strokeWidth="1.5" />
                  <ellipse cx="378" cy="152" rx="22" ry="26" strokeWidth="1.6" />
                  <ellipse cx="378" cy="152" rx="12" ry="14" strokeWidth="1.8" />
                  <text x="378" y="155" textAnchor="middle" fontSize="9" fontWeight="800" fill="#c84b31" stroke="none">2.960</text>
                  <text x="320" y="238" fontSize="9.5" fontWeight="700" fill="#1e293b" stroke="none">
                    Enge Linien = steiler Berg!
                  </text>
                </g>
              )}

              {/* River (always visible) */}
              <path
                d="M 355 180 Q 290 210 220 195 Q 150 180 78 188"
                fill="none"
                stroke="#0284c7"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Transect A -> B line */}
              <line x1="72" y1="145" x2="392" y2="145" stroke="#c84b31" strokeWidth="2" strokeDasharray="6 3" />
              <circle cx="72" cy="145" r="8" fill="#c84b31" />
              <text x="72" y="149" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">A</text>
              <circle cx="392" cy="145" r="8" fill="#c84b31" />
              <text x="392" y="149" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">B</text>
            </svg>
          </div>

          {/* Dynamic Legend */}
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 800, color: 'var(--ocean-dark)' }}>
              <Layers size={18} />
              Legende (Zeichenerklärung)
            </div>

            {mapMode === 'physisch' && (
              <div style={{ display: 'grid', gap: '0.5rem', fontSize: '0.9rem' }}>
                <p style={{ margin: 0, color: 'var(--ink-soft)' }}>
                  Eine <strong>physische Karte</strong> zeigt die natürliche Gestalt der Erdoberfläche (Höhen, Gebirge, Flüsse, Meere).
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{ width: 22, height: 14, borderRadius: 4, background: '#8ac982', border: '1px solid #475569' }} />
                  <span><strong>Grün:</strong> Tiefland (0 – 200 m über NN)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{ width: 22, height: 14, borderRadius: 4, background: '#e9d48b', border: '1px solid #475569' }} />
                  <span><strong>Gelb / Hellbraun:</strong> Mittelgebirge (200 – 1.500 m)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{ width: 22, height: 14, borderRadius: 4, background: '#7c4723', border: '1px solid #475569' }} />
                  <span><strong>Dunkelbraun / Weiß:</strong> Hochgebirge (&gt; 1.500 m) &amp; Gletscher</span>
                </div>
              </div>
            )}

            {mapMode === 'thematisch' && (
              <div style={{ display: 'grid', gap: '0.5rem', fontSize: '0.9rem' }}>
                <p style={{ margin: 0, color: 'var(--ink-soft)' }}>
                  Eine <strong>thematische Karte</strong> zeigt ein ganz bestimmtes Thema – hier die wirtschaftliche Nutzung der Landschaft.
                </p>
                <div>🌾 <strong>Hellgrüne Fläche:</strong> Fruchtbares Ackerland im Tiefland</div>
                <div>🌲 <strong>Wald-Symbol:</strong> Forstwirtschaft &amp; Wandern im Mittelgebirge</div>
                <div>⛷️ <strong>Violett:</strong> Winter- &amp; Sommertourismus im Hochgebirge</div>
                <div>⚓ <strong>Anker:</strong> Seehafen an der Flussmündung</div>
              </div>
            )}

            {mapMode === 'topografisch' && (
              <div style={{ display: 'grid', gap: '0.5rem', fontSize: '0.9rem' }}>
                <p style={{ margin: 0, color: 'var(--ink-soft)' }}>
                  Eine <strong>topografische Karte</strong> arbeitet mit <strong>Höhenlinien (Isohypsen)</strong> – Linien, die alle Punkte gleicher Höhe verbinden.
                </p>
                <div className="merke-box" style={{ margin: '0.25rem 0 0', padding: '0.8rem 1rem' }}>
                  <strong>Wichtige Gymnasium-Regel:</strong>
                  <br />• Liegen Höhenlinien <strong>weit auseinander</strong> → das Gelände ist <strong>flach</strong>.
                  <br />• Liegen Höhenlinien <strong>dicht beieinander</strong> → der Hang ist <strong>sehr steil</strong>!
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Part 2: Interactive Höhenprofil A -> B */}
      <div className="atlas-card">
        <div className="section-head" style={{ marginBottom: '0.85rem' }}>
          <div>
            <h3>Interaktives Höhenprofil (Schnitt von A nach B)</h3>
            <p>
              Bewege den Forscher entlang der roten Linie A → B von der Nordsee bis zum
              Alpengipfel und erkenne, wie ein Profilschnitt entsteht!
            </p>
          </div>
          <span className="done-pill">
            <Mountain size={14} /> {activePoint.elevation.toLocaleString('de-DE')} m ü. NN
          </span>
        </div>

        <svg viewBox={`0 0 ${PW} ${PH}`} style={{ width: '100%', height: 'auto', display: 'block', background: '#fff', borderRadius: '14px', border: '1.5px solid var(--parchment-border)' }}>
          <defs>
            <linearGradient id="elevGrad" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#8ac982" />
              <stop offset="35%" stopColor="#e9d48b" />
              <stop offset="75%" stopColor="#a86a3d" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>

          {/* Elevation horizontal guides */}
          {[0, 500, 1500, 2500].map((m) => {
            const y = elevToY(m);
            return (
              <g key={m}>
                <line x1={pPadL} y1={y} x2={PW - pPadR} y2={y} stroke="#e8dfc9" strokeDasharray="3 3" />
                <text x={pPadL - 8} y={y + 4} textAnchor="end" fontSize="10" fontWeight="700" fill="#64748b">
                  {m} m
                </text>
              </g>
            );
          })}

          {/* Terrain fill & stroke */}
          <path d={profileArea} fill="url(#elevGrad)" opacity={0.85} />
          <path d={profileLine} fill="none" stroke="#5c3a11" strokeWidth="2.8" strokeLinejoin="round" />

          {/* Interactive stations */}
          {PROFILE_POINTS.map((pt, i) => {
            const cx = kmToX(pt.km);
            const cy = elevToY(pt.elevation);
            const isSel = i === pointIdx;
            return (
              <g key={pt.km} style={{ cursor: 'pointer' }} onClick={() => setPointIdx(i)}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSel ? 7.5 : 4.5}
                  fill={isSel ? '#c84b31' : '#0f6b74'}
                  stroke="#fff"
                  strokeWidth="2"
                />
                <text x={cx} y={PH - 10} textAnchor="middle" fontSize="10" fontWeight={isSel ? '800' : '600'} fill={isSel ? '#c84b31' : '#475569'}>
                  {pt.km} km
                </text>
              </g>
            );
          })}

          {/* Active callout */}
          <text x={kmToX(activePoint.km)} y={Math.max(18, elevToY(activePoint.elevation) - 12)} textAnchor="middle" fontSize="11" fontWeight="800" fill="#c84b31">
            {activePoint.elevation} m
          </text>
        </svg>

        <div style={{ marginTop: '0.85rem' }}>
          <input
            type="range"
            min={0}
            max={PROFILE_POINTS.length - 1}
            step={1}
            value={pointIdx}
            onChange={(e) => setPointIdx(Number(e.target.value))}
            className="atlas-range"
            aria-label="Station im Höhenprofil auswählen"
          />
        </div>

        <div
          style={{
            marginTop: '0.75rem',
            background: 'var(--parchment-bg)',
            border: '1.5px solid var(--parchment-border)',
            borderRadius: '14px',
            padding: '0.95rem 1.15rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem'
          }}
        >
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--ocean)', textTransform: 'uppercase' }}>
              <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Station {pointIdx + 1}: {activePoint.zone} · Kilometer {activePoint.km}
            </div>
            <h4 style={{ marginTop: '0.2rem', fontSize: '1.1rem' }}>{activePoint.label}</h4>
            <p style={{ margin: '0.25rem 0 0', color: 'var(--ink-soft)', fontSize: '0.92rem' }}>{activePoint.desc}</p>
          </div>
          <div className="mono" style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--terracotta)' }}>
            {activePoint.elevation.toLocaleString('de-DE')} m
          </div>
        </div>
      </div>
    </div>
  );
};
