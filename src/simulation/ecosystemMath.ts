import type { SimWorld, Plant, Creature } from '../types';
import {
  MOISTURE_DECAY_PER_DAY, PLANT_MOISTURE_CONTRIBUTION, PLANT_MOISTURE_NEED,
  PLANT_GROWTH_INTERVAL, PLANT_MAX_AGE,
  SNAIL_HUNGER_PER_DAY, SNAIL_EAT_DAMAGE, SNAIL_EAT_HUNGER_THRESHOLD,
  SNAIL_MAX_AGE, PILL_BUG_SOIL_ENRICH, PILL_BUG_HUNGER_PER_DAY, PILL_BUG_MAX_AGE,
  ANT_HUNGER_PER_DAY, ANT_BUFF_CHANCE, ANT_PLANT_BUFF, ANT_PLANT_DISTURB, ANT_MAX_AGE,
  REPRODUCTION_HEALTH_THRESHOLD, REPRODUCTION_MAX_POPULATION, REPRODUCTION_CHANCE,
  DEAD_ENTITY_LINGER_DAYS, DROUGHT_MOISTURE_THRESHOLD, DROUGHT_COLLAPSE_DAYS, WIN_DAY,
  COLLAPSE_CHECK_START_DAY,
} from './constants';
import { createPlant, createCreature } from './entities';

function clamp(v: number, min = 0, max = 100) { return Math.max(min, Math.min(max, v)); }

function dist(a: { x: number; y: number }, b: { x: number; y: number }) {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
}

export function decayMoisture(world: SimWorld): number {
  const livingPlants = world.plants.filter(p => !p.dead).length;
  return clamp(world.moisture - MOISTURE_DECAY_PER_DAY + livingPlants * PLANT_MOISTURE_CONTRIBUTION);
}

export function growPlants(world: SimWorld): Plant[] {
  return world.plants.map(p => {
    if (p.dead) return p;
    const next = { ...p, age: p.age + 1 };
    // plants need moisture and soil to thrive
    const moistureOk = world.moisture >= PLANT_MOISTURE_NEED;
    const soilBonus = world.hasSoil ? world.soilQuality / 100 : 0;
    // health
    let healthDelta = moistureOk ? 1 + soilBonus : -2;
    next.health = clamp(next.health + healthDelta);
    // growth stage
    if (moistureOk && next.age % PLANT_GROWTH_INTERVAL === 0 && next.growthStage < 3) {
      next.growthStage = (next.growthStage + 1) as 0 | 1 | 2 | 3;
    }
    return next;
  });
}

export function processHunger(creatures: Creature[]): Creature[] {
  return creatures.map(c => {
    if (c.dead) return c;
    const hungerInc = c.kind === 'SNAIL' ? SNAIL_HUNGER_PER_DAY
      : c.kind === 'PILL_BUG' ? PILL_BUG_HUNGER_PER_DAY
      : ANT_HUNGER_PER_DAY;
    return { ...c, hunger: clamp(c.hunger + hungerInc), age: c.age + 1 };
  });
}

export function processSnailEating(world: SimWorld): SimWorld {
  const plants = [...world.plants];
  const creatures = world.creatures.map(c => {
    if (c.dead || c.kind !== 'SNAIL' || c.hunger < SNAIL_EAT_HUNGER_THRESHOLD) return c;
    const target = plants
      .filter(p => !p.dead && p.health > 0)
      .sort((a, b) => dist(a.position, c.position) - dist(b.position, c.position))[0];
    if (!target) return c;
    const idx = plants.findIndex(p => p.id === target.id);
    plants[idx] = { ...plants[idx], health: clamp(plants[idx].health - SNAIL_EAT_DAMAGE) };
    return { ...c, hunger: clamp(c.hunger - 50) };
  });
  return { ...world, plants, creatures };
}

export function processPillBugDecompose(world: SimWorld): SimWorld {
  const deadPlants = world.plants.filter(p => p.dead);
  const deadCreatures = world.creatures.filter(c => c.dead);
  const matter = deadPlants.length + deadCreatures.length;
  const pillBugs = world.creatures.filter(c => !c.dead && c.kind === 'PILL_BUG').length;
  const gain = Math.min(matter * pillBugs * PILL_BUG_SOIL_ENRICH, 5);
  return { ...world, soilQuality: clamp(world.soilQuality + gain) };
}

export function processAntBehavior(world: SimWorld): SimWorld {
  const ants = world.creatures.filter(c => !c.dead && c.kind === 'ANT');
  if (!ants.length) return world;
  const plants = [...world.plants];
  ants.forEach(ant => {
    const nearby = plants.filter(p => !p.dead && dist(p.position, ant.position) < 0.3);
    if (!nearby.length) return;
    const target = nearby[Math.floor(Math.random() * nearby.length)];
    const idx = plants.findIndex(p => p.id === target.id);
    if (Math.random() < ANT_BUFF_CHANCE) {
      plants[idx] = { ...plants[idx], health: clamp(plants[idx].health + ANT_PLANT_BUFF) };
    } else {
      plants[idx] = { ...plants[idx], health: clamp(plants[idx].health - ANT_PLANT_DISTURB) };
    }
  });
  return { ...world, plants };
}

export function processReproduction(world: SimWorld): SimWorld {
  const newCreatures: Creature[] = [];
  const newPlants: Plant[] = [];

  // creature reproduction
  const creatureKinds = ['PILL_BUG', 'SNAIL', 'ANT'] as const;
  creatureKinds.forEach(kind => {
    const living = world.creatures.filter(c => !c.dead && c.kind === kind);
    if (living.length >= 2 && living.length < REPRODUCTION_MAX_POPULATION) {
      const healthy = living.filter(c => c.health > REPRODUCTION_HEALTH_THRESHOLD);
      if (healthy.length >= 2 && Math.random() < REPRODUCTION_CHANCE) {
        const parent = healthy[0];
        const offset = { x: (Math.random() - 0.5) * 0.1, y: (Math.random() - 0.5) * 0.05 };
        newCreatures.push(createCreature(kind, {
          x: clamp(parent.position.x + offset.x, 0.05, 0.95),
          y: clamp(parent.position.y + offset.y, 0.05, 0.95),
        }));
      }
    }
  });

  // plant seeding — only if moisture and soil are good
  if (world.moisture > 40 && world.hasSoil && world.soilQuality > 30) {
    const plantKinds = ['MOSS', 'FERN', 'FLOWER', 'TALL_PLANT'] as const;
    plantKinds.forEach(kind => {
      const living = world.plants.filter(p => !p.dead && p.kind === kind);
      if (living.length >= 1 && living.length < 4) {
        const mature = living.filter(p => p.growthStage === 3);
        if (mature.length && Math.random() < REPRODUCTION_CHANCE * 0.5) {
          const parent = mature[0];
          const offset = { x: (Math.random() - 0.5) * 0.2, y: 0 };
          newPlants.push(createPlant(kind, {
            x: clamp(parent.position.x + offset.x, 0.05, 0.95),
            y: parent.position.y,
          }));
        }
      }
    });
  }

  return {
    ...world,
    creatures: [...world.creatures, ...newCreatures],
    plants: [...world.plants, ...newPlants],
  };
}

export function processDeaths(world: SimWorld): SimWorld {
  const maxAge: Record<string, number> = {
    SNAIL: SNAIL_MAX_AGE, PILL_BUG: PILL_BUG_MAX_AGE, ANT: ANT_MAX_AGE,
    MOSS: PLANT_MAX_AGE, FERN: PLANT_MAX_AGE, FLOWER: PLANT_MAX_AGE * 0.8, TALL_PLANT: PLANT_MAX_AGE * 1.2,
  };
  const plants = world.plants.map(p => {
    if (p.dead) return { ...p, deadAge: p.deadAge + 1 };
    if (p.health <= 0 || p.age >= maxAge[p.kind]) return { ...p, dead: true, health: 0, deadAge: 0 };
    return p;
  });
  const creatures = world.creatures.map(c => {
    if (c.dead) return { ...c, deadAge: c.deadAge + 1 };
    const starveDamage = c.hunger >= 100 ? 15 : 0;
    const droughtDamage = world.moisture < DROUGHT_MOISTURE_THRESHOLD ? 5 : 0;
    const newHealth = clamp(c.health - starveDamage - droughtDamage);
    if (newHealth <= 0 || c.age >= maxAge[c.kind]) return { ...c, dead: true, health: 0, deadAge: 0 };
    return { ...c, health: newHealth };
  });
  return { ...world, plants, creatures };
}

export function pruneDeadEntities(world: SimWorld): SimWorld {
  return {
    ...world,
    plants: world.plants.filter(p => !p.dead || p.deadAge < DEAD_ENTITY_LINGER_DAYS),
    creatures: world.creatures.filter(c => !c.dead || c.deadAge < DEAD_ENTITY_LINGER_DAYS),
  };
}

export function computeBiodiversity(world: SimWorld): number {
  const livingCreatureKinds = new Set(world.creatures.filter(c => !c.dead).map(c => c.kind));
  const livingPlantKinds = new Set(world.plants.filter(p => !p.dead).map(p => p.kind));
  return livingCreatureKinds.size + livingPlantKinds.size;
}

export function checkEndCondition(world: SimWorld): 'THRIVING' | 'COLLAPSED' | null {
  if (world.day < COLLAPSE_CHECK_START_DAY) return null;

  const livingPlants = world.plants.filter(p => !p.dead).length;
  const livingCreatures = world.creatures.filter(c => !c.dead).length;

  if (livingPlants === 0 && livingCreatures === 0) return 'COLLAPSED';
  if (world.droughtDays >= DROUGHT_COLLAPSE_DAYS) return 'COLLAPSED';
  if (world.day >= WIN_DAY && world.biodiversityScore >= 2) return 'THRIVING';

  return null;
}
