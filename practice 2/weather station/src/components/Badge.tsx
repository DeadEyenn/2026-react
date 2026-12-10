import type { SensorStatus } from '../types/sensor';
import './Badge.css';

interface BadgeProps {
  status: SensorStatus;
  onClick?: () => void;
}

const STATUS_MAP: Record<SensorStatus, { label: string; modifier: string }> = {
  active: { label: 'Активен', modifier: 'active' },
  warning: { label: 'Внимание', modifier: 'warning' },
  offline: { label: 'Отключён', modifier: 'offline' },
};

export default function Badge({ status, onClick }: BadgeProps) {
  const info = STATUS_MAP[status];

  return (
    <button
      type="button"
      className={`badge badge--${info.modifier}`}
      onClick={onClick}
      title="Нажмите, чтобы сменить статус"
    >
      {info.label}
    </button>
  );
}