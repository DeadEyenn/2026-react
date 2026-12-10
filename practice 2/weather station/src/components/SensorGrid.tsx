import type { ReactNode } from 'react';
import './SensorGrid.css';

interface SensorGridProps {
  children: ReactNode;
}

export default function SensorGrid({ children }: SensorGridProps) {
  return <section className="sensor-grid">{children}</section>;
}