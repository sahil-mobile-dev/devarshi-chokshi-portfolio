export interface CaseStudy {
  id: string;
  tag: string;
  year: string;
  title: string;
  subtitle: string;
  clientLabel: string;
  ndaNote: string;
  stack: string[];
  highlightForIOS?: boolean;
  context: string;
  role: string;
  challenge: string;
  solution: string;
  outcome: string;
  accent: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
}

export const PROFILE = {
  name: 'Devarshi Chokshi',
  monogram: 'DC',
  role: 'Mobile & Full-Stack Frontend Engineer',
  experienceYears: '6+ Years',
  linkedin: 'https://www.linkedin.com/in/devarshi-shah-27b262128',
  availability: 'Available for Freelance Web, Mobile & Engineering Projects',
  location: 'Remote · Worldwide'
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'health-insurance-mobile-web',
    tag: 'MOBILE + WEB · HEALTHCARE',
    year: 'TCS · Enterprise',
    title: 'Member Health Insurance Web & Mobile App',
    subtitle: 'Cross-platform mobile & web experience backed by Java microservices',
    clientLabel: 'US Healthcare & Insurance Enterprise (via TCS)',
    ndaNote: 'NDA-protected enterprise engagement — architecture & role summarized without proprietary metrics.',
    stack: ['React Native', 'React.js', 'TypeScript', 'Java Microservices', 'REST APIs', 'Jest'],
    highlightForIOS: true,
    context:
      'Policyholders needed reliable, accessible access to plan benefits, claims status, and digital ID cards across both iOS/Android mobile and desktop web.',
    role: 'Software Developer — built shared UI flows, mobile screens, and REST API integrations across React Native and React.js.',
    challenge:
      'Keeping business logic, validation, and API error states consistent between web and mobile while handling sensitive healthcare payloads.',
    solution:
      'Structured modular TypeScript components, integrated versioned Java microservice endpoints with clean loading/retry states, and added Jest & React Testing Library coverage.',
    outcome:
      'Delivered a unified, production-grade member experience across web and mobile with predictable API behavior and safer regression releases.',
    accent: '#C26A5A'
  },
  {
    id: 'healthcare-admin-portal',
    tag: 'ADMIN PLATFORM · HEALTHCARE',
    year: 'TCS · Enterprise',
    title: 'Enterprise Operations & Admin Console',
    subtitle: 'Internal workflow & configuration portal for high-volume healthcare operations',
    clientLabel: 'Healthcare Operations Team (via TCS)',
    ndaNote: 'NDA-protected internal tool — details kept high-level to respect client confidentiality.',
    stack: ['TypeScript', 'REST APIs', 'Role-Based UI', 'Jest', 'Datadog', 'GitLab CI'],
    context:
      'Operations teams needed a centralized admin interface to manage configurations, review records, and resolve member support escalations.',
    role: 'Software Developer — engineered core admin views, form validation, and API-driven data tables.',
    challenge:
      'Complex multi-step admin workflows and dense operational data risked slow UI interactions and user input errors.',
    solution:
      'Implemented clean state management, strict TypeScript contracts, defensive form validation, and Datadog-monitored error boundaries.',
    outcome:
      'Streamlined daily operational workflows with clear auditability, fewer UI regressions, and faster issue triage.',
    accent: '#8B5E72'
  },
  {
    id: 'national-taxation-portal',
    tag: 'GOVTECH · FINTECH',
    year: 'TCS · Public Sector',
    title: 'National Revenue & Taxation Platform',
    subtitle: 'Enterprise Angular portal integrated with Java microservices',
    clientLabel: 'National Taxation Initiative — East Africa (via TCS)',
    ndaNote: 'Confidential government engagement — presented at architectural level.',
    stack: ['Angular', 'TypeScript', 'Java Microservices', 'REST APIs', 'GitLab'],
    context:
      'A national revenue authority required a modernized web platform to digitize tax filing, assessments, and compliance workflows.',
    role: 'Software Developer — developed Angular feature modules and connected multi-step tax forms to Java microservice APIs.',
    challenge:
      'Handling intricate statutory rules, conditional form validations, and multi-endpoint submissions without breaking user flow.',
    solution:
      'Built reusable reactive Angular form blocks, clear validation feedback, and resilient REST API orchestration with Java backend teams.',
    outcome:
      'Enabled structured, reliable digital tax submissions at national scale with maintainable frontend architecture.',
    accent: '#5C7563'
  },
  {
    id: 'rapidbox-ecommerce',
    tag: 'E-COMMERCE · CONSUMER',
    year: 'Rapidbox',
    title: 'Rapidbox Direct-to-Consumer Storefront',
    subtitle: 'Responsive Angular e-commerce experience built for conversion',
    clientLabel: 'Rapidbox',
    ndaNote: 'Public consumer product — frontend architecture & UI engineering.',
    stack: ['Angular', 'TypeScript', 'REST APIs', 'Responsive UI', 'Git'],
    context:
      'Rapidbox needed a fast, mobile-friendly e-commerce storefront to showcase footwear & lifestyle catalogs and smooth out checkout.',
    role: 'Frontend Developer — built product discovery, filtering, cart, and responsive storefront components in Angular.',
    challenge:
      'Delivering snappy catalog browsing and friction-free mobile layouts across varied screen sizes and network speeds.',
    solution:
      'Crafted lightweight Angular views, optimized asset loading, and clean component reuse across product listing and cart flows.',
    outcome:
      'Shipped a polished, mobile-ready shopping experience that scaled cleanly as new product lines launched.',
    accent: '#B57B52'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'mobile-apps',
    code: '01',
    title: 'Mobile App Development',
    summary: 'Cross-platform React Native apps engineered for smooth iOS & Android UX, clean navigation, and reliable API sync.',
    deliverables: ['React Native (iOS & Android)', 'Responsive UI flows', 'API & auth integration'],
    idealFor: 'Teams launching or scaling a mobile product'
  },
  {
    id: 'web-apps',
    code: '02',
    title: 'Web App Engineering',
    summary: 'Scalable dashboards, customer portals, and SaaS interfaces built in React.js, Angular, and TypeScript.',
    deliverables: ['React.js & Angular SPAs', 'Design systems & responsive UI', 'State & form architecture'],
    idealFor: 'B2B SaaS, portals, and e-commerce teams'
  },
  {
    id: 'api-backend',
    code: '03',
    title: 'REST API & Microservice Integration',
    summary: 'End-to-end wiring between modern frontends and Java microservices with typed contracts and graceful error handling.',
    deliverables: ['Typed API clients', 'Auth & role-based flows', 'Java microservice alignment'],
    idealFor: 'Teams bridging mobile/web UIs with backend services'
  },
  {
    id: 'qa-maintenance',
    code: '04',
    title: 'Testing, Bug Fixing & Consultation',
    summary: 'Rapid stabilization, Jest + React Testing Library suites, Datadog observability, and AI-accelerated frontend audits.',
    deliverables: ['Jest & RTL test suites', 'Datadog issue triage', 'Frontend architecture review'],
    idealFor: 'Existing codebases needing speed & reliability'
  }
];

export const STACK_GROUPS = [
  {
    label: 'Mobile & Frontend',
    items: ['React Native (iOS/Android)', 'React.js', 'Angular', 'TypeScript']
  },
  {
    label: 'Backend & APIs',
    items: ['Java Microservices', 'REST API Integration', 'Node.js']
  },
  {
    label: 'Quality, Ops & AI',
    items: ['Jest', 'React Testing Library', 'Datadog', 'Git / GitLab', 'Claude Code']
  }
];
