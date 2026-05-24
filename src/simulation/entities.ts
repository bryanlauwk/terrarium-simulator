import type { Plant, Creature, PlantKind, CreatureKind, Vec2 } from '../types';

let _id = 0;
const uid = () => `e${++_id}`;

export function createPlant(kind: PlantKind, position: Vec2): Plant {
  return { id: uid(), kind, position, health: 80, age: 0, growthStage: 0, dead: false, deadAge: 0 };
}

export function createCreature(kind: CreatureKind, position: Vec2): Creature {
  const vx = (Math.random() - 0.5) * 0.4;
  return { id: uid(), kind, position, velocity: { x: vx, y: 0 }, health: 80, age: 0, hunger: 20, dead: false, deadAge: 0 };
}
