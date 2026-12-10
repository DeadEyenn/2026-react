import Button from './Button';
import './Stepper.css';

interface StepperProps {
  value: number;
  onChange: (newValue: number) => void;
  min: number;
  max: number;
  step: number;
  unit?: string;
}

export default function Stepper({
  value,
  onChange,
  min,
  max,
  step,
  unit = '',
}: StepperProps) {
  const handleDecrease = () => {
    const next = Number((value - step).toFixed(1));
    if (next >= min) {
      onChange(next);
    }
  };

  const handleIncrease = () => {
    const next = Number((value + step).toFixed(1));
    if (next <= max) {
      onChange(next);
    }
  };

  return (
    <div className="stepper">
      <Button variant="ghost" onClick={handleDecrease} disabled={value <= min}>
        −
      </Button>

      <span className="stepper__value">
        {value} {unit}
      </span>

      <Button variant="ghost" onClick={handleIncrease} disabled={value >= max}>
        +
      </Button>
    </div>
  );
}
