import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import ts from 'typescript';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PORTFOLIO_TS_PATH = path.join(ROOT_DIR, 'src', 'data', 'portfolio.ts');
const TEMPLATE_HTML_PATH = path.join(DIST_DIR, 'index.html');

const SITE_URL = (process.env.VITE_SITE_URL || 'https://yash-portfolio-puce-one.vercel.app').replace(/\/+$/, '');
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

function buildHomeJsonLd(PROFILE) {
  const { personId, websiteId } = getSharedIds();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${SITE_URL}/`,
        name: 'Yash Patadiya',
        alternateName: 'Yash Patadiya Portfolio',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: 'Yash Patadiya | Full-Stack & AI Engineer, Founder of Mansitra',
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
      },
      buildPersonNode(PROFILE),
      ...buildOrganizationNodes(PROFILE),
    ],
  };
}

function buildAboutJsonLd(PROFILE) {
  const { personId, websiteId } = getSharedIds();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/about#profilepage`,
        url: `${SITE_URL}/about`,
        name: 'About Yash Patadiya | Full-Stack & AI Engineer, Founder of Mansitra',
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
      },
      buildPersonNode(PROFILE),
      ...buildOrganizationNodes(PROFILE),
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

function buildHireJsonLd(PROFILE) {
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

function buildHireBody(PROFILE, PROJECTS) {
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
    </main>
  `.trim();
}

function buildAboutBody(PROFILE, EXPERIENCES, EDUCATION, PROJECTS) {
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

  const rootReplacement = `<div id="root">${bodyHtml}</div>\n    <noscript>${bodyHtml}</noscript>`;
  html = html.replace('<div id="root"></div>', rootReplacement);

  return html;
}

function writeRouteFile(routePath, html) {
  const clean = routePath.replace(/^\/+|\/+$/g, '');
  const outPath = clean ? path.join(DIST_DIR, clean, 'index.html') : path.join(DIST_DIR, 'index.html');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
}

function main() {
  if (!fs.existsSync(TEMPLATE_HTML_PATH)) {
    throw new Error(`Missing build template at ${TEMPLATE_HTML_PATH}`);
  }

  const template = fs.readFileSync(TEMPLATE_HTML_PATH, 'utf8');
  const { PROFILE, PROJECTS, EXPERIENCES, EDUCATION } = loadPortfolioData();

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
      jsonLd: buildHomeJsonLd(PROFILE),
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
      jsonLd: buildAboutJsonLd(PROFILE),
      bodyHtml: buildAboutBody(PROFILE, EXPERIENCES, EDUCATION, PROJECTS),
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
      jsonLd: buildHireJsonLd(PROFILE),
      bodyHtml: buildHireBody(PROFILE, PROJECTS),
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

  console.log(`Prerendered ${routes.length} routes and generated dist/sitemap.xml (${routes.length} URLs).`);
}

main();
