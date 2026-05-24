import { useRef } from 'react';
import type { SimWorld } from '../../types';
import { useGameLoop } from '../../hooks/useGameLoop';
import './TerrariumCanvas.css';

interface Props {
  world: SimWorld;
  tickSim: () => void;
  onWaterClick: () => void;
  speedMultiplier: number;
}

export function TerrariumCanvas({ world, tickSim, onWaterClick, speedMultiplier }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useGameLoop(canvasRef, world, tickSim, speedMultiplier);

  return (
    <div className="canvas-wrapper">
      <canvas
        ref={canvasRef}
        width={480}
        height={580}
        className="terrarium-canvas"
        onClick={world.phase === 'RUNNING' ? onWaterClick : undefined}
        title={world.phase === 'RUNNING' ? 'Click to add moisture' : undefined}
      />
      {world.phase === 'SETUP' && (
        <div className="canvas-hint">Add items, then press GO</div>
      )}
    </div>
  );
}
