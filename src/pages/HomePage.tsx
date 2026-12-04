import { ArrowRight, CheckCircle2, Layers, Lightbulb, Target, Handshake, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/ui/SEO';
import { Section, SectionHeading } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { servicesData } from '../data/services';
import { ParticleBrandReveal } from '../components/ui/ParticleBrandReveal';
import { Reveal, Stagger, TextReveal } from '../components/motion/Motion';

const whyChooseItems = [
  {
    icon: Layers,
    title: 'Multiple Services Under One Roof',
    description:
      'Brand identity, content creation, social media, paid marketing and web development aligned under one strategic team.',
  },
  {
    icon: Lightbulb,
    title: 'Creative & Strategic Thinking',
    description:
      'Every visual decision is tied to positioning and commercial clarity—never decoration without purpose.',
  },
  {
    icon: Sparkles,
    title: 'Personalised Solutions',
    description:
      'Tailored scope and creative direction built around your business stage, industry and customer mindset.',
  },
  {
    icon: Target,
    title: 'Business-Focused Execution',
    description:
      'Focused on enquiries, perception and measurable brand traction rather than hollow vanity numbers.',
  },
  {
    icon: Handshake,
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

      <ParticleBrandReveal />

      {/* Section 2: Hero Section */}
      <section className="relative overflow-hidden bg-[#2A1B17] pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-28 border-b border-[#D8C4A5]/15">
        <div className="hero-glow" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="mb-4 sm:mb-5 inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#D8C4A5]">
                  <span className="h-px w-5 sm:w-6 bg-[#D8C4A5]" aria-hidden="true" />
                  Creative &amp; Digital Growth Agency
                </p>
              </Reveal>

              <h1 className="font-heading text-[2rem] sm:text-5xl lg:text-[3.5rem] font-semibold text-[#F7F1E8] leading-[1.13]">
                <TextReveal
                  text="Building Brands. Creating Influence. Driving Growth."
                  accentWords={['Brands.', 'Influence.', 'Growth.']}
                />
              </h1>

              <Reveal delay={160}>
                <p className="mt-5 sm:mt-6 text-[15px] sm:text-lg text-[#CFC2B2] leading-relaxed max-w-xl">
                  We help businesses build a strong digital presence through creative content,
                  strategic marketing, brand management and digital solutions.
                </p>
              </Reveal>

              <Reveal delay={260}>
                <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
                  <Button to="/services" variant="primary" size="lg" className="w-full sm:w-auto">
                    Explore Our Services
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button to="/contact" variant="outline" size="lg" className="w-full sm:w-auto">
                    Let&apos;s Discuss Your Project
                  </Button>
                </div>
              </Reveal>
            </div>

            {/* Creative Editorial Composition */}
            <Reveal className="lg:col-span-5" delay={120}>
              <div className="relative rounded-[1rem] bg-[#49372E] border border-[#D8C4A5]/30 p-5 sm:p-7 lg:p-8">
                <div className="flex items-center justify-between border-b border-[#F7F1E8]/12 pb-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
                    Integrated Growth Model
                  </span>
                  <span className="text-xs text-[#CFC2B2]">05 Core Pillars</span>
                </div>

                <Stagger className="mt-6 space-y-4" step={60}>
                  {servicesData.map((service, index) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      className="group flex items-center justify-between rounded-[0.625rem] bg-[#2A1B17]/70 border border-[#F7F1E8]/8 hover:border-[#D8C4A5]/50 hover:bg-[#2A1B17] px-4 py-3.5 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="text-xs font-medium text-[#D8C4A5]/80 tabular-nums">
                          0{index + 1}
                        </span>
                        <span className="text-sm sm:text-[15px] font-medium text-[#F7F1E8] group-hover:text-[#D8C4A5] transition-colors">
                          {service.name}
                        </span>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 text-[#CFC2B2] group-hover:text-[#D8C4A5] transition-[color,transform] duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </Stagger>

                <div className="mt-6 pt-4 border-t border-[#F7F1E8]/12 flex items-center justify-between text-xs text-[#CFC2B2]">
                  <span>Strategy · Design · Execution</span>
                  <span className="text-[#D8C4A5] font-medium">Ravisha Studios</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 3: Introduction */}
      <Section tone="secondary" spacing="normal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Who We Are"
              title="More Than Just a Digital Agency"
            />
          </div>
          <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] leading-relaxed text-[#CFC2B2]">
            <Reveal>
              <p className="text-[#F7F1E8]">
                Ravisha Studios combines creativity, marketing and technology to help businesses build
                recognisable brands and grow online with confidence.
              </p>
            </Reveal>
            <Reveal delay={90}>
              <p>
                Too often, businesses are forced to coordinate separate freelancers for branding,
                social media, paid ads and web development—resulting in disconnected messaging and
                wasted momentum. We bring every discipline together under one thoughtful strategy so
                your visual identity, campaigns and website work seamlessly as one system.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <div className="pt-2">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#D8C4A5] hover:text-[#E6D7BF] transition-colors"
              >
                Read our story &amp; approach
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Section 4: Services Overview */}
      <Section tone="primary" spacing="generous">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="What We Do"
            title="Five Disciplines Built for Digital Growth"
            description="Every service is structured around clear positioning, consistent craft and tangible business impact."
          />
          <Button to="/services" variant="outline" size="sm" className="self-start md:self-auto">
            View All Services
          </Button>
        </div>

        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service) => (
            <Card key={service.slug} interactive className="flex flex-col justify-between">
              <div>
                <div className="icon-well mb-5 inline-flex h-11 w-11 items-center justify-center rounded-[0.625rem] bg-[#2A1B17] border border-[#D8C4A5]/30">
                  <ServiceIcon name={service.iconName} />
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[#F7F1E8]">
                  {service.name}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#CFC2B2]">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F7F1E8]/10">
                <Link
                  to={`/services/${service.slug}`}
                  className="group/link inline-flex items-center gap-2 text-sm font-semibold text-[#D8C4A5] hover:text-[#E6D7BF] transition-colors"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          ))}

          {/* Direct Consultation Card to balance the 6-slot grid cleanly */}
          <Card tone="elevated" className="flex flex-col justify-between border-[#D8C4A5]/35">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
                Tailored Scope
              </p>
              <h3 className="mt-3 font-heading text-xl sm:text-2xl font-semibold text-[#F7F1E8]">
                Not Sure Where to Start?
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#CFC2B2]">
                Tell us your current goals and challenges. We will recommend the right mix of
                branding, content, marketing or web development.
              </p>
            </div>
            <div className="mt-6">
              <Button to="/contact" variant="primary" size="sm" className="w-full">
                Book a Discovery Chat
              </Button>
            </div>
            </Card>
        </Stagger>
      </Section>

      {/* Section 5: Why Ravisha Studios? */}
      <Section tone="secondary" spacing="normal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why Ravisha Studios?"
              title="A Partner Focused on Clarity and Long-Term Value"
              description="We pair creative discipline with commercial thinking—so your brand looks intentional and performs reliably."
            />
          </div>

          <Stagger className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {whyChooseItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  staggerClassName={idx === whyChooseItems.length - 1 ? 'sm:col-span-2' : undefined}
                  className="group h-full rounded-[0.875rem] bg-[#2A1B17] border border-[#D8C4A5]/18 p-5 transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#D8C4A5]/40"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="icon-well mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[0.5rem] bg-[#49372E] border border-[#D8C4A5]/25">
                      <Icon className="h-4 w-4 text-[#D8C4A5]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-[#F7F1E8]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#CFC2B2]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Stagger>
        </div>
      </Section>

      {/* Section 6: Our Process */}
      <Section tone="primary" spacing="normal">
        <SectionHeading
          eyebrow="How We Work"
          title="Our Four-Step Process"
          description="Structured collaboration from initial discovery through ongoing performance optimisation."
          align="center"
          className="mb-14"
        />

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step) => (
            <Card key={step.number} className="relative flex flex-col justify-between">
              <div>
                <span className="font-heading text-3xl font-semibold text-[#D8C4A5]">
                  {step.number}
                </span>
                <h3 className="mt-4 font-heading text-xl font-semibold text-[#F7F1E8]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CFC2B2]">
                  {step.description}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs text-[#D8C4A5]/80">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Aligned to client goals</span>
              </div>
            </Card>
          ))}
        </Stagger>
      </Section>

      {/* Section 7: Final CTA */}
      <Section tone="secondary" spacing="generous">
        <div className="rounded-[1.25rem] bg-[#49372E] border border-[#D8C4A5]/35 px-6 py-12 sm:px-12 sm:py-16 text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D8C4A5]">
              Start Your Journey
            </p>
          </Reveal>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F7F1E8]">
            <TextReveal text="Ready to Build Something Great?" />
          </h2>
          <Reveal delay={100}>
            <p className="mt-4 mx-auto max-w-xl text-base sm:text-lg text-[#CFC2B2]">
              Let&apos;s discuss how Ravisha Studios can help your business grow.
            </p>
          </Reveal>
          <Reveal delay={180}>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg">
              Start a Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/services" variant="outline" size="lg">
              Review Services
            </Button>
          </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
