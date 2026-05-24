interface Props {
  value: number;
  locked: boolean;
  onChange: (v: number) => void;
}

export function MoistureSlider({ value, locked, onChange }: Props) {
  return (
    <div className="moisture-row">
      <div className="moisture-icon">💧</div>
      <div className="moisture-info">
        <span className="soil-label">MOISTURE</span>
        <span className="moisture-val">{value}%</span>
      </div>
      <input
        type="range"
        min={10}
        max={100}
        step={5}
        value={value}
        disabled={locked}
        onChange={e => onChange(Number(e.target.value))}
        className="moisture-slider"
      />
    </div>
  );
}
