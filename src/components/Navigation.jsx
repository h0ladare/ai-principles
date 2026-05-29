import { NAV } from '../data/navigation';

export default function Navigation({ active, onNavigate }) {
  return (
    <nav className="nav">
      {NAV.map((n) => (
        <button
          key={n.id}
          className={active === n.id ? 'on' : ''}
          onClick={() => onNavigate(n.id)}
        >
          {n.l}
        </button>
      ))}
    </nav>
  );
}
