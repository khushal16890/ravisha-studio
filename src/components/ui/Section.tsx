import type { ReactNode } from 'react';
import { TextReveal } from '../motion/Motion';

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: 'primary' | 'secondary';
  spacing?: 'normal' | 'compact' | 'generous';
}

const toneClasses = {
  primary: 'bg-[#2A1B17]',
  secondary: 'bg-[#3D2C24]',
};

const spacingClasses = {
  compact: 'py-12 sm:py-16',
  normal: 'py-16 sm:py-24',
  generous: 'py-16 sm:py-24',
};

export function Section({
  id,
  children,
  className = '',
  tone = 'primary',
  spacing = 'normal',
}: SectionProps) {
  return (
    <section id={id} className={`${toneClasses[tone]} ${spacingClasses[spacing]} ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <p className="mb-4 inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
          <span className="h-px w-4 bg-[#D8C4A5]" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-[1.875rem] sm:text-[2.25rem] lg:text-[2.5rem] font-semibold text-[#F7F1E8] leading-[1.16]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-[17px] leading-[1.65] text-[#CFC2B2] max-w-[60ch]">
          {description}
        </p>
      )}
    </div>
  );
}

interface PageIntroProps {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageIntro({ eyebrow, title, description, children }: PageIntroProps) {
  return (
    <div className="max-w-3xl">
      <p className="mb-4 inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
        <span className="h-px w-4 bg-[#D8C4A5]" aria-hidden="true" />
        {eyebrow}
      </p>
      <h1 className="font-heading text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] font-semibold text-[#F7F1E8] leading-[1.12]">
        <TextReveal text={title} />
      </h1>
      {description && (
        <p className="mt-6 text-base sm:text-lg leading-[1.65] text-[#CFC2B2] max-w-[62ch]">
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
