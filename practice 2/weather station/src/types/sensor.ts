export type SensorType = 'temperature' | 'humidity' | 'wind';

export type SensorStatus = 'active' | 'warning' | 'offline';

export interface Sensor {
  id: string;
  type: SensorType;
  value: number;
  status: SensorStatus;
}

export interface SensorConfig {
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
}

export const SENSOR_CONFIG: Record<SensorType, SensorConfig> = {
  temperature: {
    label: 'Температура',
    unit: '°C',
    min: -50,
    max: 50,
    step: 0.5,
    defaultValue: 21.5,
  },
  humidity: {
    label: 'Влажность',
    unit: '%',
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 64,
  },
  wind: {
    label: 'Ветер',
    unit: 'м/с',
    min: 0,
    max: 40,
    step: 0.2,
    defaultValue: 3.2,
  },
};