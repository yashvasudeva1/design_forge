// Runs after `vite build`. The site is a client-side app, so on its own every URL would send
// crawlers the same empty page. This writes real HTML for each page from the same React pages
// visitors see, with its own tags and structured data, plus sitemap.xml and llms.txt.
import { readFileSync, writeFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import Footer from '../src/components/Footer'
import Navbar from '../src/components/Navbar'
import { projects } from '../src/data/projects'
import { services } from '../src/data/services'
import { EMAIL, PHONES, SITE, faqs, pages } from '../src/data/site'
import About from '../src/pages/About'
import Contact from '../src/pages/Contact'
import Home from '../src/pages/Home'
import Portfolio from '../src/pages/Portfolio'
import Services from '../src/pages/Services'

const DIST = process.argv[2] || 'dist'
const components = { '/': Home, '/portfolio': Portfolio, '/services': Services, '/about': About, '/contact': Contact }

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const ORG = { '@id': `${SITE}/#organization` }
const WEBSITE = { '@id': `${SITE}/#website` }
const FOUNDER = { '@id': `${SITE}/#founder` }
const OG_IMAGE = `${SITE}/og.jpg`
const projectImage = (p) => p.image.replace('/upload/', '/upload/f_auto,q_auto,w_1200/')

const organization = {
  '@type': ['Organization', 'ProfessionalService'],
  ...ORG,
  name: 'Design Forge',
  url: `${SITE}/`,
  logo: `${SITE}/Graphic%20(11).png`,
  image: OG_IMAGE,
  description: pages['/'].description,
  foundingDate: '2020',
  founder: FOUNDER,
  email: EMAIL,
  telephone: PHONES,
  priceRange: '$$',
  address: { '@type': 'PostalAddress', addressLocality: 'Delhi', addressCountry: 'IN' },
  areaServed: ['Delhi', 'India', 'Worldwide'],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '10:00', closes: '14:00' },
  ],
  knowsAbout: services.map((s) => s.title),
  sameAs: ['https://www.instagram.com/thedesignforge/'],
}

const list = (name, items) => ({
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })),
})

const mainEntity = {
  '/about': ORG,
  '/contact': ORG,
  '/services': list('Design Forge services', services.map((s) => ({
    '@type': 'Service',
    '@id': `${SITE}/services#${s.slug}`,
    url: `${SITE}/services#${s.slug}`,
    name: s.title,
    serviceType: s.title,
    description: `${s.desc} Takes ${s.timeline}.`,
    provider: ORG,
    areaServed: 'Worldwide',
  }))),
  '/portfolio': list('Design Forge projects', projects.map((p) => ({
    '@type': 'CreativeWork',
    name: p.title,
    genre: p.category,
    description: p.desc,
    image: projectImage(p),
    creator: ORG,
  }))),
}

const graph = (path) => {
  const { name, title, description, type = 'WebPage' } = pages[path]
  const url = SITE + path
  const nodes = [
    { '@type': 'WebSite', ...WEBSITE, url: `${SITE}/`, name: 'Design Forge', inLanguage: 'en-IN', publisher: ORG },
    organization,
    { '@type': 'Person', ...FOUNDER, name: 'Yash Vasudeva', jobTitle: 'Founder', worksFor: ORG },
    {
      '@type': type,
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: 'en-IN',
      isPartOf: WEBSITE,
      about: ORG,
      ...(mainEntity[path] && { mainEntity: mainEntity[path] }),
    },
  ]
  if (path !== '/') {
    nodes.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name, item: url },
      ],
    })
  }
  if (path === '/contact') {
    nodes.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    })
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c')
}

const head = (path) => {
  const title = esc(pages[path].title)
  const description = esc(pages[path].description)
  return `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${SITE + path}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Design Forge" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:url" content="${SITE + path}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="We forge brands that endure. Design Forge, Delhi" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${OG_IMAGE}" />
    <script type="application/ld+json">${graph(path)}</script>`
}

const template = readFileSync(`${DIST}/index.html`, 'utf8')
const HEAD = /<!-- seo:start -->[\s\S]*<!-- seo:end -->/
const ROOT = '<div id="root"></div>'
if (!HEAD.test(template) || !template.includes(ROOT)) throw new Error('prerender: markers missing from index.html')

for (const [path, Page] of Object.entries(components)) {
  const body = renderToStaticMarkup(
    <StaticRouter location={path}>
      <Navbar />
      <main><Page /></main>
      <Footer />
    </StaticRouter>,
  )
  const html = template
    .replace(HEAD, () => head(path))
    .replace(ROOT, () => `<div id="root"><div id="prerender">${body}</div></div>`)
  writeFileSync(`${DIST}${path === '/' ? '/index' : path}.html`, html)
}

const today = new Date().toISOString().slice(0, 10)
const images = projects.map((p) => `<image:image><image:loc>${esc(projectImage(p))}</image:loc></image:image>`).join('')
writeFileSync(`${DIST}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${Object.keys(pages).map((path) => `  <url><loc>${SITE + path}</loc><lastmod>${today}</lastmod>${path === '/portfolio' ? images : ''}</url>`).join('\n')}
</urlset>
`)

writeFileSync(`${DIST}/llms.txt`, `# Design Forge

> ${faqs[0].a}

## Contact
- Email: ${EMAIL}
- Phone: ${PHONES.join(', ')}
- Location: Delhi, India
- Hours: Monday to Friday 9 AM–6 PM, Saturday 10 AM–2 PM (IST)
- Instagram: https://www.instagram.com/thedesignforge/

## Pages
${Object.entries(pages).map(([path, p]) => `- [${p.name}](${SITE + path}): ${p.description}`).join('\n')}

## Services
${services.map((s) => `- [${s.title}](${SITE}/services#${s.slug}): ${s.desc} Takes ${s.timeline}. Includes: ${s.deliverables.join(', ')}.`).join('\n')}

## Work
${projects.map((p) => `- [${p.title}](${SITE}/portfolio?project=${p.id}) (${p.category}, client: ${p.client}): ${p.desc}`).join('\n')}

## Questions
${faqs.map(({ q, a }) => `### ${q}\n${a}`).join('\n\n')}
`)

console.log(`prerendered ${Object.keys(components).length} pages, sitemap.xml and llms.txt into ${DIST}`)
