export type ServiceCategory =
  | 'All Capabilities'
  | 'Web & Software'
  | 'SEO & Growth'
  | 'AI & Automation'
  | 'Consulting';

export interface CoreSolution {
  index: string;
  title: string;
  summary: string;
  outcome: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  focusArea: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceCategory, 'All Capabilities'>;
  description: string;
  deliverables: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  governanceNote: string;
}

export interface ClientReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  service: string;
  quote: string;
  highlight: string;
}

export interface FrameworkVisual {
  id: string;
  index: string;
  label: string;
  headline: string;
  caption: string;
  image: string;
}

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/paknetfix_logo_nov_7101ab68.jpeg',
  systemsHero: '/assets/aistudio/image_526bbb48.png',
  visibilityWeb: '/assets/aistudio/image_09e33b02.png',
  leadsFollowup: '/assets/aistudio/image_9cf4dfdc.png',
  manualAutomation: '/assets/aistudio/image_9c340bf0.png',
  customerExperience: '/assets/aistudio/image_49525361.png',
  contentQuestions: '/assets/aistudio/image_9f45c16f.png',
  leadershipVisibility: '/assets/aistudio/image_dbe41716.png',
};

export const CONTACT_INFO = {
  brandName: 'PaKNetFiX',
  tagline: 'Build Systems, Not Spikes.',
  founder: 'Munawar Naimat',
  location: 'Karachi, Sindh, Pakistan',
  availability: 'Serving clients remotely worldwide',
  founded: '2024',
  teamSize: '2–10 Core Specialists · 9 Associated Members',
  pricing: 'Tailored to Scope (Contact for Pricing)',
  phoneDisplay: '+92 333 3677021',
  whatsappUrl: 'https://wa.me/923333677021',
  linkedinUrl: 'https://www.linkedin.com/company/paknetfix',
};

export const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    title: 'Clarity',
    detail: 'Structured scope, plain language, and measurable commercial priorities before writing a line of code.',
  },
  {
    index: '02',
    title: 'Connected Execution',
    detail: 'Websites, search visibility, CRM pipelines, and automations engineered as one continuous customer journey.',
  },
  {
    index: '03',
    title: 'Sustainable Growth',
    detail: 'Durable digital foundations built for compounding enquiries rather than temporary traffic spikes.',
  },
  {
    index: '04',
    title: 'Specialist-Led Delivery',
    detail: 'Direct governance by Munawar Naimat paired with vetted domain specialists for technical implementation.',
  },
];

export const CORE_SOLUTIONS: CoreSolution[] = [
  {
    index: '01',
    title: 'Websites & Digital Solutions',
    summary:
      'Business websites, landing pages, and targeted website improvements that help customers immediately understand your services, build confidence, and get in touch.',
    outcome: 'Turns passive search visitors into structured, qualified enquiries.',
    deliverables: [
      'Conversion-focused architecture',
      'WordPress & custom web builds',
      'Speed, clarity & trust structuring',
    ],
    image: BRAND_ASSETS.visibilityWeb,
    imageAlt: 'PaKNetFiX framework showing how search visibility connects to a credible website and customer enquiry',
    focusArea: 'Website & Digital Solutions',
  },
  {
    index: '02',
    title: 'Online Visibility & Customer Acquisition',
    summary:
      'Search engine optimization, local search visibility, content strategy, and demand generation that help relevant customers discover and choose your business consistently.',
    outcome: 'Replaces erratic campaign bursts with steady, high-intent discovery.',
    deliverables: [
      'Technical & local SEO systems',
      'Buyer-question content architecture',
      'Search-to-conversion alignment',
    ],
    image: BRAND_ASSETS.contentQuestions,
    imageAlt: 'PaKNetFiX framework illustrating content answering buyer questions to build trust and demand',
    focusArea: 'SEO & Customer Acquisition',
  },
  {
    index: '03',
    title: 'Business Automation & Connected Systems',
    summary:
      'Custom software, CRM and lead-management workflows, system integrations, and AI-assisted automation for enquiry capture, follow-ups, and repetitive administrative tasks.',
    outcome: 'Eliminates dropped leads and manual operational bottlenecks.',
    deliverables: [
      'CRM & lead pipeline automation',
      'AI workflow & calling agents',
      'Custom SaaS & operational tools',
    ],
    image: BRAND_ASSETS.leadsFollowup,
    imageAlt: 'PaKNetFiX framework illustrating progression from visit to enquiry, follow-up, and customer',
    focusArea: 'AI & Workflow Automation',
  },
];

export const SYSTEM_FRAMEWORK_VISUALS: FrameworkVisual[] = [
  {
    id: 'services-to-systems',
    index: '01',
    label: 'Core Architecture',
    headline: 'From Services to Systems',
    caption: 'Connecting SEO, Website, and Automation into one unified revenue and operations engine.',
    image: BRAND_ASSETS.systemsHero,
  },
  {
    id: 'found-on-google',
    index: '02',
    label: 'Visibility & Conversion',
    headline: 'Getting Found on Google Is Only Half the Job',
    caption: 'Search visibility brings visitors; a clear, credible website helps turn them into enquiries.',
    image: BRAND_ASSETS.visibilityWeb,
  },
  {
    id: 'leads-followup',
    index: '03',
    label: 'Pipeline Continuity',
    headline: 'Growth Doesn’t Stop at Leads',
    caption: 'Visit, enquiry, structured follow-up, and closed customer—every stage connected without leaks.',
    image: BRAND_ASSETS.leadsFollowup,
  },
  {
    id: 'manual-tasks',
    index: '04',
    label: 'Operational Leverage',
    headline: 'Manual Tasks Cost More Than Time',
    caption: 'Automate repetitive coordination and administrative workflows so your team focuses on what grows.',
    image: BRAND_ASSETS.manualAutomation,
  },
  {
    id: 'customer-experience',
    index: '05',
    label: 'AI & Support Systems',
    headline: 'Consistent Customer Experience Every Time',
    caption: 'Structured response systems and AI assistance delivering clear answers regardless of who picks up.',
    image: BRAND_ASSETS.customerExperience,
  },
  {
    id: 'content-questions',
    index: '06',
    label: 'Demand Content',
    headline: 'Answer the Questions Your Sales Team Keeps Hearing',
    caption: 'Turn real customer objections and pricing questions into content that builds trust before the first call.',
    image: BRAND_ASSETS.contentQuestions,
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'All Capabilities',
  'Web & Software',
  'SEO & Growth',
  'AI & Automation',
  'Consulting',
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'web-wordpress',
    index: '01',
    title: 'Web & WordPress Development',
    category: 'Web & Software',
    description:
      'High-clarity business websites, landing pages, and clean WordPress architectures built for speed, credibility, and effortless team updates.',
    deliverables: ['Responsive architecture', 'WordPress engineering', 'Enquiry capture flows'],
  },
  {
    id: 'custom-software',
    index: '02',
    title: 'Custom Software Development',
    category: 'Web & Software',
    description:
      'Tailored internal tools, client portals, and API integrations designed around your real operational workflows instead of forcing generic templates.',
    deliverables: ['Web applications', 'API & system bridges', 'Role-based portals'],
  },
  {
    id: 'saas-development',
    index: '03',
    title: 'SaaS Development',
    category: 'Web & Software',
    description:
      'End-to-end product architecture for multi-tenant SaaS platforms—from MVP scoping and data modeling to clean user onboarding.',
    deliverables: ['Product architecture', 'Multi-tenant systems', 'Billing & onboarding'],
  },
  {
    id: 'maintenance-cro',
    index: '04',
    title: 'Website Maintenance & CRO',
    category: 'Web & Software',
    description:
      'Ongoing security, technical health, and conversion rate optimization to turn existing website traffic into measurable enquiry volume.',
    deliverables: ['Conversion audits', 'Landing page iteration', 'Reliability & updates'],
  },
  {
    id: 'seo',
    index: '05',
    title: 'Search Engine Optimization (SEO)',
    category: 'SEO & Growth',
    description:
      'Disciplined technical SEO, local search optimization, and site-structure alignment designed for compounding, long-term organic visibility.',
    deliverables: ['Technical & Local SEO', 'On-page systems', 'Search intent mapping'],
  },
  {
    id: 'digital-marketing',
    index: '06',
    title: 'Digital Marketing & Demand Generation',
    category: 'SEO & Growth',
    description:
      'Connected acquisition campaigns aligned directly with landing page messaging and CRM tracking so every lead source is accountable.',
    deliverables: ['Acquisition strategy', 'Funnel alignment', 'Attribution clarity'],
  },
  {
    id: 'content-strategy',
    index: '07',
    title: 'Content Strategy & Content Marketing',
    category: 'SEO & Growth',
    description:
      'Authority-building editorial systems that answer buyer questions, address sales objections, and support both organic rankings and sales calls.',
    deliverables: ['Editorial frameworks', 'Service & pillar pages', 'Buyer-education assets'],
  },
  {
    id: 'process-automation',
    index: '08',
    title: 'Business Process & Workflow Automation',
    category: 'AI & Automation',
    description:
      'Eliminating repetitive data entry, manual status chasing, and disconnected spreadsheets by linking your daily operational tools.',
    deliverables: ['Cross-app workflows', 'Automated notifications', 'Reporting pipelines'],
  },
  {
    id: 'crm-lead-management',
    index: '09',
    title: 'CRM Implementation & Lead Management',
    category: 'AI & Automation',
    description:
      'Structured CRM pipelines ensuring every website form, WhatsApp message, and inbound call is logged, assigned, and followed up on time.',
    deliverables: ['Pipeline architecture', 'Automated follow-ups', 'Lead routing rules'],
  },
  {
    id: 'ai-workflow',
    index: '10',
    title: 'AI Workflow Automation',
    category: 'AI & Automation',
    description:
      'Practical AI-assisted classification, intake summarization, and document/enquiry routing embedded safely into existing business operations.',
    deliverables: ['Enquiry triage', 'Knowledge workflows', 'Human-in-the-loop QA'],
  },
  {
    id: 'ai-calling-agents',
    index: '11',
    title: 'AI Calling Agents',
    category: 'AI & Automation',
    description:
      'Consistent, responsive voice agents for initial enquiry qualification, appointment confirmation, and after-hours customer assistance.',
    deliverables: ['Qualification scripts', 'Calendar & CRM sync', 'Consistent call handling'],
  },
  {
    id: 'consulting',
    index: '12',
    title: 'Business, IT & Marketing Consulting',
    category: 'Consulting',
    description:
      'Executive advisory to diagnose fragmented tools, align leadership visibility, and establish a realistic roadmap before committing build budgets.',
    deliverables: ['Systems audits', 'Commercial roadmaps', 'Vendor & scope oversight'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Business Discovery & Problem Mapping',
    description:
      'We identify real bottlenecks across visibility, lead capture, and daily operations before recommending any platform or technology.',
    governanceNote: 'Led directly by Munawar Naimat',
  },
  {
    step: '02',
    title: 'Defined Scope & Clear Handover Plan',
    description:
      'Before technical work starts, we lock deliverables, ownership boundaries, timeline milestones, handover documentation, and ongoing support.',
    governanceNote: 'Zero ambiguity on scope or budget',
  },
  {
    step: '03',
    title: 'Specialist Technical Execution',
    description:
      'Vetted engineering, SEO, and automation specialists execute within the agreed architecture under continuous delivery governance and QA.',
    governanceNote: 'Coordinated specialist network (2–10 core)',
  },
  {
    step: '04',
    title: 'Sustainable Handover & Growth',
    description:
      'We deliver practical, maintainable systems your team can operate confidently—designed for compounding ROI long after launch.',
    governanceNote: 'Built for maintainability & clarity',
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

export const DISCOVERY_TOPICS = [
  'Website & Digital Solutions',
  'SEO & Customer Acquisition',
  'AI & Workflow Automation',
  'Custom Software / SaaS',
  'Consulting',
] as const;

export type DiscoveryTopic = (typeof DISCOVERY_TOPICS)[number];
