import './StatsBar.css';

interface StatsBarProps {
  totalCount: number;
  activeCount: number;
  averageTemp: number | null;
}

export default function StatsBar({
  totalCount,
  activeCount,
  averageTemp,
}: StatsBarProps) {
  return (
    <footer className="stats-bar">
      <span>Всего датчиков: <strong>{totalCount}</strong></span>
      <span>Активных: <strong>{activeCount}</strong></span>
      <span>
        Средняя температура (активные):{' '}
        <strong>
          {averageTemp !== null ? `${averageTemp.toFixed(1)}°C` : '—'}
        </strong>
      </span>
    </footer>
  );
}