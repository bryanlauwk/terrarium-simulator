import type { Particle } from '../types';
import type { JarBounds } from './drawJar';

export function drawMoistureEffect(
  ctx: CanvasRenderingContext2D,
  moisture: number,
  bounds: JarBounds,
) {
  if (moisture < 5) return;
  // Subtle blue tint inside jar proportional to moisture
  const alpha = (moisture / 100) * 0.08;
  ctx.fillStyle = `rgba(100, 180, 220, ${alpha})`;
  ctx.fillRect(bounds.innerLeft, bounds.innerTop, bounds.innerRight - bounds.innerLeft, bounds.innerBottom - bounds.innerTop);

  // Water droplets on glass when moisture > 70
  if (moisture > 70) {
    ctx.fillStyle = 'rgba(150, 200, 230, 0.5)';
    const seed = Math.floor(moisture / 10);
    for (let i = 0; i < 6; i++) {
      const x = bounds.innerLeft + ((seed * 37 + i * 53) % (bounds.innerRight - bounds.innerLeft));
      const y = bounds.innerTop + ((seed * 23 + i * 41) % (bounds.innerBottom - bounds.innerTop));
      ctx.fillRect(x, y, 3, 4);
      ctx.fillRect(x + 1, y + 4, 2, 2);
    }
  }
}

export function drawDayNightCycle(ctx: CanvasRenderingContext2D, dayFraction: number, bounds: JarBounds) {
  // dayFraction 0-1: 0=dawn, 0.5=dusk, 1=dawn again
  // Subtle night overlay
  const nightness = Math.abs(dayFraction - 0.5) * 2; // 0 at noon, 1 at midnight
  if (nightness > 0.3) {
    const alpha = (nightness - 0.3) * 0.2;
    ctx.fillStyle = `rgba(10, 10, 40, ${alpha})`;
    ctx.fillRect(bounds.innerLeft, bounds.innerTop, bounds.innerRight - bounds.innerLeft, bounds.innerBottom - bounds.innerTop);
  }
}

export function drawParticles(ctx: CanvasRenderingContext2D, particles: Particle[]) {
  for (const p of particles) {
    const alpha = p.life / p.maxLife;
    ctx.globalAlpha = alpha * 0.7;
    ctx.fillStyle = p.color;
    ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
  }
  ctx.globalAlpha = 1;
}
