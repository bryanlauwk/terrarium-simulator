import type { SetupConfig } from '../../types';
import { ITEM_CATALOG } from '../../simulation/constants';
import { ItemCard } from './ItemCard';
import { MoistureSlider } from './MoistureSlider';
import './Sidebar.css';

interface Props {
  config: SetupConfig;
  coins: number;
  locked: boolean;
  onSetConfig: (key: keyof SetupConfig, value: number | boolean) => void;
}

export function Sidebar({ config, coins, locked, onSetConfig }: Props) {
  return (
    <aside className="sidebar">
      <div className="sidebar-label">ADD TO JAR</div>
      <div className="sidebar-items">
        {ITEM_CATALOG.map(item => (
          <ItemCard
            key={item.key}
            item={item}
            quantity={(config[item.key] as number)}
            coins={coins}
            locked={locked}
            onChangeQty={qty => onSetConfig(item.key, qty)}
          />
        ))}
      </div>
      <div className="sidebar-divider" />
      <div className="sidebar-soil-row">
        <div className="soil-icon">▣</div>
        <span className="soil-label">SOIL</span>
        <button
          className={`soil-toggle ${config.hasSoil ? 'on' : 'off'}`}
          onClick={() => !locked && onSetConfig('hasSoil', !config.hasSoil)}
          disabled={locked}
        >
          {config.hasSoil ? 'ON' : 'OFF'}
        </button>
      </div>
      <MoistureSlider
        value={config.initialMoisture}
        locked={locked}
        onChange={v => onSetConfig('initialMoisture', v)}
      />
    </aside>
  );
}
