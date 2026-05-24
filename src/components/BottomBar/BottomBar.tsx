import type { SimWorld } from '../../types';
import './BottomBar.css';

interface Props {
  world: SimWorld;
  canStart: boolean;
  speedMultiplier: number;
  onGo: () => void;
  onPause: () => void;
  onSpeedChange: (s: number) => void;
}

export function BottomBar({ world, canStart, speedMultiplier, onGo, onPause, onSpeedChange }: Props) {
  const isRunning = world.phase === 'RUNNING';
  const isPaused = world.phase === 'PAUSED';
  const isSetup = world.phase === 'SETUP';

  return (
    <footer className="bottom-bar">
      <div className="bottom-left">
        <span className="bottom-label">TIMELINE</span>
        <span className="bottom-divider">|</span>
        <span className="bottom-label">DAY {world.day}</span>
      </div>
      <div className="bottom-center">
        <span className="bottom-month">MONTH {world.month}</span>
      </div>
      <div className="bottom-right">
        {(isRunning || isPaused) && (
          <div className="speed-btns">
            {[1, 3, 10].map(s => (
              <button
                key={s}
                className={`speed-btn ${speedMultiplier === s ? 'active' : ''}`}
                onClick={() => onSpeedChange(s)}
              >
                {s}×
              </button>
            ))}
          </div>
        )}
        {isSetup && (
          <button className="go-btn" disabled={!canStart} onClick={onGo}>
            GO
          </button>
        )}
        {isRunning && (
          <button className="go-btn pause" onClick={onPause}>
            II
          </button>
        )}
        {isPaused && (
          <button className="go-btn" onClick={onGo}>
            ▶
          </button>
        )}
      </div>
    </footer>
  );
}
