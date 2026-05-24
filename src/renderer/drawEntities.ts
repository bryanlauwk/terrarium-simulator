import type { Plant, Creature } from '../types';
import { drawSprite, MOSS, FERN, FLOWER, TALL_PLANT, PILL_BUG, SNAIL, ANT } from './sprites';
import type { JarBounds } from './drawJar';

const SCALE = 3;

// Convert normalized position (0-1) to canvas coords within the jar interior
function toCanvas(nx: number, ny: number, bounds: JarBounds): { cx: number; cy: number } {
  const innerW = bounds.innerRight - bounds.innerLeft;
  const innerH = bounds.innerBottom - bounds.innerTop;
  return {
    cx: bounds.innerLeft + nx * innerW,
    cy: bounds.innerTop + ny * innerH,
  };
}

const PLANT_SPRITES = { MOSS, FERN, FLOWER, TALL_PLANT };
const PLANT_HEIGHTS: Record<string, number[]> = {
  MOSS: [6, 6, 6, 6],
  FERN: [12, 12, 12, 12],
  FLOWER: [14, 14, 14, 14],
  TALL_PLANT: [18, 18, 18, 18],
};

export function drawAllPlants(
  ctx: CanvasRenderingContext2D,
  plants: Plant[],
  bounds: JarBounds,
  _animFrame: number,
) {
  for (const plant of plants) {
    const sprites = PLANT_SPRITES[plant.kind];
    if (!sprites) continue;
    const sprite = sprites[plant.growthStage];
    const h = PLANT_HEIGHTS[plant.kind][plant.growthStage];
    const { cx, cy } = toCanvas(plant.position.x, plant.position.y, bounds);
    const drawX = cx - (sprite[0].length * SCALE) / 2;
    const drawY = cy - h * SCALE;

    const alpha = plant.dead ? 0.4 : 1;
    drawSprite(ctx, sprite, drawX, drawY, SCALE, false, alpha);
  }
}

export function drawAllCreatures(
  ctx: CanvasRenderingContext2D,
  creatures: Creature[],
  bounds: JarBounds,
  animFrame: number,
) {
  for (const creature of creatures) {
    const frame = Math.floor(animFrame / 15) % 2;
    const flipX = creature.velocity.x < 0;
    const alpha = creature.dead ? 0.3 : 1;
    const { cx, cy } = toCanvas(creature.position.x, creature.position.y, bounds);

    if (creature.kind === 'PILL_BUG') {
      const sprite = PILL_BUG[frame];
      drawSprite(ctx, sprite, cx - 5 * SCALE, cy - 6 * SCALE, SCALE, flipX, alpha);
    } else if (creature.kind === 'SNAIL') {
      const sprite = SNAIL[frame];
      drawSprite(ctx, sprite, cx - 7 * SCALE, cy - 8 * SCALE, SCALE, flipX, alpha);
    } else if (creature.kind === 'ANT') {
      const sprite = ANT[frame];
      drawSprite(ctx, sprite, cx - 4 * SCALE, cy - 5 * SCALE, SCALE, flipX, alpha);
    }
  }
}
