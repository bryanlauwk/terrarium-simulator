export const MOISTURE_DECAY_PER_DAY = 1.2;
export const PLANT_MOISTURE_CONTRIBUTION = 0.15;
export const PLANT_MOISTURE_NEED = 10;
export const PLANT_GROWTH_INTERVAL = 8;
export const PLANT_MAX_AGE = 180;

export const SNAIL_HUNGER_PER_DAY = 10;
export const SNAIL_EAT_DAMAGE = 30;
export const SNAIL_EAT_HUNGER_THRESHOLD = 60;
export const SNAIL_MAX_AGE = 120;

export const PILL_BUG_SOIL_ENRICH = 0.4;
export const PILL_BUG_HUNGER_PER_DAY = 6;
export const PILL_BUG_MAX_AGE = 150;

export const ANT_HUNGER_PER_DAY = 5;
export const ANT_BUFF_CHANCE = 0.5;
export const ANT_PLANT_BUFF = 3;
export const ANT_PLANT_DISTURB = 5;
export const ANT_MAX_AGE = 100;

export const REPRODUCTION_HEALTH_THRESHOLD = 65;
export const REPRODUCTION_MAX_POPULATION = 8;
export const REPRODUCTION_CHANCE = 0.15;

export const DEAD_ENTITY_LINGER_DAYS = 4;
export const COLLAPSE_CHECK_START_DAY = 20;
export const WIN_DAY = 365;
export const DROUGHT_COLLAPSE_DAYS = 3;
export const DROUGHT_MOISTURE_THRESHOLD = 5;

export const COIN_START = 50;
export const ITEM_COSTS: Record<string, number> = {
  pillBugs: 5,
  snails: 8,
  ants: 4,
  moss: 6,
  ferns: 8,
  flowers: 10,
  tallPlants: 12,
};

export const ITEM_CATALOG = [
  { key: 'pillBugs' as const, label: 'PILL BUG', category: 'creature' as const, cost: 5, maxQuantity: 6 },
  { key: 'snails' as const, label: 'SNAIL', category: 'creature' as const, cost: 8, maxQuantity: 4 },
  { key: 'ants' as const, label: 'ANT', category: 'creature' as const, cost: 4, maxQuantity: 8 },
  { key: 'moss' as const, label: 'MOSS', category: 'plant' as const, cost: 6, maxQuantity: 5 },
  { key: 'ferns' as const, label: 'FERN', category: 'plant' as const, cost: 8, maxQuantity: 4 },
  { key: 'flowers' as const, label: 'FLOWER', category: 'plant' as const, cost: 10, maxQuantity: 3 },
  { key: 'tallPlants' as const, label: 'TALL PLANT', category: 'plant' as const, cost: 12, maxQuantity: 3 },
];
