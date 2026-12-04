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
    ? 'hover:border-[#D8C4A5]/55 hover:bg-[#49372E]'
    : 'hover:border-[#D8C4A5]/40';

  return (
    <div
      className={`group ${surface} border border-[#D8C4A5]/18 rounded-[0.875rem] p-6 sm:p-7 transition-[transform,box-shadow,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_18px_40px_-28px_rgba(0,0,0,0.75)] ${interaction} ${className}`}
    >
      {children}
    </div>
  );
}
