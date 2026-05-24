import type { SimWorld, SetupConfig } from '../types';
import { createPlant, createCreature } from './entities';

// Fixed positions so plants don't overlap, laid out inside jar bounds (0-1 normalized)
const PLANT_SLOTS = [
  { x: 0.18, y: 0.72 }, { x: 0.35, y: 0.70 }, { x: 0.52, y: 0.71 },
  { x: 0.68, y: 0.73 }, { x: 0.82, y: 0.70 }, { x: 0.25, y: 0.68 },
  { x: 0.60, y: 0.69 }, { x: 0.42, y: 0.72 }, { x: 0.75, y: 0.71 },
  { x: 0.30, y: 0.67 }, { x: 0.55, y: 0.68 }, { x: 0.70, y: 0.70 },
];

const CREATURE_SLOTS = [
  { x: 0.22, y: 0.76 }, { x: 0.40, y: 0.77 }, { x: 0.58, y: 0.76 },
  { x: 0.72, y: 0.77 }, { x: 0.30, y: 0.75 }, { x: 0.50, y: 0.78 },
  { x: 0.64, y: 0.76 }, { x: 0.38, y: 0.75 },
];

export function buildInitialWorld(config: SetupConfig): SimWorld {
  const plants: ReturnType<typeof createPlant>[] = [];
  let plantSlot = 0;

  const addPlants = (kind: Parameters<typeof createPlant>[0], count: number) => {
    for (let i = 0; i < count; i++) {
      plants.push(createPlant(kind, { ...PLANT_SLOTS[plantSlot % PLANT_SLOTS.length] }));
      plantSlot++;
    }
  };

  addPlants('MOSS', config.moss);
  addPlants('FERN', config.ferns);
  addPlants('FLOWER', config.flowers);
  addPlants('TALL_PLANT', config.tallPlants);

  const creatures: ReturnType<typeof createCreature>[] = [];
  let creatureSlot = 0;

  const addCreatures = (kind: Parameters<typeof createCreature>[0], count: number) => {
    for (let i = 0; i < count; i++) {
      creatures.push(createCreature(kind, { ...CREATURE_SLOTS[creatureSlot % CREATURE_SLOTS.length] }));
      creatureSlot++;
    }
  };

  addCreatures('PILL_BUG', config.pillBugs);
  addCreatures('SNAIL', config.snails);
  addCreatures('ANT', config.ants);

  return {
    day: 0,
    month: 1,
    plants,
    creatures,
    soilQuality: config.hasSoil ? 50 : 0,
    moisture: config.initialMoisture,
    hasSoil: config.hasSoil,
    droughtDays: 0,
    biodiversityScore: 0,
    phase: 'RUNNING',
    endResult: null,
    history: [],
  };
}
