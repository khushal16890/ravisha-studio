import type { PortfolioProject } from '../../data/portfolio';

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

  return (
    <div
      role="img"
      aria-label={project.altText}
      style={{ backgroundColor: visualPalette.bg }}
      className={`relative overflow-hidden rounded-[0.625rem] border border-[#D4AF65]/25 aspect-[16/10] p-5 sm:p-6 flex flex-col justify-between ${className}`}
    >
      {/* Subtle geometric frame lines */}
      <div
        className="pointer-events-none absolute inset-3 rounded-[0.375rem] border border-[#F5F1E8]/8"
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D4AF65]">
          {visualPalette.label}
        </span>
        <span className="text-[11px] text-[#AAB2C5]">{industry}</span>
      </div>

      <div className="relative z-10 my-auto py-3">
        <p className="font-heading text-xl sm:text-2xl font-semibold text-[#F5F1E8] leading-snug">
          {visualPalette.headline}
        </p>
        <p className="mt-1.5 text-xs sm:text-sm text-[#AAB2C5] max-w-sm leading-relaxed">
          {visualPalette.subline}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#F5F1E8]/10 pt-3">
        <span className="text-[11px] text-[#F5F1E8]/75">{category}</span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-1.5 w-6 rounded-full bg-[#D4AF65]/80" />
          <span className="h-1.5 w-2 rounded-full bg-[#F5F1E8]/25" />
        </div>
      </div>
    </div>
  );
}
