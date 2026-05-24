import type { SimWorld } from '../types';
import {
  decayMoisture, growPlants, processHunger, processSnailEating,
  processPillBugDecompose, processAntBehavior, processReproduction,
  processDeaths, pruneDeadEntities, computeBiodiversity, checkEndCondition,
} from './ecosystemMath';
import { DROUGHT_MOISTURE_THRESHOLD } from './constants';

export function tick(world: SimWorld): SimWorld {
  let w = { ...world, day: world.day + 1, month: Math.floor(world.day / 30) + 1 };

  const newMoisture = decayMoisture(w);
  const droughtDays = newMoisture < DROUGHT_MOISTURE_THRESHOLD ? w.droughtDays + 1 : 0;
  w = { ...w, moisture: newMoisture, droughtDays };

  w = { ...w, plants: growPlants(w) };
  w = { ...w, creatures: processHunger(w.creatures) };
  w = processSnailEating(w);
  w = processPillBugDecompose(w);
  w = processAntBehavior(w);
  w = processReproduction(w);
  w = processDeaths(w);
  w = pruneDeadEntities(w);
  w = { ...w, biodiversityScore: computeBiodiversity(w) };

  const endResult = checkEndCondition(w);
  if (endResult) return { ...w, phase: 'ENDED', endResult };
  return w;
}
