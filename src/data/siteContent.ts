import { BRAND } from './aboutContent';

export interface RouteNavItem {
  label: string;
  to: string;
  matchPaths?: string[];
}

export const SITE_NAV: RouteNavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Why SmartSeas', to: '/why-smartseas' },
  { label: 'Case Studies', to: '/case-studies' },
  { label: 'Contact', to: '/contact', matchPaths: ['/contact', '/request-a-demo'] },
];

export const SITE_FOOTER = {
  company: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Why SmartSeas', to: '/why-smartseas' },
    { label: 'Case Studies', to: '/case-studies' },
    { label: 'Blog & Insights', to: '/blog' },
    { label: 'Contact', to: '/contact' },
  ],
  product: [
    { label: 'Solutions', to: '/solutions' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Request a Demo', to: '/request-a-demo' },
    { label: 'App Support', to: '/support' },
  ],
  legal: [
    { label: 'Privacy Policy', to: 'https://www.smartseas.ai/privacy-policy' },
    { label: 'POSH Policy', to: 'https://www.smartseas.ai/posh-policy' },
  ],
  brand: BRAND,
};

export const HOME_DATA = {
  hero: {
    eyebrow: 'Maritime AI & Fleet Intelligence',
    line1: 'The right answer',
    highlight: 'for the vessel',
    line3: 'you are operating.',
    supporting:
      'SmartSeas AI turns scattered vessel manuals, defect logs, and fleet experience into ship-specific, source-backed troubleshooting intelligence for crews and shore teams.',
    primaryCta: { label: 'Schedule a Demo', to: '/request-a-demo' },
    secondaryCta: { label: 'Explore Solutions', to: '/solutions' },
    stat: '70+ ships',
    statNote: 'Published fleet reach with over 10,000 users across technical operations.*',
  },
  beforeAfter: [
    {
      topic: 'Troubleshooting Speed',
      before: 'Delayed by fragmented silos across manuals, emails, defect reports, and phone calls.',
      after: 'A unified platform brings relevant incident records and manuals into one searchable workflow.',
    },
    {
      topic: 'Information Silos',
      before: 'Critical vessel context is trapped across disconnected onboard folders and shore systems.',
      after: 'Centralized retrieval connects documentation, alarms, and sister-vessel history in seconds.',
    },
    {
      topic: 'Crew Knowledge Loss',
      before: 'Hard-earned fixes and engineering experience leave with every crew change or handover.',
      after: 'Structured records preserve institutional fleet knowledge for the next watch and vessel.',
    },
    {
      topic: 'Incident Prevention',
      before: 'Limited visibility into recurring defects makes teams react only after failures escalate.',
      after: 'Historical analytics surface repeat patterns early so teams can plan proactive checks.',
    },
  ],
  workflow: [
    {
      step: '01',
      title: 'Connect',
      body: 'Bring approved manuals, technical records, defect reports, and relevant fleet systems into a structured knowledge layer.',
    },
    {
      step: '02',
      title: 'Ask',
      body: 'Crews or shore engineers ask a plain-language question via text or voice about an alarm, fault, or equipment behavior.',
    },
    {
      step: '03',
      title: 'Retrieve',
      body: 'SmartSeas identifies relevant vessel-specific manual references, similar defects, and sister-vessel corrective actions.',
    },
    {
      step: '04',
      title: 'Verify & Act',
      body: 'Qualified engineers review the cited evidence, apply professional judgment, and log outcomes for future fleet reuse.',
    },
  ],
  roles: [
    {
      role: 'Chief Engineers',
      pain: 'Time-critical faults at sea demand exact equipment context and prior fixes fast.',
      outcome: 'Natural-language troubleshooting, source-linked manuals, voice queries, and offline access.',
    },
    {
      role: 'Technical Superintendents',
      pain: 'Reviewing defects across vessels without seeing repeat patterns or sister-ship history.',
      outcome: 'Centralized defect intelligence, shared ship-to-shore evidence, and structured reporting.',
    },
    {
      role: 'Fleet Managers',
      pain: 'Recurring machinery failures erode vessel reliability, laycans, and technical budgets.',
      outcome: 'Fleet-to-component drilldowns, benchmarking, and concise management summaries.',
    },
    {
      role: 'Compliance & IT Teams',
      pain: 'Connecting PMS, ERP, and document stores while keeping audit trails organized.',
      outcome: 'Interoperability with existing workflows plus structured evidence aligned to SIRE 2.0 and PSC.',
    },
  ],
  faqs: [
    {
      q: 'What types of vessels and equipment does SmartSeas AI support?',
      a: 'Published coverage includes tankers, bulk carriers, container ships, and offshore vessels—spanning main engines, generators, ballast-water systems, cargo-handling equipment, and navigation electronics.',
    },
    {
      q: 'Does SmartSeas AI replace a Chief Engineer or onboard safety procedures?',
      a: 'No. The platform provides source-backed decision support and relevant references so qualified engineers retain full authority and verify every step against vessel equipment details and approved OEM procedures.',
    },
    {
      q: 'Can crews use SmartSeas AI when vessel connectivity is limited?',
      a: 'Yes. SmartSeas AI describes offline-capable mobile and on-vessel edge modes with scheduled sync when connectivity returns. Exact offline module scope should be confirmed during technical scoping.',
    },
    {
      q: 'How does SmartSeas connect to existing fleet software?',
      a: 'Public materials list workflows with email, Google Drive, SharePoint, WhatsApp, and marine ERPs such as MariApps and Lloyds CFM, plus standard PMS/ERP/OEM interoperability.',
    },
  ],
};

export const SOLUTIONS_DATA = {
  hero: {
    eyebrow: 'Platform & Capabilities',
    line1: 'Built for every',
    highlight: 'vessel workflow',
    line3: 'from sea to shore.',
    supporting:
      'One connected maritime intelligence layer spanning troubleshooting, equipment manuals, defect history, predictive insights, and compliance reporting.',
  },
  features: [
    {
      id: 'assistant',
      index: '01',
      title: 'Maritime AI Troubleshooting Assistant',
      description: 'Ask plain-language technical questions and retrieve vessel-specific troubleshooting guidance grounded in connected documentation and past incidents.',
      tags: ['Ship-Specific', 'Conversational'],
    },
    {
      id: 'manuals',
      index: '02',
      title: 'Equipment & Manual Retrieval',
      description: 'Quickly locate exact manual sections, procedures, and references for the specific equipment fitted on board—designed for engineer verification.',
      tags: ['OEM References', 'Source-Linked'],
    },
    {
      id: 'defects',
      index: '03',
      title: 'Historical Defect & Incident Intelligence',
      description: 'Search past defect records, repairs, and sister-vessel cases so crews reuse proven corrective actions instead of starting from scratch.',
      tags: ['Sister-Vessel Memory', 'Root Cause'],
    },
    {
      id: 'predictive',
      index: '04',
      title: 'Predictive Analytics & Risk Signals',
      description: 'Analyze recurring defects and operating records to spot deterioration patterns early and support proactive maintenance planning.',
      tags: ['Early Warning', 'Pattern Tracking'],
    },
    {
      id: 'voice',
      index: '05',
      title: 'Multilingual & Voice Interaction',
      description: 'Support multinational crews with text and voice queries across preferred languages, lowering friction in noisy engine rooms.',
      tags: ['Voice Ready', 'Multilingual'],
    },
    {
      id: 'ocr',
      index: '06',
      title: 'OCR & Scanned Document Reading',
      description: 'Extract searchable technical knowledge from scanned manuals, diagrams, and uploaded equipment images.',
      tags: ['OCR Parsing', 'Legacy Manuals'],
    },
    {
      id: 'offline',
      index: '07',
      title: 'Offline / Edge & Mobile Access',
      description: 'Access selected cached intelligence via mobile, tablet, or browser plugin during low-connectivity passages, syncing when back online.',
      tags: ['iOS / Android', 'Chrome Plugin'],
    },
    {
      id: 'compliance',
      index: '08',
      title: 'Compliance & Executive Reporting',
      description: 'Structure defect logs and inspection evidence aligned to IMO, PSC, and SIRE 2.0 workflows alongside concise management summaries.',
      tags: ['SIRE 2.0 / PSC', 'Executive Briefs'],
    },
  ],
  integrations: [
    { name: 'Email', category: 'Correspondence', note: 'Operational threads & technical context' },
    { name: 'Google Drive', category: 'Document Store', note: 'Shared vessel & fleet files' },
    { name: 'SharePoint', category: 'Document Store', note: 'Enterprise controlled documentation' },
    { name: 'WhatsApp', category: 'Messaging', note: 'Field communication capture' },
    { name: 'MariApps', category: 'Marine ERP', note: 'Listed marine ERP integration' },
    { name: 'Lloyds CFM', category: 'Fleet ERP', note: 'Listed fleet management connector' },
    { name: 'PMS / OEM Systems', category: 'Interoperability', note: 'Standard & custom integrations' },
  ],
  vesselTypes: ['Tankers', 'Bulk Carriers', 'Container Ships', 'Offshore Vessels', 'Cruise & Specialized Tonnage*'],
  equipmentGroups: ['Main Engines & Turbochargers', 'Auxiliary Generators', 'Steering Gear Systems', 'Ballast-Water Treatment', 'Cargo Handling', 'Navigation Electronics'],
};

export const WHY_DATA = {
  hero: {
    eyebrow: 'Why SmartSeas AI',
    line1: 'Why fleets choose',
    highlight: 'SmartSeas over',
    line3: 'generic AI tools.',
    supporting:
      'General-purpose chatbots lack vessel configuration, OEM context, and fleet defect history. SmartSeas is engineered specifically for maritime reliability.',
  },
  comparison: [
    {
      dimension: 'Vessel & Equipment Context',
      generic: 'Generic textbook answers unaware of your installed make, model, or configuration.',
      smartseas: 'Configured around each ship’s specific equipment, manuals, and onboard records.',
    },
    {
      dimension: 'Source Traceability',
      generic: 'Plausible-sounding text without verifiable OEM manual citations or defect records.',
      smartseas: 'Retrieval-grounded responses linked to connected documents for engineer review.',
    },
    {
      dimension: 'Fleet & Sister-Vessel Memory',
      generic: 'Isolated prompts with no access to past technical defects across your fleet.',
      smartseas: 'Surfaces historical repairs and similar sister-vessel incidents for reusable learning.',
    },
    {
      dimension: 'Connectivity & Field Use',
      generic: 'Requires constant internet and desktop browser typing.',
      smartseas: 'Built with offline/edge sync concepts, mobile apps, and multilingual voice input.',
    },
    {
      dimension: 'Human Oversight',
      generic: 'No maritime review workflow or ship-to-shore collaboration.',
      smartseas: 'Designed for joint ship-shore verification with qualified engineers retaining final judgment.',
    },
  ],
  pipeline: [
    { step: '01', title: 'Connect Fleet Records', detail: 'Manuals, OEM terminology, defect logs, incident history, emails, and selected ERP/PMS feeds.' },
    { step: '02', title: 'Normalize Nomenclature', detail: 'In-house Genie engine standardizes equipment terminology across disparate manuals and logs.' },
    { step: '03', title: 'High-Recall Discovery', detail: 'Targeted search across connected vessel and fleet sources locates the closest relevant evidence.' },
    { step: '04', title: 'Grounded Guidance', detail: 'RAG composition structures step-by-step checks directly referencing retrieved documentation.' },
    { step: '05', title: 'Executive Summaries', detail: 'Concise briefs translate fleet-level technical signals into options for shore decision-makers.' },
    { step: '06', title: 'Expert Feedback Loop', detail: 'Maritime specialists refine knowledge quality while engineers verify actions against OEM procedures.' },
  ],
  trustCards: [
    {
      label: 'Data Protection',
      title: 'Encrypted Cloud & RBAC',
      body: 'Privacy documentation references AWS or equivalent encrypted cloud environments, encryption in transit and at rest, role-based access controls, audit logs, and monitoring.',
    },
    {
      label: 'Alignment Targets',
      title: 'Security Frameworks*',
      body: 'Public pages describe alignment with SOC 2, GDPR, and ISO/IEC 27001 practices. Exact certification scope and audit dates should be confirmed during enterprise procurement.',
    },
    {
      label: 'Published Scale',
      title: 'Built to Grow With Fleets',
      body: 'Why Us documentation references support up to 600 users and ≥10 TB of included technical data from day one—confirm entitlement terms per deployment tier.',
    },
  ],
};

export interface CaseStudy {
  id: string;
  tag: string;
  date: string;
  vesselContext: string;
  title: string;
  headlineMetric: string;
  headlineLabel: string;
  summary: string;
  observed: string;
  retrieved: string;
  action: string;
  outcome: string;
  prevention: string[];
  costRows: { item: string; without: string; withSs: string; saving: string }[];
  totalWithout: string;
  totalWith: string;
  totalSaving: string;
  annualizedNote: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'hand-steering',
    tag: 'Steering Gear · Pilotage',
    date: '31 October 2025',
    vesselContext: 'Vessel “ABC” · Near Port Thames',
    title: 'Hand Steering Seizure Avoidance',
    headlineMetric: '$87,387',
    headlineLabel: 'Published modeled saving per incident*',
    summary:
      'Stiff hand steering encountered during pilotage matched a sister-vessel incident from February 2023 involving a dry sleeve bearing, enabling targeted inspection and repair.',
    observed:
      'On 31 October 2025, the vessel reported unusually stiff hand steering during pilotage near Port Thames—creating immediate maneuvering, delay, and PSC risk.',
    retrieved:
      'SmartSeas surfaced a matching sister-vessel record from February 2023 documenting a dry sleeve bearing and related shaft-alignment checks.',
    action:
      'The engineering team inspected the shaft and bearing, cleaned the shaft, polished the bearing, replaced damaged fasteners, and verified full steering range.',
    outcome:
      'Smooth steering operation was restored using a targeted intervention guided by prior fleet experience rather than broad component replacement.',
    prevention: [
      'Schedule periodic lubrication and sleeve-bearing inspections.',
      'Add fastener integrity checks to steering gear maintenance routines.',
      'Archive post-repair inspection photos inside SmartSeas for fleet reuse.',
      'Include steering checks in pre-arrival and pilotage readiness reviews.',
    ],
    costRows: [
      { item: 'Downtime (2 days @ $35k/day)', without: '$70,000', withSs: '$17,500', saving: '$52,500' },
      { item: 'Dispensation / admin', without: '$2,000', withSs: '$0', saving: '$2,000' },
      { item: 'Extra tug assistance', without: '$8,000', withSs: '$0', saving: '$8,000' },
      { item: 'Repair method', without: '$15,300', withSs: '$300', saving: '$15,000' },
      { item: 'PSC / audit risk adjusted', without: '$10,150', withSs: '$263', saving: '$9,887' },
    ],
    totalWithout: '$105,450',
    totalWith: '$18,063',
    totalSaving: '$87,387',
    annualizedNote:
      'Annualized across 4 similar events/year in the published model: $349,548. Note: secondary KPI graphics on the live site show minor variance; validate assumptions with SmartSeas prior to commercial quoting.',
  },
  {
    id: 'engine-rpm',
    tag: 'Main Engine · Unmooring',
    date: '6 January 2026',
    vesselContext: 'Main Engine · Tramandai SBM, Brazil',
    title: 'Resolving Engine RPM Fluctuations',
    headlineMetric: '70 min',
    headlineLabel: 'Resolution after SmartSeas match (vs. 5.5 hrs initial)',
    summary:
      'After 5.5 hours of initial troubleshooting during unmooring, the shore superintendent matched a November 2024 sister-vessel record pointing to a leaking Pos 84 solenoid valve.',
    observed:
      'On 6 January 2026, main engine RPM fluctuated between 15 and 40 RPM during unmooring at Tramandai SBM, Brazil, threatening laycan schedule for Sao Luís.',
    retrieved:
      'The shore superintendent queried SmartSeas and retrieved a November 2024 sister-vessel case identifying a leaking Pos 84 solenoid valve.',
    action:
      'Crew inspected and replaced the Pos 84 solenoid valve, immediately stabilizing engine control and restoring remote operation.',
    outcome:
      'Remote operation was restored within 70 minutes of retrieving the sister-vessel record, allowing the vessel to proceed safely in time for its laycan.',
    prevention: [
      'Flag Pos 84 solenoid valves as a recurring fleet inspection item.',
      'Capture diagnostic symptoms and replacement photos for sister vessels.',
      'Standardize unmooring control-system anomaly escalation between ship and shore.',
      'Cross-link OEM pneumatic/fuel-rack manuals directly to defect logs.',
    ],
    costRows: [
      { item: 'Time-to-repair / delay', without: '$9,625', withSs: '$1,604', saving: '$8,021' },
      { item: 'Dispensation / admin', without: '$2,000', withSs: '$0', saving: '$2,000' },
      { item: 'Extra tug assistance', without: '$8,000', withSs: '$0', saving: '$8,000' },
      { item: 'Repair method', without: '$15,300', withSs: '$300', saving: '$15,000' },
      { item: 'PSC detention risk-adjusted', without: '$4,000', withSs: '$0', saving: '$4,000' },
      { item: 'Oil-major screening risk-adjusted', without: '$5,250', withSs: '$0', saving: '$5,250' },
      { item: 'External audit re-inspection risk', without: '$900', withSs: '$0', saving: '$900' },
    ],
    totalWithout: '$45,075',
    totalWith: '$1,904',
    totalSaving: '$43,171',
    annualizedNote:
      'Annualized across 4 similar events/year in the published model: $172,684. Cost assumptions and annual ROI figures should be re-validated per fleet charter profile.',
  },
];

export const PRICING_DATA = {
  tiers: [
    {
      id: 'essential',
      label: 'Small Teams & Single Vessels',
      name: 'Essential',
      users: 'Up to 5 users per ship',
      summary: 'Core ship-specific troubleshooting and manual access for individual vessels or focused pilot teams.',
      features: [
        'AI-powered marine troubleshooting assistant',
        'Equipment-specific manual retrieval',
        'Real-time technical guidance',
        'Basic predictive analytics insights',
        'Up to 100 GB data allowance',
        'Basic support tier',
      ],
      theme: 'white' as const,
      cta: 'Request Pricing',
    },
    {
      id: 'professional',
      label: 'Medium-Sized Fleets',
      name: 'Professional',
      featuredTag: 'Most Popular',
      users: 'Up to 25 users per ship',
      summary: 'Full ship-to-shore collaboration, predictive incident analytics, and monthly reporting across fleets.',
      features: [
        'Everything in Essential',
        'Predictive incident analytics',
        'Ship-to-shore collaboration tools',
        'Monthly fleet performance reports',
        'Unlimited data storage*',
        'Priority support tier',
      ],
      theme: 'lime' as const,
      cta: 'Schedule a Demo',
    },
    {
      id: 'enterprise',
      label: 'Large Fleets & Custom Needs',
      name: 'Enterprise',
      users: 'Unlimited users per ship',
      summary: 'Custom ERP/PMS integrations, fleet-wide executive analytics, and dedicated technical partnership.',
      features: [
        'Everything in Professional',
        'Fleet-wide analytics dashboard',
        'Custom system integrations (PMS/ERP)',
        'Dedicated account manager',
        '24/7 premium technical support',
        'Custom deployment & security review',
      ],
      theme: 'white' as const,
      cta: 'Contact Sales',
    },
  ],
  faqs: [
    {
      q: 'How is SmartSeas AI priced?',
      a: 'Published commercial terms are quote-based and scale with vessel count, selected AI modules, and integration scope. Contact our team for a tailored fleet proposal.',
    },
    {
      q: 'Are custom or legacy fleet system integrations included?',
      a: 'Standard fleet-management workflows are covered during onboarding; specialized legacy or custom integrations are scoped individually.',
    },
    {
      q: 'Do you offer a live demo before committing?',
      a: 'Yes. Every deployment begins with a tailored fleet demo covering your vessel types, troubleshooting workflows, and integration priorities.',
    },
  ],
};

export interface BlogArticle {
  date: string;
  title: string;
  category: string;
  excerpt: string;
  url: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    date: '17 Dec 2026',
    title: "When a Marine AI Assistant Gives a Technical Answer, How Does a Ship Engineer Know It's Right?",
    category: 'AI Trust',
    excerpt: 'Practical verification checks covering equipment fit, OEM references, evidence quality, and uncertainty before acting on AI guidance.',
    url: 'https://www.smartseas.ai/blog/marine-ai-assistant-verify-technical-answers',
  },
  {
    date: '11 Dec 2026',
    title: 'Can an Older Vessel Become More Reliable Without Replacing Every System?',
    category: 'Maintenance',
    excerpt: 'Using recurring defect records and structured maintenance history to support aging tonnage smarter.',
    url: 'https://www.smartseas.ai/blog/vessel-maintenance-software-older-ships',
  },
  {
    date: '4 Dec 2026',
    title: 'Before You Trust Maritime AI With Vessel Troubleshooting, Ask These Seven Questions',
    category: 'AI Trust',
    excerpt: 'A buyer evaluation checklist across source traceability, vessel context, security, offline mode, and human decision rights.',
    url: 'https://www.smartseas.ai/blog/maritime-ai-platform-evaluation-questions',
  },
  {
    date: '27 Nov 2026',
    title: "How to Reduce Carbon Emissions in Shipping: What NYK's Digital Strategy Teaches Fleet Teams",
    category: 'Decarbonization',
    excerpt: 'How operational efficiency and digital fleet practices complement alternative fuels and fleet renewal.',
    url: 'https://www.smartseas.ai/blog/reduce-carbon-emissions-shipping-ai',
  },
  {
    date: '23 Nov 2026',
    title: "What Happens to a Vessel's Troubleshooting Knowledge When an Experienced Engineer Signs Off?",
    category: 'Knowledge Retention',
    excerpt: 'Preserving tacit engineering fixes and context through structured vessel and sister-ship records.',
    url: 'https://www.smartseas.ai/blog/vessel-troubleshooting-knowledge-crew-change',
  },
  {
    date: '20 Nov 2026',
    title: 'Maritime AI Can Answer Technical Questions. But Can It Understand Your Ship?',
    category: 'AI Trust',
    excerpt: 'Why vessel-specific configuration and defect history separate practical maritime AI from generic chatbots.',
    url: 'https://www.smartseas.ai/blog/maritime-ai-vessel-specific-troubleshooting',
  },
  {
    date: '12 Nov 2026',
    title: 'Your Fleet Has Years of Technical Data. Why Is Every New Fault Still a Search Mission?',
    category: 'Fleet Data',
    excerpt: 'Breaking down silos across OEM manuals, defect logs, maintenance systems, and email threads.',
    url: 'https://www.smartseas.ai/blog/fleet-technical-data-ai-troubleshooting',
  },
  {
    date: '31 Oct 2026',
    title: 'Maritime Software Solutions: What Modern Fleet Teams Actually Need',
    category: 'Fleet Data',
    excerpt: 'Connected technical information and shared ship-shore workflows designed around real vessel operations.',
    url: 'https://www.smartseas.ai/blog/maritime-software-solutions',
  },
  {
    date: '22 Sep 2026',
    title: '7 Practical Ways to Reduce Vessel Downtime Across the Fleet',
    category: 'Maintenance',
    excerpt: 'Combining planned maintenance, structured defect reporting, and reusable sister-vessel intelligence.',
    url: 'https://www.smartseas.ai/blog/reduce-vessel-downtime-across-fleet',
  },
];
