import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import ts from 'typescript';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PORTFOLIO_TS_PATH = path.join(ROOT_DIR, 'src', 'data', 'portfolio.ts');
const TEMPLATE_HTML_PATH = path.join(DIST_DIR, 'index.html');

const SITE_URL = (process.env.VITE_SITE_URL || 'https://yashpatadiya.is-a.dev').replace(/\/+$/, '');
const OG_IMAGE_URL = `${SITE_URL}/og-preview-v2.png`;
const BUILD_DATE = new Date().toISOString().slice(0, 10);

function loadPortfolioData() {
  const source = fs.readFileSync(PORTFOLIO_TS_PATH, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  });

  const mod = { exports: {} };
  const require = createRequire(import.meta.url);
  const fn = new Function('exports', 'require', 'module', transpiled.outputText);
  fn(mod.exports, require, mod);
  return mod.exports;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildFaqNode(FAQS, page, url) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    url,
    mainEntity: FAQS.filter((f) => f.pages.includes(page)).map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

function buildFaqHtml(FAQS, page, heading) {
  const items = FAQS.filter((f) => f.pages.includes(page))
    .map((f) => `<dt>${escapeHtml(f.question)}</dt><dd>${escapeHtml(f.answer)}</dd>`)
    .join('\n');
  return `<section aria-label="${escapeHtml(heading)}"><h2>${escapeHtml(heading)}</h2><dl>${items}</dl></section>`;
}

function getSharedIds() {
  return {
    personId: `${SITE_URL}/#person`,
    mansitraId: `${SITE_URL}/#mansitra`,
    udaanId: `${SITE_URL}/#udaan-works`,
    websiteId: `${SITE_URL}/#website`,
  };
}

function buildPersonNode(PROFILE) {
  const { personId, mansitraId, udaanId } = getSharedIds();
  return {
    '@type': 'Person',
    '@id': personId,
    name: PROFILE.name,
    alternateName: ['Yash Prakashkumar Patadiya', 'yashpatadiya1724-cmyk'],
    description: PROFILE.disambiguationBio,
    jobTitle: 'Full-Stack, AI & Security Engineer, Founder of Mansitra',
    email: `mailto:${PROFILE.email}`,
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
      name: 'Gandhinagar / Ahmedabad, Gujarat, India',
    },
    knowsAbout: [
      'Full-Stack Web Development',
      'Artificial Intelligence & LLM Systems',
      'Cybersecurity & Offensive Security Tooling',
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'Python',
      'FastAPI',
      'Rust',
      'Startup MVP Development',
    ],
    seeks: {
      '@type': 'Demand',
      description: PROFILE.availability,
    },
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'Silver Oak University, Ahmedabad, India',
    },
    worksFor: [{ '@id': mansitraId }, { '@id': udaanId }],
    founder: { '@id': mansitraId },
    sameAs: [
      PROFILE.github,
      PROFILE.linkedin,
      PROFILE.website,
      PROFILE.youtube,
      PROFILE.devto,
    ],
  };
}

function buildOrganizationNodes(PROFILE) {
  const { personId, mansitraId, udaanId } = getSharedIds();
  return [
    {
      '@type': 'Organization',
      '@id': mansitraId,
      name: 'Mansitra',
      url: PROFILE.website,
      description:
        'AI mental wellness companion and emotion-aware support platform founded by Yash Patadiya.',
      founder: { '@id': personId },
    },
    {
      '@type': 'Organization',
      '@id': udaanId,
      name: 'Udaan Works',
      description:
        'Digital agency and web engineering studio where Yash Patadiya works as a Web Developer.',
    },
  ];
}

function buildHomeJsonLd(PROFILE, PROJECTS, FAQS) {
  const { personId, websiteId } = getSharedIds();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${SITE_URL}/`,
        name: 'Yash Patadiya',
        alternateName: ['Yash Patadiya Portfolio', 'yashpatadiya.is-a.dev'],
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: 'Yash Patadiya | Full-Stack & AI Engineer, Founder of Mansitra',
        dateModified: BUILD_DATE,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
      },
      buildPersonNode(PROFILE),
      buildFaqNode(FAQS, 'about', `${SITE_URL}/`),
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#projects`,
        name: 'Projects by Yash Patadiya',
        itemListElement: PROJECTS.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: p.title,
          url: `${SITE_URL}/projects/${p.slug}`,
        })),
      },
      ...buildOrganizationNodes(PROFILE),
    ],
  };
}

function buildAboutJsonLd(PROFILE, FAQS) {
  const { personId, websiteId } = getSharedIds();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/about#profilepage`,
        url: `${SITE_URL}/about`,
        name: 'About Yash Patadiya | Full-Stack & AI Engineer, Founder of Mansitra',
        dateModified: BUILD_DATE,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
      },
      buildPersonNode(PROFILE),
      ...buildOrganizationNodes(PROFILE),
      buildFaqNode(FAQS, 'about', `${SITE_URL}/about`),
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

function buildHireJsonLd(PROFILE, FAQS) {
  const { personId } = getSharedIds();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/hire#service`,
        name: 'Yash Patadiya — Full-Stack, AI & Security Engineering',
        url: `${SITE_URL}/hire`,
        description:
          'Startup MVP development, AI chatbot & LLM integrations, cybersecurity tooling, and scalable backend APIs built by Yash Patadiya in Gujarat, India.',
        provider: { '@id': personId },
        areaServed: 'India',
        serviceType: [
          'MVP Development for Startups',
          'Full-Stack Web Application Engineering',
          'AI Chatbots and LLM Integrations',
          'Cybersecurity Tooling and Audits',
          'Backend APIs with Node.js and FastAPI',
        ],
      },
      buildFaqNode(FAQS, 'hire', `${SITE_URL}/hire`),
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

function buildProjectJsonLd(project) {
  const { personId } = getSharedIds();
  const projectUrl = `${SITE_URL}/projects/${project.slug}`;
  const graph = [
    {
      '@type': 'SoftwareSourceCode',
      '@id': `${projectUrl}#source`,
      name: project.title,
      description: project.description,
      codeRepository: project.githubUrl,
      programmingLanguage: project.programmingLanguage,
      author: { '@id': personId },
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
      '@id': `${projectUrl}#app`,
      name: project.title,
      description: project.description,
      url: project.liveUrl,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web',
      author: { '@id': personId },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function buildHomeBody(PROFILE, PROJECTS, EXPERIENCES, EDUCATION) {
  const projectLinks = PROJECTS.map(
    (p) =>
      `<li><a href="/projects/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.tagline)}: ${escapeHtml(p.description)}</li>`
  ).join('\n');
  const expItems = EXPERIENCES.map(
    (e) =>
      `<li><strong>${escapeHtml(e.role)}</strong> at ${escapeHtml(e.company)} (${escapeHtml(e.period)}) — ${escapeHtml(e.description)}</li>`
  ).join('\n');
  const eduItems = EDUCATION.map(
    (ed) =>
      `<li><strong>${escapeHtml(ed.degree)}</strong> — ${escapeHtml(ed.institution)} (${escapeHtml(ed.period)})</li>`
  ).join('\n');

  return `
    <header>
      <nav aria-label="Primary">
        <a href="/">Yash Patadiya</a>
        <a href="/about">About</a>
        <a href="/hire">Hire me</a>
        <a href="/projects/ciphernest-v2">CipherNest v2</a>
        <a href="/projects/mansitra-ai">Mansitra AI</a>
      </nav>
    </header>
    <main>
      <h1>${escapeHtml(PROFILE.byline)}</h1>
      <p>${escapeHtml(PROFILE.disambiguationBio)}</p>
      <p>${escapeHtml(PROFILE.headline)} ${escapeHtml(PROFILE.subheadline)}</p>
      <p>${escapeHtml(PROFILE.availability)}</p>
      <section aria-label="Projects">
        <h2>Selected Projects by Yash Patadiya</h2>
        <ul>${projectLinks}</ul>
      </section>
      <section aria-label="Experience and Education">
        <h2>Experience</h2>
        <ul>${expItems}</ul>
        <h2>Education</h2>
        <ul>${eduItems}</ul>
      </section>
    </main>
    <footer>
      <p><a href="mailto:${escapeHtml(PROFILE.email)}">${escapeHtml(PROFILE.email)}</a> · <a href="/hire">Hire Yash Patadiya</a> · <a href="/about">About Yash Patadiya</a></p>
      <p><a href="${escapeHtml(PROFILE.github)}">GitHub</a> · <a href="${escapeHtml(PROFILE.linkedin)}">LinkedIn</a> · <a href="${escapeHtml(PROFILE.website)}">Mansitra.in</a> · <a href="${escapeHtml(PROFILE.youtube)}">YouTube</a> · <a href="/Yash_Patadiya_Resume.pdf">Resume PDF</a></p>
    </footer>
  `.trim();
}

function buildProjectBody(project, PROJECTS, PROFILE) {
  const features = project.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('\n');
  const stack = project.stack.map((s) => `<li>${escapeHtml(s)}</li>`).join('\n');
  const more = PROJECTS.filter((p) => p.slug !== project.slug)
    .slice(0, 4)
    .map((p) => `<li><a href="/projects/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.tagline)}</li>`)
    .join('\n');

  return `
    <header>
      <nav aria-label="Primary">
        <a href="/">Back to portfolio</a>
        <a href="/about">About</a>
        <a href="/hire">Hire me</a>
      </nav>
    </header>
    <main>
      <p>${escapeHtml(project.category)}</p>
      <h1>${escapeHtml(project.title)} by Yash Patadiya</h1>
      <p>${escapeHtml(project.tagline)}</p>
      <p>${escapeHtml(project.description)}</p>
      <h2>Problem</h2>
      <p>${escapeHtml(project.problem)}</p>
      <h2>What I built</h2>
      <p>${escapeHtml(project.built)}</p>
      <h2>Key features</h2>
      <ul>${features}</ul>
      <h2>Tech stack and why</h2>
      <p>${escapeHtml(project.stackReason)}</p>
      <ul>${stack}</ul>
      <h2>My role</h2>
      <p>${escapeHtml(project.role)}</p>
      <h2>Links</h2>
      <p>
        ${project.liveUrl ? `<a href="${escapeHtml(project.liveUrl)}">Live demo</a> · ` : ''}
        <a href="${escapeHtml(project.githubUrl)}">GitHub repository</a> ·
        <a href="mailto:${escapeHtml(PROFILE.email)}?subject=${encodeURIComponent(`Project inquiry: ${project.title}`)}">Need something like this? Email me</a>
      </p>
      <section aria-label="More projects">
        <h2>More projects</h2>
        <ul>${more}</ul>
      </section>
    </main>
  `.trim();
}

function buildHireBody(PROFILE, PROJECTS, FAQS) {
  const featured = ['ciphernest-v2', 'mansitra-ai', 'mediq-opd']
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter(Boolean)
    .map((p) => `<li><a href="/projects/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.tagline)}</li>`)
    .join('\n');

  return `
    <header>
      <nav aria-label="Primary">
        <a href="/">Back to portfolio</a>
        <a href="/about">About</a>
      </nav>
    </header>
    <main>
      <h1>Hire Yash Patadiya — Full-Stack, AI &amp; Security Developer in India</h1>
      <p>Full-stack, AI and security developer in Gandhinagar / Ahmedabad, Gujarat, India. I build MVPs, AI products and security tools for startups.</p>
      <p>${escapeHtml(PROFILE.availability)}</p>
      <h2>What I build for clients</h2>
      <ul>
        <li>MVP development for startups (Next.js, React, Node.js, FastAPI)</li>
        <li>AI chatbots and LLM integrations</li>
        <li>Cybersecurity tooling and security automation</li>
        <li>Backend APIs and full-stack SaaS systems</li>
      </ul>
      <h2>How I work</h2>
      <ol>
        <li>Scope &amp; architecture</li>
        <li>Fast MVP build</li>
        <li>Testing &amp; hardening</li>
        <li>Deploy &amp; handoff</li>
      </ol>
      <h2>Featured case studies</h2>
      <ul>${featured}</ul>
      <h2>Contact</h2>
      <p>
        <a href="mailto:${escapeHtml(PROFILE.email)}">Email me</a> ·
        <a href="/Yash_Patadiya_Resume.pdf">Download resume</a> ·
        <a href="${escapeHtml(PROFILE.linkedin)}">LinkedIn</a>
      </p>
      ${buildFaqHtml(FAQS, 'hire', 'Hiring FAQ')}
    </main>
  `.trim();
}

function buildAboutBody(PROFILE, EXPERIENCES, EDUCATION, PROJECTS, FAQS) {
  const expItems = EXPERIENCES.map(
    (e) => `<li><strong>${escapeHtml(e.role)}</strong> — ${escapeHtml(e.company)} (${escapeHtml(e.period)}): ${escapeHtml(e.description)}</li>`
  ).join('\n');
  const eduItems = EDUCATION.map(
    (ed) => `<li><strong>${escapeHtml(ed.degree)}</strong> — ${escapeHtml(ed.institution)} (${escapeHtml(ed.period)})</li>`
  ).join('\n');
  const projectItems = PROJECTS.slice(0, 5)
    .map((p) => `<li><a href="/projects/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.tagline)}</li>`)
    .join('\n');

  return `
    <header>
      <nav aria-label="Primary">
        <a href="/">Back to portfolio</a>
        <a href="/hire">Hire me</a>
      </nav>
    </header>
    <main>
      <h1>Yash Patadiya — Full-Stack &amp; AI Engineer, Founder of Mansitra</h1>
      <p>${escapeHtml(PROFILE.disambiguationBio)}</p>
      <p>${escapeHtml(PROFILE.headline)} ${escapeHtml(PROFILE.subheadline)}</p>
      <h2>Quick facts</h2>
      <dl>
        <dt>Name</dt><dd>${escapeHtml(PROFILE.name)}</dd>
        <dt>Role</dt><dd>Full-stack, AI and security engineer</dd>
        <dt>Founder of</dt><dd>Mansitra (AI mental wellness companion for Indian students)</dd>
        <dt>Works at</dt><dd>Udaan Works (Web Developer)</dd>
        <dt>Based in</dt><dd>${escapeHtml(PROFILE.location)}</dd>
        <dt>Education</dt><dd>${escapeHtml(EDUCATION[0].degree)}, ${escapeHtml(EDUCATION[0].institution)}</dd>
        <dt>Main languages</dt><dd>Python, TypeScript, JavaScript, Rust</dd>
        <dt>Spoken languages</dt><dd>English, Hindi, Gujarati</dd>
        <dt>Availability</dt><dd>${escapeHtml(PROFILE.availability)}</dd>
        <dt>Contact</dt><dd>${escapeHtml(PROFILE.email)}</dd>
      </dl>
      <h2>Experience</h2>
      <ul>${expItems}</ul>
      <h2>Education</h2>
      <ul>${eduItems}</ul>
      <h2>Featured Projects</h2>
      <ul>${projectItems}</ul>
      <h2>Profiles</h2>
      <ul>
        <li><a href="${escapeHtml(PROFILE.github)}">GitHub</a></li>
        <li><a href="${escapeHtml(PROFILE.linkedin)}">LinkedIn</a></li>
        <li><a href="${escapeHtml(PROFILE.website)}">Mansitra.in</a></li>
        <li><a href="${escapeHtml(PROFILE.youtube)}">YouTube</a></li>
        <li><a href="${escapeHtml(PROFILE.devto)}">Dev.to</a></li>
      </ul>
      ${buildFaqHtml(FAQS, 'about', 'Frequently asked questions')}
    </main>
  `.trim();
}

function renderHtml(template, { title, description, canonicalUrl, ogType, jsonLd, bodyHtml }) {
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:image" content="${escapeHtml(OG_IMAGE_URL)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:secure_url"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:image:secure_url" content="${escapeHtml(OG_IMAGE_URL)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:image" content="${escapeHtml(OG_IMAGE_URL)}" />`
  );

  const jsonLdScript = `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
  html = html.replace('</head>', `  ${jsonLdScript}\n  </head>`);

  const rootReplacement = `<div id="root">${bodyHtml}</div>`;
  html = html.replace('<div id="root"></div>', rootReplacement);

  return html;
}

function writeRouteFile(routePath, html) {
  const clean = routePath.replace(/^\/+|\/+$/g, '');
  const outPath = clean ? path.join(DIST_DIR, clean, 'index.html') : path.join(DIST_DIR, 'index.html');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
}

// ---------------------------------------------------------------------------
// AEO / GEO files: robots.txt (AI crawlers allowed), llms.txt, llms-full.txt and
// a Markdown mirror of every page. All generated from src/data/portfolio.ts.
// ---------------------------------------------------------------------------
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
  'DuckAssistBot',
  'CCBot',
];

function writeText(relPath, content) {
  const outPath = path.join(DIST_DIR, relPath);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, content.endsWith('\n') ? content : `${content}\n`, 'utf8');
}

function mdProject(project, level = 1) {
  const h = (n) => '#'.repeat(level + n);
  const lines = [
    `${h(0)} ${project.title} by Yash Patadiya`,
    '',
    `> ${project.tagline}`,
    '',
    `- Page: ${SITE_URL}/projects/${project.slug}`,
    `- Category: ${project.category}`,
    `- Source code: ${project.githubUrl}`,
  ];
  if (project.liveUrl) lines.push(`- Live: ${project.liveUrl}`);
  lines.push(`- Stack: ${project.stack.join(', ')}`, '');
  lines.push(`${h(1)} Overview`, '', project.description, '');
  lines.push(`${h(1)} Problem`, '', project.problem, '');
  lines.push(`${h(1)} What was built`, '', project.built, '');
  lines.push(`${h(1)} Key features`, '', ...project.features.map((f) => `- ${f}`), '');
  lines.push(`${h(1)} Tech stack and why`, '', project.stackReason, '');
  lines.push(`${h(1)} Role`, '', project.role, '');
  if (project.metricsNote) lines.push(`${h(1)} Results`, '', project.metricsNote, '');
  return lines.join('\n');
}

function mdFaq(FAQS, page, level = 2) {
  const h = '#'.repeat(level);
  return FAQS.filter((f) => f.pages.includes(page))
    .map((f) => `${h} ${f.question}\n\n${f.answer}\n`)
    .join('\n');
}

function mdProfileLinks(PROFILE) {
  return [
    `- Portfolio: ${SITE_URL}/`,
    `- GitHub: ${PROFILE.github}`,
    `- LinkedIn: ${PROFILE.linkedin}`,
    `- dev.to: ${PROFILE.devto}`,
    `- YouTube: ${PROFILE.youtube}`,
    `- Mansitra: ${PROFILE.website}`,
    `- Email: ${PROFILE.email}`,
    `- Resume (PDF): ${SITE_URL}/Yash_Patadiya_Resume.pdf`,
  ].join('\n');
}

function mdAbout({ PROFILE, EXPERIENCES, EDUCATION, FAQS, PROJECTS }) {
  return [
    '# About Yash Patadiya',
    '',
    `> ${PROFILE.disambiguationBio}`,
    '',
    `${PROFILE.headline} ${PROFILE.subheadline}`,
    '',
    '## Quick facts',
    '',
    `- Name: ${PROFILE.name}`,
    '- Role: Full-stack, AI and security engineer',
    '- Founder of: Mansitra (AI mental wellness companion for Indian students)',
    '- Works at: Udaan Works (Web Developer)',
    `- Based in: ${PROFILE.location}`,
    `- Education: ${EDUCATION[0].degree}, ${EDUCATION[0].institution}`,
    '- Main languages: Python, TypeScript, JavaScript, Rust',
    '- Spoken languages: English, Hindi, Gujarati',
    `- Availability: ${PROFILE.availability}`,
    '',
    '## Experience',
    '',
    ...EXPERIENCES.map((e) => `- **${e.role}**, ${e.company} (${e.period}): ${e.description}`),
    '',
    '## Education',
    '',
    ...EDUCATION.map((e) => `- **${e.degree}**, ${e.institution} (${e.period})`),
    '',
    '## Projects',
    '',
    ...PROJECTS.map((p) => `- [${p.title}](${SITE_URL}/projects/${p.slug}.md): ${p.tagline}`),
    '',
    '## Official profiles',
    '',
    mdProfileLinks(PROFILE),
    '',
    '## FAQ',
    '',
    mdFaq(FAQS, 'about', 3),
  ].join('\n');
}

function mdHire({ PROFILE, FAQS, PROJECTS }) {
  const featured = ['ciphernest-v2', 'mansitra-ai', 'opsdesk']
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter(Boolean);
  return [
    '# Hire Yash Patadiya',
    '',
    '> Full-stack, AI and security developer in Gujarat, India. MVPs, AI products and security tools for startups.',
    '',
    PROFILE.availability,
    '',
    '## What he builds for clients',
    '',
    '- MVP and full-stack web apps (React, Next.js, TypeScript, Node.js, FastAPI)',
    '- AI chatbots and LLM integrations (Gemini, Groq, OpenAI)',
    '- Cybersecurity tooling and dashboards',
    '- Backend APIs and systems tooling (FastAPI, Express, Docker, Rust, Python)',
    '',
    '## Case studies',
    '',
    ...featured.map((p) => `- [${p.title}](${SITE_URL}/projects/${p.slug}.md): ${p.tagline}`),
    '',
    '## Contact',
    '',
    mdProfileLinks(PROFILE),
    '',
    '## FAQ',
    '',
    mdFaq(FAQS, 'hire', 3),
  ].join('\n');
}

function writeAiFiles({ PROFILE, PROJECTS, EXPERIENCES, EDUCATION, FAQS, SKILL_GROUPS }) {
  // robots.txt: everything allowed, AI search/assistant crawlers named explicitly.
  const robots = [
    'User-agent: *',
    'Allow: /',
    '',
    '# AI search engines and assistants may read and cite this site.',
    ...AI_CRAWLERS.map((bot) => `User-agent: ${bot}`),
    'Allow: /',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
  writeText('robots.txt', robots);

  const ctx = { PROFILE, PROJECTS, EXPERIENCES, EDUCATION, FAQS };

  // Markdown mirrors of each page (linked from llms.txt).
  writeText('about.md', mdAbout(ctx));
  writeText('hire.md', mdHire(ctx));
  for (const p of PROJECTS) writeText(`projects/${p.slug}.md`, mdProject(p));

  // llms.txt (llmstxt.org format): short map of the site for LLMs.
  const llms = [
    `# ${PROFILE.name}`,
    '',
    `> ${PROFILE.disambiguationBio} ${PROFILE.availability}`,
    '',
    `This site is the official portfolio of ${PROFILE.name} (founder of Mansitra, Gujarat, India). ` +
      'Other people share this name; the official profiles are listed below. ' +
      `Last generated: ${BUILD_DATE}.`,
    '',
    '## Key pages',
    '',
    `- [About Yash Patadiya](${SITE_URL}/about.md): Biography, quick facts, experience, education and FAQ`,
    `- [Hire Yash Patadiya](${SITE_URL}/hire.md): Services, process, case studies and hiring FAQ`,
    '',
    '## Projects',
    '',
    ...PROJECTS.map((p) => `- [${p.title}](${SITE_URL}/projects/${p.slug}.md): ${p.tagline}. ${p.description}`),
    '',
    '## Official profiles',
    '',
    mdProfileLinks(PROFILE),
    '',
    '## Optional',
    '',
    `- [Full site text in one file](${SITE_URL}/llms-full.txt): Everything above with full project case studies`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    '',
  ].join('\n');
  writeText('llms.txt', llms);

  // llms-full.txt: the whole site as one Markdown document.
  const stack = SKILL_GROUPS.map((g) => `- **${g.title}:** ${g.items.join(', ')}`).join('\n');
  const full = [
    `# ${PROFILE.name} (full site text)`,
    '',
    `> ${PROFILE.disambiguationBio}`,
    '',
    `Generated: ${BUILD_DATE}. Canonical site: ${SITE_URL}/`,
    '',
    mdAbout(ctx).replace(/^# About Yash Patadiya\n\n> .*\n\n/, '## About\n\n'),
    '',
    '## Tech stack',
    '',
    stack,
    '',
    '# Projects',
    '',
    ...PROJECTS.map((p) => `${mdProject(p, 2)}\n---\n`),
    '# Hiring',
    '',
    mdHire(ctx).replace(/^# Hire Yash Patadiya\n\n/, ''),
    '',
  ].join('\n');
  writeText('llms-full.txt', full);
}

function main() {
  if (!fs.existsSync(TEMPLATE_HTML_PATH)) {
    throw new Error(`Missing build template at ${TEMPLATE_HTML_PATH}`);
  }

  const template = fs.readFileSync(TEMPLATE_HTML_PATH, 'utf8');
  const { PROFILE, PROJECTS, EXPERIENCES, EDUCATION, FAQS, SKILL_GROUPS } = loadPortfolioData();

  const homeTitle = 'Yash Patadiya | Full-Stack & AI Engineer, Founder of Mansitra';
  const homeDescription =
    'Full-stack, AI & security engineer from Gujarat, India. Founder of Mansitra. See CipherNest v2, Mansitra AI and more projects, or hire Yash Patadiya.';

  const routes = [
    {
      path: '/',
      title: homeTitle,
      description: homeDescription,
      canonicalUrl: `${SITE_URL}/`,
      ogType: 'website',
      priority: '1.0',
      changefreq: 'weekly',
      jsonLd: buildHomeJsonLd(PROFILE, PROJECTS, FAQS),
      bodyHtml: buildHomeBody(PROFILE, PROJECTS, EXPERIENCES, EDUCATION),
    },
    {
      path: '/about',
      title: 'About Yash Patadiya | Full-Stack & AI Engineer, Founder of Mansitra',
      description:
        'Yash Patadiya is a full-stack and AI engineer from Gandhinagar, Gujarat, India, founder of Mansitra and web developer at Udaan Works.',
      canonicalUrl: `${SITE_URL}/about`,
      ogType: 'profile',
      priority: '0.9',
      changefreq: 'monthly',
      jsonLd: buildAboutJsonLd(PROFILE, FAQS),
      bodyHtml: buildAboutBody(PROFILE, EXPERIENCES, EDUCATION, PROJECTS, FAQS),
    },
    {
      path: '/hire',
      title: 'Hire a Full-Stack, AI & Security Developer in India | Yash Patadiya',
      description:
        'Hire Yash Patadiya for startup MVP development, AI chatbots, cybersecurity tools, and backend APIs in Next.js, React, Node.js, and FastAPI.',
      canonicalUrl: `${SITE_URL}/hire`,
      ogType: 'website',
      priority: '0.9',
      changefreq: 'monthly',
      jsonLd: buildHireJsonLd(PROFILE, FAQS),
      bodyHtml: buildHireBody(PROFILE, PROJECTS, FAQS),
    },
    ...PROJECTS.map((project) => ({
      path: `/projects/${project.slug}`,
      title: project.seoTitle,
      description: project.seoDescription,
      canonicalUrl: `${SITE_URL}/projects/${project.slug}`,
      ogType: 'article',
      priority: '0.8',
      changefreq: 'monthly',
      jsonLd: buildProjectJsonLd(project),
      bodyHtml: buildProjectBody(project, PROJECTS, PROFILE),
    })),
  ];

  for (const route of routes) {
    const html = renderHtml(template, route);
    writeRouteFile(route.path, html);
  }

  const sitemapUrls = routes
    .map(
      (route) => `  <url>
    <loc>${escapeHtml(route.canonicalUrl)}</loc>
    <lastmod>${BUILD_DATE}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    )
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>
`;
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  writeAiFiles({ PROFILE, PROJECTS, EXPERIENCES, EDUCATION, FAQS, SKILL_GROUPS });

  console.log(`Prerendered ${routes.length} routes and generated dist/sitemap.xml (${routes.length} URLs).`);
}

main();
