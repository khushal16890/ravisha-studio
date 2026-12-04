import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/ui/SEO';
import { Section, SectionHeading } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { servicesData } from '../data/services';
import { ParticleBrandReveal } from '../components/ui/ParticleBrandReveal';
import { Reveal, TextReveal } from '../components/motion/Motion';

const whyChooseItems = [
  {
    number: '01',
    title: 'Multiple Services Under One Roof',
    description:
      'Brand identity, content creation, social media, paid marketing and web development aligned under one strategic team.',
  },
  {
    number: '02',
    title: 'Creative & Strategic Thinking',
    description:
      'Every visual decision is tied to positioning and commercial clarity—never decoration without purpose.',
  },
  {
    number: '03',
    title: 'Personalised Solutions',
    description:
      'Tailored scope and creative direction built around your business stage, industry and customer mindset.',
  },
  {
    number: '04',
    title: 'Business-Focused Execution',
    description:
      'Focused on enquiries, perception and measurable brand traction rather than hollow vanity numbers.',
  },
  {
    number: '05',
    title: 'Long-Term Client Partnerships',
    description:
      'Transparent communication, dependable delivery and continuous refinement as your business scales.',
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the business, its audience, market context and commercial goals.',
  },
  {
    number: '02',
    title: 'Strategise',
    description: 'Develop the right creative direction, brand messaging and marketing approach.',
  },
  {
    number: '03',
    title: 'Execute',
    description: 'Create, publish, launch campaigns and build digital experiences with precision.',
  },
  {
    number: '04',
    title: 'Optimise',
    description: 'Review real performance data, refine creative angles and improve results steadily.',
  },
];

export function HomePage() {
  return (
    <>
      <SEO
        title="Ravisha Studios | Creative & Digital Growth Agency"
        description="Building Brands. Creating Influence. Driving Growth. Ravisha Studios helps businesses build a strong digital presence through content, marketing, branding, social media and web development."
        path="/"
      />

      {/* Section 1: Particle Brand Reveal */}
      <ParticleBrandReveal />

      {/* Section 2: Hero (7:5 Asymmetrical Composition) */}
      <section className="bg-[#2A1B17] py-16 sm:py-24 border-b border-[#D8C4A5]/15">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-center">
            <div className="lg:col-span-7">
              <p className="mb-4 inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
                <span className="h-px w-4 bg-[#D8C4A5]" aria-hidden="true" />
                Creative &amp; Digital Growth Agency
              </p>

              <h1 className="font-heading text-[2.25rem] sm:text-[3.25rem] lg:text-[3.75rem] font-semibold text-[#F7F1E8] leading-[1.08]">
                <TextReveal
                  text="Building Brands. Creating Influence. Driving Growth."
                  accentWords={['Brands.', 'Influence.', 'Growth.']}
                />
              </h1>

              <p className="mt-6 text-base sm:text-[18px] text-[#CFC2B2] leading-[1.65] max-w-[54ch]">
                We help businesses build a strong digital presence through creative content,
                strategic marketing, brand management and digital solutions.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Button to="/services" variant="primary" size="lg" className="w-full sm:w-auto">
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  to="/contact"
                  variant="outline"
                  size="md"
                  className="w-full sm:w-auto border-[#F7F1E8]/20 text-[#CFC2B2] hover:text-[#F7F1E8]"
                >
                  Let&apos;s Discuss Your Project
                </Button>
              </div>
            </div>

            {/* Subordinate Integrated Growth Model */}
            <div className="lg:col-span-5">
              <div className="rounded-[0.75rem] bg-[#21140F]/75 border border-[#D8C4A5]/18 p-6">
                <div className="flex items-center justify-between border-b border-[#F7F1E8]/10 pb-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
                    Integrated Growth Model
                  </span>
                  <span className="text-xs text-[#CFC2B2]">05 Core Pillars</span>
                </div>

                <div className="mt-4 divide-y divide-[#F7F1E8]/10">
                  {servicesData.map((service, index) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      className="group flex items-center justify-between py-3.5 transition-colors hover:text-[#D8C4A5]"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-medium text-[#D8C4A5]/75 tabular-nums">
                          0{index + 1}
                        </span>
                        <span className="text-[15px] font-medium text-[#F7F1E8] group-hover:text-[#D8C4A5] transition-colors duration-250">
                          {service.name}
                        </span>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 text-[#CFC2B2] group-hover:text-[#D8C4A5] transition-transform duration-250 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-[#F7F1E8]/10 flex items-center justify-between text-xs text-[#CFC2B2]">
                  <span>Strategy · Design · Execution</span>
                  <span className="text-[#D8C4A5] font-medium">Ravisha Studios</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Introduction (5:7 Asymmetrical Editorial Layout) */}
      <Section tone="secondary" spacing="normal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Who We Are"
              title="More Than Just a Digital Agency"
            />
          </div>
          <div className="lg:col-span-7 space-y-6 text-base sm:text-[17px] leading-[1.7] text-[#CFC2B2] max-w-[60ch]">
            <p className="text-[#F7F1E8]">
              Ravisha Studios combines creativity, marketing and technology to help businesses build
              recognisable brands and grow online with confidence.
            </p>
            <p>
              Too often, businesses are forced to coordinate separate freelancers for branding,
              social media, paid ads and web development—resulting in disconnected messaging and
              wasted momentum. We bring every discipline together under one thoughtful strategy so
              your visual identity, campaigns and website work seamlessly as one system.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#D8C4A5] hover:text-[#E6D7BF] transition-colors duration-250"
              >
                Read our story &amp; approach
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Section 4: Services Overview (3-Column Structured Grid, First Card Dominant col-span-2) */}
      <Section tone="primary" spacing="normal">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="What We Do"
            title="Five Disciplines Built for Digital Growth"
            description="Every service is structured around clear positioning, consistent craft and tangible business impact."
          />
          <Button to="/services" variant="outline" size="sm" className="self-start md:self-auto shrink-0">
            View All Services
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => {
            const isPrimary = index === 0;
            return (
              <Card
                key={service.slug}
                interactive
                className={`flex flex-col justify-between ${
                  isPrimary ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-[0.625rem] bg-[#2A1B17] border border-[#D8C4A5]/25">
                      <ServiceIcon name={service.iconName} />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D8C4A5]/80 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-heading text-[1.375rem] sm:text-[1.625rem] font-semibold text-[#F7F1E8] leading-snug">
                    {service.name}
                  </h3>
                  <p
                    className={`mt-3 text-sm sm:text-[15px] leading-[1.65] text-[#CFC2B2] ${
                      isPrimary ? 'max-w-[54ch]' : ''
                    }`}
                  >
                    {isPrimary ? service.whatItMeans : service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F7F1E8]/10">
                  <Link
                    to={`/services/${service.slug}`}
                    className="group/link inline-flex items-center gap-2 text-sm font-semibold text-[#D8C4A5] hover:text-[#E6D7BF] transition-colors duration-250"
                  >
                    Learn More
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-250 group-hover/link:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Visually Distinct Consultation Strip */}
        <div className="mt-8 rounded-[0.75rem] bg-[#49372E] border border-[#D8C4A5]/30 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
              Tailored Scope
            </p>
            <h3 className="mt-2 font-heading text-[1.375rem] sm:text-[1.625rem] font-semibold text-[#F7F1E8]">
              Not Sure Where to Start?
            </h3>
            <p className="mt-2 text-sm sm:text-[15px] leading-[1.65] text-[#CFC2B2]">
              Tell us your current goals and challenges. We will recommend the right mix of
              branding, content, marketing or web development.
            </p>
          </div>
          <Button to="/contact" variant="primary" size="md" className="w-full md:w-auto shrink-0">
            Book a Discovery Chat
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Section>

      {/* Section 5: Why Ravisha Studios? (Numbered Editorial List) */}
      <Section tone="secondary" spacing="normal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why Ravisha Studios?"
              title="A Partner Focused on Clarity and Long-Term Value"
              description="We pair creative discipline with commercial thinking—so your brand looks intentional and performs reliably."
            />
          </div>

          <ol className="lg:col-span-7 border-t border-[#F7F1E8]/12 divide-y divide-[#F7F1E8]/12">
            {whyChooseItems.map((item) => (
              <li
                key={item.number}
                className="py-6 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-2 font-heading text-lg font-semibold text-[#D8C4A5] tabular-nums">
                  {item.number}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-heading text-[1.375rem] sm:text-[1.5rem] font-semibold text-[#F7F1E8] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-[1.65] text-[#CFC2B2] max-w-[56ch]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Section 6: Our Process (Connected Horizontal Sequence on Desktop) */}
      <Section tone="primary" spacing="normal">
        <SectionHeading
          eyebrow="How We Work"
          title="Our Four-Step Process"
          description="Structured collaboration from initial discovery through ongoing performance optimisation."
          align="center"
          className="mb-12 sm:mb-16"
        />

        <div className="relative">
          <div
            className="hidden lg:block absolute top-5 left-0 right-0 h-px bg-[#D8C4A5]/25"
            aria-hidden="true"
          />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step) => (
              <li key={step.number} className="relative flex flex-col">
                <div className="relative z-10 inline-flex items-center gap-3 self-start bg-[#2A1B17] pr-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8C4A5]/45 bg-[#21140F] font-heading text-sm font-semibold text-[#D8C4A5] tabular-nums">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-[1.375rem] sm:text-[1.5rem] font-semibold text-[#F7F1E8]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] leading-[1.65] text-[#CFC2B2]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Section 7: Final CTA (One Dominant Heading, One Primary Action) */}
      <Section tone="secondary" spacing="normal">
        <Reveal>
          <div className="rounded-[1rem] bg-[#49372E] border border-[#D8C4A5]/30 px-6 py-16 sm:px-12 sm:py-24 text-center">
            <h2 className="font-heading text-[1.875rem] sm:text-[2.5rem] lg:text-[2.75rem] font-semibold text-[#F7F1E8] leading-[1.15]">
              Ready to Build Something Great?
            </h2>
            <p className="mt-4 mx-auto max-w-xl text-base sm:text-[17px] leading-[1.65] text-[#CFC2B2]">
              Let&apos;s discuss how Ravisha Studios can help your business grow.
            </p>
            <div className="mt-8 flex justify-center">
              <Button to="/contact" variant="primary" size="lg">
                Start a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
