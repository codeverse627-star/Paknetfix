export type DiscoveryTopic =
  | 'Web Development'
  | 'SEO & Visibility'
  | 'AI Automation'
  | 'Custom Software / SaaS'
  | 'Consulting';

export interface SubCapability {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface MainServicePillar {
  id: 'web-development' | 'seo' | 'ai-automation';
  index: string;
  shortTitle: string;
  title: string;
  tagline: string;
  summary: string;
  outcome: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  topic: DiscoveryTopic;
  subCapabilities: SubCapability[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ClientReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  service: string;
  highlight: string;
  quote: string;
}

export const BRAND_ASSETS = {
  logo: '/assets/paknetfix/paknetfix_logo_nov_7101ab68.jpeg',
  systemsHero: '/assets/paknetfix/image_526bbb48.png',
  visibilityWeb: '/assets/paknetfix/image_09e33b02.png',
  leadsFollowup: '/assets/paknetfix/image_9cf4dfdc.png',
  manualAutomation: '/assets/paknetfix/image_9c340bf0.png',
  customerExperience: '/assets/paknetfix/image_49525361.png',
  contentQuestions: '/assets/paknetfix/image_9f45c16f.png',
  leadershipVisibility: '/assets/paknetfix/image_dbe41716.png',
};

export const CONTACT_INFO = {
  brandName: 'PaKNetFiX',
  tagline: 'Build Systems, Not Spikes.',
  founder: 'Munawar Naimat',
  location: 'Karachi, Sindh · Remote Worldwide',
  founded: '2024',
  teamSize: '2–10 Core Specialists',
  pricing: 'Tailored to Scope',
  phoneDisplay: '+92 333 3677021',
  whatsappUrl: 'https://wa.me/923333677021',
  linkedinUrl: 'https://www.linkedin.com/company/paknetfix',
};

export const MAIN_SERVICES: MainServicePillar[] = [
  {
    id: 'web-development',
    index: '01',
    shortTitle: 'Web Development',
    title: 'Web Development & Digital Platforms',
    tagline: 'Credible websites & custom software built to convert.',
    summary:
      'High-clarity business websites, custom web apps, and SaaS platforms engineered for speed, trust, and measurable enquiries.',
    outcome: 'Turns visitors into structured, qualified business enquiries.',
    highlights: [
      'Business Websites & WordPress',
      'Custom Software & SaaS Builds',
      'Conversion Rate Optimization (CRO)',
    ],
    image: BRAND_ASSETS.visibilityWeb,
    imageAlt: 'PaKNetFiX Web Development — turning search visibility into qualified enquiries',
    secondaryImage: BRAND_ASSETS.systemsHero,
    secondaryAlt: 'From Services to Systems — connecting website, SEO, and automation',
    topic: 'Web Development',
    subCapabilities: [
      {
        index: '01.1',
        title: 'Web & WordPress Development',
        summary:
          'Fast, responsive corporate websites and landing pages structured around buyer clarity and effortless content updates.',
        deliverables: ['Responsive UI', 'WordPress architecture', 'Enquiry capture'],
      },
      {
        index: '01.2',
        title: 'Custom Software & SaaS Development',
        summary:
          'Tailored client portals, multi-tenant SaaS products, and API integrations designed around your exact operations.',
        deliverables: ['Web applications', 'Multi-tenant SaaS', 'API integrations'],
      },
      {
        index: '01.3',
        title: 'Website Maintenance & CRO',
        summary:
          'Ongoing technical reliability, speed tuning, and conversion audits to extract more leads from existing traffic.',
        deliverables: ['Conversion audits', 'Security & uptime', 'Landing optimization'],
      },
      {
        index: '01.4',
        title: 'IT & Digital Architecture Consulting',
        summary:
          'Executive technical scoping to eliminate fragmented tools and define a maintainable build roadmap before spending.',
        deliverables: ['Systems audit', 'Tech stack roadmap', 'Delivery oversight'],
      },
    ],
  },
  {
    id: 'seo',
    index: '02',
    shortTitle: 'SEO & Growth',
    title: 'Search Engine Optimization (SEO)',
    tagline: 'Compounding search visibility, not temporary spikes.',
    summary:
      'Technical SEO, local search architecture, and buyer-intent content systems that help ideal customers discover and choose you.',
    outcome: 'Builds durable organic demand that lowers acquisition cost over time.',
    highlights: [
      'Technical & Local SEO Foundations',
      'Buyer-Intent Content Strategy',
      'Search-to-Conversion Alignment',
    ],
    image: BRAND_ASSETS.contentQuestions,
    imageAlt: 'PaKNetFiX SEO — answering buyer questions to build trust before the first call',
    secondaryImage: BRAND_ASSETS.visibilityWeb,
    secondaryAlt: 'Google search visibility aligned with conversion website structure',
    topic: 'SEO & Visibility',
    subCapabilities: [
      {
        index: '02.1',
        title: 'Technical & Local SEO',
        summary:
          'Clean site architecture, crawlability, schema structure, and local search optimization for commercial-intent queries.',
        deliverables: ['Technical audits', 'Local search signals', 'Site hierarchy'],
      },
      {
        index: '02.2',
        title: 'Content Strategy & Content Marketing',
        summary:
          'Editorial systems that answer real sales objections and pricing questions—supporting both rankings and sales calls.',
        deliverables: ['Pillar service pages', 'Buyer-question content', 'On-page frameworks'],
      },
      {
        index: '02.3',
        title: 'Digital Marketing & Demand Generation',
        summary:
          'Aligned acquisition campaigns connected directly to high-converting landing pages and measurable CRM attribution.',
        deliverables: ['Demand capture', 'Funnel alignment', 'Performance tracking'],
      },
      {
        index: '02.4',
        title: 'Growth Strategy Consulting',
        summary:
          'Structured quarterly execution frameworks aligning marketing cadence with commercial revenue targets.',
        deliverables: ['Channel prioritization', 'Execution cadence', 'KPI governance'],
      },
    ],
  },
  {
    id: 'ai-automation',
    index: '03',
    shortTitle: 'AI Automation',
    title: 'AI & Workflow Automation',
    tagline: 'Eliminate manual bottlenecks & dropped leads.',
    summary:
      'CRM pipelines, automated follow-ups, AI workflow agents, and voice assistants that keep every enquiry and task moving seamlessly.',
    outcome: 'Saves team hours daily while delivering instant, consistent customer responses.',
    highlights: [
      'CRM & Lead Pipeline Automation',
      'AI Workflow & Triage Agents',
      'AI Calling & Support Systems',
    ],
    image: BRAND_ASSETS.leadsFollowup,
    imageAlt: 'PaKNetFiX Automation — visit to enquiry, structured follow-up, and closed customer',
    secondaryImage: BRAND_ASSETS.manualAutomation,
    secondaryAlt: 'Automating repetitive tasks so teams focus on growth',
    topic: 'AI Automation',
    subCapabilities: [
      {
        index: '03.1',
        title: 'CRM Implementation & Lead Management',
        summary:
          'Structured pipelines ensuring every website form, WhatsApp message, and inbound call is logged and followed up on time.',
        deliverables: ['Pipeline setup', 'Automated routing', 'Follow-up sequences'],
      },
      {
        index: '03.2',
        title: 'AI Workflow Automation',
        summary:
          'Practical AI-assisted lead qualification, intake summarization, and cross-app routing embedded safely into operations.',
        deliverables: ['Enquiry triage', 'Document workflows', 'Human-in-loop QA'],
      },
      {
        index: '03.3',
        title: 'AI Calling Agents',
        summary:
          'Responsive voice agents for initial enquiry qualification, appointment booking, and consistent 24/7 customer support.',
        deliverables: ['Qualification flows', 'Calendar & CRM sync', 'Consistent responses'],
      },
      {
        index: '03.4',
        title: 'Business Process & Workflow Automation',
        summary:
          'Connecting disconnected spreadsheets, billing, and notifications so your team stops chasing manual status updates.',
        deliverables: ['Cross-tool sync', 'Automated reporting', 'Zero manual re-entry'],
      },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Business Discovery & Problem Mapping',
    description:
      'Pinpointing real bottlenecks in visibility, lead capture, and operations before proposing any technology.',
  },
  {
    step: '02',
    title: 'Defined Scope & Handover Plan',
    description:
      'Locking deliverables, timelines, ownership, and support terms clearly before technical work begins.',
  },
  {
    step: '03',
    title: 'Specialist-Led Execution',
    description:
      'Vetted engineering, SEO, and automation specialists build under Munawar Naimat’s direct oversight.',
  },
  {
    step: '04',
    title: 'Sustainable Handover & Growth',
    description:
      'Practical, maintainable systems your team can operate confidently for long-term ROI.',
  },
];

export const VERIFIED_REVIEWS: ClientReview[] = [
  {
    id: 'akbar-ali',
    author: 'Akbar Ali',
    role: 'OWNER | E-Commerce',
    rating: 5.0,
    date: 'Feb 15, 2026',
    service: 'Search Engine Optimization',
    highlight: 'Execution consistency and disciplined, long-term growth support',
    quote:
      'Munawar helped bring clarity and structure to our digital growth efforts. His SEO approach focused on sustainable visibility, workflow organization, and measurable improvements rather than quick fixes. The engagement strengthened execution consistency and aligned marketing efforts with business objectives. Communication was professional and structured throughout. I would recommend him to businesses seeking disciplined, long-term growth support.',
  },
  {
    id: 'sajid-nawaz-bhutta',
    author: 'Sajid Nawaz Bhutta',
    role: 'Head of Marketing at Hakimsons Impex Pvt Ltd',
    rating: 5.0,
    date: 'Feb 13, 2026',
    service: 'Search Engine Optimization',
    highlight: 'Systems-oriented approach aligning SEO with business outcomes',
    quote:
      'Working with PakNetFix was a structured and clarity-driven experience. Rather than focusing only on traffic, the engagement focused on strengthening search foundations, workflow clarity, and conversion structure. What I appreciated most was the systems-oriented approach, building execution frameworks, improving communication cadence, and aligning SEO efforts with business outcomes. PakNetFix brings discipline and structure to digital growth initiatives.',
  },
  {
    id: 'sajjad-ahmed',
    author: 'Sajjad Ahmed',
    role: 'GIS Consultant | Digital Transformation',
    rating: 5.0,
    date: 'Dec 16, 2025',
    service: 'Search Engine Optimization',
    highlight: 'Treats visibility as part of a larger digital system',
    quote:
      'Munawar’s approach to SEO goes beyond keywords and rankings. He treats visibility as part of a larger digital system, aligning structure, content, and strategy for long-term impact. His ability to simplify complex concepts into clear, actionable steps stands out. Calm, precise, and methodical in communication, he focuses on building sustainable systems rather than short-term fixes.',
  },
  {
    id: 'capt-maqsood-akram',
    author: 'Capt. Maqsood Akram',
    role: 'Master Mariner, Oil and Chemical Tankers',
    rating: 5.0,
    date: 'Dec 15, 2025',
    service: 'Search Engine Optimization',
    highlight: 'Focused on credibility, discipline, and long-term trust',
    quote:
      'I engaged with Munawar Naimat’s services with a focus on professional clarity and how technical expertise is structured for online visibility. His approach to SEO is disciplined and methodical, focused on credibility and long-term trust rather than short-term tactics. Communication is calm, clear, and precise. As someone involved in maritime operations and professional training, I value clarity and discipline, which are clearly reflected in his work.',
  },
  {
    id: 'marina-vasileva',
    author: 'Marina Vasileva',
    role: 'Junior SEO Specialist | AI & Content Optimization',
    rating: 5.0,
    date: 'Dec 11, 2025',
    service: 'Search Engine Optimization',
    highlight: 'Clear, structured on-page audit workflow without overload',
    quote:
      'Munawar explains even complex SEO topics in a simple, clear way without overload or unnecessary theory. His structured approach helped me build a much clearer and more workable on-page audit workflow. I genuinely appreciate his attention to detail, calm communication style, and ability to bring clarity where it’s easy to get lost.',
  },
];

export const DISCOVERY_TOPICS: DiscoveryTopic[] = [
  'Web Development',
  'SEO & Visibility',
  'AI Automation',
  'Custom Software / SaaS',
  'Consulting',
];
