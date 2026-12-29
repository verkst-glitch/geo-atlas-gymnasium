import React from 'react';
import { Award, BookOpen, Compass, Flame, Gamepad2, Globe, Table2, Wrench } from 'lucide-react';
import { getExplorerRank } from '../data/gamesData';
import { useLang } from '../i18n/LanguageContext';
import { Lang } from '../i18n/translations';

export type PageView = 'globus' | 'lab3d' | 'tabellen' | 'methoden' | 'spiele' | 'themen' | 'pass';

interface Props {
  activePage: PageView;
  onNavigate: (page: PageView) => void;
  xp: number;
  badgeCount: number;
}

const LANGS: { code: Lang; label: string }[] = [
  { code: 'de', label: 'DE' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' }
];

export const HeaderNav: React.FC<Props> = ({ activePage, onNavigate, xp, badgeCount }) => {
  const { lang, setLang, t } = useLang();
  const rank = getExplorerRank(xp);

  const navItems: { id: PageView; label: string; shortLabel: string; icon: React.ReactNode }[] = [
    { id: 'globus', label: t('navGlobus'), shortLabel: t('navGlobusShort'), icon: <Globe size={16} /> },
    { id: 'lab3d', label: t('navLab3d'), shortLabel: t('navLab3dShort'), icon: <Flame size={16} /> },
    { id: 'tabellen', label: t('navTabellen'), shortLabel: t('navTabellenShort'), icon: <Table2 size={16} /> },
    { id: 'methoden', label: t('navMethoden'), shortLabel: t('navMethodenShort'), icon: <Wrench size={16} /> },
    { id: 'spiele', label: t('navSpiele'), shortLabel: t('navSpieleShort'), icon: <Gamepad2 size={16} /> },
    { id: 'themen', label: t('navAtlas'), shortLabel: t('navAtlasShort'), icon: <BookOpen size={16} /> }
  ];

  return (
    <>
      <header className="atlas-header">
        <div className="atlas-header-inner">
          <button className="brand-btn" onClick={() => onNavigate('globus')}>
            <div className="brand-emblem">
              <Compass size={20} />
            </div>
            <div>
              <span className="brand-title">GeoAtlas 6/7</span>
              <span className="brand-sub">{t('brandSub')}</span>
            </div>
          </button>

          <nav className="nav-pills desktop-nav" aria-label="Hauptnavigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-pill ${activePage === item.id ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                {item.icon} {item.label}
              </button>
            ))}
          </nav>

          <div className="header-right-tools">
            <div className="lang-switcher" role="group" aria-label="Language">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  className={`lang-btn ${lang === l.code ? 'active' : ''}`}
                  onClick={() => setLang(l.code)}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <button className="xp-pill" onClick={() => onNavigate('pass')} title="Forscherpass">
              <Award size={14} />
              <span className="rank-label">{rank.title}</span>
              <span className="xp-badge-count">{xp} XP · {badgeCount}★</span>
            </button>
          </div>
        </div>
      </header>

      {/* Native-style Bottom Tab Navigation for Mobile & Small Tablets */}
      <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`mobile-nav-btn ${activePage === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            {item.icon}
            <span>{item.shortLabel}</span>
          </button>
        ))}
      </nav>
    </>
  );
};
