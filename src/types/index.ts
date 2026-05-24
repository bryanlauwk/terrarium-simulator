export type GamePhase = 'SETUP' | 'RUNNING' | 'PAUSED' | 'ENDED';
export type EndResult = 'THRIVING' | 'COLLAPSED';
export type PlantKind = 'MOSS' | 'FERN' | 'FLOWER' | 'TALL_PLANT';
export type CreatureKind = 'PILL_BUG' | 'SNAIL' | 'ANT';

export interface Vec2 {
  x: number;
  y: number;
}

export interface Plant {
  id: string;
  kind: PlantKind;
  position: Vec2;
  health: number;
  age: number;
  growthStage: 0 | 1 | 2 | 3;
  dead: boolean;
  deadAge: number;
}

export interface Creature {
  id: string;
  kind: CreatureKind;
  position: Vec2;
  velocity: Vec2;
  health: number;
  age: number;
  hunger: number;
  dead: boolean;
  deadAge: number;
}

export interface SimWorld {
  day: number;
  month: number;
  plants: Plant[];
  creatures: Creature[];
  soilQuality: number;
  moisture: number;
  hasSoil: boolean;
  droughtDays: number;
  biodiversityScore: number;
  phase: GamePhase;
  endResult: EndResult | null;
  history: HistoryEntry[];
}

export interface HistoryEntry {
  day: number;
  event: string;
}

export interface SetupConfig {
  pillBugs: number;
  snails: number;
  ants: number;
  moss: number;
  ferns: number;
  flowers: number;
  tallPlants: number;
  hasSoil: boolean;
  initialMoisture: number;
}

export interface ItemCatalogEntry {
  key: keyof Omit<SetupConfig, 'hasSoil' | 'initialMoisture'>;
  label: string;
  category: 'plant' | 'creature';
  cost: number;
  maxQuantity: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}
