import React from 'react';
import { Flame, Sun } from 'lucide-react';
import { VolcanoEarth3D } from './VolcanoEarth3D';
import { Seasons3D } from './Seasons3D';

export type Lab3DTab = 'volcano' | 'seasons';

interface Props {
  activeTab: Lab3DTab;
  onTabChange: (tab: Lab3DTab) => void;
  onReward: (xp: number, reason: string, badgeId?: string) => void;
}

export const Lab3D: React.FC<Props> = ({ activeTab, onTabChange, onReward }) => {
  return (
    <div>
      <div className="section-head">
        <div>
          <h2>Interaktives 3D-Geographie-Labor</h2>
          <p>
            Hier kannst du Naturphänomene selbst steuern, drehen, aufschneiden und live erleben –
            von ausbrechenden Vulkanen bis zum Umlauf der Erde um die Sonne!
          </p>
        </div>
      </div>

      <div className="subtabs">
        <button className={`subtab-btn ${activeTab === 'volcano' ? 'active' : ''}`} onClick={() => onTabChange('volcano')}>
          <Flame size={17} /> 3D-Vulkan &amp; Schalenbau der Erde
        </button>
        <button className={`subtab-btn ${activeTab === 'seasons' ? 'active' : ''}`} onClick={() => onTabChange('seasons')}>
          <Sun size={17} /> 3D-Sonne &amp; Jahreszeiten
        </button>
      </div>

      {activeTab === 'volcano' ? <VolcanoEarth3D onReward={onReward} /> : <Seasons3D onReward={onReward} />}
    </div>
  );
};
