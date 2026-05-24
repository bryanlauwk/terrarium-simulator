// Pixel art sprites as 2D arrays of hex color strings (null = transparent)
export type Sprite = (string | null)[][];

export function drawSprite(
  ctx: CanvasRenderingContext2D,
  sprite: Sprite,
  x: number,
  y: number,
  scale: number,
  flipX = false,
  alpha = 1,
) {
  const prevAlpha = ctx.globalAlpha;
  ctx.globalAlpha = prevAlpha * alpha;
  const w = sprite[0]?.length ?? 0;
  for (let row = 0; row < sprite.length; row++) {
    for (let col = 0; col < w; col++) {
      const color = sprite[row][flipX ? w - 1 - col : col];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(Math.floor(x + col * scale), Math.floor(y + row * scale), scale, scale);
    }
  }
  ctx.globalAlpha = prevAlpha;
}

// ---- SOIL TILE (8x4) ----
export const SOIL_TILE: Sprite = [
  ['#5c3d1e','#4a2f0f','#6b4c2a','#3d2008','#7a5535','#4a2f0f','#5c3d1e','#3d2008'],
  ['#4a2f0f','#6b4c2a','#3d2008','#5c3d1e','#4a2f0f','#7a5535','#3d2008','#5c3d1e'],
  ['#6b4c2a','#3d2008','#5c3d1e','#7a5535','#3d2008','#4a2f0f','#6b4c2a','#4a2f0f'],
  ['#3d2008','#5c3d1e','#4a2f0f','#6b4c2a','#5c3d1e','#3d2008','#4a2f0f','#6b4c2a'],
];

// Rich soil (higher quality) — slightly brighter
export const SOIL_RICH_TILE: Sprite = [
  ['#7a5535','#6b4c2a','#8a6642','#5c3d1e','#9a7652','#6b4c2a','#7a5535','#5c3d1e'],
  ['#6b4c2a','#8a6642','#5c3d1e','#7a5535','#6b4c2a','#9a7652','#5c3d1e','#7a5535'],
  ['#8a6642','#5c3d1e','#7a5535','#9a7652','#5c3d1e','#6b4c2a','#8a6642','#6b4c2a'],
  ['#5c3d1e','#7a5535','#6b4c2a','#8a6642','#7a5535','#5c3d1e','#6b4c2a','#8a6642'],
];

// ---- MOSS sprites (8x6) - 4 growth stages ----
export const MOSS: Sprite[] = [
  // stage 0 - tiny sprout
  [
    [null,null,null,null,null,null,null,null],
    [null,null,null,'#4a7c3f',null,null,null,null],
    [null,null,'#4a7c3f','#5a9c4f','#4a7c3f',null,null,null],
    [null,null,'#3d6b33','#4a7c3f','#3d6b33',null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
  ],
  // stage 1 - small clump
  [
    [null,null,null,'#5a9c4f',null,null,null,null],
    [null,null,'#4a7c3f','#6aac5f','#4a7c3f',null,null,null],
    [null,'#3d6b33','#5a9c4f','#6aac5f','#5a9c4f','#3d6b33',null,null],
    [null,'#3d6b33','#4a7c3f','#5a9c4f','#4a7c3f','#3d6b33',null,null],
    [null,null,'#2d5523','#3d6b33','#2d5523',null,null,null],
    [null,null,null,null,null,null,null,null],
  ],
  // stage 2 - medium
  [
    [null,'#4a7c3f',null,'#5a9c4f',null,'#4a7c3f',null,null],
    [null,'#5a9c4f','#6aac5f','#7abc6f','#6aac5f','#5a9c4f',null,null],
    ['#3d6b33','#5a9c4f','#6aac5f','#7abc6f','#6aac5f','#5a9c4f','#3d6b33',null],
    ['#3d6b33','#4a7c3f','#5a9c4f','#6aac5f','#5a9c4f','#4a7c3f','#3d6b33',null],
    [null,'#2d5523','#3d6b33','#4a7c3f','#3d6b33','#2d5523',null,null],
    [null,null,'#1d3d16','#2d5523','#1d3d16',null,null,null],
  ],
  // stage 3 - full
  [
    ['#4a7c3f',null,'#5a9c4f',null,'#5a9c4f',null,'#4a7c3f',null],
    ['#5a9c4f','#6aac5f','#7abc6f','#8acc7f','#7abc6f','#6aac5f','#5a9c4f',null],
    ['#4a7c3f','#6aac5f','#8acc7f','#9adc8f','#8acc7f','#6aac5f','#4a7c3f',null],
    ['#3d6b33','#5a9c4f','#6aac5f','#7abc6f','#6aac5f','#5a9c4f','#3d6b33',null],
    ['#2d5523','#3d6b33','#4a7c3f','#5a9c4f','#4a7c3f','#3d6b33','#2d5523',null],
    [null,'#1d3d16','#2d5523','#3d6b33','#2d5523','#1d3d16',null,null],
  ],
];

// ---- FERN sprites (8x12) - 4 growth stages ----
export const FERN: Sprite[] = [
  // stage 0
  [
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,'#4a7c3f',null,null,null,null],
    [null,null,'#3d6b33','#5a9c4f','#3d6b33',null,null,null],
    [null,null,null,'#3d6b33',null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
  ],
  // stage 1
  [
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,'#5a9c4f',null,null,null,null],
    [null,null,'#4a7c3f','#6aac5f','#4a7c3f',null,null,null],
    [null,'#3d6b33',null,'#5a9c4f',null,'#3d6b33',null,null],
    [null,'#4a7c3f',null,'#4a7c3f',null,'#4a7c3f',null,null],
    [null,null,null,'#3d6b33',null,null,null,null],
    [null,null,null,'#2d5523',null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
  ],
  // stage 2
  [
    [null,null,null,null,null,null,null,null],
    [null,null,null,'#5a9c4f',null,null,null,null],
    [null,null,'#4a7c3f','#6aac5f','#4a7c3f',null,null,null],
    [null,'#3d6b33','#5a9c4f','#7abc6f','#5a9c4f','#3d6b33',null,null],
    ['#3d6b33',null,'#4a7c3f','#6aac5f','#4a7c3f',null,'#3d6b33',null],
    ['#4a7c3f',null,null,'#5a9c4f',null,null,'#4a7c3f',null],
    [null,null,null,'#4a7c3f',null,null,null,null],
    [null,null,null,'#3d6b33',null,null,null,null],
    [null,null,null,'#2d5523',null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
  ],
  // stage 3
  [
    [null,null,null,'#6aac5f',null,null,null,null],
    [null,null,'#5a9c4f','#7abc6f','#5a9c4f',null,null,null],
    [null,'#4a7c3f','#6aac5f','#8acc7f','#6aac5f','#4a7c3f',null,null],
    ['#3d6b33','#5a9c4f','#6aac5f','#7abc6f','#6aac5f','#5a9c4f','#3d6b33',null],
    ['#4a7c3f',null,'#5a9c4f','#6aac5f','#5a9c4f',null,'#4a7c3f',null],
    ['#3d6b33',null,'#3d6b33','#5a9c4f','#3d6b33',null,'#3d6b33',null],
    [null,null,null,'#4a7c3f',null,null,null,null],
    [null,null,null,'#3d6b33',null,null,null,null],
    [null,null,null,'#3d6b33',null,null,null,null],
    [null,null,null,'#2d5523',null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
  ],
];

// ---- FLOWER sprites (8x14) - 4 growth stages ----
export const FLOWER: Sprite[] = [
  // stage 0 - seed sprout
  [
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,'#4a7c3f',null,null,null,null],
    [null,null,null,'#3d6b33',null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
  ],
  // stage 1 - stem + bud
  [
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,'#8bc34a',null,null,null,null],
    [null,null,null,'#558b2f',null,null,null,null],
    [null,null,'#4a7c3f','#558b2f',null,null,null,null],
    [null,null,null,'#4a7c3f',null,null,null,null],
    [null,null,null,'#3d6b33',null,null,null,null],
    [null,null,null,'#3d6b33',null,null,null,null],
    [null,null,null,'#2d5523',null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
  ],
  // stage 2 - stem + leaves
  [
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,'#e91e63',null,null,null,null],
    [null,null,'#e91e63','#f48fb1','#e91e63',null,null,null],
    [null,null,null,'#558b2f',null,null,null,null],
    [null,'#4a7c3f','#4a7c3f','#558b2f',null,null,null,null],
    [null,null,null,'#4a7c3f','#4a7c3f',null,null,null],
    [null,null,null,'#3d6b33',null,null,null,null],
    [null,null,null,'#3d6b33',null,null,null,null],
    [null,null,null,'#2d5523',null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
  ],
  // stage 3 - full bloom
  [
    [null,null,'#e91e63',null,'#e91e63',null,null,null],
    [null,'#e91e63','#f48fb1','#f06292','#f48fb1','#e91e63',null,null],
    [null,'#e91e63','#f48fb1','#ffd700','#f48fb1','#e91e63',null,null],
    [null,'#e91e63','#f48fb1','#f06292','#f48fb1','#e91e63',null,null],
    [null,null,'#e91e63',null,'#e91e63',null,null,null],
    [null,null,null,'#558b2f',null,null,null,null],
    [null,'#4a7c3f','#4a7c3f','#558b2f',null,null,null,null],
    [null,null,null,'#4a7c3f','#4a7c3f',null,null,null],
    [null,null,null,'#3d6b33',null,null,null,null],
    [null,null,null,'#3d6b33',null,null,null,null],
    [null,null,null,'#2d5523',null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
  ],
];

// ---- TALL PLANT sprites (8x18) - 4 growth stages ----
export const TALL_PLANT: Sprite[] = [
  // stage 0
  Array.from({ length: 18 }, (_, r) =>
    r === 15 ? [null,null,null,'#4a7c3f',null,null,null,null] :
    r === 16 ? [null,null,null,'#3d6b33',null,null,null,null] :
    Array(8).fill(null)
  ),
  // stage 1
  Array.from({ length: 18 }, (_, r) =>
    r === 11 ? [null,null,null,'#5a9c4f',null,null,null,null] :
    r === 12 ? [null,null,'#4a7c3f','#4a7c3f',null,null,null,null] :
    r === 13 ? [null,null,null,'#4a7c3f',null,null,null,null] :
    r === 14 ? [null,null,null,'#3d6b33',null,null,null,null] :
    r === 15 ? [null,null,null,'#3d6b33',null,null,null,null] :
    r === 16 ? [null,null,null,'#2d5523',null,null,null,null] :
    Array(8).fill(null)
  ),
  // stage 2
  Array.from({ length: 18 }, (_, r) =>
    r === 6 ? [null,null,null,'#6aac5f',null,null,null,null] :
    r === 7 ? [null,null,'#5a9c4f','#6aac5f','#4a7c3f',null,null,null] :
    r === 8 ? [null,'#4a7c3f',null,'#5a9c4f',null,'#3d6b33',null,null] :
    r === 9 ? [null,null,null,'#4a7c3f',null,null,null,null] :
    r === 10 ? [null,null,null,'#4a7c3f',null,null,null,null] :
    r === 11 ? [null,null,null,'#3d6b33',null,null,null,null] :
    r === 12 ? [null,null,null,'#3d6b33',null,null,null,null] :
    r === 13 ? [null,null,null,'#2d5523',null,null,null,null] :
    Array(8).fill(null)
  ),
  // stage 3
  Array.from({ length: 18 }, (_, r) =>
    r === 1 ? [null,null,'#6aac5f','#7abc6f','#5a9c4f',null,null,null] :
    r === 2 ? [null,'#5a9c4f','#7abc6f','#8acc7f','#6aac5f','#4a7c3f',null,null] :
    r === 3 ? ['#4a7c3f',null,'#6aac5f','#7abc6f','#5a9c4f',null,'#3d6b33',null] :
    r === 4 ? [null,null,'#5a9c4f','#6aac5f',null,null,null,null] :
    r === 5 ? [null,null,null,'#5a9c4f',null,null,null,null] :
    r === 6 ? [null,null,null,'#4a7c3f',null,null,null,null] :
    r === 7 ? [null,'#3d6b33',null,'#4a7c3f',null,'#2d5523',null,null] :
    r === 8 ? [null,null,null,'#3d6b33',null,null,null,null] :
    r === 9 ? [null,null,null,'#3d6b33',null,null,null,null] :
    r === 10 ? [null,null,null,'#2d5523',null,null,null,null] :
    Array(8).fill(null)
  ),
];

// ---- PILL BUG (10x6) - 2 animation frames ----
export const PILL_BUG: Sprite[] = [
  [
    [null,null,'#9e9e9e','#bdbdbd','#bdbdbd','#bdbdbd','#9e9e9e',null,null,null],
    [null,'#757575','#bdbdbd','#e0e0e0','#e0e0e0','#e0e0e0','#bdbdbd','#757575',null,null],
    ['#616161','#757575','#9e9e9e','#bdbdbd','#bdbdbd','#bdbdbd','#9e9e9e','#757575','#616161',null],
    ['#616161','#757575','#9e9e9e','#bdbdbd','#bdbdbd','#bdbdbd','#9e9e9e','#757575','#616161',null],
    [null,'#616161','#757575','#9e9e9e','#9e9e9e','#9e9e9e','#757575','#616161',null,null],
    [null,null,'#424242','#424242',null,'#424242','#424242',null,null,null],
  ],
  [
    [null,null,'#9e9e9e','#bdbdbd','#bdbdbd','#bdbdbd','#9e9e9e',null,null,null],
    [null,'#757575','#bdbdbd','#e0e0e0','#e0e0e0','#e0e0e0','#bdbdbd','#757575',null,null],
    ['#616161','#757575','#9e9e9e','#bdbdbd','#bdbdbd','#bdbdbd','#9e9e9e','#757575','#616161',null],
    ['#616161','#757575','#9e9e9e','#bdbdbd','#bdbdbd','#bdbdbd','#9e9e9e','#757575','#616161',null],
    [null,'#616161','#757575','#9e9e9e','#9e9e9e','#9e9e9e','#757575','#616161',null,null],
    [null,null,null,'#424242','#424242',null,null,null,null,null],
  ],
];

// ---- SNAIL (14x8) - 2 animation frames ----
export const SNAIL: Sprite[] = [
  [
    [null,null,null,null,'#795548','#8d6e63','#a1887f','#8d6e63','#795548',null,null,null,null,null],
    [null,null,null,'#795548','#a1887f','#bcaaa4','#d7ccc8','#bcaaa4','#a1887f','#795548',null,null,null,null],
    [null,null,'#6d4c41','#8d6e63','#bcaaa4','#d7ccc8','#efebe9','#d7ccc8','#bcaaa4','#8d6e63','#6d4c41',null,null,null],
    [null,null,'#6d4c41','#8d6e63','#a1887f','#bcaaa4','#d7ccc8','#bcaaa4','#a1887f','#8d6e63','#6d4c41',null,null,null],
    ['#558b2f','#7cb342','#8bc34a','#6d4c41','#795548','#8d6e63','#795548','#6d4c41','#7cb342','#8bc34a','#7cb342','#558b2f',null,null],
    ['#558b2f','#7cb342','#8bc34a','#8bc34a','#8bc34a','#7cb342','#7cb342','#8bc34a','#8bc34a','#8bc34a','#7cb342','#558b2f',null,null],
    [null,'#33691e','#558b2f','#7cb342','#7cb342','#558b2f','#558b2f','#7cb342','#7cb342','#558b2f','#33691e',null,null,null],
    [null,null,null,'#33691e','#33691e',null,null,'#33691e','#33691e',null,null,null,null,null],
  ],
  [
    [null,null,null,null,'#795548','#8d6e63','#a1887f','#8d6e63','#795548',null,null,null,null,null],
    [null,null,null,'#795548','#a1887f','#bcaaa4','#d7ccc8','#bcaaa4','#a1887f','#795548',null,null,null,null],
    [null,null,'#6d4c41','#8d6e63','#bcaaa4','#d7ccc8','#efebe9','#d7ccc8','#bcaaa4','#8d6e63','#6d4c41',null,null,null],
    [null,null,'#6d4c41','#8d6e63','#a1887f','#bcaaa4','#d7ccc8','#bcaaa4','#a1887f','#8d6e63','#6d4c41',null,null,null],
    [null,'#558b2f','#7cb342','#8bc34a','#6d4c41','#795548','#8d6e63','#795548','#6d4c41','#7cb342','#8bc34a','#558b2f',null,null],
    [null,'#558b2f','#7cb342','#8bc34a','#8bc34a','#8bc34a','#7cb342','#7cb342','#8bc34a','#8bc34a','#7cb342','#558b2f',null,null],
    [null,null,'#33691e','#558b2f','#7cb342','#7cb342','#558b2f','#558b2f','#7cb342','#7cb342','#558b2f','#33691e',null,null],
    [null,null,null,null,'#33691e','#33691e',null,null,'#33691e','#33691e',null,null,null,null],
  ],
];

// ---- ANT (8x5) - 2 animation frames ----
export const ANT: Sprite[] = [
  [
    [null,'#212121',null,null,null,null,'#212121',null],
    [null,null,'#212121','#424242','#424242','#212121',null,null],
    ['#212121',null,'#424242','#212121','#212121','#424242',null,'#212121'],
    [null,null,'#212121','#424242','#424242','#212121',null,null],
    [null,'#212121',null,'#212121','#212121',null,'#212121',null],
  ],
  [
    ['#212121',null,null,null,null,null,null,'#212121'],
    [null,'#212121','#212121','#424242','#424242','#212121','#212121',null],
    [null,null,'#424242','#212121','#212121','#424242',null,null],
    [null,'#212121','#212121','#424242','#424242','#212121','#212121',null],
    ['#212121',null,null,'#212121','#212121',null,null,'#212121'],
  ],
];
