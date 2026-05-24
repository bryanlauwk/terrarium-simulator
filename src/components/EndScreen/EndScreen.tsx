import type { SimWorld } from '../../types';
import './EndScreen.css';

interface Props {
  world: SimWorld;
  onReset: () => void;
}

export function EndScreen({ world, onReset }: Props) {
  const thriving = world.endResult === 'THRIVING';

  return (
    <div className={`end-screen ${thriving ? 'thriving' : 'collapsed'}`}>
      <div className="end-box">
        <div className="end-icon">{thriving ? '🏆' : '💀'}</div>
        <h2 className="end-title">{thriving ? 'THRIVING!' : 'ECOSYSTEM COLLAPSED'}</h2>
        <div className="end-stats">
          <div className="end-stat">
            <span className="end-stat-label">DAYS SURVIVED</span>
            <span className="end-stat-value">{world.day}</span>
          </div>
          <div className="end-stat">
            <span className="end-stat-label">BIODIVERSITY</span>
            <span className="end-stat-value">{world.biodiversityScore}</span>
          </div>
        </div>
        {thriving && (
          <p className="end-message">Your ecosystem balanced perfectly for a full year!</p>
        )}
        {!thriving && (
          <p className="end-message">The delicate balance was broken. Try again!</p>
        )}
        <button className="restart-btn" onClick={onReset}>RESTART</button>
      </div>
    </div>
  );
}
