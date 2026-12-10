import { SENSOR_CONFIG } from '../types/sensor';
import type { Sensor } from '../types/sensor';
import Badge from './Badge';
import Button from './Button';
import Stepper from './Stepper';
import './SensorCard.css';

interface SensorCardProps {
  sensor: Sensor;
  onChange: (id: string, newValue: number) => void;
  onRemove: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

export default function SensorCard({
  sensor,
  onChange,
  onRemove,
  onToggleStatus,
}: SensorCardProps) {
  const config = SENSOR_CONFIG[sensor.type];

  return (
    <article className="sensor-card">
      <div className="sensor-card__header">
        <h3 className="sensor-card__title">{config.label}</h3>
        <Badge
          status={sensor.status}
          onClick={() => onToggleStatus(sensor.id)}
        />
      </div>

      <div className="sensor-card__control">
        <Stepper
          value={sensor.value}
          onChange={(newValue) => onChange(sensor.id, newValue)}
          min={config.min}
          max={config.max}
          step={config.step}
          unit={config.unit}
        />
      </div>

      <div className="sensor-card__footer">
        <Button variant="danger" onClick={() => onRemove(sensor.id)}>
          Удалить
        </Button>
      </div>
    </article>
  );
}
