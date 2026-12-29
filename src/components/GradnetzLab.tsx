import React, { useState } from 'react';
import { CheckCircle2, Compass, Globe, MapPin, Sparkles } from 'lucide-react';
import { GRID_TARGETS, GridTarget } from '../data/methodsData';

interface Props {
  onReward: (xp: number, reason: string, badgeId?: string) => void;
}

const W = 720;
const H = 380;
const padL = 44;
const padR = 20;
const padT = 26;
const padB = 30;
const mapW = W - padL - padR;
const mapH = H - padT - padB;

function lonToX(lon: number) {
  return padL + ((lon + 180) / 360) * mapW;
}

function latToY(lat: number) {
  return padT + ((90 - lat) / 180) * mapH;
}

function formatLat(lat: number) {
  const abs = Math.abs(Math.round(lat));
  if (abs === 0) return '0° (Äquator)';
  return `${abs}° ${lat >= 0 ? 'N' : 'S'}`;
}

function formatLon(lon: number) {
  const abs = Math.abs(Math.round(lon));
  if (abs === 0) return '0° (Nullmeridian)';
  return `${abs}° ${lon >= 0 ? 'O' : 'W'}`;
}

// Simplified equirectangular polygons [lon, lat][] for visual orientation
const CONTINENT_POLYGONS: { name: string; pts: [number, number][] }[] = [
  {
    name: 'Nordamerika',
    pts: [[-165, 65], [-140, 70], [-95, 70], [-60, 52], [-75, 35], [-82, 25], [-98, 22], [-105, 18], [-118, 32], [-130, 52], [-155, 58]]
  },
  {
    name: 'Südamerika',
    pts: [[-80, 10], [-60, 10], [-35, -6], [-42, -23], [-58, -38], [-68, -54], [-75, -45], [-72, -18], [-81, -4]]
  },
  {
    name: 'Europa',
    pts: [[-10, 36], [-9, 44], [0, 49], [5, 54], [10, 58], [15, 69], [32, 70], [42, 66], [42, 46], [28, 41], [16, 40], [10, 44], [2, 42]]
  },
  {
    name: 'Island',
    pts: [[-24, 64], [-14, 66], [-14, 63], [-23, 63]]
  },
  {
    name: 'Afrika',
    pts: [[-17, 15], [-6, 35], [11, 37], [33, 31], [43, 12], [51, 11], [40, -15], [32, -28], [18, -34], [12, -18], [9, 4], [-8, 5]]
  },
  {
    name: 'Asien',
    pts: [[42, 68], [75, 73], [135, 71], [170, 66], [142, 52], [132, 42], [122, 30], [108, 12], [100, 14], [90, 22], [78, 8], [67, 24], [52, 26], [36, 36], [42, 46]]
  },
  {
    name: 'Japan',
    pts: [[131, 32], [142, 38], [145, 44], [140, 42], [136, 35]]
  },
  {
    name: 'Australien',
    pts: [[114, -22], [130, -12], [143, -12], [153, -28], [149, -37], [137, -35], [115, -34]]
  },
  {
    name: 'Grönland',
    pts: [[-52, 60], [-42, 60], [-20, 72], [-25, 82], [-55, 78], [-58, 68]]
  }
];

function polyToPath(pts: [number, number][]) {
  return pts.map(([lo, la], idx) => `${idx === 0 ? 'M' : 'L'} ${lonToX(lo).toFixed(1)} ${latToY(la).toFixed(1)}`).join(' ') + ' Z';
}

export const GradnetzLab: React.FC<Props> = ({ onReward }) => {
  const [mode, setMode] = useState<'mission' | 'explore'>('mission');
  const [targetIdx, setTargetIdx] = useState(0);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [hoverCoord, setHoverCoord] = useState<{ lat: number; lon: number } | null>(null);
  const [lastClick, setLastClick] = useState<{ lat: number; lon: number; ok: boolean; msg: string } | null>(null);
  const [selectedCity, setSelectedCity] = useState<GridTarget>(GRID_TARGETS[0]);

  const target = GRID_TARGETS[targetIdx];

  const getCoordFromEvent = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * H;
    const lon = ((x - padL) / mapW) * 360 - 180;
    const lat = 90 - ((y - padT) / mapH) * 180;
    if (lon < -180 || lon > 180 || lat < -90 || lat > 90) return null;
    return { lat, lon };
  };

  const handleSvgMove = (e: React.MouseEvent<SVGSVGElement>) => {
    setHoverCoord(getCoordFromEvent(e));
  };

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (mode !== 'mission') return;
    const coord = getCoordFromEvent(e);
    if (!coord) return;

    const dLat = Math.abs(coord.lat - target.lat);
    const dLon = Math.abs(coord.lon - target.lon);
    const dist = Math.hypot(dLat, dLon);

    if (dist <= 16) {
      setLastClick({
        lat: coord.lat,
        lon: coord.lon,
        ok: true,
        msg: `Gefunden! ${target.name} (${formatLat(target.lat)} / ${formatLon(target.lon)}) – ${target.fact}`
      });
      if (!foundIds.includes(target.id)) {
        setFoundIds((prev) => [...prev, target.id]);
        onReward(25, `Koordinaten von ${target.name} gefunden!`, 'gradnetz-profi');
      }
    } else {
      const hintNS = coord.lat < target.lat ? 'weiter nach NORDEN' : 'weiter nach SÜDEN';
      const hintOW = coord.lon < target.lon ? 'weiter nach OSTEN' : 'weiter nach WESTEN';
      setLastClick({
        lat: coord.lat,
        lon: coord.lon,
        ok: false,
        msg: `Dein Klick lag bei ${formatLat(coord.lat)} / ${formatLon(coord.lon)}. Tipp: Suche ${hintNS} und ${hintOW}!`
      });
    }
  };

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <div className="atlas-card">
        <div className="section-head" style={{ marginBottom: '0.85rem' }}>
          <div>
            <h3>Gradnetz- &amp; Koordinaten-Navigator</h3>
            <p>
              Übe Breitengrade (Nord/Süd) und Längengrade (Ost/West) auf der Weltkarte – genau
              wie beim Atlas-Führerschein in Klasse 6!
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.45rem' }}>
            <button
              className={`city-chip ${mode === 'mission' ? 'active' : ''}`}
              onClick={() => {
                setMode('mission');
                setLastClick(null);
              }}
            >
              <Compass size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Navigator-Spiel ({foundIds.length}/{GRID_TARGETS.length})
            </button>
            <button
              className={`city-chip ${mode === 'explore' ? 'active' : ''}`}
              onClick={() => setMode('explore')}
            >
              <Globe size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Städte-Entdecker
            </button>
          </div>
        </div>

        {mode === 'mission' ? (
          <div
            style={{
              background: 'linear-gradient(135deg, #eef8f9 0%, #fffbeb 100%)',
              border: '1.5px solid #9bd1d6',
              borderRadius: '14px',
              padding: '0.9rem 1.1rem',
              marginBottom: '0.95rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.75rem'
            }}
          >
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--terracotta)', textTransform: 'uppercase' }}>
                <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                Expeditions-Auftrag {targetIdx + 1} / {GRID_TARGETS.length}
              </div>
              <div style={{ fontSize: '1.02rem', fontWeight: 800, marginTop: '0.15rem' }}>{target.clue}</div>
            </div>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              {GRID_TARGETS.map((t, i) => (
                <button
                  key={t.id}
                  className="btn-outline"
                  style={{
                    padding: '0.35rem 0.6rem',
                    fontSize: '0.78rem',
                    borderColor: i === targetIdx ? 'var(--ocean)' : undefined,
                    background: foundIds.includes(t.id) ? 'var(--forest-soft)' : undefined
                  }}
                  onClick={() => {
                    setTargetIdx(i);
                    setLastClick(null);
                  }}
                >
                  {foundIds.includes(t.id) && <CheckCircle2 size={12} color="#15803d" />} {i + 1}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="chip-row" style={{ marginBottom: '0.9rem' }}>
            {GRID_TARGETS.map((city) => (
              <button
                key={city.id}
                className={`city-chip ${selectedCity.id === city.id ? 'active' : ''}`}
                onClick={() => setSelectedCity(city)}
              >
                {city.name} ({formatLat(city.lat)} / {formatLon(city.lon)})
              </button>
            ))}
          </div>
        )}

        {/* Interactive SVG Coordinate Map */}
        <div
          style={{
            background: '#d8eef2',
            border: '2px solid var(--parchment-border)',
            borderRadius: '16px',
            overflow: 'hidden',
            position: 'relative'
          }}
        >
          <svg
            viewBox={`0 0 ${W} ${H}`}
            style={{ width: '100%', height: 'auto', display: 'block', cursor: mode === 'mission' ? 'crosshair' : 'default' }}
            onMouseMove={handleSvgMove}
            onMouseLeave={() => setHoverCoord(null)}
            onClick={handleSvgClick}
          >
            {/* Ocean background */}
            <rect x={padL} y={padT} width={mapW} height={mapH} fill="#d6eef2" />

            {/* Quadrant watermarks */}
            <text x={lonToX(-95)} y={latToY(50)} textAnchor="middle" fontSize="13" fontWeight="800" fill="rgba(15,107,116,0.22)">
              NORD / WEST
            </text>
            <text x={lonToX(95)} y={latToY(50)} textAnchor="middle" fontSize="13" fontWeight="800" fill="rgba(15,107,116,0.22)">
              NORD / OST
            </text>
            <text x={lonToX(-95)} y={latToY(-45)} textAnchor="middle" fontSize="13" fontWeight="800" fill="rgba(15,107,116,0.22)">
              SÜD / WEST
            </text>
            <text x={lonToX(95)} y={latToY(-45)} textAnchor="middle" fontSize="13" fontWeight="800" fill="rgba(15,107,116,0.22)">
              SÜD / OST
            </text>

            {/* Continents */}
            {CONTINENT_POLYGONS.map((c) => (
              <path
                key={c.name}
                d={polyToPath(c.pts)}
                fill="#d9cfa8"
                stroke="#9c8a62"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            ))}

            {/* Latitude grid lines */}
            {[-60, -30, 0, 30, 60].map((lat) => {
              const y = latToY(lat);
              const isEq = lat === 0;
              return (
                <g key={lat}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={W - padR}
                    y2={y}
                    stroke={isEq ? '#c84b31' : 'rgba(30,41,59,0.22)'}
                    strokeWidth={isEq ? 2.2 : 1}
                    strokeDasharray={isEq ? undefined : '4 4'}
                  />
                  <text x={padL - 6} y={y + 4} textAnchor="end" fontSize="10" fontWeight="700" fill={isEq ? '#c84b31' : '#334155'}>
                    {lat === 0 ? '0°' : `${Math.abs(lat)}°${lat > 0 ? 'N' : 'S'}`}
                  </text>
                </g>
              );
            })}

            {/* Tropics */}
            {[23.5, -23.5].map((t) => (
              <line
                key={t}
                x1={padL}
                y1={latToY(t)}
                x2={W - padR}
                y2={latToY(t)}
                stroke="#d97706"
                strokeWidth="1"
                strokeDasharray="2 3"
                opacity={0.65}
              />
            ))}

            {/* Longitude grid lines */}
            {[-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150].map((lon) => {
              const x = lonToX(lon);
              const isZero = lon === 0;
              return (
                <g key={lon}>
                  <line
                    x1={x}
                    y1={padT}
                    x2={x}
                    y2={H - padB}
                    stroke={isZero ? '#0f6b74' : 'rgba(30,41,59,0.22)'}
                    strokeWidth={isZero ? 2.2 : 1}
                    strokeDasharray={isZero ? undefined : '4 4'}
                  />
                  <text x={x} y={H - 10} textAnchor="middle" fontSize="10" fontWeight="700" fill={isZero ? '#0f6b74' : '#334155'}>
                    {lon === 0 ? '0°' : `${Math.abs(lon)}°${lon > 0 ? 'O' : 'W'}`}
                  </text>
                </g>
              );
            })}

            {/* Labels for Äquator & Nullmeridian */}
            <text x={W - padR - 6} y={latToY(0) - 5} textAnchor="end" fontSize="10" fontWeight="800" fill="#c84b31">
              Äquator (0° Breite)
            </text>
            <text x={lonToX(0) + 5} y={padT + 14} textAnchor="start" fontSize="10" fontWeight="800" fill="#0f6b74">
              Nullmeridian (0° Länge)
            </text>

            {/* Explore Mode: highlight selected city with projection lines */}
            {mode === 'explore' && (
              <g>
                <line
                  x1={padL}
                  y1={latToY(selectedCity.lat)}
                  x2={lonToX(selectedCity.lon)}
                  y2={latToY(selectedCity.lat)}
                  stroke="#c84b31"
                  strokeWidth="2"
                  strokeDasharray="5 3"
                />
                <line
                  x1={lonToX(selectedCity.lon)}
                  y1={latToY(selectedCity.lat)}
                  x2={lonToX(selectedCity.lon)}
                  y2={H - padB}
                  stroke="#0f6b74"
                  strokeWidth="2"
                  strokeDasharray="5 3"
                />
                {GRID_TARGETS.map((c) => {
                  const isSel = c.id === selectedCity.id;
                  return (
                    <g key={c.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedCity(c)}>
                      <circle
                        cx={lonToX(c.lon)}
                        cy={latToY(c.lat)}
                        r={isSel ? 7 : 4.5}
                        fill={isSel ? '#c84b31' : '#0f6b74'}
                        stroke="#fff"
                        strokeWidth="2"
                      />
                      <text
                        x={lonToX(c.lon) + 8}
                        y={latToY(c.lat) + 4}
                        fontSize={isSel ? '12' : '10'}
                        fontWeight={isSel ? '800' : '700'}
                        fill="#1e293b"
                      >
                        {c.name}
                      </text>
                    </g>
                  );
                })}
              </g>
            )}

            {/* Mission Mode: show already found cities + last click */}
            {mode === 'mission' && (
              <g>
                {GRID_TARGETS.filter((t) => foundIds.includes(t.id)).map((t) => (
                  <g key={t.id}>
                    <circle cx={lonToX(t.lon)} cy={latToY(t.lat)} r="6" fill="#2e7d5b" stroke="#fff" strokeWidth="2" />
                    <text x={lonToX(t.lon) + 8} y={latToY(t.lat) + 4} fontSize="10" fontWeight="800" fill="#14532d">
                      {t.name}
                    </text>
                  </g>
                ))}
                {lastClick && (
                  <g>
                    <circle
                      cx={lonToX(lastClick.lon)}
                      cy={latToY(lastClick.lat)}
                      r="7"
                      fill={lastClick.ok ? '#15803d' : '#c84b31'}
                      stroke="#fff"
                      strokeWidth="2.2"
                    />
                  </g>
                )}
              </g>
            )}

            {/* Frame */}
            <rect x={padL} y={padT} width={mapW} height={mapH} fill="none" stroke="#64748b" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Live Coordinate Strip */}
        <div
          style={{
            marginTop: '0.75rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem',
            fontSize: '0.88rem'
          }}
        >
          <div className="mono" style={{ fontWeight: 700, color: 'var(--ocean-dark)' }}>
            <MapPin size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            Aktuelle Mausposition:{' '}
            {hoverCoord ? `${formatLat(hoverCoord.lat)} / ${formatLon(hoverCoord.lon)}` : 'Bewege die Maus über die Karte'}
          </div>
          {mode === 'explore' && (
            <div style={{ fontWeight: 600, color: 'var(--ink-soft)' }}>
              <strong>{selectedCity.name}:</strong> {selectedCity.fact}
            </div>
          )}
        </div>

        {mode === 'mission' && lastClick && (
          <div className={`feedback-banner ${lastClick.ok ? 'ok' : 'err'}`}>{lastClick.msg}</div>
        )}
      </div>

      <div className="merke-box" style={{ margin: 0 }}>
        <div className="merke-title">
          <Compass size={18} />
          So liest man Koordinaten im Gradnetz richtig ab
        </div>
        <ul>
          <li>
            <strong>1. Breitengrad (waagerechte Linien):</strong> Liegt der Ort über dem roten Äquator → <strong>Nord (N)</strong>; darunter → <strong>Süd (S)</strong>.
          </li>
          <li>
            <strong>2. Längengrad (senkrechte Linien):</strong> Liegt der Ort rechts vom blauen Nullmeridian → <strong>Ost (O)</strong>; links davon → <strong>West (W)</strong>.
          </li>
          <li>
            <strong>Eselsbrücke:</strong> Erst die <em>Breite</em> (wie breit = waagerecht, N/S), dann die <em>Länge</em> (wie lang = von Pol zu Pol, O/W) – wie im Alphabet: <strong>B vor L</strong>!
          </li>
        </ul>
      </div>
    </div>
  );
};
