import React from 'react';
import { Compass, Layers, Ruler, Thermometer } from 'lucide-react';
import { KlimadiagrammLab } from './KlimadiagrammLab';
import { MassstabLab } from './MassstabLab';
import { GradnetzLab } from './GradnetzLab';
import { KartenProfilLab } from './KartenProfilLab';
import { useLang } from '../i18n/LanguageContext';

export type MethodTab = 'klima' | 'massstab' | 'gradnetz' | 'karten';

interface Props {
  activeTab: MethodTab;
  onTabChange: (tab: MethodTab) => void;
  onReward: (xp: number, reason: string, badgeId?: string) => void;
}

export const MethodenLab: React.FC<Props> = ({ activeTab, onTabChange, onReward }) => {
  const { t } = useLang();

  return (
    <div>
      <div className="section-head">
        <div>
          <h2>{t('methodenTitle')}</h2>
          <p>{t('methodenSub')}</p>
        </div>
      </div>

      <div className="subtabs">
        <button className={`subtab-btn ${activeTab === 'klima' ? 'active' : ''}`} onClick={() => onTabChange('klima')}>
          <Thermometer size={17} /> Klimadiagramme lesen
        </button>
        <button className={`subtab-btn ${activeTab === 'massstab' ? 'active' : ''}`} onClick={() => onTabChange('massstab')}>
          <Ruler size={17} /> Maßstab &amp; Entfernungen
        </button>
        <button className={`subtab-btn ${activeTab === 'gradnetz' ? 'active' : ''}`} onClick={() => onTabChange('gradnetz')}>
          <Compass size={17} /> Gradnetz &amp; Koordinaten
        </button>
        <button className={`subtab-btn ${activeTab === 'karten' ? 'active' : ''}`} onClick={() => onTabChange('karten')}>
          <Layers size={17} /> Kartenarten &amp; Höhenprofil
        </button>
      </div>

      {activeTab === 'klima' && <KlimadiagrammLab onReward={onReward} />}
      {activeTab === 'massstab' && <MassstabLab onReward={onReward} />}
      {activeTab === 'gradnetz' && <GradnetzLab onReward={onReward} />}
      {activeTab === 'karten' && <KartenProfilLab onReward={onReward} />}
    </div>
  );
};
