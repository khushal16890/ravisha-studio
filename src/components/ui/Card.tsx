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
    ? 'hover:border-[#D8C4A5]/45 hover:bg-[#49372E] hover:-translate-y-0.5'
    : '';

  return (
    <div
      className={`group ${surface} border border-[#D8C4A5]/18 rounded-[0.75rem] p-6 sm:p-8 transition-[transform,border-color,background-color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${interaction} ${className}`}
    >
      {children}
    </div>
  );
}
