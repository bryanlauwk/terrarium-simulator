import { useState } from 'react';
import { useSimulation } from './hooks/useSimulation';
import { Header } from './components/Header/Header';
import { Sidebar } from './components/Sidebar/Sidebar';
import { TerrariumCanvas } from './components/TerrariumCanvas/TerrariumCanvas';
import { BottomBar } from './components/BottomBar/BottomBar';
import { HUD } from './components/HUD/HUD';
import { EndScreen } from './components/EndScreen/EndScreen';
import './App.css';

export default function App() {
  const {
    world, config, coins, canStart,
    startSimulation, togglePause, reset, addMoisture, setConfig, tickSim,
  } = useSimulation();

  const [speedMultiplier, setSpeedMultiplier] = useState(1);

  const isRunning = world.phase === 'RUNNING';
  const isPaused = world.phase === 'PAUSED';
  const isEnded = world.phase === 'ENDED';
  const locked = isRunning || isPaused || isEnded;

  const handleGo = () => {
    if (world.phase === 'SETUP') startSimulation();
    else if (world.phase === 'PAUSED') togglePause();
  };

  return (
    <div className="app-shell">
      {isEnded && <EndScreen world={world} onReset={reset} />}
      <Header coins={coins} />
      <div className="main-layout">
        <Sidebar
          config={config}
          coins={coins}
          locked={locked}
          onSetConfig={setConfig}
        />
        <div className="canvas-area">
          <TerrariumCanvas
            world={world}
            tickSim={tickSim}
            onWaterClick={() => addMoisture(10)}
            speedMultiplier={speedMultiplier}
          />
          <HUD world={world} />
        </div>
      </div>
      <BottomBar
        world={world}
        canStart={canStart}
        speedMultiplier={speedMultiplier}
        onGo={handleGo}
        onPause={togglePause}
        onSpeedChange={setSpeedMultiplier}
      />
    </div>
  );
}
