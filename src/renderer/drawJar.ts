import { drawSprite, SOIL_TILE, SOIL_RICH_TILE } from './sprites';

export interface JarBounds {
  left: number;
  right: number;
  top: number;
  bottom: number;
  innerLeft: number;
  innerRight: number;
  innerTop: number;
  innerBottom: number;
  width: number;
  height: number;
  soilTop: number;
}

export function getJarBounds(canvas: HTMLCanvasElement): JarBounds {
  const cw = canvas.width;
  const ch = canvas.height;
  const jarW = Math.floor(cw * 0.72);
  const jarH = Math.floor(ch * 0.78);
  const left = Math.floor((cw - jarW) / 2);
  const top = Math.floor(ch * 0.1);
  const right = left + jarW;
  const bottom = top + jarH;
  const border = Math.max(6, Math.floor(jarW * 0.04));
  const soilHeight = Math.floor(jarH * 0.35);
  return {
    left, right, top, bottom,
    innerLeft: left + border,
    innerRight: right - border,
    innerTop: top + border * 2,
    innerBottom: bottom - border,
    width: jarW,
    height: jarH,
    soilTop: bottom - border - soilHeight,
  };
}

export function drawJarBackground(ctx: CanvasRenderingContext2D, _bounds: JarBounds) {
  // Ambient background
  ctx.fillStyle = '#e8f0e8';
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
}

export function drawDirtLayer(ctx: CanvasRenderingContext2D, bounds: JarBounds, soilQuality: number) {
  const scale = 3;
  const tileW = SOIL_TILE[0].length * scale;
  const tileH = SOIL_TILE.length * scale;
  const tile = soilQuality > 60 ? SOIL_RICH_TILE : SOIL_TILE;

  ctx.save();
  ctx.beginPath();
  ctx.rect(bounds.innerLeft, bounds.soilTop, bounds.innerRight - bounds.innerLeft, bounds.innerBottom - bounds.soilTop);
  ctx.clip();

  for (let y = bounds.soilTop; y < bounds.innerBottom; y += tileH) {
    for (let x = bounds.innerLeft; x < bounds.innerRight; x += tileW) {
      drawSprite(ctx, tile, x, y, scale);
    }
  }
  ctx.restore();
}

export function drawJarGlass(ctx: CanvasRenderingContext2D, bounds: JarBounds) {
  const { left, right, top, bottom, innerLeft, innerRight, innerTop, innerBottom } = bounds;
  const scale = 3;

  // ---- Body outline ----
  ctx.fillStyle = '#263238';
  // left wall
  ctx.fillRect(left, top + scale * 4, innerLeft - left, innerBottom - top - scale * 4);
  // right wall
  ctx.fillRect(innerRight, top + scale * 4, right - innerRight, innerBottom - top - scale * 4);
  // bottom
  ctx.fillRect(left, innerBottom, right - left, bottom - innerBottom);
  // bottom corners - round
  ctx.fillRect(left + scale, bottom - scale * 2, right - left - scale * 2, scale * 2);

  // ---- Glass body fill ----
  ctx.fillStyle = 'rgba(200, 230, 210, 0.18)';
  ctx.fillRect(innerLeft, innerTop, innerRight - innerLeft, innerBottom - innerTop);

  // ---- Glass highlight (left inner edge) ----
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fillRect(innerLeft + scale, innerTop + scale, scale * 2, innerBottom - innerTop - scale * 4);

  // ---- Lid ----
  const lidH = scale * 10;
  const lidW = right - left + scale * 4;
  const lidLeft = left - scale * 2;
  const lidTop = top - lidH;

  // Lid outline
  ctx.fillStyle = '#263238';
  ctx.fillRect(lidLeft, lidTop, lidW, lidH + scale * 2);

  // Lid fill - cork brown
  ctx.fillStyle = '#8d6e63';
  ctx.fillRect(lidLeft + scale, lidTop + scale, lidW - scale * 2, lidH);

  // Lid highlight
  ctx.fillStyle = '#bcaaa4';
  ctx.fillRect(lidLeft + scale * 2, lidTop + scale * 2, lidW - scale * 4, scale * 2);

  // ---- Lid rim (where lid meets jar top) ----
  ctx.fillStyle = '#546e7a';
  ctx.fillRect(left - scale, top, right - left + scale * 2, scale * 4);
  ctx.fillStyle = '#78909c';
  ctx.fillRect(left, top + scale, right - left, scale * 2);
}
