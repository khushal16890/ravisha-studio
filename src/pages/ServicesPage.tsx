import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/ui/SEO';
import { Section, SectionHeading } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { servicesData } from '../data/services';

export function ServicesPage() {
  return (
    <>
      <SEO
        title="Services"
        description="Explore Rivisha Studio's core services: Content Creation, Digital Marketing, Brand Management, Social Media Management and Website Development."
        path="/services"
      />

      <Section tone="primary" spacing="normal" className="border-b border-[#D4AF65]/15">
        <div className="max-w-3xl animate-fade-up">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF65]">
            <span className="h-px w-5 bg-[#D4AF65]" aria-hidden="true" />
            Our Services
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5F1E8] leading-[1.15]">
            Integrated Digital Solutions Built Around Business Growth
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#AAB2C5]">
            Whether you need a cohesive brand identity, consistent content production, targeted
            paid acquisition or a high-converting website, each service is designed to deliver
            practical commercial value.
          </p>
        </div>
      </Section>

      <Section tone="secondary" spacing="normal">
        <div className="space-y-8">
          {servicesData.map((service, index) => (
            <Card key={service.slug} interactive className="p-7 sm:p-9">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-[0.625rem] bg-[#101B3D] border border-[#D4AF65]/30">
                      <ServiceIcon name={service.iconName} />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF65]">
                      0{index + 1} · Service Category
                    </span>
                  </div>
                  <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#F5F1E8]">
                    {service.name}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#AAB2C5]">
                    {service.whatItMeans}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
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
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF65] mb-4">
                    Key Deliverables
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {service.offerings.map((offering) => (
                      <Link
                        key={offering.title}
                        to={`/services/${service.slug}`}
                        className="rounded-[0.625rem] bg-[#101B3D]/75 border border-[#F5F1E8]/10 hover:border-[#D4AF65]/45 p-4 transition-colors"
                      >
                        <h3 className="text-sm font-semibold text-[#F5F1E8]">
                          {offering.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#AAB2C5]">
                          {offering.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="primary" spacing="normal">
        <div className="rounded-[1rem] bg-[#172957] border border-[#D4AF65]/30 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <SectionHeading
            eyebrow="Custom Engagement"
            title="Need Multiple Services Combined?"
            description="We regularly build blended monthly retainers covering content, social management, ads and web support."
          />
          <Button to="/contact" variant="primary" size="lg" className="shrink-0">
            Request a Custom Scope
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Section>
    </>
  );
}
