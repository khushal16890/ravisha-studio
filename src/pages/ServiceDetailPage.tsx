import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { SEO } from '../components/ui/SEO';
import { Section, SectionHeading } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { getServiceBySlug, servicesData, type ServiceVisualExample } from '../data/services';
import { siteConfig } from '../config/siteConfig';

function ServiceVisualPreview({ example }: { example: ServiceVisualExample }) {
  return (
    <div
      role="img"
      aria-label={`${example.title} — ${example.format}`}
      className="rounded-[0.75rem] bg-[#2A1B17] border border-[#D8C4A5]/25 p-5 sm:p-6 flex flex-col justify-between min-h-[210px]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#F7F1E8]/10 pb-3">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D8C4A5]">
          {example.format}
        </span>
        <span className="text-[11px] text-[#CFC2B2]">Concept Visual</span>
      </div>

      {/* Distinct structural diagram hint per previewType */}
      <div className="my-5">
        {example.previewType === 'grid' && (
          <div className="grid grid-cols-3 gap-2.5">
            <div className="h-14 rounded bg-[#49372E] border border-[#D8C4A5]/30" />
            <div className="h-14 rounded bg-[#49372E] border border-[#F7F1E8]/15" />
            <div className="h-14 rounded bg-[#49372E] border border-[#D8C4A5]/30" />
          </div>
        )}
        {example.previewType === 'campaign' && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="flex-1 rounded bg-[#49372E] border border-[#D8C4A5]/35 px-3 py-2.5 text-[11px] text-[#F7F1E8] text-center sm:text-left">
              Awareness
            </div>
            <ArrowRight className="h-3.5 w-3.5 text-[#D8C4A5] shrink-0 rotate-90 sm:rotate-0 self-center" aria-hidden="true" />
            <div className="flex-1 rounded bg-[#49372E] border border-[#D8C4A5]/35 px-3 py-2.5 text-[11px] text-[#F7F1E8] text-center sm:text-left">
              Retarget
            </div>
            <ArrowRight className="h-3.5 w-3.5 text-[#D8C4A5] shrink-0 rotate-90 sm:rotate-0 self-center" aria-hidden="true" />
            <div className="flex-1 rounded bg-[#D8C4A5]/20 border border-[#D8C4A5] px-3 py-2.5 text-[11px] text-[#D8C4A5] font-medium text-center sm:text-left">
              Enquiry
            </div>
          </div>
        )}
        {example.previewType === 'brand-system' && (
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="h-9 w-9 rounded bg-[#2A1B17] border border-[#D8C4A5]" />
              <span className="h-9 w-9 rounded bg-[#49372E] border border-[#F7F1E8]/20" />
              <span className="h-9 w-9 rounded bg-[#D8C4A5]" />
              <span className="h-9 w-9 rounded bg-[#F7F1E8]" />
            </div>
            <span className="font-heading text-lg text-[#F7F1E8]">Aa Bb</span>
          </div>
        )}
        {example.previewType === 'calendar' && (
          <div className="grid grid-cols-4 gap-2">
            {['Mon', 'Wed', 'Fri', 'Sun'].map((day) => (
              <div
                key={day}
                className="rounded bg-[#49372E] border border-[#D8C4A5]/25 px-2.5 py-2.5 text-center"
              >
                <span className="block text-[10px] text-[#D8C4A5]">{day}</span>
                <span className="mt-1 block h-1.5 w-full rounded bg-[#F7F1E8]/25" />
              </div>
            ))}
          </div>
        )}
        {example.previewType === 'web-layout' && (
          <div className="rounded bg-[#49372E] border border-[#F7F1E8]/15 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="h-2 w-14 rounded bg-[#D8C4A5]/70" />
              <span className="h-2 w-8 rounded bg-[#F7F1E8]/25" />
            </div>
            <div className="h-8 rounded bg-[#2A1B17] border border-[#D8C4A5]/20" />
          </div>
        )}
      </div>

      <div>
        <h3 className="font-heading text-lg font-semibold text-[#F7F1E8]">{example.title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-[#CFC2B2]">{example.caption}</p>
      </div>
    </div>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <>
        <SEO
          title="Service Not Found"
          description="The requested Ravisha Studios service could not be found."
          path="/404"
          noindex
        />
        <Section tone="primary" spacing="generous">
          <div className="max-w-xl mx-auto text-center">
            <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-[#F7F1E8]">
              Service Not Found
            </h1>
            <p className="mt-4 text-[#CFC2B2]">
              The service page you requested could not be found. Browse all Ravisha Studios
              capabilities below.
            </p>
            <div className="mt-8">
              <Button to="/services" variant="primary" size="md">
                Back to Services
              </Button>
            </div>
          </div>
        </Section>
      </>
    );
  }

  const otherServices = servicesData.filter((s) => s.slug !== service.slug);
  const serviceUrl = `${siteConfig.siteUrl.replace(/\/$/, '')}/services/${service.slug}`;
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.name,
      description: service.shortDescription,
      url: serviceUrl,
      provider: {
        '@type': 'Organization',
        name: 'Ravisha Studios',
        url: siteConfig.siteUrl,
      },
      areaServed: 'Worldwide',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: siteConfig.siteUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Services',
          item: `${siteConfig.siteUrl.replace(/\/$/, '')}/services`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: service.name,
          item: serviceUrl,
        },
      ],
    },
  ];

  return (
    <>
      <SEO
        title={service.name}
        description={`${service.name} by Ravisha Studios — ${service.shortDescription}`}
        path={`/services/${service.slug}`}
        structuredData={structuredData}
      />

      {/* Hero */}
      <Section tone="primary" spacing="normal" className="border-b border-[#D8C4A5]/15">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D8C4A5] hover:text-[#E6D7BF] transition-colors mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All Services
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start animate-fade-up">
          <div className="lg:col-span-8">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[0.625rem] bg-[#49372E] border border-[#D8C4A5]/35">
              <ServiceIcon name={service.iconName} className="h-6 w-6 text-[#D8C4A5]" />
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl font-semibold text-[#F7F1E8] leading-[1.15]">
              {service.name}
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-[#D8C4A5] font-medium">
              {service.tagline}
            </p>
          </div>

          <div className="lg:col-span-4 lg:pt-4">
            <Card tone="elevated" className="border-[#D8C4A5]/30">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8C4A5]">
                Start With {service.name}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#CFC2B2]">
                Discuss your requirements and receive a tailored scope for your business.
              </p>
              <div className="mt-5">
                <Button
                  to={`/contact?service=${encodeURIComponent(service.name)}`}
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  Enquire About This Service
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      {/* What It Means & Business Value */}
      <Section tone="secondary" spacing="normal">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
              What It Means
            </p>
            <h2 className="mt-3 font-heading text-2xl font-semibold text-[#F7F1E8]">
              Clarity Behind the Craft
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CFC2B2]">
              {service.whatItMeans}
            </p>
          </Card>

          <Card>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
              Business Value
            </p>
            <h2 className="mt-3 font-heading text-2xl font-semibold text-[#F7F1E8]">
              Why It Matters to Revenue
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CFC2B2]">
              {service.businessValue}
            </p>
          </Card>
        </div>
      </Section>

      {/* What We Offer */}
      <Section tone="primary" spacing="normal">
        <SectionHeading
          eyebrow="Scope of Work"
          title={`What We Offer in ${service.name}`}
          className="mb-10"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {service.offerings.map((item) => (
            <Card key={item.title} interactive>
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#D8C4A5]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-heading text-lg font-semibold text-[#F7F1E8]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#CFC2B2]">
                    {item.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Problems It Solves & How We Approach It */}
      <Section tone="secondary" spacing="normal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Challenges Addressed"
              title="Problems This Solves"
              className="mb-7"
            />
            <ul className="space-y-3.5">
              {service.problemsSolved.map((problem) => (
                <li
                  key={problem}
                  className="flex items-start gap-3 rounded-[0.625rem] bg-[#2A1B17] border border-[#F7F1E8]/10 p-4 text-sm sm:text-[15px] text-[#F7F1E8]"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D8C4A5]"
                    aria-hidden="true"
                  />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Methodology"
              title="How We Approach It"
              className="mb-7"
            />
            <div className="space-y-4">
              {service.approachSteps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-[0.75rem] bg-[#2A1B17] border border-[#D8C4A5]/22 p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-xl font-semibold text-[#D8C4A5]">
                      {step.step}
                    </span>
                    <h3 className="font-heading text-lg font-semibold text-[#F7F1E8]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#CFC2B2]">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Visual Examples */}
      <Section tone="primary" spacing="normal">
        <SectionHeading
          eyebrow="Visual Direction"
          title="Example Formats & Concept Structures"
          description="Sample structural deliverables illustrating how this service takes shape in practice."
          className="mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {service.visualExamples.map((example) => (
            <ServiceVisualPreview key={example.title} example={example} />
          ))}
        </div>
      </Section>

      {/* Enquiry CTA + Other Services */}
      <Section tone="secondary" spacing="normal">
        <div className="rounded-[1rem] bg-[#49372E] border border-[#D8C4A5]/35 p-8 sm:p-12 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#F7F1E8]">
            {service.ctaHeadline}
          </h2>
          <p className="mt-3 mx-auto max-w-xl text-base text-[#CFC2B2]">{service.ctaText}</p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              to={`/contact?service=${encodeURIComponent(service.name)}`}
              variant="primary"
              size="lg"
            >
              Enquire for {service.name}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/portfolio" variant="outline" size="lg">
              View Portfolio Concepts
            </Button>
          </div>
        </div>

        <div className="mt-14 pt-10 border-t border-[#F7F1E8]/10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5] mb-5">
            Explore Other Services
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                to={`/services/${other.slug}`}
                className="rounded-[0.625rem] bg-[#2A1B17] border border-[#D8C4A5]/18 hover:border-[#D8C4A5]/55 p-4 transition-colors"
              >
                <p className="font-heading text-base font-semibold text-[#F7F1E8]">
                  {other.name}
                </p>
                <span className="mt-1.5 inline-flex items-center gap-1 text-xs text-[#D8C4A5]">
                  Learn more <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
