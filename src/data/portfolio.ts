export type PortfolioCategory =
  | 'Social Media Creatives'
  | 'Content Production'
  | 'Branding'
  | 'Marketing Campaigns'
  | 'Website Development';

export const portfolioCategories: PortfolioCategory[] = [
  'Social Media Creatives',
  'Content Production',
  'Branding',
  'Marketing Campaigns',
  'Website Development',
];

export interface PortfolioProject {
  id: string;
  title: string;
  industry: string;
  category: PortfolioCategory;
  isConcept: boolean;
  shortDescription: string;
  servicesDelivered: string[];
  visualPalette: {
    bg: string;
    accent: string;
    label: string;
    headline: string;
    subline: string;
  };
  altText: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'aurelia-skincare-social',
    title: 'Aurelia Botanicals — Editorial Social Series',
    industry: 'Skincare & Wellness',
    category: 'Social Media Creatives',
    isConcept: true,
    shortDescription:
      'A modular 12-post Instagram carousel and story system crafted to educate buyers on active botanical ingredients with elevated minimalism.',
    servicesDelivered: ['Social Media Graphics', 'Visual Hierarchy', 'Caption Framework'],
    visualPalette: {
      bg: '#15254F',
      accent: '#D4AF65',
      label: '4:5 Editorial Carousel',
      headline: 'Botanical Clarity',
      subline: 'Ingredient-first storytelling for modern skincare',
    },
    altText: 'Concept social media creative layout for Aurelia Botanicals skincare brand',
  },
  {
    id: 'velour-roastery-content',
    title: 'Velour Roastery — Product & Reel Direction',
    industry: 'Specialty Coffee & Hospitality',
    category: 'Content Production',
    isConcept: true,
    shortDescription:
      'Creative direction and short-form video storyboard suite showcasing single-origin roast profiles, pouring rituals and packaging texture.',
    servicesDelivered: ['Creative Direction', 'Reels Storyboarding', 'Product Photography Spec'],
    visualPalette: {
      bg: '#132147',
      accent: '#D4AF65',
      label: '9:16 Short-Form Suite',
      headline: 'Single Origin Craft',
      subline: 'Tactile product reels and studio framing',
    },
    altText: 'Concept content production storyboard preview for Velour Roastery',
  },
  {
    id: 'kestrel-advisory-brand',
    title: 'Kestrel Advisory — Brand Identity & Guidelines',
    industry: 'Boutique Financial Consulting',
    category: 'Branding',
    isConcept: true,
    shortDescription:
      'Complete brand positioning, serif-driven wordmark system, colour architecture and executive presentation standards for an independent advisory practice.',
    servicesDelivered: ['Brand Positioning', 'Brand Identity', 'Brand Guidelines'],
    visualPalette: {
      bg: '#101B3D',
      accent: '#D4AF65',
      label: 'Identity & Guidelines',
      headline: 'KESTREL ADVISORY',
      subline: 'Precision typography and restrained authority',
    },
    altText: 'Concept brand identity and guidelines showcase for Kestrel Advisory',
  },
  {
    id: 'meridian-interiors-campaign',
    title: 'Meridian Living — Lead Generation Funnel',
    industry: 'Luxury Interior Design',
    category: 'Marketing Campaigns',
    isConcept: true,
    shortDescription:
      'Full-funnel Meta and Google Search acquisition concept designed to qualify residential architecture consultations and filter low-intent traffic.',
    servicesDelivered: ['Meta Advertising', 'Google Search Structure', 'Lead Qualification'],
    visualPalette: {
      bg: '#172957',
      accent: '#D4AF65',
      label: 'Acquisition Funnel',
      headline: 'Consultations at Scale',
      subline: 'High-intent ad hooks paired with qualification forms',
    },
    altText: 'Concept paid marketing campaign funnel preview for Meridian Living',
  },
  {
    id: 'solis-architecture-web',
    title: 'Solis Studio — Portfolio & Enquiry Platform',
    industry: 'Architecture & Spatial Design',
    category: 'Website Development',
    isConcept: true,
    shortDescription:
      'Responsive multi-page web platform balancing generous editorial whitespace, structured project case studies and frictionless consultation requests.',
    servicesDelivered: ['Website Architecture', 'Responsive UI Build', 'Technical SEO'],
    visualPalette: {
      bg: '#14234B',
      accent: '#D4AF65',
      label: 'Responsive Web Platform',
      headline: 'Spaces Shaped With Intent',
      subline: 'Editorial web architecture built for fast mobile browsing',
    },
    altText: 'Concept website development layout for Solis Studio architecture practice',
  },
  {
    id: 'nordic-atelier-social',
    title: 'atelier.n — Seasonal Launch Campaign',
    industry: 'Contemporary Apparel',
    category: 'Social Media Creatives',
    isConcept: true,
    shortDescription:
      'Cohesive launch countdown graphics, lookbook story frames and collection announcement templates engineered for rapid seasonal rollouts.',
    servicesDelivered: ['Launch Visuals', 'Story Templates', 'Content Calendar'],
    visualPalette: {
      bg: '#162754',
      accent: '#D4AF65',
      label: 'Seasonal Launch Kit',
      headline: 'Autumn Capsule Edit',
      subline: 'Cohesive grid and story system for collection drops',
    },
    altText: 'Concept seasonal social media launch kit for contemporary apparel',
  },
];
