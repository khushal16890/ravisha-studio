import type { ReactNode } from 'react';
import { Reveal, TextReveal } from '../motion/Motion';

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
  compact: 'py-10 sm:py-14',
  normal: 'py-14 sm:py-20 lg:py-24',
  generous: 'py-16 sm:py-24 lg:py-28',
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
  motion?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
  motion = true,
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const content = (
    <>
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D8C4A5]">
          <span className="h-px w-5 bg-[#D8C4A5]" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#F7F1E8] leading-[1.18]">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 sm:mt-4 text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#CFC2B2]">
          {description}
        </p>
      )}
    </>
  );

  if (!motion) {
    return <div className={`max-w-2xl ${alignment} ${className}`}>{content}</div>;
  }

  return (
    <Reveal className={`max-w-2xl ${alignment} ${className}`}>
      {content}
    </Reveal>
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
      <Reveal>
        <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D8C4A5]">
          <span className="h-px w-5 bg-[#D8C4A5]" aria-hidden="true" />
          {eyebrow}
        </p>
      </Reveal>
      <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F7F1E8] leading-[1.15]">
        <TextReveal text={title} />
      </h1>
      {description && (
        <Reveal delay={140}>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#CFC2B2]">{description}</p>
        </Reveal>
      )}
      {children}
    </div>
  );
}
