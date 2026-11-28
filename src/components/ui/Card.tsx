import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  tone?: 'default' | 'elevated';
}

export function Card({
  children,
  className = '',
  interactive = false,
  tone = 'default',
}: CardProps) {
  const surface = tone === 'elevated' ? 'bg-[#172957]' : 'bg-[#132147]';
  const interaction = interactive
    ? 'transition-colors duration-200 hover:border-[#D4AF65]/55 hover:bg-[#172957]'
    : '';

  return (
    <div
      className={`${surface} border border-[#D4AF65]/18 rounded-[0.875rem] p-6 sm:p-7 ${interaction} ${className}`}
    >
      {children}
    </div>
  );
}
