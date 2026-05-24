import { useEffect, useRef, useCallback } from 'react';
import type { RefObject } from 'react';
import type { SimWorld, Particle } from '../types';
import { renderFrame, getJarBounds } from '../renderer/terrarium';

const PARTICLE_COLORS = ['#a5d6a7','#c8e6c9','#fff9c4','#f9fbe7','#dcedc8'];

function spawnParticle(bounds: ReturnType<typeof getJarBounds>): Particle {
  const x = bounds.innerLeft + Math.random() * (bounds.innerRight - bounds.innerLeft);
  const y = bounds.soilTop + Math.random() * (bounds.innerBottom - bounds.soilTop);
  return {
    x, y,
    vx: (Math.random() - 0.5) * 0.3,
    vy: -Math.random() * 0.4 - 0.1,
    life: 60 + Math.random() * 60,
    maxLife: 120,
    color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
    size: Math.random() < 0.5 ? 1 : 2,
  };
}

export function useGameLoop(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  world: SimWorld,
  tickSim: () => void,
  speedMultiplier = 1,
) {
  const worldRef = useRef(world);
  worldRef.current = world;

  const animFrameRef = useRef(0);
  const particlesRef = useRef<Particle[]>([]);
  const lastTickRef = useRef<number>(0);
  const rafRef = useRef<number>(0);

  // Creature visual positions (interpolated between sim ticks)
  const visualPositionsRef = useRef<Map<string, { x: number; y: number }>>(new Map());

  const loop = useCallback((now: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = worldRef.current;
    animFrameRef.current += 1;

    // Update visual positions — smoothly move creatures toward sim positions
    w.creatures.forEach(c => {
      const vp = visualPositionsRef.current.get(c.id);
      if (!vp) {
        visualPositionsRef.current.set(c.id, { ...c.position });
      } else {
        vp.x += (c.position.x - vp.x) * 0.08;
        vp.y += (c.position.y - vp.y) * 0.08;
      }
    });

    // Wander creatures visually between ticks (move by velocity)
    if (w.phase === 'RUNNING') {
      w.creatures.forEach(c => {
        if (c.dead) return;
        const vp = visualPositionsRef.current.get(c.id);
        if (!vp) return;
        vp.x += c.velocity.x * 0.002;
        vp.y += c.velocity.y * 0.001;
        vp.x = Math.max(0.08, Math.min(0.92, vp.x));
        vp.y = Math.max(0.65, Math.min(0.82, vp.y));
      });
    }

    // Spawn particles occasionally when running
    if (w.phase === 'RUNNING' && Math.random() < 0.05 && canvas) {
      const bounds = getJarBounds(canvas);
      particlesRef.current.push(spawnParticle(bounds));
    }

    // Update particles
    particlesRef.current = particlesRef.current
      .map(p => ({ ...p, x: p.x + p.vx, y: p.y + p.vy, life: p.life - 1 }))
      .filter(p => p.life > 0);

    // Build a world with visual positions for rendering
    const renderWorld = {
      ...w,
      creatures: w.creatures.map(c => {
        const vp = visualPositionsRef.current.get(c.id);
        return vp ? { ...c, position: { ...vp } } : c;
      }),
    };

    renderFrame(ctx, renderWorld, animFrameRef.current, particlesRef.current);

    // Simulation tick: once per second (adjusted for speed)
    const tickInterval = 1000 / speedMultiplier;
    if (w.phase === 'RUNNING' && now - lastTickRef.current >= tickInterval) {
      lastTickRef.current = now;
      tickSim();
    }

    rafRef.current = requestAnimationFrame(loop);
  }, [canvasRef, tickSim, speedMultiplier]);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [loop]);

  // Clean up stale visual positions
  useEffect(() => {
    const ids = new Set(world.creatures.map(c => c.id));
    visualPositionsRef.current.forEach((_, id) => {
      if (!ids.has(id)) visualPositionsRef.current.delete(id);
    });
  }, [world.creatures]);
}
