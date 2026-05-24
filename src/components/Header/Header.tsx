import './Header.css';

interface Props {
  coins: number;
}

export function Header({ coins }: Props) {
  return (
    <header className="header">
      <h1 className="header-title">TERRARIUM SIMULATOR</h1>
      <div className="header-coins">
        <span className="coin-icon">●</span>
        <span>{coins}</span>
      </div>
    </header>
  );
}
