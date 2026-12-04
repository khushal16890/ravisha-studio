import type { PortfolioProject } from '../../data/portfolio';
import { useInView } from '../motion/Motion';

interface ProjectPreviewVisualProps {
  project: PortfolioProject;
  className?: string;
}

/**
 * Clean architectural visual preview for concept & client portfolio entries.
 * Includes explicit accessibility labeling and restrained gold/royal-blue styling.
 */
export function ProjectPreviewVisual({ project, className = '' }: ProjectPreviewVisualProps) {
  const { visualPalette, category, industry } = project;
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      role="img"
      aria-label={project.altText}
      style={{ backgroundColor: visualPalette.bg }}
      className={`media-reveal relative overflow-hidden rounded-[0.625rem] border border-[#D8C4A5]/25 aspect-[16/10] ${inView ? 'is-in' : ''} ${className}`}
    >
      <div className="media-zoom relative flex h-full flex-col justify-between p-5 sm:p-6">
      {/* Subtle geometric frame lines */}
      <div
        className="pointer-events-none absolute inset-3 rounded-[0.375rem] border border-[#F7F1E8]/8"
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D8C4A5]">
          {visualPalette.label}
        </span>
        <span className="text-[11px] text-[#CFC2B2]">{industry}</span>
      </div>

      <div className="relative z-10 my-auto py-3">
        <p className="font-heading text-xl sm:text-2xl font-semibold text-[#F7F1E8] leading-snug">
          {visualPalette.headline}
        </p>
        <p className="mt-1.5 text-xs sm:text-sm text-[#CFC2B2] max-w-sm leading-relaxed">
          {visualPalette.subline}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#F7F1E8]/10 pt-3">
        <span className="text-[11px] text-[#F7F1E8]/75">{category}</span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-1.5 w-6 rounded-full bg-[#D8C4A5]/80" />
          <span className="h-1.5 w-2 rounded-full bg-[#F7F1E8]/25" />
        </div>
      </div>
      </div>
    </div>
  );
}
