export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'AI & HealthTech' | 'Security & Systems' | 'Full-Stack & B2B';
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  stars?: number;
  highlight?: string;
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

export const PROFILE = {
  name: 'Yash Patadiya',
  handle: '@yashpatadiya1724-cmyk',
  role: 'Full-Stack, AI & Security Developer',
  headline: 'Engineering resilient web apps, AI companions, and security tooling.',
  subheadline:
    'BCA student at Silver Oak University & Founder of Mansitra. Shipping production MVPs, 20+ security utilities, and systems software in Python, TypeScript, and Rust.',
  location: 'Gandhinagar / Ahmedabad, Gujarat, India',
  email: 'yashpatadiya1724@gmail.com',
  phone: '+91 9662572826',
  github: 'https://github.com/yashpatadiya1724-cmyk',
  linkedin: 'https://www.linkedin.com/in/yash-patadiya-973161272',
  website: 'https://www.mansitra.in/',
  youtube: 'https://youtube.com/@buildwithyaarlog.exe01',
  photo: '/yash-photo.jpg',
  stats: [
    { label: 'Public Repositories', value: '59+' },
    { label: 'Security Tools Built', value: '20+' },
    { label: 'Production MVPs', value: '10+' },
    { label: 'Languages Spoken', value: 'EN / HI / GU' },
  ],
};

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
    title: 'CipherNest v2',
    tagline: 'Mobile-Ready Cybersecurity Platform (20+ Tools)',
    description:
      'Cybersecurity suite with 20+ utilities for phishing/URL analysis, breach lookups, encryption, port scanning, a live threat map, encrypted vault, and AI scan explanations.',
    category: 'Security & Systems',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Recharts', 'Socket.io', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Railway'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/ciphernest-v3-railway',
    stars: 5,
    highlight: 'Flagship Security',
  },
  {
    id: 'mansitra',
    title: 'Mansitra AI',
    tagline: '24/7 Multilingual Mental Wellness Companion',
    description:
      'Multilingual AI emotional companion helping Indian students manage study stress and burnout with private mood tracking, self-care routines, and rate-limited APIs.',
    category: 'AI & HealthTech',
    stack: ['Electron', 'React', 'Node.js', 'Express', 'Groq SDK', 'Helmet', 'Docker'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/mansitra_APP',
    liveUrl: 'https://www.mansitra.in/',
    stars: 7,
    highlight: 'Live Product',
  },
  {
    id: 'mediq',
    title: 'MediQ OPD',
    tagline: 'Clinic, Queue & Hyperlocal Pharmacy System',
    description:
      'HealthTech platform tracking live outpatient (OPD) queues, managing medical records, and enabling 15-minute local pharmacy delivery to cut clinic wait times.',
    category: 'AI & HealthTech',
    stack: ['React', 'Vite', 'PostgreSQL', 'Redis', 'Firebase', 'Docker', 'Playwright'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/OPD',
    stars: 5,
    highlight: 'SOCCA-12',
  },
  {
    id: 'opsdesk',
    title: 'OpsDesk',
    tagline: 'Deterministic B2B Travel Operations Console',
    description:
      'B2B travel operations console for LCD-aware SLA routing and multi-tenant agency dispatching with Alembic migrations, auth, and full-stack test suites.',
    category: 'Full-Stack & B2B',
    stack: ['Next.js 15', 'React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Alembic', 'Gemini API', 'Docker', 'Vitest', 'Pytest'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/opsdesk',
    stars: 2,
    highlight: 'Full-Stack Tested',
  },
  {
    id: 'handcheck',
    title: 'HandCheck',
    tagline: 'Offline Rust CLI for Robot Training Video QA',
    description:
      'Offline Rust CLI pre-checking first-person robot & LeRobot training videos via FFmpeg for blur, freeze frames, exposure, FPS/resolution, and duration outliers.',
    category: 'Security & Systems',
    stack: ['Rust', 'FFmpeg', 'CLI'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/handcheck',
    stars: 1,
    highlight: 'Systems / Rust',
  },
  {
    id: 'dharohar-4d',
    title: 'Dharohar 4D',
    tagline: 'Neural 3D Digital Twin & Ancient Epigraphy Engine',
    description:
      'Autonomous AI neural 3D digital twin and ancient epigraphy analysis engine for Indian cultural heritage, built for IIT Gandhinagar / Blithchron.',
    category: 'AI & HealthTech',
    stack: ['TypeScript', 'AI Pipelines', '3D Web'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/dharohar-4d',
    stars: 3,
    highlight: 'IIT Gandhinagar',
  },
  {
    id: 'vidpulse',
    title: 'VidPulse AI',
    tagline: 'Frame-by-Frame Video Engagement Analytics',
    description:
      'Video engagement analytics engine delivering frame-by-frame attention scoring, retention heatmaps, and AI-powered hook optimization.',
    category: 'AI & HealthTech',
    stack: ['TypeScript', 'AI Analytics'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/vidpulse-ai',
    stars: 4,
  },
  {
    id: 'pycdn',
    title: 'PyCDN',
    tagline: 'Distributed Content Delivery Network in Python',
    description:
      'Distributed CDN engineered in Python with edge caching, reverse proxy routing, SSL termination, and weighted round-robin load balancing.',
    category: 'Security & Systems',
    stack: ['Python', 'Networking', 'Edge Caching'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/cdn_system',
    stars: 3,
  },
  {
    id: 'vidhyapath',
    title: 'VidhyaPath Adaptive Learning',
    tagline: 'AI Curriculum Personalization & Roadmaps',
    description:
      'Adaptive AI e-learning platform featuring gamified learning roadmaps, continuous assessment, and multilingual skill development.',
    category: 'Full-Stack & B2B',
    stack: ['JavaScript', 'React', 'AI'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/vidhyapath-adaptive-learning',
    liveUrl: 'https://vidhyapath-m17x.vercel.app',
  },
  {
    id: 'sunshift',
    title: 'SUNSHIFT: Dead District',
    tagline: '3D Action Survival Game · GitHub Game Off 2026',
    description:
      '3D action survival game built for GitHub Game Off 2026 (Theme: SHIFT), featuring real-time WebGL combat, dynamic lighting shifts, and survival mechanics.',
    category: 'Full-Stack & B2B',
    stack: ['JavaScript', 'Three.js', 'WebGL', 'Game Dev'],
    githubUrl: 'https://github.com/yashpatadiya1724-cmyk/sunshift-dead-district',
    stars: 1,
    highlight: 'Game Off 2026',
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
