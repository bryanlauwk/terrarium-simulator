import type { SimWorld } from '../../types';
import './HUD.css';

interface Props {
  world: SimWorld;
}

const SPECIES_ICONS: Record<string, string> = {
  MOSS: '🌿', FERN: '🌿', FLOWER: '🌸', TALL_PLANT: '🌱',
  PILL_BUG: '🐛', SNAIL: '🐌', ANT: '🐜',
};

export function HUD({ world }: Props) {
  if (world.phase === 'SETUP' || world.phase === 'ENDED') return null;

  const livingPlantKinds = [...new Set(world.plants.filter(p => !p.dead).map(p => p.kind))];
  const livingCreatureKinds = [...new Set(world.creatures.filter(c => !c.dead).map(c => c.kind))];

  return (
    <div className="hud">
      <div className="hud-biodiv">
        <span className="hud-label">BIO</span>
        <span className="hud-score">{world.biodiversityScore}</span>
        <div className="hud-species">
          {[...livingPlantKinds, ...livingCreatureKinds].map(k => (
            <span key={k} className="species-badge" title={k}>{SPECIES_ICONS[k] ?? '●'}</span>
          ))}
        </div>
      </div>
      <div className="hud-moisture">
        <span className="hud-label">H₂O</span>
        <div className="moisture-bar-outer">
          <div
            className="moisture-bar-inner"
            style={{ height: `${world.moisture}%`, background: world.moisture < 20 ? '#ef5350' : '#42a5f5' }}
          />
        </div>
        <span className="hud-moisture-val">{Math.round(world.moisture)}%</span>
      </div>
    </div>
  );
}
