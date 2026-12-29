import React, { useMemo, useState } from 'react';
import { CheckCircle2, Droplets, Eye, HelpCircle, Sparkles, Thermometer } from 'lucide-react';
import { CLIMATE_CITIES, MONTHS_FULL, MONTHS_SHORT } from '../data/methodsData';

interface Props {
  onReward: (xp: number, reason: string, badgeId?: string) => void;
}

export const KlimadiagrammLab: React.FC<Props> = ({ onReward }) => {
  const [cityId, setCityId] = useState(CLIMATE_CITIES[0].id);
  const [selectedMonth, setSelectedMonth] = useState<number>(6); // Juli default
  const [showTemp, setShowTemp] = useState(true);
  const [showPrecip, setShowPrecip] = useState(true);
  const [showAridHumid, setShowAridHumid] = useState(true);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const city = CLIMATE_CITIES.find((c) => c.id === cityId) ?? CLIMATE_CITIES[0];

  const stats = useMemo(() => {
    const avgTemp = city.temps.reduce((a, b) => a + b, 0) / 12;
    const totalPrecip = city.precip.reduce((a, b) => a + b, 0);
    const maxTemp = Math.max(...city.temps);
    const minTemp = Math.min(...city.temps);
    const maxIdx = city.temps.indexOf(maxTemp);
    const minIdx = city.temps.indexOf(minTemp);
    const amplitude = maxTemp - minTemp;
    let aridCount = 0;
    for (let i = 0; i < 12; i++) {
      // Walter-Lieth rule: arid if P < 2 * T (for T > 0)
      if (city.temps[i] > 0 && city.precip[i] < city.temps[i] * 2) {
        aridCount++;
      }
    }
    return {
      avgTemp,
      totalPrecip,
      maxTemp,
      minTemp,
      maxMonth: MONTHS_FULL[maxIdx],
      minMonth: MONTHS_FULL[minIdx],
      amplitude,
      aridCount,
      humidCount: 12 - aridCount
    };
  }, [city]);

  // Walter-Lieth Y coordinate mapping:
  // Baseline 0°C / 0 mm is at y = 240.
  // Scale: 10°C = 20 mm = 32 px (so 1°C = 3.2 px, 1 mm = 1.6 px up to 100 mm).
  // Above 100 mm: compressed 1:10 (each +100 mm = 16 px).
  const W = 560;
  const H = 310;
  const padL = 56;
  const padR = 58;
  const plotW = W - padL - padR;
  const zeroY = 236;
  const pxPerDeg = 3.2;

  const tempToY = (t: number) => zeroY - t * pxPerDeg;
  const precipToY = (p: number) => {
    if (p <= 100) {
      return zeroY - (p / 2) * pxPerDeg;
    }
    const y100 = zeroY - 50 * pxPerDeg; // 100 mm level
    return Math.max(24, y100 - ((p - 100) / 10) * 1.6);
  };

  const colW = plotW / 12;
  const tempPath = city.temps
    .map((t, i) => {
      const x = padL + i * colW + colW / 2;
      const y = tempToY(t);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  const currentAnswer = answers[city.id];
  const isAnswered = currentAnswer !== undefined;
  const isCorrect = currentAnswer === city.missionCorrect;

  const handleSelectAnswer = (idx: number) => {
    if (isAnswered) return;
    setAnswers((prev) => ({ ...prev, [city.id]: idx }));
    if (idx === city.missionCorrect) {
      onReward(25, `Klimadiagramm ${city.name} richtig ausgewertet!`, 'klima-profi');
    }
  };

  const mTemp = city.temps[selectedMonth];
  const mPrecip = city.precip[selectedMonth];
  const mIsArid = mTemp > 0 && mPrecip < mTemp * 2;

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <div className="atlas-card">
        <div className="section-head" style={{ marginBottom: '0.85rem' }}>
          <div>
            <h3>Klimadiagramm-Trainer (nach Walter & Lieth)</h3>
            <p>
              Wähle eine Stadt aus, klicke auf die Monate im Diagramm und lerne, wie man ein
              Klimadiagramm im Gymnasium Schritt für Schritt auswertet.
            </p>
          </div>
          <span className="grade-pill">{city.climateZone}</span>
        </div>

        <div className="chip-row" style={{ marginBottom: '1rem' }}>
          {CLIMATE_CITIES.map((c) => (
            <button
              key={c.id}
              className={`city-chip ${c.id === city.id ? 'active' : ''}`}
              onClick={() => setCityId(c.id)}
            >
              {c.name} ({c.country})
            </button>
          ))}
        </div>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* Interactive SVG Chart */}
          <div
            style={{
              background: '#fff',
              border: '1.5px solid var(--parchment-border)',
              borderRadius: '16px',
              padding: '1rem'
            }}
          >
            {/* Header row like real German schoolbook diagram */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                flexWrap: 'wrap',
                gap: '0.5rem',
                borderBottom: '1.5px solid #efe7d6',
                paddingBottom: '0.6rem',
                marginBottom: '0.65rem'
              }}
            >
              <div>
                <strong style={{ fontSize: '1.08rem' }}>
                  {city.name} ({city.elevation} m ü. NN)
                </strong>
                <span style={{ marginLeft: '0.55rem', fontSize: '0.8rem', color: 'var(--ink-muted)' }} className="mono">
                  {city.coords}
                </span>
              </div>
              <div className="mono" style={{ fontSize: '0.82rem', display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: '#c84b31', fontWeight: 700 }}>
                  Ø {stats.avgTemp.toFixed(1).replace('.', ',')} °C
                </span>
                <span style={{ color: '#0f6b74', fontWeight: 700 }}>{stats.totalPrecip} mm</span>
              </div>
            </div>

            <svg
              viewBox={`0 0 ${W} ${H}`}
              style={{ width: '100%', height: 'auto', display: 'block', userSelect: 'none' }}
              role="img"
              aria-label={`Klimadiagramm für ${city.name}`}
            >
              {/* Horizontal grid lines */}
              {[-10, 0, 10, 20, 30, 40, 50].map((deg) => {
                const y = tempToY(deg);
                return (
                  <g key={deg}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={W - padR}
                      y2={y}
                      stroke={deg === 0 ? '#64748b' : '#ebe4d3'}
                      strokeWidth={deg === 0 ? 1.5 : 1}
                      strokeDasharray={deg === 0 ? undefined : '3 3'}
                    />
                    <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#c84b31" fontWeight="700">
                      {deg}°
                    </text>
                    {deg >= 0 && (
                      <text x={W - padR + 8} y={y + 4} textAnchor="start" fontSize="11" fill="#0f6b74" fontWeight="700">
                        {deg * 2}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* >100 mm compressed mark */}
              <line x1={padL} y1={tempToY(50)} x2={W - padR} y2={tempToY(50)} stroke="#0f6b74" strokeWidth={1.2} strokeDasharray="4 2" />
              <text x={W - padR + 8} y={40} textAnchor="start" fontSize="10" fill="#0a4e55" fontWeight="700">
                300 mm
              </text>

              {/* Axis titles */}
              <text x={14} y={24} fontSize="11" fill="#c84b31" fontWeight="800">
                °C
              </text>
              <text x={W - 44} y={24} fontSize="11" fill="#0f6b74" fontWeight="800">
                mm
              </text>

              {/* Interactive Month Columns + Precipitation Bars + Arid/Humid highlight */}
              {MONTHS_SHORT.map((m, i) => {
                const x = padL + i * colW;
                const p = city.precip[i];
                const t = city.temps[i];
                const pY = precipToY(p);
                const tY = tempToY(t);
                const isArid = t > 0 && p < t * 2;
                const isSelected = selectedMonth === i;

                return (
                  <g
                    key={`${m}-${i}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedMonth(i)}
                    onMouseEnter={() => setSelectedMonth(i)}
                  >
                    {/* Hover/Selection band */}
                    <rect
                      x={x}
                      y={24}
                      width={colW}
                      height={zeroY - 24 + 40}
                      fill={isSelected ? 'rgba(245, 158, 11, 0.14)' : 'transparent'}
                    />

                    {/* Arid / Humid helper indicator strip at top */}
                    {showAridHumid && (
                      <rect
                        x={x + 4}
                        y={28}
                        width={colW - 8}
                        height={6}
                        rx={3}
                        fill={isArid ? '#f59e0b' : '#0f6b74'}
                        opacity={0.85}
                      />
                    )}

                    {/* Precipitation bar */}
                    {showPrecip && (
                      <>
                        <rect
                          x={x + 7}
                          y={pY}
                          width={colW - 14}
                          height={Math.max(1, zeroY - pY)}
                          rx={3}
                          fill={p > 100 ? '#0a4e55' : '#38a3b1'}
                          opacity={isSelected ? 1 : 0.82}
                        />
                        {showAridHumid && isArid && (
                          <rect
                            x={x + 7}
                            y={tY}
                            width={colW - 14}
                            height={Math.max(0, pY - tY)}
                            fill="rgba(245, 158, 11, 0.28)"
                            stroke="#d97706"
                            strokeDasharray="2 2"
                          />
                        )}
                      </>
                    )}

                    {/* Month label */}
                    <text
                      x={x + colW / 2}
                      y={H - 12}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight={isSelected ? '800' : '600'}
                      fill={isSelected ? '#0f6b74' : '#475569'}
                    >
                      {m}
                    </text>
                  </g>
                );
              })}

              {/* Temperature Curve */}
              {showTemp && (
                <g>
                  <path d={tempPath} fill="none" stroke="#c84b31" strokeWidth="3.2" strokeLinejoin="round" />
                  {city.temps.map((t, i) => {
                    const cx = padL + i * colW + colW / 2;
                    const cy = tempToY(t);
                    const isSel = selectedMonth === i;
                    return (
                      <circle
                        key={i}
                        cx={cx}
                        cy={cy}
                        r={isSel ? 5.5 : 3.5}
                        fill={isSel ? '#fff' : '#c84b31'}
                        stroke="#c84b31"
                        strokeWidth={isSel ? 3 : 1.5}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setSelectedMonth(i)}
                      />
                    );
                  })}
                </g>
              )}
            </svg>

            {/* Layer toggles */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.75rem' }}>
              <button className="btn-outline" style={{ fontSize: '0.78rem', padding: '0.4rem 0.7rem' }} onClick={() => setShowTemp((v) => !v)}>
                <Thermometer size={14} color="#c84b31" />
                {showTemp ? 'Temperatur: AN' : 'Temperatur: AUS'}
              </button>
              <button className="btn-outline" style={{ fontSize: '0.78rem', padding: '0.4rem 0.7rem' }} onClick={() => setShowPrecip((v) => !v)}>
                <Droplets size={14} color="#0f6b74" />
                {showPrecip ? 'Niederschlag: AN' : 'Niederschlag: AUS'}
              </button>
              <button className="btn-outline" style={{ fontSize: '0.78rem', padding: '0.4rem 0.7rem' }} onClick={() => setShowAridHumid((v) => !v)}>
                <Eye size={14} color="#d97706" />
                {showAridHumid ? 'Arid/Humid-Hilfe: AN' : 'Arid/Humid-Hilfe: AUS'}
              </button>
            </div>

            {/* Selected month inspector */}
            <div
              style={{
                marginTop: '0.85rem',
                background: 'var(--parchment-bg)',
                border: '1px solid var(--parchment-border)',
                borderRadius: '12px',
                padding: '0.75rem 0.95rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.5rem'
              }}
            >
              <div>
                <strong>{MONTHS_FULL[selectedMonth]}</strong>: Temperatur{' '}
                <span className="mono" style={{ color: '#c84b31', fontWeight: 700 }}>
                  {mTemp.toFixed(1).replace('.', ',')} °C
                </span>{' '}
                · Niederschlag{' '}
                <span className="mono" style={{ color: '#0f6b74', fontWeight: 700 }}>
                  {mPrecip} mm
                </span>
              </div>
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  padding: '0.2rem 0.6rem',
                  borderRadius: '999px',
                  background: mIsArid ? '#fef3c7' : '#e3f3f4',
                  color: mIsArid ? '#92400e' : '#0a4e55'
                }}
              >
                {mIsArid ? 'Arid (trocken)' : 'Humid (feucht)'}
              </span>
            </div>
          </div>

          {/* Right column: 4-Step Gymnasium Guide + Mission */}
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div className="kpi-strip" style={{ margin: 0 }}>
              <div className="kpi-tile">
                <div className="kpi-label">Wärmster Monat</div>
                <div className="kpi-value" style={{ fontSize: '0.98rem' }}>
                  {stats.maxMonth} ({stats.maxTemp.toFixed(1).replace('.', ',')}°)
                </div>
              </div>
              <div className="kpi-tile">
                <div className="kpi-label">Kältester Monat</div>
                <div className="kpi-value" style={{ fontSize: '0.98rem' }}>
                  {stats.minMonth} ({stats.minTemp.toFixed(1).replace('.', ',')}°)
                </div>
              </div>
              <div className="kpi-tile">
                <div className="kpi-label">Jahresamplitude</div>
                <div className="kpi-value" style={{ fontSize: '0.98rem' }}>
                  {stats.amplitude.toFixed(1).replace('.', ',')} °C
                </div>
              </div>
              <div className="kpi-tile">
                <div className="kpi-label">Humid / Arid</div>
                <div className="kpi-value" style={{ fontSize: '0.98rem' }}>
                  {stats.humidCount} / {stats.aridCount} Mon.
                </div>
              </div>
            </div>

            <div className="operator-box" style={{ margin: 0 }}>
              <div style={{ fontWeight: 800, marginBottom: '0.4rem', color: 'var(--ocean-dark)' }}>
                So wertest du im Gymnasium in 4 Schritten aus:
              </div>
              <ol style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.88rem', display: 'grid', gap: '0.3rem' }}>
                <li>
                  <strong>Kopfzeile:</strong> Station ({city.name}), Lage ({city.coords}), Höhe ({city.elevation} m), Ø-Temp. &amp; Jahresniederschlag.
                </li>
                <li>
                  <strong>Temperaturverlauf:</strong> Maximum ({stats.maxMonth}), Minimum ({stats.minMonth}) und Jahresamplitude ({stats.amplitude.toFixed(1).replace('.', ',')} °C) nennen.
                </li>
                <li>
                  <strong>Niederschlag &amp; Arid/Humid:</strong> Wann fällt am meisten Regen? {stats.humidCount} humide und {stats.aridCount} aride Monate.
                </li>
                <li>
                  <strong>Fazit:</strong> {city.summary}
                </li>
              </ol>
              <p style={{ margin: '0.55rem 0 0', fontSize: '0.84rem', color: '#0a4e55' }}>
                <strong>Profi-Tipp:</strong> {city.gymnasiumTip}
              </p>
            </div>

            {/* Interactive Mission */}
            <div
              style={{
                background: 'var(--parchment-bg)',
                border: '1.5px solid var(--parchment-border)',
                borderRadius: '14px',
                padding: '1rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 800, color: 'var(--terracotta)', marginBottom: '0.4rem' }}>
                <Sparkles size={16} />
                Detektiv-Mission ({city.name}) · +25 XP
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{city.missionQuestion}</div>
              <div className="option-list">
                {city.missionOptions.map((opt, idx) => {
                  const chosen = currentAnswer === idx;
                  const showRight = isAnswered && idx === city.missionCorrect;
                  const showWrong = isAnswered && chosen && !isCorrect;
                  return (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => handleSelectAnswer(idx)}
                      className={`option-btn ${showRight ? 'correct' : ''} ${showWrong ? 'wrong' : ''}`}
                    >
                      <span>{opt}</span>
                      {showRight && <CheckCircle2 size={18} color="#15803d" />}
                    </button>
                  );
                })}
              </div>
              {isAnswered && (
                <div className={`feedback-banner ${isCorrect ? 'ok' : 'err'}`}>
                  {isCorrect ? 'Volltreffer! ' : 'Knapp daneben! '}
                  {city.missionExplanation}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quick comparison cheat-sheet */}
      <div className="merke-box" style={{ margin: 0 }}>
        <div className="merke-title">
          <HelpCircle size={18} />
          Goldene Regel beim Walter-Lieth-Klimadiagramm
        </div>
        <ul>
          <li>Links steht immer die <strong>Temperatur in °C</strong> (rote Kurve), rechts der <strong>Niederschlag in mm</strong> (blaue Balken).</li>
          <li>Die Achsen stehen im Verhältnis <strong>1 : 2</strong> (10 °C auf derselben Höhe wie 20 mm Regen).</li>
          <li>Blaue Balken <strong>über</strong> der roten Kurve = <strong>humid (feucht)</strong>. Rote Kurve <strong>über</strong> den Balken = <strong>arid (trocken)</strong>!</li>
        </ul>
      </div>
    </div>
  );
};
