import type { ReactNode } from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'danger' | 'ghost';

interface ButtonProps {
  variant?: ButtonVariant;
  onClick?: () => void;
  children: ReactNode;
  disabled?: boolean;
}

export default function Button({
  variant = 'primary',
  onClick,
  children,
  disabled = false,
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`btn btn--${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}