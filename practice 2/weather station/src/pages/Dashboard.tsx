import { useState } from 'react';
import { SENSOR_CONFIG } from '../types/sensor';
import type { Sensor, SensorStatus, SensorType } from '../types/sensor';
import Header from '../components/Header';
import SensorGrid from '../components/SensorGrid';
import SensorCard from '../components/SensorCard';
import StatsBar from '../components/StatsBar';
import './Dashboard.css';

const INITIAL_SENSORS: Sensor[] = [
  { id: crypto.randomUUID(), type: 'temperature', value: 21.5, status: 'active' },
  { id: crypto.randomUUID(), type: 'humidity', value: 64, status: 'active' },
  { id: crypto.randomUUID(), type: 'wind', value: 3.2, status: 'warning' },
];

const NEXT_STATUS: Record<SensorStatus, SensorStatus> = {
  active: 'warning',
  warning: 'offline',
  offline: 'active',
};

const SENSOR_TYPES: SensorType[] = ['temperature', 'humidity', 'wind'];

export default function Dashboard() {
  const [sensors, setSensors] = useState<Sensor[]>(INITIAL_SENSORS);

  const handleAddSensor = () => {
    const randomType =
      SENSOR_TYPES[Math.floor(Math.random() * SENSOR_TYPES.length)];
    const newSensor: Sensor = {
      id: crypto.randomUUID(),
      type: randomType,
      value: SENSOR_CONFIG[randomType].defaultValue,
      status: 'active',
    };
    setSensors((prev) => [...prev, newSensor]);
  };

  const handleRemoveSensor = (id: string) => {
    setSensors((prev) => prev.filter((s) => s.id !== id));
  };

  const handleChangeValue = (id: string, newValue: number) => {
    setSensors((prev) =>
      prev.map((s) => (s.id === id ? { ...s, value: newValue } : s))
    );
  };

  const handleToggleStatus = (id: string) => {
    setSensors((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, status: NEXT_STATUS[s.status] } : s
      )
    );
  };

  const activeSensors = sensors.filter((s) => s.status === 'active');
  const activeTemps = activeSensors.filter((s) => s.type === 'temperature');
  const averageTemp =
    activeTemps.length > 0
      ? activeTemps.reduce((sum, s) => sum + s.value, 0) / activeTemps.length
      : null;

  return (
    <main className="dashboard">
      <Header onAdd={handleAddSensor} />

      <SensorGrid>
        {sensors.map((sensor) => (
          <SensorCard
            key={sensor.id}
            sensor={sensor}
            onChange={handleChangeValue}
            onRemove={handleRemoveSensor}
            onToggleStatus={handleToggleStatus}
          />
        ))}
      </SensorGrid>

      <StatsBar
        totalCount={sensors.length}
        activeCount={activeSensors.length}
        averageTemp={averageTemp}
      />
    </main>
  );
}
