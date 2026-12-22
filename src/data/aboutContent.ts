export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
  active?: boolean;
}

export interface PillTag {
  label: string;
  bg: 'black' | 'charcoal' | 'white';
  rotate: number;
  offsetClass: string;
}

export interface StatementBubble {
  id: string;
  text: string;
  sublabel: string;
  tone: 'white' | 'lime' | 'charcoal';
  align: 'center' | 'right' | 'left';
  icon: 'anchor' | 'compass' | 'radio' | 'shield';
}

export interface CapabilityItem {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  summary: string;
  detail: string;
  tags: string[];
  accent: 'dark' | 'lime' | 'white' | 'charcoal';
  image?: string;
}

export interface FounderProfile {
  id: string;
  name: string;
  role: string;
  portrait: string;
  portraitAlt: string;
  bio: string;
  focusAreas: string[];
  quoteLabel: string;
}

export interface PillarCard {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  points: string[];
  ctaLabel: string;
  ctaHref: string;
  theme: 'white' | 'lime';
  featuredTag?: string;
}

export const BRAND = {
  name: 'SmartSeas AI',
  legalName: 'SmartSeas AI Technology Solutions Pvt Ltd',
  tagline: 'Turning scattered maritime knowledge into actionable intelligence.',
  logoUnit: '/assets/official/smartseas-logo-unit.png',
  email: 'contact@smartseas.ai',
  supportEmail: 'support@smartseas.ai',
  privacyEmail: 'privacy@smartseas.ai',
  poshEmail: 'posh@smartseas.ai',
  singaporePhone: '+65 62338209',
  indiaPhones: ['+91 89397 10575', '+91 9345462312'],
  singaporeAddress: '133 New Bridge Road, Chinatown Point #10-03, Singapore 059413',
  indiaAddress:
    '3/429, T V H Ouranya Bay, O.M.R, Kazhipattur, Padur, Kanchipuram – 603103, Tamil Nadu',
  supportHours: 'Mon–Fri, 9:00 AM–6:00 PM IST',
  demoUrl: 'https://www.smartseas.ai/request-a-demo',
  contactUrl: 'https://www.smartseas.ai/contact',
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: 'https://www.smartseas.ai/', external: true },
  { label: 'About', href: '#top', active: true },
  { label: 'Solutions', href: '#capabilities' },
  { label: 'Why SmartSeas', href: 'https://www.smartseas.ai/smartseas-ai-why-us', external: true },
  { label: 'Case Studies', href: 'https://www.smartseas.ai/case-studies', external: true },
  { label: 'Contact', href: 'https://www.smartseas.ai/contact', external: true },
];

export const HERO_CONTENT = {
  eyebrow: 'About SmartSeas AI',
  headlineLine1: 'Engineering a',
  headlineHighlight: 'smarter future',
  headlineLine3: 'for the maritime world.',
  supporting:
    'Bringing maritime expertise and artificial intelligence together to make ship operations safer, smarter, and more efficient.',
  primaryCta: { label: 'Discover Our Story', href: '#story' },
  secondaryCta: { label: 'Talk to Our Team', href: 'https://www.smartseas.ai/contact', external: true },
  socialProof: {
    stat: '70+ ships',
    note: 'Fleet-tested maritime AI platform supporting over 10,000 published users.*',
    disclaimer: '*Published on smartseas.ai; pending final client verification.',
    avatars: [
      { src: '/assets/official/sundeep.png', alt: 'Captain Sundeep Inkurthy, CEO & Co-founder' },
      { src: '/assets/official/sathish.jpg', alt: 'Sathish Natarajan, CTO & Co-founder' },
    ],
  },
};

export const STORY_PANEL = {
  eyebrow: 'Who We Are',
  heading: 'Where maritime expertise meets intelligent technology.',
  body: 'SmartSeas AI is building a more connected maritime ecosystem by making valuable vessel knowledge accessible, actionable, and easier to use. We combine deep industry understanding with modern artificial intelligence to support smarter technical decisions across vessels and shore teams.',
  image: '/assets/generated/bridge-engineer.jpg',
  imageAlt: 'Maritime engineer inspecting vessel console instrumentation in a ship engine control room',
  imageCaption: 'Built for engine rooms, bridges, and fleet offices.',
  challenge: {
    label: 'The Challenge',
    title: 'Maritime knowledge is everywhere.',
    subtitle: "Critical answers shouldn't be hard to find.",
    body: 'Technical manuals, defect records, historical incidents, emails, and operational expertise remain fragmented across disconnected vessels and systems—turning urgent troubleshooting into a search mission.',
  },
  approach: {
    label: 'Our Approach',
    title: 'Making fleet intelligence accessible.',
    pills: [
      { label: 'Maritime Expertise', bg: 'black', rotate: -8, offsetClass: 'top-2 left-2 md:left-4' },
      { label: 'AI Intelligence', bg: 'white', rotate: 6, offsetClass: 'top-1 right-4 md:right-8' },
      { label: 'Vessel Knowledge', bg: 'charcoal', rotate: -4, offsetClass: 'top-[68px] left-16 md:left-32' },
      { label: 'Predictive Insights', bg: 'black', rotate: 9, offsetClass: 'top-[76px] right-2 md:right-8' },
      { label: 'Technical Discovery', bg: 'white', rotate: -6, offsetClass: 'bottom-2 left-2 md:left-6' },
      { label: 'Ship-to-Shore Collaboration', bg: 'black', rotate: 3, offsetClass: 'bottom-2 right-4 md:right-14' },
    ] as PillTag[],
  },
};

export const PHILOSOPHY_SECTION = {
  heading: 'Built around the people who keep the world moving.',
  subtitle:
    'Maritime operations rely on hard-won experience, reliable technical information, and calm, fast decisions under pressure.',
  bubbles: [
    {
      id: 'b1',
      sublabel: 'Knowledge Continuity',
      text: 'Experience should never disappear with a crew change.',
      tone: 'white',
      align: 'center',
      icon: 'anchor',
    },
    {
      id: 'b2',
      sublabel: 'At-Sea Readiness',
      text: 'Critical knowledge should be accessible when it matters most.',
      tone: 'lime',
      align: 'right',
      icon: 'compass',
    },
    {
      id: 'b3',
      sublabel: 'Shared Context',
      text: 'Vessel and shore teams should work with the exact same evidence.',
      tone: 'charcoal',
      align: 'left',
      icon: 'radio',
    },
    {
      id: 'b4',
      sublabel: 'Human Judgment',
      text: 'Technology should support the people making operational decisions.',
      tone: 'white',
      align: 'right',
      icon: 'shield',
    },
  ] as StatementBubble[],
  mockupTitle: 'Vessel Context · Main Engine Control',
  mockupQuery: 'Pressure fluctuation observed during unmooring at 15–40 RPM.',
  mockupResponse:
    'Matching sister-vessel incident retrieved: inspect Pos 84 solenoid valve and cross-check OEM fuel-rack calibration section 4.2.',
  mockupMeta: 'Source-linked reference · Verified with onboard SMS',
};

export const MISSION_VISION = {
  eyebrow: 'Purpose & Direction',
  mission: {
    label: 'Our Mission',
    headlineParts: [
      { text: 'To transform maritime operations through ', highlight: false },
      { text: 'artificial intelligence,', highlight: true },
      { text: ' making vessels safer, smarter, and more efficient.', highlight: false },
    ],
    detail:
      'Every vessel carries years of hard-earned operational records. Our mission is to connect that technical knowledge into reliable, vessel-aware support that helps engineering teams diagnose faster and prevent recurring failures.',
  },
  vision: {
    label: 'Our Vision',
    headlineParts: [
      { text: 'To establish a new standard where ', highlight: false },
      { text: 'advanced technology and human expertise', highlight: true },
      { text: ' work together for a safer and more sustainable maritime industry.', highlight: false },
    ],
    detail:
      'AI does not replace the judgment of a Chief Engineer or Master Mariner. It gives them clearer evidence, faster retrieval, and fleet-wide context to guide every decision at sea and ashore.',
  },
  image: '/assets/generated/engine-room.jpg',
  imageAlt: 'Commercial ship main engine room machinery, turbocharger, and steel catwalks',
};

export const CAPABILITIES_SECTION = {
  eyebrow: 'What We Do',
  heading: 'Practical intelligence across every vessel workflow.',
  subtitle:
    'Four interconnected capabilities designed to turn manuals, historical defects, and operational signals into timely action.',
  items: [
    {
      id: 'troubleshooting',
      index: '01',
      eyebrow: 'Real-Time Support',
      title: 'AI-Powered Troubleshooting',
      summary:
        'Ship-specific answers grounded in relevant technical knowledge, installed equipment context, and linked OEM documentation.',
      detail:
        'Built for Chief Engineers and crew asking natural-language questions via text or multilingual voice—with clear source references engineers can verify before acting.',
      tags: ['Vessel-Specific Context', 'Source-Linked Manuals', 'Multilingual & Voice'],
      accent: 'lime',
    },
    {
      id: 'predictive',
      index: '02',
      eyebrow: 'Risk Visibility',
      title: 'Predictive Intelligence',
      summary:
        'Use historical defect patterns and operational analytics to surface emerging risks and support proactive maintenance.',
      detail:
        'Helps fleet technical teams identify recurring failures, compare sister vessels, and intervene before minor anomalies escalate into unplanned downtime.',
      tags: ['Pattern Recognition', 'Incident Prevention', 'Fleet Benchmarking'],
      accent: 'charcoal',
      image: '/assets/generated/engine-room.jpg',
    },
    {
      id: 'knowledge',
      index: '03',
      eyebrow: 'Consolidated Memory',
      title: 'Unified Maritime Knowledge',
      summary:
        'Connect scattered technical information across manuals, defect reports, correspondence, and past incident records.',
      detail:
        'Includes document parsing for scanned technical manuals (OCR) and structured knowledge retrieval so lessons stay accessible long after crew rotations.',
      tags: ['Manuals & OEM Docs', 'OCR Document Reading', 'Historical Defect Logs'],
      accent: 'white',
    },
    {
      id: 'collaboration',
      index: '04',
      eyebrow: 'Fleet Alignment',
      title: 'Ship-to-Shore Collaboration',
      summary:
        'Keep onboard engineering teams and shore-based superintendents aligned around shared evidence and defect history.',
      detail:
        'Structured defect reporting, offline-capable mobile access, and fleet-to-component drilldowns reduce back-and-forth delays between sea and shore.',
      tags: ['Shared Incident Context', 'Structured Reporting', 'Offline / Edge Support'],
      accent: 'dark',
    },
  ] as CapabilityItem[],
};

export const FOUNDERS_SECTION = {
  eyebrow: 'Leadership',
  heading: 'Maritime experience. Technology thinking. One shared vision.',
  subheading:
    'Combining deep sea-going domain leadership with enterprise software and AI architecture.',
  experienceNote: '40+ years combined Marine & Technology experience (published on smartseas.ai; pending final breakdown confirmation).',
  founders: [
    {
      id: 'sundeep',
      name: 'Captain Sundeep Inkurthy',
      role: 'CEO & Co-founder',
      portrait: '/assets/official/sundeep.png',
      portraitAlt: 'Official portrait of Captain Sundeep Inkurthy, CEO & Co-founder of SmartSeas AI',
      bio: 'A seasoned Master Mariner with extensive experience across the maritime industry. His published profile focuses on challenging traditional shipping workflows by integrating artificial intelligence, data-driven decision support, maritime sustainability, and decarbonization.',
      focusAreas: ['Master Mariner', 'Maritime Sustainability', 'Decarbonization', 'AI Strategy'],
      quoteLabel: 'Domain Leadership',
    },
    {
      id: 'sathish',
      name: 'Sathish Natarajan',
      role: 'CTO & Co-founder',
      portrait: '/assets/official/sathish.jpg',
      portraitAlt: 'Official portrait of Sathish Natarajan, CTO & Co-founder of SmartSeas AI',
      bio: 'An experienced technology leader with more than two decades in IT across software engineering, product management, and CTO leadership within multinational organizations. Specializes in applied AI, data optimization, and enterprise digital transformation.',
      focusAreas: ['20+ Yrs IT Leadership', 'Applied AI Systems', 'Data Optimization', 'Digital Transformation'],
      quoteLabel: 'Technical Architecture',
    },
  ] as FounderProfile[],
};

export const PILLARS_SECTION = {
  headingStart: 'Three principles',
  headingRest: 'behind everything we build.',
  subheading: 'Core standards shaping how SmartSeas AI designs maritime intelligence for real-world fleets.',
  pillars: [
    {
      id: 'maritime-first',
      index: '01',
      label: 'Design Standard',
      title: 'Maritime-First Thinking',
      description:
        'Designed around the practical realities of vessels, multinational crews, onboard equipment, and intermittent connectivity.',
      points: [
        'Configured for specific vessel equipment',
        'Engine-room ready text & voice interaction',
        'Built for real shipboard workflows',
      ],
      ctaLabel: 'Explore Capabilities',
      ctaHref: '#capabilities',
      theme: 'white',
    },
    {
      id: 'intelligence-context',
      index: '02',
      label: 'Core Differentiator',
      featuredTag: 'Core Principle',
      title: 'Intelligence With Context',
      description:
        'Connecting vessel documentation, defect logs, and sister-vessel history to surface relevant, traceable operational insights.',
      points: [
        'Source-linked manual & incident retrieval',
        'Cross-fleet defect pattern visibility',
        'Structured knowledge retention over time',
      ],
      ctaLabel: 'See How We Work',
      ctaHref: '#story',
      theme: 'lime',
    },
    {
      id: 'human-expertise',
      index: '03',
      label: 'Safety Philosophy',
      title: 'Human Expertise',
      description:
        'Supporting qualified maritime professionals with clearer evidence so engineers retain judgment and control over every action.',
      points: [
        'Decision support — never blind automation',
        'Clear verification against OEM procedures',
        'Aligns onboard crews and shore experts',
      ],
      ctaLabel: 'Meet Our Founders',
      ctaHref: '#leadership',
      theme: 'white',
    },
  ] as PillarCard[],
};

export const FINAL_CTA = {
  eyebrow: 'Move Forward',
  heading: 'The future of maritime intelligence starts with better knowledge.',
  body: 'From technical troubleshooting to fleet-wide intelligence, SmartSeas AI helps maritime teams move toward more connected, informed, and efficient operations.',
  ctaLabel: 'Schedule a Demo',
  ctaHref: 'https://www.smartseas.ai/request-a-demo',
  secondaryLabel: 'Contact Our Team',
  secondaryHref: 'https://www.smartseas.ai/contact',
  statsNote: [
    { value: '70+', label: 'Ships Published*' },
    { value: '10,000+', label: 'Users Published*' },
  ],
};

export const FOOTER_LINKS = {
  company: [
    { label: 'About Us', href: '#top' },
    { label: 'Why SmartSeas', href: 'https://www.smartseas.ai/smartseas-ai-why-us', external: true },
    { label: 'Case Studies', href: 'https://www.smartseas.ai/case-studies', external: true },
    { label: 'Blog & Insights', href: 'https://www.smartseas.ai/blog', external: true },
    { label: 'Contact', href: 'https://www.smartseas.ai/contact', external: true },
  ],
  product: [
    { label: 'Features', href: 'https://www.smartseas.ai/features', external: true },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Pricing', href: 'https://www.smartseas.ai/pricing', external: true },
    { label: 'Request a Demo', href: 'https://www.smartseas.ai/request-a-demo', external: true },
    { label: 'App Support', href: 'https://www.smartseas.ai/support', external: true },
  ],
  legal: [
    { label: 'Privacy Policy', href: 'https://www.smartseas.ai/privacy-policy', external: true },
    { label: 'POSH Policy', href: 'https://www.smartseas.ai/posh-policy', external: true },
  ],
};
