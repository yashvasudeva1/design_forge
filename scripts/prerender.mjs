/**
 * Build-time prerender for search engines and AI answer engines.
 *
 * The site is a client-side React app, so the HTML Vite produces is an empty
 * <div id="root"></div> with the same title, description and canonical on
 * every URL. Google then treats /about, /services etc. as copies of the home
 * page ("Discovered - currently not indexed"), and crawlers that don't run
 * JavaScript (GPTBot, ClaudeBot, PerplexityBot and most link previewers) see
 * no text at all.
 *
 * This script runs after `vite build` and, for every route:
 *   - writes dist/<route>.html with its own title, description, canonical,
 *     Open Graph / Twitter tags and JSON-LD structured data, and
 *   - puts a readable, semantic HTML version of the page's content inside
 *     #root, built from the same data the React app renders (forgeData.ts).
 *     React's createRoot replaces it as soon as the app boots.
 * It also writes sitemap.xml, robots.txt and llms.txt.
 *
 * No extra dependencies: Node strips the TypeScript types from forgeData.ts.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  FORGE_PROJECTS,
  FORGE_SERVICES,
  STUDIO_VALUES,
  PROCESS_STEPS,
  CLIENT_TESTIMONIALS,
  FAQ_ITEMS,
  CONTACT_INFO,
  STUDIO_METRICS,
} from '../src/data/forgeData.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = process.argv[2] || join(ROOT, 'dist');

// Change this one value (or set SITE_URL in Vercel) when moving to a custom domain.
const SITE = (process.env.SITE_URL || 'https://the-design-forge.vercel.app').replace(/\/+$/, '');
const BRAND = 'Design Forge';
const OG_IMAGE = `${SITE}/assets/og/design-forge-share.jpg`;
const LOGO = `${SITE}/assets/aistudio/Design_Forge_Brand_Kit_tight.png`;
const TODAY = new Date().toISOString().slice(0, 10);

// ---------------------------------------------------------------- helpers
const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
const abs = (p) => (/^https?:\/\//.test(p) ? p : SITE + encodeURI(p));
const url = (path) => (path === '/' ? `${SITE}/` : `${SITE}${path}`);
const ld = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
const ul = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
const telHref = (p) => p.replace(/\s+/g, '');

const ORG_ID = `${SITE}/#organization`;
const SITE_ID = `${SITE}/#website`;
const FOUNDER_ID = `${SITE}/#founder`;

// ------------------------------------------------------------ routes / copy
const ROUTES = [
  {
    path: '/',
    name: 'Home',
    title: 'Design Forge: Logo & Brand Identity Design Studio in Delhi',
    description:
      'Design Forge is a Delhi graphic design studio for logos, brand identity, print collateral, social media and UI/UX design. 150+ projects delivered.',
    type: 'WebPage',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/portfolio',
    name: 'Portfolio',
    title: 'Portfolio: Logo, Branding & Print Design Work | Design Forge',
    description:
      'Browse Design Forge’s portfolio of logos, brand identities, posters, pamphlets and social campaigns made for clients in Delhi and beyond.',
    type: 'CollectionPage',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/services',
    name: 'Services',
    title: 'Design Services: Logo, Brand Identity, UI/UX & Print | Design Forge',
    description:
      'Logo design (1-2 weeks), brand identity (3-4 weeks), social media, UI/UX, poster & print and design consultancy from Design Forge, Delhi.',
    type: 'WebPage',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/about',
    name: 'About',
    title: 'About Design Forge: Delhi Graphic Design Studio',
    description:
      'Design Forge is an independent Delhi studio founded by Yash Vasudeva, crafting logos and visual identities with creative fire and precision.',
    type: 'AboutPage',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/contact',
    name: 'Contact',
    title: 'Contact Design Forge: Start a Logo or Branding Project',
    description:
      'Send Design Forge your brief and get a scoped reply within 24-48 hours. Email designforge250@gmail.com or call +91 93183 78900. Delhi, India.',
    type: 'ContactPage',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/terms',
    name: 'Terms of Service',
    title: 'Terms of Service | Design Forge',
    description: 'Terms that govern design commissions with Design Forge, Delhi, India.',
    type: 'WebPage',
    priority: '0.3',
    changefreq: 'yearly',
  },
  {
    path: '/privacy',
    name: 'Privacy Policy',
    title: 'Privacy Policy | Design Forge',
    description: 'How Design Forge handles project briefs, contact details and brand materials.',
    type: 'WebPage',
    priority: '0.3',
    changefreq: 'yearly',
  },
];

// Case study pages, one per project with a caseStudy entry in forgeData.ts.
const CASE_STUDIES = FORGE_PROJECTS.filter((p) => p.caseStudy);
const SERVICE_FOR_CATEGORY = { Logos: 'Logo Design', Branding: 'Brand Identity', Digital: 'Social Media Design', Print: 'Poster & Print' };
for (const p of CASE_STUDIES) {
  ROUTES.push({
    path: `/work/${p.caseStudy.slug}`,
    name: p.title,
    title: `${p.title} for ${p.client}: Case Study | Design Forge`,
    description: `${p.desc} ${SERVICE_FOR_CATEGORY[p.category]} by Design Forge, Delhi, delivered in ${p.duration}.`.slice(0, 300),
    type: 'WebPage',
    priority: '0.7',
    changefreq: 'monthly',
    project: p,
    image: abs(p.mockupPath || p.image),
  });
}

// ------------------------------------------------------- structured data
const organization = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: BRAND,
  alternateName: ['Design Forge Studio', 'DesignForge', 'The Design Forge'],
  url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: LOGO },
  image: OG_IMAGE,
  slogan: 'We don’t design. We forge.',
  description:
    'Design Forge is a Delhi-based visual identity and graphic design studio creating logos, brand identity systems, print collateral, social media design and UI/UX for startups, institutions and businesses.',
  email: CONTACT_INFO.email,
  telephone: CONTACT_INFO.phone,
  founder: { '@id': FOUNDER_ID },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Delhi',
    addressRegion: 'DL',
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Delhi' },
    { '@type': 'Country', name: 'India' },
    'Worldwide',
  ],
  knowsAbout: [
    'Logo design',
    'Brand identity design',
    'Visual identity',
    'Print design',
    'Poster design',
    'Social media design',
    'UI/UX design',
    'Design consultancy',
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '10:00', closes: '14:00' },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: CONTACT_INFO.phone,
    email: CONTACT_INFO.email,
    contactType: 'customer service',
    areaServed: 'IN',
    availableLanguage: ['en', 'hi'],
  },
  makesOffer: FORGE_SERVICES.map((s) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: s.title,
      description: s.desc,
      url: `${SITE}/services#${s.slug}`,
      provider: { '@id': ORG_ID },
    },
  })),
};

const founder = {
  '@type': 'Person',
  '@id': FOUNDER_ID,
  name: 'Yash Vasudeva',
  jobTitle: 'Founder & Creative Director',
  url: 'https://yashvasudeva.app/',
  worksFor: { '@id': ORG_ID },
};

const website = {
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: `${SITE}/`,
  name: BRAND,
  alternateName: ['Design Forge Studio', 'DesignForge'],
  inLanguage: 'en-IN',
  publisher: { '@id': ORG_ID },
};

function pageGraph(route) {
  const pageUrl = url(route.path);
  const page = {
    '@type': route.type,
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: route.title,
    description: route.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG_ID },
    primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
    dateModified: TODAY,
  };
  const graph = [website, organization, founder, page];

  if (route.path !== '/') {
    page.breadcrumb = { '@id': `${pageUrl}#breadcrumb` };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        ...(route.project
          ? [{ '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${SITE}/portfolio` }]
          : []),
        { '@type': 'ListItem', position: route.project ? 3 : 2, name: route.name, item: pageUrl },
      ],
    });
  }

  if (route.project) {
    const p = route.project;
    page.primaryImageOfPage = { '@type': 'ImageObject', url: route.image };
    page.mainEntity = {
      '@type': 'CreativeWork',
      '@id': `${pageUrl}#work`,
      name: p.title,
      genre: SERVICE_FOR_CATEGORY[p.category],
      description: p.desc,
      image: route.image,
      creator: { '@id': ORG_ID },
      sourceOrganization: { '@type': 'Organization', name: p.client },
      ...(p.caseStudy.brief ? { abstract: p.caseStudy.brief } : {}),
    };
  }

  if (route.path === '/services') {
    page.mainEntity = {
      '@type': 'ItemList',
      name: 'Design Forge services',
      itemListElement: FORGE_SERVICES.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          '@id': `${SITE}/services#${s.slug}`,
          name: s.title,
          serviceType: s.title,
          description: `${s.desc} Typical timeline: ${s.timeline}.`,
          provider: { '@id': ORG_ID },
          areaServed: 'Worldwide',
        },
      })),
    };
  }

  if (route.path === '/portfolio') {
    page.mainEntity = {
      '@type': 'ItemList',
      name: 'Design Forge portfolio',
      numberOfItems: FORGE_PROJECTS.length,
      itemListElement: FORGE_PROJECTS.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'CreativeWork',
          name: p.title,
          genre: p.category,
          description: p.desc,
          image: abs(p.image),
          creator: { '@id': ORG_ID },
        },
      })),
    };
  }

  if (route.path === '/contact') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: FAQ_ITEMS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer.join(' ') },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

// ---------------------------------------------------------- page bodies
const NAV = ROUTES.filter((r) => !['/terms', '/privacy'].includes(r.path) && !r.project);

const header = () => `
<header>
  <a href="/"><strong>${BRAND}</strong></a>
  <nav aria-label="Main">${NAV.map((r) => `<a href="${r.path}">${esc(r.name)}</a>`).join(' · ')}</nav>
</header>`;

const footer = () => `
<footer>
  <h2>Contact Design Forge</h2>
  <p>${esc(BRAND)} is a graphic design studio based in ${esc(CONTACT_INFO.location)}, working with clients worldwide. We reply to every brief within ${esc(CONTACT_INFO.responseTime)}.</p>
  <ul>
    <li>Email: <a href="mailto:${esc(CONTACT_INFO.email)}">${esc(CONTACT_INFO.email)}</a></li>
    <li>Phone: <a href="tel:${esc(telHref(CONTACT_INFO.phone))}">${esc(CONTACT_INFO.phone)}</a></li>
    ${CONTACT_INFO.workingHours.map((h) => `<li>${esc(h.day)}: ${esc(h.hours)}${h.hours === 'Closed' ? '' : ' IST'}</li>`).join('')}
  </ul>
  <p><a href="/terms">Terms of Service</a> · <a href="/privacy">Privacy Policy</a></p>
</footer>`;

const projectCard = (p) => `
<article>
  <h3>${p.caseStudy ? `<a href="/work/${esc(p.caseStudy.slug)}">${esc(p.title)}</a>` : esc(p.title)}</h3>
  <p>${esc(p.category)} · Client: ${esc(p.client)} · ${esc(p.duration)}</p>
  <img src="${esc(encodeURI(p.image))}" alt="${esc(`${p.title}, ${p.category.toLowerCase()} design by Design Forge for ${p.client}`)}" loading="lazy" width="600" height="600" />
  <p>${esc(p.desc)}</p>
  ${ul(p.what)}
</article>`;

const serviceBlock = (s, level = 3) => `
<section id="${esc(s.slug)}">
  <h${level}>${esc(s.title)}: ${esc(s.tagline)}</h${level}>
  <p>${esc(s.desc)}</p>
  <p>Typical timeline: ${esc(s.timeline)}.</p>
  <p>Deliverables:</p>
  ${ul(s.deliverables)}
</section>`;

const metrics = () =>
  `<ul>${STUDIO_METRICS.map((m) => `<li><strong>${esc(m.value)}</strong> ${esc(m.label)}</li>`).join('')}</ul>`;

const processSection = () => `
<section>
  <h2>How a Design Forge project works</h2>
  <ol>${PROCESS_STEPS.map((s) => `<li><strong>${esc(s.title)}:</strong> ${esc(s.desc)} ${esc(s.detail)}</li>`).join('')}</ol>
</section>`;

const testimonials = () => `
<section>
  <h2>What clients say about Design Forge</h2>
  ${CLIENT_TESTIMONIALS.map(
    (t) => `<blockquote><p>“${esc(t.quote)}”</p><footer>${esc(t.company)}, ${esc(t.role)}</footer></blockquote>`,
  ).join('')}
</section>`;

const faq = () => `
<section>
  <h2>Frequently asked questions</h2>
  ${FAQ_ITEMS.map((f) => `<h3>${esc(f.question)}</h3>${f.answer.map((a) => `<p>${esc(a)}</p>`).join('')}`).join('')}
</section>`;

const FEATURED_IDS = [8, 26, 6, 9, 10, 20, 11, 15, 5, 12];

const BODIES = {
  '/': () => `
<h1>We forge brands that ignite and endure.</h1>
<p><strong>Logos, brand identities, print and digital design.</strong> Design Forge is an independent studio in Delhi. We build every brand from research up, so it works everywhere it appears.</p>
<p><a href="/contact">Start a project</a> · <a href="/portfolio">See the portfolio</a></p>
${metrics()}
<section>
  <h2>Selected work</h2>
  ${FEATURED_IDS.map((id) => FORGE_PROJECTS.find((p) => p.id === id)).filter(Boolean).map(projectCard).join('')}
  <p><a href="/portfolio">View all ${FORGE_PROJECTS.length} projects</a></p>
</section>
${caseStudyList()}
<section>
  <h2>What we believe</h2>
  <p>Templates give everyone the same logo. We start from your business instead: research first, then sketches, then a mark refined until it holds up at every size, from a favicon to a shop sign. The result is a brand that looks like you, not a template.</p>
</section>
<section>
  <h2>Design services</h2>
  <ul>${FORGE_SERVICES.map((s) => `<li><a href="/services#${esc(s.slug)}">${esc(s.title)}</a>: ${esc(s.shortDesc)} (${esc(s.timeline)})</li>`).join('')}</ul>
</section>
${processSection()}
${testimonials()}`,

  '/portfolio': () => `
<h1>Portfolio</h1>
<p>${FORGE_PROJECTS.length} logo, branding, print and digital projects for clients in Delhi and beyond.</p>
${caseStudyList()}
${FORGE_PROJECTS.map(projectCard).join('')}
<p><a href="/contact">Commission a similar project</a></p>`,

  '/services': () => `
<h1>One studio, six disciplines.</h1>
<p><strong>Every discipline is delivered with the same commitment:</strong> original thinking, meticulous vector craft, and designs built to perform across physical and digital mediums.</p>
${FORGE_SERVICES.map((s) => serviceBlock(s, 2)).join('')}
${processSection()}
<p><a href="/portfolio">Inspect all completed works</a> · <a href="/contact">Start a project</a></p>`,

  '/about': () => `
<h1>Where Fire Meets Precision.</h1>
<p><strong>An independent design studio in Delhi.</strong> We make logos, brand identities, print and digital work for businesses that care how they look, and we build every piece from scratch.</p>
<p>Design Forge was founded by Yash Vasudeva and works from Delhi, India, with startups, institutions and modern businesses worldwide.</p>
${metrics()}
<section>
  <h2>Our values</h2>
  ${STUDIO_VALUES.map((v) => `<h3>${esc(v.title)}</h3><p>${esc(v.desc)}</p>`).join('')}
</section>
${processSection()}
<p><a href="/contact">Start a project</a></p>`,

  '/contact': () => `
<h1>Let’s forge your brand.</h1>
<p>Have a project in mind? Share your brief and our Delhi studio team will respond within ${esc(CONTACT_INFO.responseTime)} with a tailored scope and timeline.</p>
<p>Email <a href="mailto:${esc(CONTACT_INFO.email)}">${esc(CONTACT_INFO.email)}</a> or call <a href="tel:${esc(telHref(CONTACT_INFO.phone))}">${esc(CONTACT_INFO.phone)}</a>. You can also <a href="${esc(CONTACT_INFO.callLink)}">book a 20-minute call</a>.</p>
${faq()}`,

  '/terms': () => `
<h1>Terms of Service.</h1>
<p>All design commissions undertaken by Design Forge (Delhi, India) are governed by a written project scope specifying deliverables, timeline, and revision rounds prior to commencement.</p>
<p>Upon final settlement, full master vector and production rights (AI, EPS, SVG, PDF, PNG) transfer to the client for the commissioned brand identity, print, or digital system.</p>`,

  '/privacy': () => `
<h1>Privacy Policy.</h1>
<p>Design Forge respects client confidentiality. Project briefs, contact details, and proprietary brand materials submitted via our intake forms or direct studio email (${esc(CONTACT_INFO.email)}) are used strictly to scope and deliver your commission.</p>
<p>We never sell or distribute client contact records to third parties.</p>`,
};

const caseStudyBody = (p) => {
  const quote = CLIENT_TESTIMONIALS.find((t) => t.company === p.client || p.client.startsWith(t.company));
  return `
<p><a href="/portfolio">Portfolio</a> / Case study</p>
<h1>${esc(p.title)}</h1>
<p>${esc(p.category)} · ${esc(p.client)}</p>
<p>${esc(p.desc)}</p>
<ul><li>Client: ${esc(p.client)}</li><li>Discipline: ${esc(SERVICE_FOR_CATEGORY[p.category])}</li><li>Timeline: ${esc(p.duration)}</li></ul>
<img src="${esc(encodeURI(p.mockupPath || p.image))}" alt="${esc(`${p.title}, ${p.category.toLowerCase()} work by Design Forge for ${p.client}`)}" width="1200" height="750" />
${p.caseStudy.brief ? `<h2>The brief</h2><p>${esc(p.caseStudy.brief)}</p>` : ''}
<h2>What we delivered</h2>
${ul(p.what)}
${p.caseStudy.outcome ? `<h2>The result</h2><p>${esc(p.caseStudy.outcome)}</p>` : ''}
${quote ? `<blockquote><p>“${esc(quote.quote)}”</p><footer>${esc(quote.company)}, ${esc(quote.role)}</footer></blockquote>` : ''}
<h2>Colour palette</h2>
${ul(Array.from(new Set([p.palette.bg, p.palette.fg, p.palette.accent])))}
<p><a href="/contact">Start a project like this</a></p>
<h2>More case studies</h2>
<ul>${CASE_STUDIES.filter((c) => c !== p).map((c) => `<li><a href="/work/${esc(c.caseStudy.slug)}">${esc(c.title)}</a> for ${esc(c.client)}</li>`).join('')}</ul>`;
};

const caseStudyList = () => `
<section>
  <h2>Case studies</h2>
  <ul>${CASE_STUDIES.map((c) => `<li><a href="/work/${esc(c.caseStudy.slug)}">${esc(c.title)}</a> for ${esc(c.client)}: ${esc(c.desc)}</li>`).join('')}</ul>
</section>`;

// Plain, readable styling for the brief moment before React takes over.
const PRERENDER_STYLE =
  '<style>#prerender{max-width:1100px;margin:0 auto;padding:24px 20px 64px;font-family:"Plus Jakarta Sans",system-ui,sans-serif;line-height:1.6;color:#141414}#prerender a{color:#901a1d}#prerender img{max-width:100%;height:auto}#prerender nav a{margin-right:4px}</style>';

// ----------------------------------------------------------------- head
function headTags(route) {
  const pageUrl = url(route.path);
  const t = esc(route.title);
  const d = esc(route.description);
  return `<title>${t}</title>
    <meta name="description" content="${d}" />
    <link rel="canonical" href="${pageUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${BRAND}" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:url" content="${pageUrl}" />
    <meta property="og:title" content="${t}" />
    <meta property="og:description" content="${d}" />
    <meta property="og:image" content="${route.image || OG_IMAGE}" />
    ${route.image ? '' : '<meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />'}
    <meta property="og:image:alt" content="Design Forge, logo and brand identity design studio in Delhi" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${t}" />
    <meta name="twitter:description" content="${d}" />
    <meta name="twitter:image" content="${route.image || OG_IMAGE}" />
    ${ld(pageGraph(route))}`;
}

// ---------------------------------------------------------------- build
const template = readFileSync(join(DIST, 'index.html'), 'utf8');
const HEAD_RE = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
const BODY_MARK = '<!-- seo:body -->';
if (!HEAD_RE.test(template) || !template.includes(BODY_MARK)) {
  throw new Error('prerender: seo markers missing from dist/index.html');
}

for (const route of ROUTES) {
  const content = route.project ? caseStudyBody(route.project) : BODIES[route.path]();
  const body = `${PRERENDER_STYLE}<div id="prerender">${header()}<main>${content}</main>${footer()}</div>`;
  const html = template.replace(HEAD_RE, headTags(route)).replace(BODY_MARK, body);
  const file = route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`;
  mkdirSync(dirname(join(DIST, file)), { recursive: true });
  writeFileSync(join(DIST, file), html);
}

// sitemap.xml (with image entries so portfolio work can show in image search)
const imageTags = (route) => {
  const imgs = route.project ? [route.project] : route.path === '/portfolio' ? FORGE_PROJECTS : route.path === '/' ? FORGE_PROJECTS.filter((p) => FEATURED_IDS.includes(p.id)) : [];
  return imgs
    .map((p) => `\n    <image:image><image:loc>${esc(abs(p.image))}</image:loc></image:image>`)
    .join('');
};
writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${ROUTES.map(
  (r) => `  <url>
    <loc>${url(r.path)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>${imageTags(r)}
  </url>`,
).join('\n')}
</urlset>
`,
);

// robots.txt: open to search engines and AI search / answer crawlers.
const AI_BOTS = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'DuckAssistBot'];
writeFileSync(
  join(DIST, 'robots.txt'),
  `# Design Forge welcomes search engines and AI answer engines.
User-agent: *
Allow: /

${AI_BOTS.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}

Sitemap: ${SITE}/sitemap.xml
`,
);

// llms.txt (https://llmstxt.org): a plain summary AI assistants can quote.
writeFileSync(
  join(DIST, 'llms.txt'),
  `# ${BRAND}

> Design Forge is an independent graphic design and visual identity studio based in Delhi, India, founded by Yash Vasudeva. It designs logos, brand identity systems, print collateral, social media graphics and UI/UX for startups, institutions and businesses in India and worldwide. ${STUDIO_METRICS.map((m) => `${m.value} ${m.label.toLowerCase()}`).join(', ')}.

## Contact
- Email: ${CONTACT_INFO.email}
- Phone: ${CONTACT_INFO.phone}
- Location: ${CONTACT_INFO.location} (works with clients worldwide)
- Hours: ${CONTACT_INFO.workingHours.map((h) => `${h.day} ${h.hours}`).join('; ')} (IST)
- Reply time: ${CONTACT_INFO.responseTime}
- Start a project: ${SITE}/contact
- Book a 20-minute call: email ${CONTACT_INFO.email} with the subject "Discovery call"

## Services
${FORGE_SERVICES.map((s) => `- [${s.title}](${SITE}/services#${s.slug}): ${s.desc} Timeline: ${s.timeline}. Deliverables: ${s.deliverables.join(', ')}.`).join('\n')}

## Process
${PROCESS_STEPS.map((s) => `${s.num}. ${s.title}: ${s.desc}`).join('\n')}

## Pages
${ROUTES.map((r) => `- [${r.name}](${url(r.path)}): ${r.description}`).join('\n')}

## Case studies
${CASE_STUDIES.map((c) => `- [${c.title} for ${c.client}](${url(`/work/${c.caseStudy.slug}`)}): ${c.desc}`).join('\n')}

## Selected work
${FORGE_PROJECTS.map((p) => `- ${p.title} (${p.category}, client: ${p.client}): ${p.desc}`).join('\n')}

## FAQ
${FAQ_ITEMS.map((f) => `### ${f.question}\n${f.answer.join(' ')}`).join('\n\n')}
`,
);

console.log(`prerender: wrote ${ROUTES.length} pages, sitemap.xml, robots.txt and llms.txt to ${DIST}`);
