import { ArrowRight } from 'lucide-react';
import { SEO } from '../components/ui/SEO';
import { PageIntro, Section, SectionHeading } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const philosophyPillars = [
  {
    number: '01',
    title: 'Strategy Before Aesthetics',
    description:
      'Design and content only perform when anchored to clear business positioning. We define who you are speaking to and why it matters before producing a single asset.',
  },
  {
    number: '02',
    title: 'Cohesion Across Touchpoints',
    description:
      'Your social feed, paid advertisements, brand guidelines and website should reinforce one another. Fragmented visuals dilute trust; unified execution compounds it.',
  },
  {
    number: '03',
    title: 'Commercial Relevance',
    description:
      'Every creative decision is evaluated against business outcomes—qualified leads, clearer brand perception and stronger conversion paths.',
  },
  {
    number: '04',
    title: 'Honest, Grounded Collaboration',
    description:
      'We avoid inflated promises and vanity metrics. You receive transparent reporting, realistic timelines and work we stand behind.',
  },
];

const reasonsToChoose = [
  'Single integrated team across branding, content, social media, ads and web.',
  'Direct, attentive communication tailored to growing businesses.',
  'Structured monthly planning and transparent milestone tracking.',
  'Clean, modern visual standards designed to age well rather than chase fleeting gimmicks.',
  'Practical recommendations focused on sustainable digital growth.',
];

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Ravisha Studios' philosophy, mission, vision and integrated approach to creative branding, digital marketing and web development."
        path="/about"
      />

      {/* Hero Header */}
      <Section tone="primary" spacing="normal" className="border-b border-[#D8C4A5]/15">
        <PageIntro
          eyebrow="About Ravisha Studios"
          title="Creative Thinking. Strategic Execution. Meaningful Growth."
          description="Ravisha Studios is a creative and digital growth agency built to help modern businesses present themselves with clarity, consistency and authority online."
        />
      </Section>

      {/* Editorial Introduction & Approach */}
      <Section tone="secondary" spacing="normal">
        <div className="space-y-12 sm:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Our Story"
                title="Why Ravisha Studios Was Started"
              />
            </div>
            <div className="lg:col-span-7 space-y-6 text-base sm:text-[17px] leading-[1.7] text-[#CFC2B2] max-w-[60ch]">
              <p>
                Many ambitious businesses know they need a stronger digital presence, yet end up
                managing disconnected vendors—one person for graphics, another for ads, and a third
                for their website. The result is often mixed messaging, inconsistent visuals and slow
                progress.
              </p>
              <p>
                Ravisha Studios was established to bridge that gap: bringing brand management,
                content creation, social media, performance marketing and website development into one
                focused studio where every piece serves the same growth objective.
              </p>
            </div>
          </div>

          <div className="border-t border-[#F7F1E8]/12 pt-12 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Our Approach"
                title="How We Approach Branding & Marketing"
              />
            </div>
            <div className="lg:col-span-7 space-y-6 text-base sm:text-[17px] leading-[1.7] text-[#CFC2B2] max-w-[60ch]">
              <p>
                We believe digital branding and performance marketing are not separate worlds. Strong
                brand identity lowers acquisition costs because prospects trust what they see; smart
                marketing ensures that brand reaches the right decision-makers.
              </p>
              <p>
                From refining how your brand sounds to structuring high-converting landing pages and
                ad funnels, our approach balances editorial taste with disciplined execution.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Mission & Vision (Two Balanced Columns) */}
      <Section tone="primary" spacing="normal">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card tone="elevated" className="border-[#D8C4A5]/30 flex flex-col justify-between">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
                Our Mission
              </p>
              <h2 className="mt-4 font-heading text-[1.5rem] sm:text-[1.875rem] font-semibold text-[#F7F1E8] leading-[1.2]">
                Elevate Digital Presence With Substance
              </h2>
              <p className="mt-4 text-base leading-[1.65] text-[#CFC2B2]">
                To equip growing businesses with cohesive brand identities, purposeful content,
                high-performing campaigns and reliable digital platforms that earn lasting customer
                trust.
              </p>
            </div>
          </Card>

          <Card tone="elevated" className="border-[#D8C4A5]/30 flex flex-col justify-between">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
                Our Vision
              </p>
              <h2 className="mt-4 font-heading text-[1.5rem] sm:text-[1.875rem] font-semibold text-[#F7F1E8] leading-[1.2]">
                Long-Term Creative &amp; Growth Partnerships
              </h2>
              <p className="mt-4 text-base leading-[1.65] text-[#CFC2B2]">
                To be the trusted digital growth partner businesses rely on—not for quick trends,
                but for steady, strategic brand building that compounds year after year.
              </p>
            </div>
          </Card>
        </div>
      </Section>

      {/* Working Philosophy (Structured Typographic Layout) */}
      <Section tone="secondary" spacing="normal">
        <SectionHeading
          eyebrow="Working Philosophy"
          title="Principles That Guide Every Engagement"
          className="mb-12"
        />

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {philosophyPillars.map((pillar) => (
            <li
              key={pillar.number}
              className="border-t border-[#D8C4A5]/25 pt-6 flex flex-col"
            >
              <span className="font-heading text-base font-semibold text-[#D8C4A5] tabular-nums">
                {pillar.number}
              </span>
              <h3 className="mt-3 font-heading text-[1.375rem] sm:text-[1.625rem] font-semibold text-[#F7F1E8] leading-snug">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-[1.65] text-[#CFC2B2] max-w-[54ch]">
                {pillar.description}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Why Businesses Choose Us (5-Point Partnership Checklist) */}
      <Section tone="primary" spacing="normal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Partnership"
              title="Why Businesses Choose Ravisha Studios"
            />
            <div className="mt-8">
              <Button to="/contact" variant="primary" size="md">
                Discuss Your Business Goals
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <ul className="lg:col-span-7 border-t border-[#F7F1E8]/12 divide-y divide-[#F7F1E8]/12">
            {reasonsToChoose.map((reason, index) => (
              <li
                key={reason}
                className="py-5 sm:py-6 flex items-baseline gap-4 sm:gap-6 text-base text-[#F7F1E8]"
              >
                <span className="font-heading text-sm font-semibold text-[#D8C4A5] tabular-nums shrink-0">
                  0{index + 1}
                </span>
                <span className="leading-[1.6]">{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
