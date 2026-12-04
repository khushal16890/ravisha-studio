import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/ui/SEO';
import { PageIntro, Section, SectionHeading } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { servicesData } from '../data/services';

export function ServicesPage() {
  return (
    <>
      <SEO
        title="Services"
        description="Explore Ravisha Studios' core services: Content Creation, Digital Marketing, Brand Management, Social Media Management and Website Development."
        path="/services"
      />

      <Section tone="primary" spacing="normal" className="border-b border-[#D8C4A5]/15">
        <PageIntro
          eyebrow="Our Services"
          title="Integrated Digital Solutions Built Around Business Growth"
          description="Whether you need a cohesive brand identity, consistent content production, targeted paid acquisition or a high-converting website, each service is designed to deliver practical commercial value."
        />
      </Section>

      <Section tone="secondary" spacing="normal">
        <div className="divide-y divide-[#F7F1E8]/12">
          {servicesData.map((service, index) => (
            <article
              key={service.slug}
              className="py-12 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <div className="lg:col-span-5 space-y-4">
                <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5] tabular-nums">
                  0{index + 1} · Service Category
                </span>
                <h2 className="font-heading text-[1.875rem] sm:text-[2.25rem] font-semibold text-[#F7F1E8] leading-[1.15]">
                  {service.name}
                </h2>
                <p className="text-sm sm:text-base leading-[1.65] text-[#CFC2B2] max-w-[46ch]">
                  {service.whatItMeans}
                </p>
                <div className="pt-4 flex flex-wrap gap-3">
                  <Button to={`/services/${service.slug}`} variant="primary" size="sm">
                    Explore {service.name}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button
                    to={`/contact?service=${encodeURIComponent(service.name)}`}
                    variant="outline"
                    size="sm"
                  >
                    Enquire
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#D8C4A5] mb-4">
                  Key Deliverables
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.offerings.map((offering) => (
                    <Link
                      key={offering.title}
                      to={`/services/${service.slug}`}
                      className="rounded-[0.75rem] bg-[#2A1B17] border border-[#D8C4A5]/15 hover:border-[#D8C4A5]/45 hover:-translate-y-0.5 p-5 transition-[border-color,transform] duration-250"
                    >
                      <h3 className="font-heading text-lg font-semibold text-[#F7F1E8]">
                        {offering.title}
                      </h3>
                      <p className="mt-2 text-sm leading-[1.6] text-[#CFC2B2]">
                        {offering.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="primary" spacing="normal">
        <div className="rounded-[0.75rem] bg-[#49372E] border border-[#D8C4A5]/30 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <SectionHeading
            eyebrow="Custom Engagement"
            title="Need Multiple Services Combined?"
            description="We regularly build blended monthly retainers covering content, social management, ads and web support."
          />
          <Button to="/contact" variant="primary" size="lg" className="w-full md:w-auto shrink-0">
            Request a Custom Scope
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Section>
    </>
  );
}
