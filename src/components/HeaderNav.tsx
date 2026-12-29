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

export const HeaderNav: React.FC<Props> = ({ activePage, onNavigate, xp, badgeCount }) => {
  const rank = getExplorerRank(xp);

  return (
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

        <nav className="nav-pills" aria-label="Hauptnavigation">
          <button
            className={`nav-pill ${activePage === 'globus' ? 'active' : ''}`}
            onClick={() => onNavigate('globus')}
          >
            <Globe size={15} /> 3D-Globus
          </button>
          <button
            className={`nav-pill ${activePage === 'lab3d' ? 'active' : ''}`}
            onClick={() => onNavigate('lab3d')}
          >
            <Flame size={15} /> 3D-Labor
          </button>
          <button
            className={`nav-pill ${activePage === 'tabellen' ? 'active' : ''}`}
            onClick={() => onNavigate('tabellen')}
          >
            <Table2 size={15} /> Tabellen
          </button>
          <button
            className={`nav-pill ${activePage === 'methoden' ? 'active' : ''}`}
            onClick={() => onNavigate('methoden')}
          >
            <Wrench size={15} /> Methoden
          </button>
          <button
            className={`nav-pill ${activePage === 'spiele' ? 'active' : ''}`}
            onClick={() => onNavigate('spiele')}
          >
            <Gamepad2 size={15} /> Spiele
          </button>
          <button
            className={`nav-pill ${activePage === 'themen' ? 'active' : ''}`}
            onClick={() => onNavigate('themen')}
          >
            <BookOpen size={15} /> Atlas
          </button>
        </nav>

        <button className="xp-pill" onClick={() => onNavigate('pass')} title="Forscherpass öffnen">
          <Award size={15} />
          <span className="rank-label">{rank.title}</span>
          <span className="xp-badge-count">{xp} XP · {badgeCount}★</span>
        </button>
      </div>
    </header>
  );
};
