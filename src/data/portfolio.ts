export interface Project {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  tagline: string;
  description: string;
  category: 'AI & HealthTech' | 'Security & Systems' | 'Full-Stack & B2B';
  programmingLanguage: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  stars?: number;
  highlight?: string;
  problem: string;
  built: string;
  features: string[];
  stackReason: string;
  role: string;
  // TODO: Add real measurable outcome/metrics per project when ready
  metricsNote?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: 'AI & Agents' | 'Hackathons' | 'Competitions & Events';
  badge: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const PROFILE = {
  name: 'Yash Patadiya',
  handle: '@yashpatadiya1724-cmyk',
  role: 'Full-Stack, AI & Security Developer',
  byline: 'Yash Patadiya - Full-Stack & AI Engineer, Founder of Mansitra',
  disambiguationBio:
    'Yash Patadiya is a full-stack and AI engineer from Gandhinagar, Gujarat, India, founder of Mansitra and web developer at Udaan Works.',
  headline: 'Full-stack, AI and security developer in Gujarat, India.',
  subheadline:
    'I build MVPs, AI products and security tools for startups in Python, TypeScript, and Rust.',
  location: 'Gandhinagar / Ahmedabad, Gujarat, India',
  email: 'yashpatadiya1724@gmail.com',
  phone: '+91 9662572826',
  github: 'https://github.com/yashpatadiya1724-cmyk',
  linkedin: 'https://www.linkedin.com/in/yash-patadiya-973161272',
  devto: 'https://dev.to/yash_patadiya_1724',
  website: 'https://www.mansitra.in/',
  youtube: 'https://youtube.com/@buildwithyaarlog.exe01',
  photo: '/yash-photo.webp',
  coinPhoto: '/yash-coin-photo.webp',
  mascot: '/mascot-logo.webp',
  // TODO: Update your exact freelance / full-time availability status here
  availability: 'Open to freelance MVP builds, AI integrations, and full-time engineering roles.',
  stats: [
    { label: 'Public Repositories', value: '59+' },
    { label: 'Security Tools Built', value: '20+' },
    { label: 'Production MVPs', value: '10+' },
    { label: 'Languages Spoken', value: 'EN / HI / GU' },
  ],
};

// TODO: Add real client or manager testimonials here (section renders only when non-empty)
export const TESTIMONIALS: Testimonial[] = [];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Web Developer',
    company: 'Udaan Works',
    period: 'Present',
    location: 'Remote / Gujarat, India',
    description:
      'Build and deploy full-stack MVPs for startup clients using React, Next.js, Node.js, Express, and FastAPI.',
    highlights: [
      'Work directly with founders to scope features and prioritize what ships first.',
      'Architect end-to-end APIs, databases, and responsive client interfaces.',
      'Ship rapid production iterations driven by real user feedback.',
    ],
  },
  {
    role: 'Founder & CEO',
    company: 'Mansitra',
    period: 'Present',
    location: 'Gandhinagar, India',
    description:
      'Started an AI HealthTech product studio building multilingual mental wellness tools for Indian students.',
    highlights: [
      'Own the complete lifecycle: system architecture, backend & frontend engineering, deployment, and updates.',
      'Built Mansitra AI as a 24/7 multilingual emotional companion with private mood tracking.',
      'Designed rate-limited, security-hardened APIs and cross-platform desktop/web experiences.',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Silver Oak University, Ahmedabad, India',
    period: '2025 – 2028 (Expected)',
    note: 'Focused on Full-Stack Engineering, AI Systems, and Cybersecurity.',
  },
  {
    degree: 'Higher Secondary (12th)',
    institution: 'Gujarat State Board',
    period: '2025',
    note: 'Completed higher secondary education prior to university.',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Languages & Core',
    items: ['Python', 'TypeScript', 'JavaScript', 'Rust', 'SQL', 'Dart', 'HTML5 / CSS3'],
  },
  {
    title: 'Frontend & Desktop',
    items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Electron', 'Recharts', 'D3.js'],
  },
  {
    title: 'Backend & Data',
    items: ['Node.js', 'Express', 'FastAPI', 'SQLAlchemy', 'REST APIs', 'Socket.io', 'PostgreSQL', 'MongoDB', 'Redis', 'Firebase'],
  },
  {
    title: 'Security & Systems',
    items: ['Phishing & URL Analysis', 'Port Scanning', 'Threat Visualization', 'Encryption & Vaults', 'API Security', 'FFmpeg Pipelines'],
  },
  {
    title: 'AI & Cloud Tooling',
    items: ['OpenAI API', 'Google Gemini API', 'Groq API', 'Docker', 'Railway', 'Vercel', 'Playwright', 'Pytest', 'Vitest'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'ciphernest',
    slug: 'ciphernest-v2',
    title: 'CipherNest v2',
    seoTitle: 'CipherNest v2 - Security Platform by Yash Patadiya',
    seoDescription:
      'CipherNest v2 by Yash Patadiya: mobile-ready cybersecurity platform with 20+ phishing, breach, encryption, and port-scanning tools plus AI scan explanations.',
    tagline: 'Mobile-Ready Cybersecurity Platform (20+ Tools)',
    description:
      'Cybersecurity suite with 20+ utilities for phishing/URL analysis, breach lookups, encryption, port scanning, a live threat map, encrypted vault, and AI scan explanations.',
    category: 'Security & Systems',
    programmingLanguage: ['JavaScript', 'React', 'Node.js'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Recharts', 'Socket.io', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Railway'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/ciphernest-v3-railway',
    stars: 5,
    highlight: 'Flagship Security',
    problem:
      'Everyday developers and students often rely on scattered single-purpose websites for URL safety checks, breach lookups, and basic encryption without unified explanations.',
    built:
      'I built a mobile-ready cybersecurity web platform combining 20+ defensive analysis utilities, a live threat map, an encrypted credential vault, and AI-assisted scan explanations.',
    features: [
      '20+ security tools covering phishing/URL checks, breach lookups, encryption, and port scanning',
      'Live threat visualization map powered by Recharts and Socket.io',
      'Encrypted credential storage backed by JWT authentication and MongoDB',
      'AI-generated plain-language explanations for scan results',
    ],
    stackReason:
      'React + Vite + Tailwind CSS deliver a fast mobile-first interface, while Node.js, Express, Socket.io, and MongoDB on Railway handle real-time updates and persistent vault storage.',
    role: 'Sole architect and full-stack developer responsible for UI, Express APIs, security tooling, and Railway deployment.',
  },
  {
    id: 'mansitra',
    slug: 'mansitra-ai',
    title: 'Mansitra AI',
    seoTitle: 'Mansitra AI - Mental Wellness App by Yash Patadiya',
    seoDescription:
      'Mansitra AI by Yash Patadiya: 24/7 multilingual AI mental wellness companion for Indian students with private mood tracking, self-care routines, and Electron app.',
    tagline: '24/7 Multilingual Mental Wellness Companion',
    description:
      'Multilingual AI emotional companion helping Indian students manage study stress and burnout with private mood tracking, self-care routines, and rate-limited APIs.',
    category: 'AI & HealthTech',
    programmingLanguage: ['JavaScript', 'Node.js'],
    stack: ['Electron', 'React', 'Node.js', 'Express', 'Groq SDK', 'Helmet', 'Docker'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/mansitra_APP',
    liveUrl: 'https://www.mansitra.in/',
    stars: 7,
    highlight: 'Live Product',
    problem:
      'Indian students facing exam pressure and placement anxiety often hesitate to seek help due to stigma, language barriers, and privacy concerns.',
    built:
      'I founded Mansitra and built a 24/7 multilingual AI emotional companion available on web and desktop, designed around anonymity, mood tracking, and guided self-care routines.',
    features: [
      '24/7 multilingual AI emotional support tuned for Indian student contexts',
      'Private mood tracking and daily self-care routines',
      'Desktop packaging with Electron and rate-limited Express APIs',
      'Security headers with Helmet and containerized deployment via Docker',
    ],
    stackReason:
      'Groq SDK enables low-latency multilingual conversational responses, while Electron, React, Node.js, and Docker allow consistent deployment across web and desktop.',
    role: 'Founder & CEO handling product direction, backend API security, AI prompt pipelines, and frontend/desktop builds.',
  },
  {
    id: 'mediq',
    slug: 'mediq-opd',
    title: 'MediQ OPD',
    seoTitle: 'MediQ OPD - Clinic Queue System by Yash Patadiya',
    seoDescription:
      'MediQ OPD by Yash Patadiya: HealthTech web app tracking outpatient queues, medical records, and 15-minute local pharmacy delivery using React, PostgreSQL & Redis.',
    tagline: 'Clinic, Queue & Hyperlocal Pharmacy System',
    description:
      'HealthTech platform tracking live outpatient (OPD) queues, managing medical records, and enabling 15-minute local pharmacy delivery to cut clinic wait times.',
    category: 'AI & HealthTech',
    programmingLanguage: ['JavaScript', 'SQL'],
    stack: ['React', 'Vite', 'PostgreSQL', 'Redis', 'Firebase', 'Docker', 'Playwright'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/OPD',
    stars: 5,
    highlight: 'SOCCA-12',
    problem:
      'Patients at local clinics frequently wait in crowded rooms without knowing their outpatient queue position or medicine availability nearby.',
    built:
      'I built MediQ OPD to connect clinic token queues, quick medical record search, appointment booking, and 15-minute hyperlocal pharmacy delivery in one web app.',
    features: [
      'Live outpatient (OPD) token queue tracking',
      'Appointment booking and fast medical record search',
      '15-minute hyperlocal pharmacy delivery workflow',
      'Automated end-to-end UI verification with Playwright',
    ],
    stackReason:
      'PostgreSQL stores structured clinic and patient records, Redis accelerates real-time queue state, Firebase handles auth/realtime sync, and Playwright verifies critical flows.',
    role: 'Full-stack developer implementing the React frontend, database/cache schema, and Playwright test coverage.',
  },
  {
    id: 'opsdesk',
    slug: 'opsdesk',
    title: 'OpsDesk',
    seoTitle: 'OpsDesk - B2B Travel Platform by Yash Patadiya',
    seoDescription:
      'OpsDesk by Yash Patadiya: deterministic B2B travel operations console with SLA routing, multi-tenant dispatching, Next.js 15, FastAPI, PostgreSQL & Gemini API.',
    tagline: 'Deterministic B2B Travel Operations Console',
    description:
      'B2B travel operations console for LCD-aware SLA routing and multi-tenant agency dispatching with Alembic migrations, auth, and full-stack test suites.',
    category: 'Full-Stack & B2B',
    programmingLanguage: ['TypeScript', 'Python', 'SQL'],
    stack: ['Next.js 15', 'React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Alembic', 'Gemini API', 'Docker', 'Vitest', 'Pytest'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/opsdesk',
    stars: 2,
    highlight: 'Full-Stack Tested',
    problem:
      'Multi-tenant B2B travel agencies struggle with inconsistent SLA routing, manual dispatching, and fragile schema changes across growing operational teams.',
    built:
      'I worked on a deterministic B2B travel operations console combining Next.js 15 on the frontend with FastAPI, SQLAlchemy, and Alembic migrations on the backend.',
    features: [
      'LCD-aware SLA routing and multi-tenant agency dispatching',
      'Versioned PostgreSQL schema migrations via Alembic',
      'Role-based authentication and Google Gemini API workflows',
      'Automated frontend (Vitest) and backend (Pytest) test suites',
    ],
    stackReason:
      'Next.js 15 + TypeScript provide a type-safe console, while FastAPI + SQLAlchemy + PostgreSQL + Alembic enforce deterministic API contracts and database integrity.',
    role: 'Full-stack engineer working across Next.js UI, FastAPI endpoints, Alembic migrations, and Vitest/Pytest suites.',
  },
  {
    id: 'handcheck',
    slug: 'handcheck',
    title: 'HandCheck',
    seoTitle: 'HandCheck - Rust Video QA CLI by Yash Patadiya',
    seoDescription:
      'HandCheck by Yash Patadiya: offline Rust CLI using FFmpeg to pre-check robot & LeRobot training videos for blur, freeze frames, exposure, FPS & duration.',
    tagline: 'Offline Rust CLI for Robot Training Video QA',
    description:
      'Offline Rust CLI pre-checking first-person robot & LeRobot training videos via FFmpeg for blur, freeze frames, exposure, FPS/resolution, and duration outliers.',
    category: 'Security & Systems',
    programmingLanguage: ['Rust'],
    stack: ['Rust', 'FFmpeg', 'CLI'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/handcheck',
    stars: 1,
    highlight: 'Systems / Rust',
    problem:
      'First-person robotics and LeRobot datasets waste training cycles when corrupted by blurry frames, frozen video segments, bad exposure, or mismatched FPS/resolutions.',
    built:
      'I built an offline Rust CLI that inspects training clips locally through FFmpeg and flags quality issues before datasets enter training pipelines.',
    features: [
      'Fully offline local execution with zero cloud upload required',
      'Automated blur, freeze-frame, and exposure checks via FFmpeg',
      'FPS, resolution consistency, and duration outlier detection',
      'Fast single-binary CLI workflow written in Rust',
    ],
    stackReason:
      'Rust provides memory safety and fast CLI execution, pairing directly with FFmpeg for deterministic local video frame inspection.',
    role: 'Creator and maintainer building the Rust CLI architecture and FFmpeg inspection pipeline.',
  },
  {
    id: 'dharohar-4d',
    slug: 'dharohar-4d',
    title: 'Dharohar 4D',
    seoTitle: 'Dharohar 4D - Heritage 3D AI by Yash Patadiya',
    seoDescription:
      'Dharohar 4D by Yash Patadiya: autonomous AI neural 3D digital twin and ancient epigraphy analysis engine for Indian cultural heritage (IIT Gandhinagar).',
    tagline: 'Neural 3D Digital Twin & Ancient Epigraphy Engine',
    description:
      'Autonomous AI neural 3D digital twin and ancient epigraphy analysis engine for Indian cultural heritage, built for IIT Gandhinagar / Blithchron.',
    category: 'AI & HealthTech',
    programmingLanguage: ['TypeScript'],
    stack: ['TypeScript', 'AI Pipelines', '3D Web'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/dharohar-4d',
    stars: 3,
    highlight: 'IIT Gandhinagar',
    problem:
      'Historic monuments and ancient inscriptions deteriorate over time and remain difficult for researchers and the public to explore interactively.',
    built:
      'I built Dharohar 4D, an AI-assisted 3D digital twin and ancient epigraphy exploration engine created for IIT Gandhinagar / Blithchron.',
    features: [
      'Interactive 3D digital twin presentation on the web',
      'AI-powered ancient epigraphy analysis workflow',
      'TypeScript-based modular frontend architecture',
    ],
    stackReason:
      'TypeScript keeps complex 3D scene state and AI analysis payloads predictable and maintainable in the browser.',
    role: 'Developer architecting the TypeScript web interface and AI heritage pipeline.',
  },
  {
    id: 'vidpulse',
    slug: 'vidpulse-ai',
    title: 'VidPulse AI',
    seoTitle: 'VidPulse AI - Video Analytics by Yash Patadiya',
    seoDescription:
      'VidPulse AI by Yash Patadiya: video engagement analytics engine with frame-by-frame attention scoring, retention heatmaps, and AI hook optimization.',
    tagline: 'Frame-by-Frame Video Engagement Analytics',
    description:
      'Video engagement analytics engine delivering frame-by-frame attention scoring, retention heatmaps, and AI-powered hook optimization.',
    category: 'AI & HealthTech',
    programmingLanguage: ['TypeScript'],
    stack: ['TypeScript', 'AI Analytics'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/vidpulse-ai',
    stars: 4,
    problem:
      'Creators often see aggregate view drops without knowing which exact video frames or opening hooks lose viewer attention.',
    built:
      'I built VidPulse AI to score video attention frame by frame, visualize retention heatmaps, and suggest stronger opening hooks.',
    features: [
      'Frame-by-frame attention scoring',
      'Visual viewer retention heatmaps',
      'AI-assisted opening hook optimization',
    ],
    stackReason:
      'TypeScript enables structured telemetry modeling and responsive interactive heatmap rendering.',
    role: 'Developer designing the analytics scoring model and TypeScript interface.',
  },
  {
    id: 'pycdn',
    slug: 'pycdn',
    title: 'PyCDN',
    seoTitle: 'PyCDN - Distributed Python CDN by Yash Patadiya',
    seoDescription:
      'PyCDN by Yash Patadiya: distributed Content Delivery Network in Python featuring edge caching, reverse proxy routing, SSL termination, and load balancing.',
    tagline: 'Distributed Content Delivery Network in Python',
    description:
      'Distributed CDN engineered in Python with edge caching, reverse proxy routing, SSL termination, and weighted round-robin load balancing.',
    category: 'Security & Systems',
    programmingLanguage: ['Python'],
    stack: ['Python', 'Networking', 'Edge Caching'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/cdn_system',
    stars: 3,
    problem:
      'Understanding how edge caching, reverse proxies, and load balancers work under the hood requires building the networking primitives directly.',
    built:
      'I engineered PyCDN in Python from scratch to implement edge caching, reverse proxy routing, SSL termination, and weighted round-robin load balancing.',
    features: [
      'Edge caching and cache invalidation pipeline',
      'Reverse proxy request routing',
      'SSL termination and weighted round-robin load balancing',
    ],
    stackReason:
      'Python makes networking protocols, caching policies, and load-balancing algorithms transparent and easy to benchmark.',
    role: 'Systems developer building the proxy, caching, and load-balancing core.',
  },
  {
    id: 'vidhyapath',
    slug: 'vidhyapath-adaptive-learning',
    title: 'VidhyaPath Adaptive Learning',
    seoTitle: 'VidhyaPath - Adaptive AI Learning by Yash Patadiya',
    seoDescription:
      'VidhyaPath Adaptive Learning by Yash Patadiya: adaptive AI e-learning platform with gamified roadmaps, continuous assessment, and multilingual skills.',
    tagline: 'AI Curriculum Personalization & Roadmaps',
    description:
      'Adaptive AI e-learning platform featuring gamified learning roadmaps, continuous assessment, and multilingual skill development.',
    category: 'Full-Stack & B2B',
    programmingLanguage: ['JavaScript', 'React'],
    stack: ['JavaScript', 'React', 'AI'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/vidhyapath-adaptive-learning',
    liveUrl: 'https://vidhyapath-m17x.vercel.app',
    problem:
      'Static online courses deliver the same syllabus to every learner regardless of their current skill level or preferred language.',
    built:
      'I built VidhyaPath Adaptive Learning to personalize learning roadmaps using AI curriculum generation and continuous assessments.',
    features: [
      'AI-personalized curriculum roadmaps',
      'Continuous skill assessment tracking',
      'Gamified progression and multilingual support',
    ],
    stackReason:
      'React and JavaScript deployed on Vercel deliver fast interactive roadmap rendering and instant client navigation.',
    role: 'Developer building the adaptive roadmap UI, assessment flow, and Vercel deployment.',
  },
  {
    id: 'sunshift',
    slug: 'sunshift-dead-district',
    title: 'SUNSHIFT: Dead District',
    seoTitle: 'SUNSHIFT: Dead District - 3D Game by Yash Patadiya',
    seoDescription:
      'SUNSHIFT: Dead District by Yash Patadiya: 3D action survival game for GitHub Game Off 2026 (Theme: SHIFT) featuring WebGL combat and dynamic lighting.',
    tagline: '3D Action Survival Game · GitHub Game Off 2026',
    description:
      '3D action survival game built for GitHub Game Off 2026 (Theme: SHIFT), featuring real-time WebGL combat, dynamic lighting shifts, and survival mechanics.',
    category: 'Full-Stack & B2B',
    programmingLanguage: ['JavaScript', 'Three.js'],
    stack: ['JavaScript', 'Three.js', 'WebGL', 'Game Dev'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/sunshift-dead-district',
    stars: 1,
    highlight: 'Game Off 2026',
    problem:
      'Creating a responsive 3D action survival experience directly in the browser without heavy native downloads.',
    built:
      'I built SUNSHIFT: Dead District for GitHub Game Off 2026 around the SHIFT theme, combining WebGL 3D combat with dynamic lighting transitions.',
    features: [
      'Real-time 3D WebGL combat and survival loop',
      'Dynamic environment and lighting shift mechanics',
      'Zero-install browser playability',
    ],
    stackReason:
      'JavaScript with Three.js and WebGL enables 60fps 3D rendering directly inside standard web browsers.',
    role: 'Game developer designing the 3D survival loop, WebGL scenes, and combat mechanics.',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'claude-101',
    title: 'Claude 101',
    issuer: 'Anthropic Academy',
    category: 'AI & Agents',
    badge: 'AI Certification',
    description:
      'Completed foundational training on prompt engineering, LLM reasoning workflows, and safe AI system design.',
  },
  {
    id: 'claude-platform-101',
    title: 'Claude Platform 101',
    issuer: 'Anthropic Academy',
    category: 'AI & Agents',
    badge: 'Platform & API',
    description:
      'Certified in API integration, structured tool use, and building production AI applications on the Claude platform.',
  },
  {
    id: 'intro-subagents',
    title: 'Introduction to Subagents',
    issuer: 'AI Agents Curriculum',
    category: 'AI & Agents',
    badge: 'Multi-Agent Systems',
    description:
      'Trained in multi-agent orchestration, task delegation, and autonomous subagent architectures.',
  },
  {
    id: 'gu-hackathon',
    title: 'Gujarat University Hackathon',
    issuer: 'Gujarat University',
    category: 'Hackathons',
    badge: 'Hackathon Participant',
    description:
      'Participated in the Gujarat University Hackathon, designing, building, and pitching rapid software prototypes.',
  },
  {
    id: 'mini-hackathon',
    title: 'Mini Hackathon',
    issuer: 'University Tech Sprint',
    category: 'Hackathons',
    badge: 'Sprint Participant',
    description:
      'Built and demonstrated end-to-end full-stack solutions in a fast-paced competitive hackathon sprint.',
  },
  {
    id: 'av-2-0',
    title: 'AV 2.0 Technical Event',
    issuer: 'AV 2.0',
    category: 'Competitions & Events',
    badge: 'Verified Participant',
    description:
      'Awarded official participation recognition for competing in the AV 2.0 technical event.',
  },
  {
    id: 'tech-participation',
    title: 'Technical & Academic Participation',
    issuer: 'Silver Oak University & Tech Events',
    category: 'Competitions & Events',
    badge: 'University & Events',
    description:
      'Active participant across university technical competitions, coding sprints, and campus innovation showcases.',
  },
];

// ---------------------------------------------------------------------------
// FAQ (Answer Engine Optimization). Every answer is built from the data above
// so it can never drift from the rest of the site. Answers are written
// "answer first" (the first sentence is a complete answer), because AI
// assistants and search snippets usually quote that sentence.
// ---------------------------------------------------------------------------
export interface FaqItem {
  question: string;
  answer: string;
  pages: Array<'about' | 'hire'>;
}

const projectTitles = PROJECTS.map((p) => p.title).join(', ');
const ciphernest = PROJECTS.find((p) => p.slug === 'ciphernest-v2');
const mansitraAi = PROJECTS.find((p) => p.slug === 'mansitra-ai');
const coreStack = SKILL_GROUPS.filter((g) =>
  ['Languages & Core', 'Frontend & Desktop', 'Backend & Data', 'AI & Cloud Tooling'].includes(g.title)
)
  .map((g) => `${g.title}: ${g.items.join(', ')}`)
  .join('. ');

export const FAQS: FaqItem[] = [
  {
    question: 'Who is Yash Patadiya?',
    answer: `${PROFILE.disambiguationBio} He builds MVPs, AI products and cybersecurity tools in Python, TypeScript and Rust.`,
    pages: ['about'],
  },
  {
    question: 'Are there other people named Yash Patadiya?',
    answer: `Yes, the name is shared by other people. This website (https://yashpatadiya.is-a.dev) is about Yash Patadiya, the full-stack and AI engineer and founder of Mansitra from Gandhinagar, Gujarat, India. His official profiles are Portfolio (https://yashpatadiya.is-a.dev), Mansitra (${PROFILE.website}), GitHub (${PROFILE.github}), LinkedIn (${PROFILE.linkedin}), dev.to (${PROFILE.devto}), and YouTube (${PROFILE.youtube}).`,
    pages: ['about'],
  },
  {
    question: 'What does Yash Patadiya build?',
    answer: `Yash Patadiya builds full-stack web apps and startup MVPs, AI products and chatbots, and cybersecurity tools. His projects include ${projectTitles}.`,
    pages: ['about', 'hire'],
  },
  {
    question: 'What is Mansitra?',
    answer: `Mansitra is an AI HealthTech product studio founded by Yash Patadiya. Its product, Mansitra AI, is a 24/7 multilingual emotional companion that helps Indian students manage study stress and burnout with private mood tracking and self-care routines. It is live at ${PROFILE.website}.`,
    pages: ['about'],
  },
  {
    question: 'What is CipherNest v2?',
    answer: `CipherNest v2 is a mobile-ready cybersecurity platform built by Yash Patadiya. ${ciphernest ? ciphernest.description : ''} Source code: ${ciphernest ? ciphernest.githubUrl : PROFILE.github}.`,
    pages: ['about'],
  },
  {
    question: 'What is Mansitra AI?',
    answer: `Mansitra AI is a multilingual AI emotional companion built by Yash Patadiya for Indian students. ${mansitraAi ? mansitraAi.description : ''}`,
    pages: ['about'],
  },
  {
    question: 'Is Yash Patadiya available for freelance or full-time work?',
    answer: `${PROFILE.availability} The fastest way to reach him is email at ${PROFILE.email}, or through LinkedIn at ${PROFILE.linkedin}.`,
    pages: ['about', 'hire'],
  },
  {
    question: 'What technologies does Yash Patadiya use?',
    answer: `Yash Patadiya works mainly with Python, TypeScript, JavaScript and Rust, building with React, Next.js, Node.js, Express and FastAPI. ${coreStack}.`,
    pages: ['about', 'hire'],
  },
  {
    question: 'Where is Yash Patadiya based and how can I contact him?',
    answer: `Yash Patadiya is based in ${PROFILE.location}. Contact him by email at ${PROFILE.email} or on LinkedIn at ${PROFILE.linkedin}. His resume is available as a PDF on this website.`,
    pages: ['about', 'hire'],
  },
  {
    question: 'Where can I see Yash Patadiya’s code?',
    answer: `Yash Patadiya’s code is public on GitHub at ${PROFILE.github}, where he has 59+ public repositories. Each project on this website links to its own repository and, where one exists, a live demo.`,
    pages: ['about', 'hire'],
  },
];
