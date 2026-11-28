export type ServiceSlug =
  | 'content-creation'
  | 'digital-marketing'
  | 'brand-management'
  | 'social-media-management'
  | 'website-development';

export interface ServiceOffering {
  title: string;
  description: string;
}

export interface ServiceVisualExample {
  title: string;
  format: string;
  caption: string;
  previewType: 'grid' | 'campaign' | 'brand-system' | 'calendar' | 'web-layout';
}

export interface ServiceItem {
  slug: ServiceSlug;
  name: string;
  tagline: string;
  shortDescription: string;
  iconName: 'Camera' | 'TrendingUp' | 'Compass' | 'Share2' | 'Globe';
  whatItMeans: string;
  businessValue: string;
  offerings: ServiceOffering[];
  problemsSolved: string[];
  approachSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  visualExamples: ServiceVisualExample[];
  ctaHeadline: string;
  ctaText: string;
}

export const servicesData: ServiceItem[] = [
  {
    slug: 'content-creation',
    name: 'Content Creation',
    tagline: 'Visual storytelling built to capture attention and earn trust.',
    shortDescription:
      'Social graphics, short-form reels, product visuals and creative direction tailored to communicate your brand clearly.',
    iconName: 'Camera',
    whatItMeans:
      'Content creation is more than posting attractive visuals—it is translating your product value, expertise and brand personality into assets that stop the scroll and move buyers closer to an enquiry.',
    businessValue:
      'Consistent, high-craft content builds immediate credibility before a prospect ever speaks with your sales team, lowering resistance and improving conversion across every channel.',
    offerings: [
      {
        title: 'Social Media Graphics',
        description:
          'Structured carousels, editorial posts and campaign visuals designed for clarity on mobile screens.',
      },
      {
        title: 'Reels & Short-Form Videos',
        description:
          'Hook-driven vertical video concepts, editing and pacing structured for retention and shareability.',
      },
      {
        title: 'Product Photography',
        description:
          'Clean studio-style and lifestyle compositions that showcase texture, detail and real-world use.',
      },
      {
        title: 'Promotional Content',
        description:
          'Launch creatives, seasonal offer assets and conversion-focused ad visuals aligned to sales objectives.',
      },
      {
        title: 'Creative Direction',
        description:
          'Moodboards, shot lists, visual tone and styling frameworks so every asset looks unmistakably yours.',
      },
    ],
    problemsSolved: [
      'Inconsistent visual quality that makes an established business look amateur online.',
      'Low engagement on feeds caused by generic templates without a clear message.',
      'Ad fatigue from running the same promotional creative without fresh angles.',
      'Difficulty explaining complex or premium products in a quick mobile format.',
    ],
    approachSteps: [
      {
        step: '01',
        title: 'Audience & Angle Mapping',
        detail:
          'We identify what your customers hesitate over and build visual hooks that address those questions directly.',
      },
      {
        step: '02',
        title: 'Creative Direction & Scripting',
        detail:
          'Before production begins, we lock in typography, framing, pacing and call-to-action structure.',
      },
      {
        step: '03',
        title: 'Production & Refinement',
        detail:
          'We design, edit and format deliverables for each platform ratio so nothing feels cropped or rushed.',
      },
    ],
    visualExamples: [
      {
        title: 'Editorial Carousel System',
        format: '4:5 Social Graphic Series',
        caption: 'Concept layout pairing strong serif headlines with structured product proof.',
        previewType: 'grid',
      },
      {
        title: 'Product Launch Reel Storyboard',
        format: '9:16 Short-Form Video',
        caption: '3-second visual hook, benefit breakdown and direct enquiry prompt.',
        previewType: 'campaign',
      },
    ],
    ctaHeadline: 'Need content that elevates how your brand looks and sells?',
    ctaText:
      'Tell us about your products or upcoming campaign and we will outline the right content mix.',
  },
  {
    slug: 'digital-marketing',
    name: 'Digital Marketing',
    tagline: 'Targeted paid acquisition engineered for measurable enquiries and ROI.',
    shortDescription:
      'Performance-driven Meta and Google ad campaigns focused on qualified leads, clear attribution and steady optimisation.',
    iconName: 'TrendingUp',
    whatItMeans:
      'Digital marketing connects your offer with people actively searching for solutions or matching your ideal customer profile—turning ad spend into predictable pipeline rather than vanity clicks.',
    businessValue:
      'Instead of guessing which channels work, you gain structured campaign testing, clear cost-per-lead visibility and continuous refinement based on real conversion data.',
    offerings: [
      {
        title: 'Meta Advertising',
        description:
          'Full-funnel Instagram and Facebook campaigns combining audience segmentation with high-intent creative.',
      },
      {
        title: 'Google Advertising',
        description:
          'Search and performance campaigns capturing prospects at the exact moment they look for your service.',
      },
      {
        title: 'Paid Campaigns',
        description:
          'Structured launch, awareness and retargeting campaigns tailored to your sales cycle.',
      },
      {
        title: 'Lead Generation',
        description:
          'Friction-balanced lead forms and landing page funnels built to filter for serious enquiries.',
      },
      {
        title: 'Campaign Optimisation',
        description:
          'Ongoing bid adjustments, creative rotation and audience pruning to improve return over time.',
      },
    ],
    problemsSolved: [
      'Wasted ad budget spent on broad, unqualified audiences that never convert.',
      'Rising cost-per-lead due to stale ad creative or weak landing page alignment.',
      'Boosted posts that bring likes and comments but zero meaningful business enquiries.',
      'Lack of clear reporting linking ad performance to actual business outcomes.',
    ],
    approachSteps: [
      {
        step: '01',
        title: 'Offer & Funnel Audit',
        detail:
          'We verify tracking, landing experience and message-market fit before putting budget behind ads.',
      },
      {
        step: '02',
        title: 'Structured Campaign Launch',
        detail:
          'We test clear audience hypotheses and multiple creative hooks under controlled budgets.',
      },
      {
        step: '03',
        title: 'Weekly Optimisation & Scaling',
        detail:
          'Underperforming ad sets are paused quickly while budget shifts toward winning combinations.',
      },
    ],
    visualExamples: [
      {
        title: 'Full-Funnel Acquisition Blueprint',
        format: 'Meta + Search Architecture',
        caption: 'Concept campaign structure separating cold discovery from high-intent retargeting.',
        previewType: 'campaign',
      },
      {
        title: 'Conversion Landing Alignment',
        format: 'Ad-to-Page Continuity',
        caption: 'Matching ad promise directly with landing page proof and lead capture.',
        previewType: 'web-layout',
      },
    ],
    ctaHeadline: 'Ready to turn ad spend into qualified business enquiries?',
    ctaText:
      'Share your growth goals and target market to receive a focused paid acquisition recommendation.',
  },
  {
    slug: 'brand-management',
    name: 'Brand Management',
    tagline: 'Cohesive positioning and visual discipline that make your business memorable.',
    shortDescription:
      'Brand identity, positioning, communication tone and practical guidelines that keep every touchpoint unified.',
    iconName: 'Compass',
    whatItMeans:
      'Brand management defines how your business is perceived, remembered and trusted. It aligns your visual identity, tone of voice and market positioning so customers immediately understand why you are the right choice.',
    businessValue:
      'Strong brand positioning lets you compete on value and trust rather than price—making every marketing campaign and sales conversation easier to win.',
    offerings: [
      {
        title: 'Brand Identity',
        description:
          'Typography, colour systems, wordmarks and visual motifs crafted for timeless recognition.',
      },
      {
        title: 'Brand Positioning',
        description:
          'Clear articulation of who you serve, what differentiates you and why prospects should care.',
      },
      {
        title: 'Brand Communication',
        description:
          'Messaging pillars and tone-of-voice rules for websites, pitch decks and social captions.',
      },
      {
        title: 'Visual Consistency',
        description:
          'Auditing and unifying digital touchpoints so your website, ads and social feeds feel cohesive.',
      },
      {
        title: 'Brand Guidelines',
        description:
          'Clear, usable documentation your internal team and partners can follow without guesswork.',
      },
    ],
    problemsSolved: [
      'A fragmented brand image where your website, Instagram and proposals look like different companies.',
      'Generic messaging that sounds identical to every competitor in your category.',
      'Difficulty commanding premium pricing because the brand presentation feels dated.',
      'Teams recreating assets from scratch without shared standards.',
    ],
    approachSteps: [
      {
        step: '01',
        title: 'Brand & Competitor Discovery',
        detail:
          'We examine your market landscape, audience expectations and existing brand perception.',
      },
      {
        step: '02',
        title: 'Positioning & Identity Architecture',
        detail:
          'We establish your core narrative, visual hierarchy, palette and typographic direction.',
      },
      {
        step: '03',
        title: 'Guidelines & Rollout Support',
        detail:
          'Everything is packaged into practical brand guidelines ready for daily execution.',
      },
    ],
    visualExamples: [
      {
        title: 'Editorial Identity System',
        format: 'Palette, Type & Grid Spec',
        caption: 'Concept brand sheet demonstrating restrained hierarchy and high-contrast legibility.',
        previewType: 'brand-system',
      },
      {
        title: 'Messaging & Voice Matrix',
        format: 'Communication Framework',
        caption: 'Structured value propositions tailored to decision-makers across channels.',
        previewType: 'grid',
      },
    ],
    ctaHeadline: 'Want a brand presence that commands trust at first glance?',
    ctaText:
      'Let us review your current brand touchpoints and map a sharper, more cohesive identity.',
  },
  {
    slug: 'social-media-management',
    name: 'Social Media Management',
    tagline: 'Consistent, strategic publishing that builds authority and community.',
    shortDescription:
      'End-to-end account management, editorial calendars, publishing, community engagement and clear performance reporting.',
    iconName: 'Share2',
    whatItMeans:
      'Social media management keeps your brand active, relevant and responsive every week—combining thoughtful planning with disciplined execution so your channels stay consistent without consuming your internal team’s hours.',
    businessValue:
      'An active, well-managed social presence acts as living proof of your business momentum, nurturing prospects who research you before reaching out.',
    offerings: [
      {
        title: 'Account Management',
        description:
          'Profile optimisation, bio positioning, highlight organisation and ongoing channel stewardship.',
      },
      {
        title: 'Content Calendars',
        description:
          'Monthly strategic planning balancing educational, brand-building and conversion-focused posts.',
      },
      {
        title: 'Publishing',
        description:
          'Consistent scheduling, caption copywriting, hashtag structure and format optimisation.',
      },
      {
        title: 'Community Engagement',
        description:
          'Thoughtful comment replies and proactive engagement that keep conversations genuine.',
      },
      {
        title: 'Performance Reports',
        description:
          'Monthly reviews tracking reach, saves, profile visits and link clicks with actionable next steps.',
      },
    ],
    problemsSolved: [
      'Sporadic posting streaks followed by weeks of silence when business gets busy.',
      'Captions and visuals published without a monthly strategic objective.',
      'Missed enquiries or unanswered comments on active social profiles.',
      'Zero visibility into which content themes actually drive profile visits and leads.',
    ],
    approachSteps: [
      {
        step: '01',
        title: 'Channel Audit & Pillars',
        detail:
          'We define 3 to 4 content pillars aligned with your business priorities and audience interests.',
      },
      {
        step: '02',
        title: 'Monthly Calendar & Approval',
        detail:
          'You review a structured monthly plan of visuals and copy ahead of time with zero last-minute scrambling.',
      },
      {
        step: '03',
        title: 'Execution & Monthly Review',
        detail:
          'We publish consistently, monitor conversations and refine next month’s mix using real metrics.',
      },
    ],
    visualExamples: [
      {
        title: 'Monthly Editorial Cadence',
        format: '4-Pillar Content Calendar',
        caption: 'Concept publishing schedule balancing authority, proof, culture and offers.',
        previewType: 'calendar',
      },
      {
        title: 'Profile Conversion Architecture',
        format: 'Bio & Highlight System',
        caption: 'Structuring profile bio, pinned posts and links for visitor-to-lead clarity.',
        previewType: 'grid',
      },
    ],
    ctaHeadline: 'Ready for a consistent social presence without the daily stress?',
    ctaText:
      'Discuss your channels with us and we will propose a practical monthly management rhythm.',
  },
  {
    slug: 'website-development',
    name: 'Website Development',
    tagline: 'Fast, responsive websites designed to convert visitors into customers.',
    shortDescription:
      'Custom business websites, conversion landing pages, portfolios, e-commerce builds and dependable ongoing maintenance.',
    iconName: 'Globe',
    whatItMeans:
      'Your website is your central digital asset—the place where brand impression, service clarity and lead generation meet. We design and engineer responsive websites that load quickly, communicate clearly and guide visitors to act.',
    businessValue:
      'A well-structured website elevates perceived brand value and improves the conversion rate of every marketing campaign, referral and search visit pointing to it.',
    offerings: [
      {
        title: 'Business Websites',
        description:
          'Multi-page company sites structured around clear positioning, services and lead capture.',
      },
      {
        title: 'Landing Pages',
        description:
          'Focused campaign pages engineered to match ad messaging and drive high enquiry conversion.',
      },
      {
        title: 'Portfolio Websites',
        description:
          'Editorial showcases tailored for studios, consultants and creative professionals.',
      },
      {
        title: 'E-Commerce Websites',
        description:
          'Clean online storefronts focused on product presentation, intuitive navigation and checkout flow.',
      },
      {
        title: 'Website Maintenance',
        description:
          'Ongoing performance checks, content updates, backups and technical upkeep after launch.',
      },
    ],
    problemsSolved: [
      'Slow, cluttered websites that lose mobile visitors before the page finishes loading.',
      'Unclear page hierarchy where prospects cannot tell what you offer within five seconds.',
      'Poor responsiveness on tablets and phones that breaks layouts and forms.',
      'Websites built without technical SEO structure, clean metadata or reliable enquiry tracking.',
    ],
    approachSteps: [
      {
        step: '01',
        title: 'Information Architecture',
        detail:
          'We map user journeys, page hierarchy and conversion paths before writing a line of code.',
      },
      {
        step: '02',
        title: 'Design & Responsive Build',
        detail:
          'Clean typography, accessible contrast and modular components crafted for desktop and mobile.',
      },
      {
        step: '03',
        title: 'QA, SEO & Launch',
        detail:
          'We test forms, metadata, load performance and cross-device layouts prior to going live.',
      },
    ],
    visualExamples: [
      {
        title: 'Conversion-First Service Architecture',
        format: 'Responsive Web Interface',
        caption: 'Concept layout pairing editorial typography with structured enquiry pathways.',
        previewType: 'web-layout',
      },
      {
        title: 'E-Commerce Product Showcase',
        format: 'Desktop & Mobile Storefront',
        caption: 'Clean hierarchy emphasizing product detail, trust cues and effortless navigation.',
        previewType: 'grid',
      },
    ],
    ctaHeadline: 'Looking to launch or rebuild your business website?',
    ctaText:
      'Share what your current site is missing or what you are building from scratch—we will map the right scope.',
  },
];

export function getServiceBySlug(slug?: string): ServiceItem | undefined {
  return servicesData.find((service) => service.slug === slug);
}
