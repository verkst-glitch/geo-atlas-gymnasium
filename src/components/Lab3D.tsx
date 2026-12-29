import React from 'react';
import { Flame, Sun } from 'lucide-react';
import { VolcanoEarth3D } from './VolcanoEarth3D';
import { Seasons3D } from './Seasons3D';
import { useLang } from '../i18n/LanguageContext';

export type Lab3DTab = 'volcano' | 'seasons';

interface Props {
  activeTab: Lab3DTab;
  onTabChange: (tab: Lab3DTab) => void;
  onReward: (xp: number, reason: string, badgeId?: string) => void;
}

export const Lab3D: React.FC<Props> = ({ activeTab, onTabChange, onReward }) => {
  const { t } = useLang();

  return (
    <div>
      <div className="section-head">
        <div>
          <h2>{t('lab3dTitle')}</h2>
          <p>{t('lab3dSub')}</p>
        </div>
      </div>

      <div className="subtabs">
        <button className={`subtab-btn ${activeTab === 'volcano' ? 'active' : ''}`} onClick={() => onTabChange('volcano')}>
          <Flame size={17} /> {t('lab3dTabVolcano')}
        </button>
        <button className={`subtab-btn ${activeTab === 'seasons' ? 'active' : ''}`} onClick={() => onTabChange('seasons')}>
          <Sun size={17} /> {t('lab3dTabSeasons')}
        </button>
      </div>

      {activeTab === 'volcano' ? <VolcanoEarth3D onReward={onReward} /> : <Seasons3D onReward={onReward} />}
    </div>
  );
};
