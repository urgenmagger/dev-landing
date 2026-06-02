import type { ReactNode } from 'react';

interface InfoCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'accent-purple' | 'accent-cyan';
}

export default function InfoCard({ children, className = '', variant = 'default' }: InfoCardProps) {
  const variantClass = {
    default: 'card',
    'accent-purple': 'card card--purple',
    'accent-cyan': 'card card--cyan',
  }[variant];

  return <div className={`${variantClass} ${className}`}>{children}</div>;
}
