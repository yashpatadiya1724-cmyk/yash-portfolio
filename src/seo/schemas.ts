import {
  HOME_DESCRIPTION,
  MANSITRA_ID,
  PERSON_ID,
  PERSON_NAME,
  SAME_AS_URLS,
  SITE_ALTERNATE_NAME,
  SITE_NAME,
  SITE_URL,
  UDAAN_ID,
} from './config';
import type { Project } from '../data/portfolio';

export function buildPersonNode() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PERSON_NAME,
    alternateName: ['Yash Prakashkumar Patadiya', 'yashpatadiya1724-cmyk'],
    disambiguatingDescription:
      'Full-stack and AI engineer and founder of Mansitra, Gujarat, India',
    jobTitle: 'Founder & CEO at Mansitra | Web Developer at Udaan Works',
    description:
      'Yash Patadiya is a full-stack and AI engineer from Gandhinagar, Gujarat, India, founder of Mansitra and web developer at Udaan Works.',
    email: 'mailto:yashpatadiya1724@gmail.com',
    telephone: '+91-9662572826',
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/yash-photo.webp`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Gandhinagar',
      addressRegion: 'Gujarat',
      addressCountry: 'IN',
    },
    workLocation: {
      '@type': 'Place',
      name: 'Gandhinagar / Ahmedabad, Gujarat, India (Remote Worldwide)',
    },
    seeks: {
      '@type': 'Demand',
      name: 'Full-stack, AI & security engineering roles and startup MVP freelance projects',
    },
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'Silver Oak University, Ahmedabad, India',
    },
    worksFor: [{ '@id': MANSITRA_ID }, { '@id': UDAAN_ID }],
    knowsLanguage: ['English', 'Hindi', 'Gujarati'],
    knowsAbout: [
      'Full-Stack Web Development',
      'AI Engineering',
      'Cybersecurity Tooling',
      'MVP Development for Startups',
      'Python',
      'TypeScript',
      'JavaScript',
      'Rust',
      'React',
      'Next.js',
      'Node.js',
      'FastAPI',
      'PostgreSQL',
      'Docker',
    ],
    sameAs: [...SAME_AS_URLS],
  };
}

export function buildHomeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_ALTERNATE_NAME,
        description: HOME_DESCRIPTION,
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        mainEntity: { '@id': PERSON_ID },
      },
      buildPersonNode(),
      {
        '@type': 'Organization',
        '@id': MANSITRA_ID,
        name: 'Mansitra',
        url: 'https://www.mansitra.in/',
        founder: { '@id': PERSON_ID },
        description:
          'AI HealthTech product studio founded by Yash Patadiya, building a 24/7 multilingual mental wellness companion for Indian students.',
      },
      {
        '@type': 'Organization',
        '@id': UDAAN_ID,
        name: 'Udaan Works',
        description:
          'Startup product engineering team where Yash Patadiya works as a Web Developer building and deploying full-stack MVPs using React, Next.js, Node.js, Express, and FastAPI.',
      },
    ],
  };
}

export function buildAboutJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/about#profilepage`,
        url: `${SITE_URL}/about`,
        name: `About | ${PERSON_NAME}`,
        mainEntity: { '@id': PERSON_ID },
      },
      buildPersonNode(),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` },
        ],
      },
    ],
  };
}

export function buildHireJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/hire#service`,
        name: `${PERSON_NAME} — Full-Stack, AI & Security Development`,
        url: `${SITE_URL}/hire`,
        provider: { '@id': PERSON_ID },
        areaServed: 'India',
        serviceType: [
          'MVP & Full-Stack Web App Development',
          'AI Chatbots & LLM Integrations',
          'Cybersecurity Tooling & Dashboards',
          'Backend APIs & Systems Engineering',
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Hire', item: `${SITE_URL}/hire` },
        ],
      },
    ],
  };
}

export function buildProjectJsonLd(project: Project) {
  const projectUrl = `${SITE_URL}/projects/${project.slug}`;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'SoftwareSourceCode',
      name: project.title,
      description: project.description,
      codeRepository: project.githubUrl,
      programmingLanguage: project.programmingLanguage,
      author: { '@id': PERSON_ID },
      url: projectUrl,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/#projects` },
        { '@type': 'ListItem', position: 3, name: project.title, item: projectUrl },
      ],
    },
  ];

  if (project.liveUrl) {
    graph.push({
      '@type': 'SoftwareApplication',
      name: project.title,
      description: project.description,
      applicationCategory: project.category,
      operatingSystem: 'Web',
      author: { '@id': PERSON_ID },
      url: project.liveUrl,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
