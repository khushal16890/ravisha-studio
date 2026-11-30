import { ArrowRight, Compass, Layers, Target, ShieldCheck } from 'lucide-react';
import { SEO } from '../components/ui/SEO';
import { Section, SectionHeading } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const philosophyPillars = [
  {
    icon: Compass,
    title: 'Strategy Before Aesthetics',
    description:
      'Design and content only perform when anchored to clear business positioning. We define who you are speaking to and why it matters before producing a single asset.',
  },
  {
    icon: Layers,
    title: 'Cohesion Across Touchpoints',
    description:
      'Your social feed, paid advertisements, brand guidelines and website should reinforce one another. Fragmented visuals dilute trust; unified execution compounds it.',
  },
  {
    icon: Target,
    title: 'Commercial Relevance',
    description:
      'Every creative decision is evaluated against business outcomes—qualified leads, clearer brand perception and stronger conversion paths.',
  },
  {
    icon: ShieldCheck,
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
        <div className="max-w-3xl animate-fade-up">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D8C4A5]">
            <span className="h-px w-5 bg-[#D8C4A5]" aria-hidden="true" />
            About Ravisha Studios
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F7F1E8] leading-[1.15]">
            Creative Thinking. Strategic Execution. Meaningful Growth.
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#CFC2B2]">
            Ravisha Studios is a creative and digital growth agency built to help modern
            businesses present themselves with clarity, consistency and authority online.
          </p>
        </div>
      </Section>

      {/* Introduction & Why Started */}
      <Section tone="secondary" spacing="normal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow="Our Story"
              title="Why Ravisha Studios Was Started"
            />
            <p className="text-base leading-relaxed text-[#CFC2B2]">
              Many ambitious businesses know they need a stronger digital presence, yet end up
              managing disconnected vendors—one person for graphics, another for ads, and a third
              for their website. The result is often mixed messaging, inconsistent visuals and slow
              progress.
            </p>
            <p className="text-base leading-relaxed text-[#CFC2B2]">
              Ravisha Studios was established to bridge that gap: bringing brand management,
              content creation, social media, performance marketing and website development into one
              focused studio where every piece serves the same growth objective.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow="Our Approach"
              title="How We Approach Branding & Marketing"
            />
            <p className="text-base leading-relaxed text-[#CFC2B2]">
              We believe digital branding and performance marketing are not separate worlds. Strong
              brand identity lowers acquisition costs because prospects trust what they see; smart
              marketing ensures that brand reaches the right decision-makers.
            </p>
            <p className="text-base leading-relaxed text-[#CFC2B2]">
              From refining how your brand sounds to structuring high-converting landing pages and
              ad funnels, our approach balances editorial taste with disciplined execution.
            </p>
          </div>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section tone="primary" spacing="normal">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card tone="elevated" className="border-[#D8C4A5]/30">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
              Our Mission
            </p>
            <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-semibold text-[#F7F1E8]">
              Elevate Digital Presence With Substance
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CFC2B2]">
              To equip growing businesses with cohesive brand identities, purposeful content,
              high-performing campaigns and reliable digital platforms that earn lasting customer
              trust.
            </p>
          </Card>

          <Card tone="elevated" className="border-[#D8C4A5]/30">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
              Our Vision
            </p>
            <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-semibold text-[#F7F1E8]">
              Long-Term Creative &amp; Growth Partnerships
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CFC2B2]">
              To be the trusted digital growth partner businesses rely on—not for quick trends,
              but for steady, strategic brand building that compounds year after year.
            </p>
          </Card>
        </div>
      </Section>

      {/* Working Philosophy */}
      <Section tone="secondary" spacing="normal">
        <SectionHeading
          eyebrow="Working Philosophy"
          title="Principles That Guide Every Engagement"
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {philosophyPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card key={pillar.title}>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-[0.5rem] bg-[#2A1B17] border border-[#D8C4A5]/30">
                  <Icon className="h-5 w-5 text-[#D8C4A5]" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-[#F7F1E8]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#CFC2B2]">
                  {pillar.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Why Businesses Choose Us */}
      <Section tone="primary" spacing="normal">
        <div className="rounded-[1rem] bg-[#3D2C24] border border-[#D8C4A5]/25 p-7 sm:p-11">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Partnership"
                title="Why Businesses Choose Ravisha Studios"
              />
              <div className="mt-7">
                <Button to="/contact" variant="primary" size="md">
                  Discuss Your Business Goals
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul className="space-y-4">
                {reasonsToChoose.map((reason) => (
                  <li
                    key={reason}
                    className="flex items-start gap-3.5 rounded-[0.625rem] bg-[#2A1B17]/70 border border-[#F7F1E8]/10 px-4 py-3.5 text-sm sm:text-[15px] text-[#F7F1E8]"
                  >
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#D8C4A5]"
                      aria-hidden="true"
                    />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
