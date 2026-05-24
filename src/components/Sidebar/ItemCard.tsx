import { useRef, useEffect } from 'react';
import type { ItemCatalogEntry } from '../../types';
import { drawSprite, MOSS, FERN, FLOWER, TALL_PLANT, PILL_BUG, SNAIL, ANT } from '../../renderer/sprites';
import './Sidebar.css';

const SPRITE_MAP: Record<string, (typeof MOSS)> = {
  moss: MOSS, ferns: FERN, flowers: FLOWER, tallPlants: TALL_PLANT,
  pillBugs: PILL_BUG as never, snails: SNAIL as never, ants: ANT as never,
};
const SPRITE_STAGE: Record<string, number> = {
  moss: 3, ferns: 3, flowers: 3, tallPlants: 3,
  pillBugs: 0, snails: 0, ants: 0,
};

interface Props {
  item: ItemCatalogEntry;
  quantity: number;
  coins: number;
  locked: boolean;
  onChangeQty: (qty: number) => void;
}

export function ItemCard({ item, quantity, coins, locked, onChangeQty }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const sprites = SPRITE_MAP[item.key];
    if (!sprites) return;
    const stage = SPRITE_STAGE[item.key] ?? 0;
    const sprite = sprites[stage];
    const sw = sprite[0].length;
    const sh = sprite.length;
    const scale = Math.min(Math.floor(canvas.width / sw), Math.floor(canvas.height / sh));
    const ox = Math.floor((canvas.width - sw * scale) / 2);
    const oy = Math.floor((canvas.height - sh * scale) / 2);
    drawSprite(ctx, sprite, ox, oy, scale);
  }, [item.key]);

  const canAdd = !locked && quantity < item.maxQuantity && coins >= item.cost;
  const canRemove = !locked && quantity > 0;

  return (
    <div className="item-card">
      <canvas ref={canvasRef} width={36} height={36} className="item-sprite" />
      <span className="item-label">{item.label}</span>
      <div className="item-qty">
        <button className="qty-btn" onClick={() => canRemove && onChangeQty(quantity - 1)} disabled={!canRemove}>-</button>
        <span className="qty-val">{quantity}</span>
        <button className="qty-btn" onClick={() => canAdd && onChangeQty(quantity + 1)} disabled={!canAdd}>+</button>
      </div>
      <span className="item-cost">●{item.cost}</span>
    </div>
  );
}
