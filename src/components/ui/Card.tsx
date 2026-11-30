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
  const surface = tone === 'elevated' ? 'bg-[#49372E]' : 'bg-[#3D2C24]';
  const interaction = interactive
    ? 'transition-colors duration-200 hover:border-[#D8C4A5]/55 hover:bg-[#49372E]'
    : '';

  return (
    <div
      className={`${surface} border border-[#D8C4A5]/18 rounded-[0.875rem] p-6 sm:p-7 ${interaction} ${className}`}
    >
      {children}
    </div>
  );
}
