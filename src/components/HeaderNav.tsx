import React from 'react';
import { Award, BookOpen, Compass, Flame, Gamepad2, Globe, Table2, Wrench } from 'lucide-react';
import { getExplorerRank } from '../data/gamesData';

export type PageView = 'globus' | 'lab3d' | 'tabellen' | 'methoden' | 'spiele' | 'themen' | 'pass';

interface Props {
  activePage: PageView;
  onNavigate: (page: PageView) => void;
  xp: number;
  badgeCount: number;
}

const NAV_ITEMS: { id: PageView; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { id: 'globus', label: '3D-Globus', shortLabel: 'Globus', icon: <Globe size={17} /> },
  { id: 'lab3d', label: '3D-Labor', shortLabel: '3D-Labor', icon: <Flame size={17} /> },
  { id: 'tabellen', label: 'Tabellen', shortLabel: 'Tabellen', icon: <Table2 size={17} /> },
  { id: 'methoden', label: 'Methoden', shortLabel: 'Methoden', icon: <Wrench size={17} /> },
  { id: 'spiele', label: 'Spiele', shortLabel: 'Spiele', icon: <Gamepad2 size={17} /> },
  { id: 'themen', label: 'Atlas', shortLabel: 'Atlas', icon: <BookOpen size={17} /> }
];

export const HeaderNav: React.FC<Props> = ({ activePage, onNavigate, xp, badgeCount }) => {
  const rank = getExplorerRank(xp);

  return (
    <>
      <header className="atlas-header">
        <div className="atlas-header-inner">
          <button className="brand-btn" onClick={() => onNavigate('globus')}>
            <div className="brand-emblem">
              <Compass size={21} />
            </div>
            <div>
              <span className="brand-title">GeoAtlas 6/7</span>
              <span className="brand-sub">3D-Entdecker-Spiel · Gymnasium</span>
            </div>
          </button>

          <nav className="nav-pills desktop-nav" aria-label="Hauptnavigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                className={`nav-pill ${activePage === item.id ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                {item.icon} {item.label}
              </button>
            ))}
          </nav>

          <button className="xp-pill" onClick={() => onNavigate('pass')} title="Forscherpass öffnen">
            <Award size={15} />
            <span className="rank-label">{rank.title}</span>
            <span className="xp-badge-count">{xp} XP · {badgeCount}★</span>
          </button>
        </div>
      </header>

      {/* Native-style Bottom Tab Navigation for Mobile & Small Tablets */}
      <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
        {NAV_ITEMS.map((item) => (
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
