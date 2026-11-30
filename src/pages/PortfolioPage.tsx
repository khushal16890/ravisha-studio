import { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { SEO } from '../components/ui/SEO';
import { Section, SectionHeading } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProjectPreviewVisual } from '../components/ui/ProjectPreviewVisual';
import {
  portfolioCategories,
  portfolioProjects,
  type PortfolioCategory,
} from '../data/portfolio';

type FilterOption = 'All' | PortfolioCategory;

export function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filterOptions: FilterOption[] = ['All', ...portfolioCategories];

  const filteredProjects =
    activeFilter === 'All'
      ? portfolioProjects
      : portfolioProjects.filter((project) => project.category === activeFilter);

  return (
    <>
      <SEO
        title="Our Work & Portfolio"
        description="Explore Ravisha Studios' concept projects and creative directions across Social Media Creatives, Content Production, Branding, Marketing Campaigns and Website Development."
        path="/portfolio"
      />

      <Section tone="primary" spacing="normal" className="border-b border-[#D8C4A5]/15">
        <div className="max-w-3xl animate-fade-up">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D8C4A5]">
            <span className="h-px w-5 bg-[#D8C4A5]" aria-hidden="true" />
            Our Work
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F7F1E8] leading-[1.15]">
            Creative Directions &amp; Strategic Concepts
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#CFC2B2]">
            Explore how we structure social creatives, content direction, brand identities, paid
            campaigns and responsive websites across industries.
          </p>
        </div>

        {/* Transparent Concept Project Notice */}
        <div className="mt-8 rounded-[0.75rem] bg-[#49372E] border border-[#D8C4A5]/30 px-5 py-4 flex items-start gap-3 max-w-3xl">
          <Info className="h-5 w-5 text-[#D8C4A5] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm leading-relaxed text-[#F7F1E8]/90">
            <strong className="text-[#D8C4A5] font-semibold">Transparency Note:</strong>{' '}
            Projects currently displayed below are studio <strong>Concept Projects</strong>{' '}
            created to demonstrate our design standards, strategic thinking and execution format.
            Completed client case studies will be clearly distinguished as they are published.
          </p>
        </div>
      </Section>

      <Section tone="secondary" spacing="normal">
        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2.5 mb-10"
        >
          {filterOptions.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                aria-pressed={isActive}
                className={`px-4 py-2 rounded-[0.5rem] text-xs sm:text-sm font-medium transition-colors cursor-pointer border ${
                  isActive
                    ? 'bg-[#D8C4A5] text-[#2A1B17] border-[#D8C4A5] font-semibold'
                    : 'bg-[#2A1B17] text-[#CFC2B2] border-[#F7F1E8]/15 hover:border-[#D8C4A5]/50 hover:text-[#F7F1E8]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filteredProjects.map((project) => (
            <Card key={project.id} interactive className="flex flex-col justify-between">
              <div>
                <ProjectPreviewVisual project={project} />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C4A5]">
                    {project.category}
                  </span>
                  {project.isConcept && (
                    <span className="rounded-full border border-[#D8C4A5]/40 bg-[#2A1B17] px-2.5 py-0.5 text-[11px] font-medium text-[#D8C4A5]">
                      Concept Project
                    </span>
                  )}
                </div>

                <h2 className="mt-3 font-heading text-xl sm:text-2xl font-semibold text-[#F7F1E8]">
                  {project.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#CFC2B2]">
                  Industry: <span className="text-[#F7F1E8]/90">{project.industry}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#CFC2B2]">
                  {project.shortDescription}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F7F1E8]/10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CFC2B2] mb-2.5">
                  Services Delivered
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.servicesDelivered.map((item) => (
                    <span
                      key={item}
                      className="rounded-[0.375rem] bg-[#2A1B17] border border-[#F7F1E8]/12 px-2.5 py-1 text-xs text-[#F7F1E8]/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="primary" spacing="normal">
        <div className="rounded-[1rem] bg-[#49372E] border border-[#D8C4A5]/30 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <SectionHeading
            eyebrow="Start a Project"
            title="Have a Brand or Campaign in Mind?"
            description="Share your goals with us and let us build work tailored specifically to your business."
          />
          <Button to="/contact" variant="primary" size="lg" className="shrink-0">
            Let&apos;s Discuss Your Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Section>
    </>
  );
}
