import React, { useEffect, useState } from 'react';
import { Cloud, Droplets, Moon, RefreshCw, Sun, Thermometer, Wind } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { getWmoWeatherInfo } from '../i18n/translations';
import { fetchLocationWeather, LocationWeatherData, tempToColor } from '../utils/weatherApi';

interface Props {
  countryIsoId: string;
  countryNameDe: string;
  capitalName: string;
  climateZone: string;
  lat: number;
  lon: number;
  onActivateWeatherLayer?: () => void;
}

function formatDayLabel(dateStr: string, lang: 'de' | 'ru' | 'en', index: number): { weekday: string; shortDate: string } {
  try {
    const d = new Date(`${dateStr}T12:00:00`);
    const locale = lang === 'ru' ? 'ru-RU' : lang === 'en' ? 'en-US' : 'de-DE';
    const todayWord = lang === 'ru' ? 'Сегодня' : lang === 'en' ? 'Today' : 'Heute';
    const weekday = index === 0 ? todayWord : d.toLocaleDateString(locale, { weekday: 'short' });
    const shortDate = d.toLocaleDateString(locale, { day: '2-digit', month: '2-digit' });
    return { weekday, shortDate };
  } catch {
    return { weekday: dateStr, shortDate: '' };
  }
}

export const WeatherPanel: React.FC<Props> = ({
  countryIsoId,
  countryNameDe,
  capitalName,
  climateZone,
  lat,
  lon,
  onActivateWeatherLayer
}) => {
  const { lang, t, countryName } = useLang();
  const [data, setData] = useState<LocationWeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);

  const localizedCountry = countryName(countryIsoId, countryNameDe);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);

    fetchLocationWeather(lat, lon)
      .then((res) => {
        if (!cancelled) {
          setData(res);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [lat, lon, reloadNonce]);

  const currentInfo = data ? getWmoWeatherInfo(data.current.weatherCode, data.current.isDay, lang) : null;

  return (
    <section className="atlas-card weather-panel-card" aria-label={t('weatherBlockTitle')}>
      <div className="section-head" style={{ marginBottom: '0.9rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span className="weather-live-pill">● {t('weatherLiveBadge')}</span>
            <span className="grade-pill">{localizedCountry} · {capitalName}</span>
          </div>
          <h2 style={{ marginTop: '0.35rem', fontSize: '1.4rem' }}>{t('weatherBlockTitle')}</h2>
          <p>{t('weatherBlockSub')}</p>
        </div>

        {onActivateWeatherLayer && (
          <button className="btn-ocean" style={{ fontSize: '0.82rem', padding: '0.52rem 0.9rem' }} onClick={onActivateWeatherLayer}>
            {t('layerWeather')}
          </button>
        )}
      </div>

      {loading && (
        <div className="weather-status-box">
          <RefreshCw size={18} className="spin-icon" />
          <span>{t('weatherLoading')}</span>
        </div>
      )}

      {!loading && error && (
        <div className="weather-status-box err">
          <span>{t('weatherError')}</span>
          <button className="btn-outline" style={{ fontSize: '0.8rem', padding: '0.35rem 0.7rem' }} onClick={() => setReloadNonce((n) => n + 1)}>
            <RefreshCw size={14} /> {t('weatherRetry')}
          </button>
        </div>
      )}

      {!loading && !error && data && currentInfo && (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {/* Current Weather Hero + 4 Telemetry Stats */}
          <div className="weather-current-grid">
            <div className="weather-hero-box">
              <div className="weather-hero-icon" aria-hidden="true">{currentInfo.icon}</div>
              <div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.55rem', flexWrap: 'wrap' }}>
                  <span
                    className="mono"
                    style={{
                      fontSize: '2.15rem',
                      fontWeight: 800,
                      lineHeight: 1,
                      color: tempToColor(data.current.temperature)
                    }}
                  >
                    {Math.round(data.current.temperature)}°C
                  </span>
                  <span style={{ fontWeight: 800, fontSize: '1.02rem', color: '#fffdf8' }}>
                    {currentInfo.label}
                  </span>
                </div>
                <div style={{ marginTop: '0.35rem', fontSize: '0.82rem', color: 'rgba(255,253,248,0.84)', display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                  <span>
                    {data.current.isDay ? <Sun size={13} style={{ verticalAlign: 'middle', marginRight: 3 }} /> : <Moon size={13} style={{ verticalAlign: 'middle', marginRight: 3 }} />}
                    {data.current.isDay ? t('weatherDay') : t('weatherNight')}
                  </span>
                  <span>· {capitalName} ({data.timezone})</span>
                </div>
              </div>
            </div>

            <div className="weather-metrics-grid">
              <div className="kpi-tile">
                <div className="kpi-label"><Thermometer size={12} style={{ verticalAlign: 'middle', marginRight: 3 }} />{t('weatherFeelsLike')}</div>
                <div className="kpi-value">{Math.round(data.current.apparentTemperature)}°C</div>
              </div>
              <div className="kpi-tile">
                <div className="kpi-label"><Droplets size={12} style={{ verticalAlign: 'middle', marginRight: 3 }} />{t('weatherHumidity')}</div>
                <div className="kpi-value">{Math.round(data.current.humidity)}%</div>
              </div>
              <div className="kpi-tile">
                <div className="kpi-label"><Wind size={12} style={{ verticalAlign: 'middle', marginRight: 3 }} />{t('weatherWind')}</div>
                <div className="kpi-value">{Math.round(data.current.windSpeed)} km/h</div>
              </div>
              <div className="kpi-tile">
                <div className="kpi-label"><Cloud size={12} style={{ verticalAlign: 'middle', marginRight: 3 }} />{t('weatherClouds')}</div>
                <div className="kpi-value">{Math.round(data.current.cloudCover)}%</div>
              </div>
            </div>
          </div>

          {/* 5-Day Forecast Row */}
          <div>
            <div style={{ fontSize: '0.84rem', fontWeight: 800, color: 'var(--ocean-dark)', marginBottom: '0.55rem' }}>
              📅 {t('weatherForecastTitle')} · {capitalName}
            </div>
            <div className="forecast-grid">
              {data.daily.slice(0, 5).map((day, idx) => {
                const dayWmo = getWmoWeatherInfo(day.weatherCode, true, lang);
                const lbl = formatDayLabel(day.date, lang, idx);
                return (
                  <div key={day.date} className={`forecast-card ${idx === 0 ? 'today' : ''}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem' }}>
                      <strong style={{ color: 'var(--ink)' }}>{lbl.weekday}</strong>
                      <span className="mono" style={{ color: 'var(--ink-muted)', fontSize: '0.72rem' }}>{lbl.shortDate}</span>
                    </div>
                    <div style={{ fontSize: '1.75rem', lineHeight: 1.15, margin: '0.35rem 0' }} aria-hidden="true">
                      {dayWmo.icon}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--ink-soft)', minHeight: '2.1em', lineHeight: 1.25 }}>
                      {dayWmo.label}
                    </div>
                    <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: '0.45rem', fontWeight: 800, fontSize: '0.88rem' }}>
                      <span style={{ color: tempToColor(day.tempMax) }}>{Math.round(day.tempMax)}°</span>
                      <span style={{ color: 'var(--ink-muted)', fontSize: '0.78rem' }}>{Math.round(day.tempMin)}°</span>
                    </div>
                    <div style={{ marginTop: '0.3rem', fontSize: '0.72rem', fontWeight: 700, color: '#0f6b74' }}>
                      💧 {t('weatherRainProb')}: {Math.round(day.rainProb)}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Educational Weather vs Climate Bridge */}
          <div className="operator-box" style={{ margin: 0, padding: '0.85rem 1rem' }}>
            <div style={{ fontWeight: 800, fontSize: '0.86rem', color: 'var(--ocean-dark)', marginBottom: '0.2rem' }}>
              🎓 {t('weatherVsClimate')}
            </div>
            <p style={{ margin: 0, fontSize: '0.86rem' }}>
              {t('weatherVsClimateText', { city: capitalName, zone: climateZone })}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
