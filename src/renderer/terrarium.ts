import type { SimWorld, Particle } from '../types';
import { getJarBounds, drawJarBackground, drawDirtLayer, drawJarGlass } from './drawJar';
import { drawAllPlants, drawAllCreatures } from './drawEntities';
import { drawMoistureEffect, drawDayNightCycle, drawParticles } from './drawOverlays';

export { getJarBounds };
export type { JarBounds } from './drawJar';

export function renderFrame(
  ctx: CanvasRenderingContext2D,
  world: SimWorld,
  animFrame: number,
  particles: Particle[],
) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  const bounds = getJarBounds(ctx.canvas);
  drawJarBackground(ctx, bounds);
  if (world.hasSoil) drawDirtLayer(ctx, bounds, world.soilQuality);
  drawAllPlants(ctx, world.plants, bounds, animFrame);
  drawAllCreatures(ctx, world.creatures, bounds, animFrame);
  drawMoistureEffect(ctx, world.moisture, bounds);
  const dayFraction = (world.day % 30) / 30;
  drawDayNightCycle(ctx, dayFraction, bounds);
  drawParticles(ctx, particles);
  drawJarGlass(ctx, bounds);
}
