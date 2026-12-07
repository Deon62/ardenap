// Generates the static pages (shared head, header, footer). Edit here, then run: node scripts/build.mjs
import { writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { legalDocs, COMPANY_NO, ODPC_REG, EFFECTIVE, DPO, PHONE } from './legal.mjs'

const OUT = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), '..')
const SITE = 'https://corp.ardena.co.ke'
const COMPANY = 'Ardena Platforms Africa Ltd'
const EMAIL = 'info@ardena.co.ke'
const PLAY = 'https://play.google.com/store/apps/dev?id=6656048407762494190'
const APPSTORE = 'https://apps.apple.com/ke/developer/ardena-platforms-africa-ltd/id6771888695'
// Every form posts here (Formspree delivers each submission to the company inbox).
// Contract: multipart/form-data POST with header Accept: application/json; a 2xx
// response means the submission was stored, anything else carries { errors: [{ message }] }.
// Each form sends a hidden form_type ("Contact Enquiry", "Partnership Interest",
// "Investor Interest") and _subject so submissions can be told apart.
const FORM = 'https://formspree.io/f/maqawyjz'
const PRIVACY = '/privacy'
const TERMS = '/terms'
const ext = 'target="_blank" rel="noopener"'

const nav = [
  { href: '/about', label: 'About', key: 'about' },
  { href: '/products', label: 'Products', key: 'products' },
  { href: '/services', label: 'Services', key: 'services' },
  { href: '/team', label: 'Team', key: 'team' },
  { href: '/partner', label: 'Partner', key: 'partner' },
  { href: '/investors', label: 'Investors', key: 'investors' },
  { href: '/contact', label: 'Contact', key: 'contact' },
]

/* ---------------- Shared chrome ---------------- */
const esc = (t) => t.replace(/&(?![a-z#0-9]+;)/g, '&amp;').replace(/"/g, '&quot;')
const plain = (t) => t.replace(/&rsquo;/g, '’').replace(/&ldquo;|&rdquo;/g, '"').replace(/&amp;/g, '&').replace(/<[^>]+>/g, '')

const ORG = {
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: COMPANY,
  alternateName: 'Ardena Platforms',
  url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: `${SITE}/assets/icon-512.png`, width: 512, height: 512 },
  foundingDate: '2026-03-17',
  description: 'Nakuru-based technology company building its own platforms (Ardena, als and Tickopedia) and delivering software development, AI solutions, business automation, consultancy and digital commerce for businesses across Africa.',
  address: { '@type': 'PostalAddress', addressLocality: 'Nakuru', addressCountry: 'KE' },
  email: EMAIL,
  founder: { '@type': 'Person', name: 'Deon Orina', jobTitle: 'CEO and Founder', sameAs: ['https://www.linkedin.com/in/deonorinahq', 'https://x.com/_deongideon'] },
  sameAs: ['https://ardena.co.ke', 'https://als.ardena.co.ke', 'https://tickopedia.com', PLAY, APPSTORE],
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: EMAIL, areaServed: 'Africa', availableLanguage: ['English'] }],
}
const WEBSITE = { '@type': 'WebSite', '@id': `${SITE}/#website`, name: COMPANY, url: `${SITE}/`, publisher: { '@id': `${SITE}/#organization` }, inLanguage: 'en' }
const faqSchema = (id, items) => ({
  '@type': 'FAQPage', '@id': id,
  mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })),
})

const head = ({ title, description, social, path, crumb, schema = [] }) => {
  const url = `${SITE}${path}`
  const graph = [ORG, WEBSITE, {
    '@type': 'WebPage', '@id': `${url}#webpage`, url, name: plain(title), description: plain(description),
    isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${SITE}/#organization` }, inLanguage: 'en',
  }]
  if (crumb) graph.push({ '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: crumb, item: url },
  ] })
  graph.push(...schema)
  const t = esc(title), d = esc(description), s = esc(social || description)
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${t}</title>
  <meta name="description" content="${d}" />
  <link rel="canonical" href="${url}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
  <meta name="author" content="${COMPANY}" />
  <meta name="theme-color" content="#2f2455" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${COMPANY}" />
  <meta property="og:locale" content="en_KE" />
  <meta property="og:title" content="${t}" />
  <meta property="og:description" content="${s}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}/assets/icon-512.png" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${t}" />
  <meta name="twitter:description" content="${s}" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png" />
  <link rel="icon" type="image/png" sizes="96x96" href="/assets/favicon-96.png" />
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/styles.css" />
  <script type="application/ld+json">
  ${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/\n/g, '\n  ')}
  </script>
</head>`
}

const header = (active) => `
<body class="tone-white">
  <a class="skip" href="#main">Skip to content</a>
  <header class="nav-wrap">
    <div class="nav">
      <a class="nav-logo" href="/" aria-label="${COMPANY}, home"><img src="/assets/ardena.svg" alt="${COMPANY}" width="98" height="21" /></a>
      <nav class="nav-links" aria-label="Primary">
        ${nav.map((n) => `<a href="${n.href}"${n.key === active ? ' aria-current="page"' : ''}>${n.label}</a>`).join('\n        ')}
      </nav>
      <div class="nav-cta"><a class="btn btn-line btn-sm" href="/partner">Partner with us</a><a class="btn btn-cta btn-sm" href="/contact">Get in touch</a></div>
      <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><span class="i-open">Menu</span><span class="i-close">Close</span></button>
    </div>
  </header>
  <div id="mobile-menu" class="mobile-menu tone-purple">
    <nav aria-label="Mobile">
      <ul>
        <li><a href="/"${active === 'home' ? ' aria-current="page"' : ''}>Home</a></li>
        ${nav.map((n) => `<li><a href="${n.href}"${n.key === active ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('\n        ')}
      </ul>
    </nav>
    <div class="actions">
      <a class="btn btn-cta" href="/contact">Get in touch</a>
      <a class="btn btn-line" href="/partner">Partner with us</a>
      <a class="btn btn-line" href="mailto:${EMAIL}">${EMAIL}</a>
    </div>
  </div>
  <div class="mobile-bar" aria-label="Quick actions">
    <a class="btn btn-cta" href="/contact">Get in touch</a>
    <a class="btn btn-line" href="/partner">Partner with us</a>
  </div>
  <main id="main">`

const footer = (note = '') => `
  </main>
  <footer class="footer tone-white">
    <div class="container">
      <div class="footer-top">
        <div>
          <a href="/" aria-label="${COMPANY}, home"><img src="/assets/ardena.svg" alt="${COMPANY}" width="98" height="21" /></a>
          <p>${COMPANY}. Incorporated 17 March 2026 in Nakuru, Kenya. Our own platforms, and software, AI, automation and commerce for businesses across Africa.</p>
        </div>
        <div class="footer-cols">
          <div><h2>Company</h2><ul><li><a href="/about">About</a></li><li><a href="/services">Services</a></li><li><a href="/team">Team</a></li><li><a href="/partner">Partner</a></li><li><a href="/investors">Investor Relations</a></li><li><a href="/contact">Contact</a></li></ul></div>
          <div><h2>Products</h2><ul><li><a href="https://ardena.co.ke" ${ext}>Ardena</a></li><li><a href="https://als.ardena.co.ke" ${ext}>als</a></li><li><a href="https://tickopedia.com" ${ext}>Tickopedia</a></li><li><a href="/products">All products</a></li></ul></div>
          <div><h2>Apps</h2><ul><li><a href="${PLAY}" ${ext}>Google Play</a></li><li><a href="${APPSTORE}" ${ext}>App Store</a></li></ul></div>
          <div><h2>Connect</h2><ul><li><a href="mailto:${EMAIL}">${EMAIL}</a></li><li><a href="/partner#interest">Partnerships</a></li></ul></div>
        </div>
      </div>${note ? `
      <p class="footer-note">${note}</p>` : ''}
      <div class="footer-legal">
        <p>&copy; <span data-year>2026</span> ${COMPANY}. Registered in Kenya${COMPANY_NO ? `, company no. ${COMPANY_NO}` : ''}.</p>
        <ul class="legal-links"><li><a href="/legal">Legal</a></li><li><a href="${PRIVACY}">Privacy Notice</a></li><li><a href="${TERMS}">Terms of Use</a></li><li><a href="/terms-of-business">Terms of Business</a></li><li><a href="/investors">Investor Relations</a></li><li><a href="mailto:${EMAIL}">${EMAIL}</a></li></ul>
      </div>
    </div>
  </footer>
  <script src="/script.js" defer></script>
</body>
</html>
`

const page = (file, meta, active, body, { footerNote = '' } = {}) => {
  writeFileSync(join(OUT, file), head(meta) + header(active) + body + footer(footerNote))
  console.log('wrote', file)
}

/* ---------------- Reusable blocks ---------------- */
const pageHero = (title, lede, actions = '', eyebrow = '') => `
    <section class="page-hero tone-white" aria-labelledby="page-title">
      <div class="container">
        ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
        <h1 id="page-title" class="display mw-16">${title}</h1>
        <div class="hero-foot">
          <p class="lede mw-prose" style="margin:0">${lede}</p>
          ${actions ? `<div class="actions">${actions}</div>` : ''}
        </div>
      </div>
    </section>
`

const closing = (title, actions) => `
    <section class="closing tone-navy" aria-labelledby="closing-title">
      <div class="container">
        <h2 id="closing-title" class="display mw-16 reveal">${title}</h2>
        <div class="reveal"><a class="mail" href="mailto:${EMAIL}">${EMAIL}</a></div>
        <div class="actions mt-5 reveal">${actions}</div>
      </div>
    </section>
`

const faqBlock = (id, title, intro, items) => `
    <section class="section tone-white" aria-labelledby="${id}">
      <div class="container cols">
        <div class="aside">
          <h2 id="${id}" class="h2">${title}</h2>
          <p class="body mt-3">${intro}</p>
        </div>
        <div class="faq">
          ${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n          ')}
        </div>
      </div>
    </section>
`

/* ---------------- Content ---------------- */
const products = [
  { id: 'ardena', name: 'Ardena', sector: 'Mobility', url: 'https://ardena.co.ke', host: 'ardena.co.ke', line: 'Rent a verified car, list your own or hire a chauffeur. Peer-to-peer car rental across Kenya.' },
  { id: 'als', name: 'als', sector: 'Education', url: 'https://als.ardena.co.ke', host: 'als.ardena.co.ke', line: 'An AI study companion that answers only from a student&rsquo;s own notes, citing the page.' },
  { id: 'tickopedia', name: 'Tickopedia', sector: 'Live events', url: 'https://tickopedia.com', host: 'tickopedia.com', line: 'Event discovery and secure digital tickets, with QR check-in and an organiser dashboard.' },
]

const services = [
  { id: 'software', name: 'Software development', short: 'Web platforms, Android and iOS apps, APIs and the backends behind them.',
    body: 'From a first prototype to a platform with thousands of users. We design, build and ship web applications, Android and iOS apps, and the APIs, databases and admin tools that keep them running, documented so your team can own them after handover.',
    items: ['Web platforms, portals and dashboards', 'Android and iOS apps, through store release', 'APIs, backends and admin panels', 'Payment and M-Pesa integrations', 'Maintenance, hosting and support'],
    note: 'Ardena and Tickopedia run on web, Android and iOS, built and published by us.' },
  { id: 'ai', name: 'AI solutions', short: 'Assistants grounded in your documents, extraction, and AI inside your product.',
    body: 'We put AI to work where it pays for itself: assistants that answer from your documents and cite their source, extraction that turns PDFs and forms into structured data, and AI features inside the products you already run. Every system is evaluated before launch and built so your data stays yours.',
    items: ['Assistants grounded in your documents', 'Customer support on web and WhatsApp', 'Document reading and data extraction', 'AI features in existing products', 'Evaluation, guardrails and data privacy'],
    note: 'als answers students from their own notes, with every answer cited to the page.' },
  { id: 'automation', name: 'Business automation', short: 'Workflows, integrations, reconciliation and reports that run themselves.',
    body: 'Most businesses lose hours every week to copy and paste between systems, manual reconciliation and reports built by hand. We map those processes, then connect your tools and automate them, with clear logs and alerts so nothing fails quietly.',
    items: ['Workflow and approval automation', 'System integrations (CRM, ERP, accounting)', 'M-Pesa and bank reconciliation', 'Automated reports and dashboards', 'SMS, email and WhatsApp notifications'],
    note: 'The weekly report that takes someone a full day, running on a schedule instead.' },
  { id: 'consultancy', name: 'Technology consultancy', short: 'Strategy, architecture reviews and product scoping before you spend.',
    body: 'Independent advice from people who build and run production systems. We help you decide what to build, buy or skip; review architecture and code; scope products into realistic plans and budgets; and prepare for data protection obligations under Kenyan law.',
    items: ['Technology strategy and roadmaps', 'Product scoping and MVP planning', 'Architecture and code reviews', 'Build or buy, and vendor selection', 'Data protection and security readiness'],
    note: 'Starts with a short discovery sprint and a written recommendation you keep.' },
  { id: 'commerce', name: 'Digital commerce', short: 'Online stores, marketplaces, bookings and ticketing that sell.',
    body: 'Online stores, marketplaces, bookings and ticketing, with the checkout, payments, inventory and notifications that actually make money. We build for how customers in Africa pay: M-Pesa first, cards too, on connections that are not always fast.',
    items: ['Online stores and catalogues', 'Marketplaces and multi-vendor platforms', 'Bookings, rentals and ticketing', 'M-Pesa and card checkout', 'Orders, inventory and delivery tracking'],
    note: 'Ardena is a two-sided marketplace; Tickopedia sells and scans tickets.' },
  { id: 'payments', name: 'Payments and fintech integration', short: 'M-Pesa, cards and bank transfers, with payouts and reconciliation.',
    body: 'We connect your product to the payment rails customers in Africa actually use (M-Pesa, cards and bank transfers) and build the money flows around them: checkout, payouts to vendors or hosts, refunds, wallets and the reconciliation that keeps finance happy.',
    items: ['M-Pesa STK Push, C2B and B2C', 'Card and bank payment gateways', 'Payouts, splits and commissions', 'Wallets, invoicing and subscriptions', 'Reconciliation and payment reporting'],
    note: 'Ardena and Tickopedia take payments and handle bookings end to end.' },
  { id: 'cloud', name: 'Cloud hosting and DevOps', short: 'Hosting, deployments, backups and monitoring for a monthly fee.',
    body: 'We host and run your applications so you don&rsquo;t have to. Cloud setup, deployments that ship in minutes, backups, monitoring and alerts, managed for a predictable monthly fee, or set up and handed over to your own team.',
    items: ['Managed hosting for web apps and APIs', 'Cloud setup on AWS, GCP, Azure and more', 'CI/CD pipelines and automated deploys', 'Backups, monitoring and uptime alerts', 'Cloud cost reviews and optimisation'],
    note: 'We run our own products in production. The same setup protects yours.' },
  { id: 'maintenance', name: 'Maintenance and support', short: 'Fixes, upgrades and agreed response times, whoever built it.',
    body: 'Launch is the start, not the end. Our monthly support plans cover bug fixes, security updates, dependency and OS upgrades, app store compliance and small improvements, with agreed response times, whether we built the software or someone else did.',
    items: ['Bug fixes and security patches', 'Framework, library and OS upgrades', 'App store compliance updates', 'Performance and uptime monitoring', 'Monthly hours for improvements'],
    note: 'Inherited a system with no one to look after it? We take over existing codebases too.' },
  { id: 'data', name: 'Data and analytics', short: 'Dashboards and reports people actually open.',
    body: 'We bring your data together from sales, payments, operations and spreadsheets, then turn it into dashboards and reports people actually open. Clean pipelines underneath, clear numbers on top.',
    items: ['Dashboards and business intelligence', 'Data pipelines and warehousing', 'Automated KPI reports', 'Spreadsheet to system migrations', 'Forecasting and trend analysis'],
    note: 'Pairs well with automation: reports that build and send themselves.' },
  { id: 'design', name: 'UI/UX and product design', short: 'Research, flows, interfaces and prototypes.',
    body: 'Research, flows, wireframes, interface design and clickable prototypes, as a standalone service or before we build. We design for real conditions: small screens, slow networks and first-time users.',
    items: ['User research and journey mapping', 'Wireframes and clickable prototypes', 'Interface and visual design', 'Design systems and brand UI', 'Usability testing and redesigns'],
    note: 'Every screen in Ardena, als and Tickopedia was designed in-house.' },
  { id: 'training', name: 'AI training for teams', short: 'Hands-on workshops on using AI safely at work.',
    body: 'Practical, hands-on workshops that show your team how to use AI tools in their actual work (writing, research, analysis and customer service) and where not to use them, so company and customer data stays protected.',
    items: ['Hands-on workshops by role', 'AI for productivity and operations', 'Prompting and workflow design', 'Safe-use policies and guidelines', 'Leadership briefings on AI strategy'],
    note: 'Delivered on-site across Kenya or remotely, for teams of any size.' },
  { id: 'talent', name: 'Developer outsourcing', short: 'Developers, designers and QA who join your team.',
    body: 'Experienced developers, designers and QA engineers who join your team, work in your tools and follow your process. Scale up for a launch, cover a skills gap, or build a long-term remote team in East Africa.',
    items: ['Dedicated developers (web, mobile, backend)', 'Designers and QA engineers', 'Short-term or long-term placements', 'Works in your tools and time zone', 'Managed by us, directed by you'],
    note: 'Flexible monthly contracts: scale the team up or down as the work changes.' },
]

const plans = `
        <div class="plans reveal">
          <article class="plan">
            <h3>Project</h3>
            <p>A fixed scope, timeline and price, agreed before we start. Best for a new app, platform, store or automation.</p>
            <ul><li>Written scope and fixed price</li><li>Demo every one or two weeks</li><li>Code and documents handed over</li><li>Store release included</li></ul>
            <a class="btn btn-line" href="/contact">Start a project</a>
          </article>
          <article class="plan featured">
            <span class="tag">Most flexible</span>
            <h3>Dedicated team</h3>
            <p>Engineers and a designer working as an extension of your team on a monthly retainer. Best for evolving products.</p>
            <ul><li>Developers, designer and lead</li><li>Monthly plan, adjust as you grow</li><li>Weekly progress updates</li><li>Scale up or down with notice</li></ul>
            <a class="btn btn-cta" href="/contact">Build a team</a>
          </article>
          <article class="plan">
            <h3>Advisory</h3>
            <p>A discovery sprint, architecture review or ongoing technical advice, delivered as a written recommendation.</p>
            <ul><li>Discovery sprint</li><li>Architecture and code review</li><li>Build or buy advice</li><li>A written plan you keep</li></ul>
            <a class="btn btn-line" href="/contact">Book a call</a>
          </article>
        </div>`

/* ================= HOME ================= */
const homeFaq = [
  ['What does Ardena Platforms Africa Ltd do?', 'Two things. We build and run our own products (Ardena, als and Tickopedia) and we work with other businesses on software, AI, automation, commerce, payments, hosting and more. The company is registered in Kenya and based in Nakuru.'],
  ['Do you take on client projects?', 'Yes. See <a class="link" href="/services">our services</a>, then send a short brief through the <a class="link" href="/contact">contact form</a>. We reply within one business day.'],
  ['What is als?', 'An AI study companion that works only with a student&rsquo;s own coursework. It answers from uploaded notes, slides and past papers and cites the lecture and page. Coursework is never used to train models. More at <a class="link" href="https://als.ardena.co.ke" target="_blank" rel="noopener">als.ardena.co.ke</a>.'],
  ['What is Tickopedia?', 'Our event discovery and ticketing platform. Attendees find events and buy secure digital tickets; organisers publish events, sell tickets and check people in by QR code. More at <a class="link" href="https://tickopedia.com" target="_blank" rel="noopener">tickopedia.com</a>.'],
  ['Where can I download your apps?', `On our <a class="link" href="${PLAY}" target="_blank" rel="noopener">Google Play developer page</a> and our <a class="link" href="${APPSTORE}" target="_blank" rel="noopener">App Store developer page</a>.`],
  ['How do I partner with Ardena?', 'We work with vehicle hosts and fleets, insurers, event organisers, schools and businesses. Head to the <a class="link" href="/partner">Partner page</a> and send an interest form.'],
]

page('index.html', {
  title: 'Ardena Platforms Africa Ltd | Technology Company in Nakuru, Kenya',
  description: 'Ardena Platforms Africa Ltd is a Nakuru technology company. We ship our own products (Ardena, als and Tickopedia) and deliver software development, AI solutions, business automation, consultancy and digital commerce for businesses across Africa.',
  social: 'We build and ship our own products (Ardena, als and Tickopedia) and build web and mobile software for businesses across Africa.',
  path: '/',
  schema: [faqSchema(`${SITE}/#faq`, homeFaq)],
}, 'home', `
    <section class="hero tone-white" aria-labelledby="hero-title">
      <div class="container">
        <h1 id="hero-title" class="display mw-16">Building the platforms Africa runs on.</h1>
        <div class="hero-foot">
          <p class="lede mw-prose" style="margin:0">Ardena Platforms Africa is a technology company in Nakuru. We ship our own products, and we build software, AI and automation for the businesses shaping Africa&rsquo;s next decade.</p>
          <div class="actions"><a class="btn btn-cta" href="/contact">Start a project</a><a class="btn btn-line" href="/services">See services</a></div>
        </div>
      </div>
    </section>

    <section class="section tone-white" aria-labelledby="products-title">
      <div class="container cols">
        <div class="aside">
          <h2 id="products-title" class="h2">Our products</h2>
          <p class="body mt-3 mw-prose">Three platforms, all live today, all built in-house by the same team that builds for our clients.</p>
        </div>
        <ul class="index reveal">
          ${products.map((p) => `<li><a href="/products#${p.id}"><h3>${p.name}</h3><p>${p.line}</p><span class="go" aria-hidden="true">&rarr;</span></a></li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <section class="section tone-purple" aria-labelledby="why-title">
      <div class="container">
        <h2 id="why-title" class="h2 mw-20">Africa doesn&rsquo;t need borrowed software. It needs its own.</h2>
        <p class="big-text mt-5 reveal" style="max-width:52rem">Most platforms are built elsewhere and retrofitted for African users, networks and payments. We start here: M-Pesa first, low bandwidth, local behaviour, then build to a world-class standard.</p>
        <div class="columns four mt-6">
          <div><h3>Africa-native thinking</h3><p>Every decision starts with local payments, connectivity and regulation, not global averages.</p></div>
          <div><h3>Radical simplicity</h3><p>We remove friction until the product feels obvious to a first-time user.</p></div>
          <div><h3>Trust by default</h3><p>Security, compliance and privacy are requirements from the first line of code.</p></div>
          <div><h3>We ship what we sell</h3><p>Three products live on the web and both app stores. We build for you what we already run.</p></div>
        </div>
      </div>
    </section>

    <section class="section tone-white" aria-labelledby="services-title">
      <div class="container cols">
        <div class="aside">
          <h2 id="services-title" class="h2">Services</h2>
          <p class="body mt-3 mw-prose">Everything we learned shipping our own platforms (the architecture, the payments, the AI, the store releases) we bring to your project.</p>
          <p class="mt-4"><a class="link" href="/services">All twelve services</a></p>
        </div>
        <ul class="index reveal">
          ${services.slice(0, 6).map((s) => `<li><a href="/services#${s.id}"><h3>${s.name}</h3><p>${s.short}</p><span class="go" aria-hidden="true">&rarr;</span></a></li>`).join('\n          ')}
          <li><a href="/services"><h3>And six more</h3><p>Cloud hosting, maintenance, data, design, AI training and developer outsourcing.</p><span class="go" aria-hidden="true">&rarr;</span></a></li>
        </ul>
      </div>
    </section>

    <section class="section tone-navy" aria-labelledby="process-title">
      <div class="container">
        <div class="cols even mb-6">
          <h2 id="process-title" class="h2 mw-12">Working software, early and often.</h2>
          <p class="lede mw-prose" style="align-self:end">The process we use on our own products. Short cycles, a demo every one or two weeks, and no surprises at the end.</p>
        </div>
        <ol class="columns five">
          <li><span class="k">Step 1</span><h3>Discover</h3><p>The business, the users, the constraints.</p></li>
          <li><span class="k">Step 2</span><h3>Design</h3><p>Scope, architecture and screens, in writing.</p></li>
          <li><span class="k">Step 3</span><h3>Build</h3><p>Short sprints, each ending with a working demo.</p></li>
          <li><span class="k">Step 4</span><h3>Launch</h3><p>Testing, deployment and app store release.</p></li>
          <li><span class="k">Step 5</span><h3>Support</h3><p>Monitoring and improvements. You keep the code.</p></li>
        </ol>
      </div>
    </section>

    <section class="section tone-white" aria-labelledby="numbers-title">
      <div class="container">
        <h2 id="numbers-title" class="sr-only">At a glance</h2>
        <div class="facts">
          <div><strong>3</strong><span>Products live on the web, Google Play and the App Store</span></div>
          <div><strong>12</strong><span>Services across software, AI, automation and commerce</span></div>
          <div><strong>8</strong><span>People on one team, from design to support</span></div>
          <div><strong>1</strong><span>Business day to reply to every enquiry</span></div>
        </div>
      </div>
    </section>

    <section class="section tone-purple" aria-labelledby="plans-title">
      <div class="container">
        <div class="cols even mb-6">
          <h2 id="plans-title" class="h2 mw-12">Three ways to work with us.</h2>
          <p class="lede mw-prose" style="align-self:end">Pick the shape that fits the work. Every engagement starts with a discovery call.</p>
        </div>
${plans}
      </div>
    </section>
${faqBlock('faq-title', 'Questions', `Anything else? Write to <a class="link" href="mailto:${EMAIL}">${EMAIL}</a>.`, homeFaq)}
${closing('Tell us what you&rsquo;re building.', '<a class="btn btn-cta" href="/contact">Start a project</a><a class="btn btn-line" href="/partner">Partner with us</a>')}`)

/* ================= ABOUT ================= */
page('about.html', {
  title: 'About | Ardena Platforms Africa Ltd',
  description: 'Ardena Platforms Africa Ltd is a software and product company incorporated in Kenya on 17 March 2026. We build Ardena, als and Tickopedia, and software for businesses across Africa.',
  social: 'A Nakuru software and product company building Ardena, als and Tickopedia, and software for businesses across Africa.',
  path: '/about', crumb: 'About',
}, 'about', `${pageHero('We build technology Africa deserves.', 'A software and product company founded in Nakuru in 2026, building our own platforms across mobility, education and live events, and building software for the businesses around us.')}
    <section class="section tone-white" aria-labelledby="story-title" style="padding-top:2rem">
      <div class="container cols">
        <div class="aside"><h2 id="story-title" class="h2">Africa-first, always.</h2></div>
        <div class="reveal">
          <p class="big-text">Africa has long been on the receiving end of technology built for other markets: adapted, retrofitted, and never quite right. Ardena exists to change that.</p>
          <p class="body mt-4 mw-prose">Founded on 17 March 2026, we set out to create technology designed for Africa&rsquo;s infrastructure, its regulation, its cross-border economy and, most of all, its people.</p>
          <p class="body mt-3 mw-prose">That works in two directions. We build and run our own platforms: <strong>Ardena</strong> for mobility, <strong>als</strong> for education and <strong>Tickopedia</strong> for live events. And we put the same team to work building websites, apps and software for businesses that want it done properly.</p>
        </div>
      </div>
    </section>

    <section class="section tone-purple" aria-labelledby="timeline-title">
      <div class="container cols">
        <div class="aside"><h2 id="timeline-title" class="h2">From idea to infrastructure.</h2></div>
        <ol class="timeline">
          <li><span class="when">17 March 2026</span><div><h3>Ardena Platforms Africa Ltd incorporated</h3><p>Founded in Nakuru with a mandate to build pan-African software products, and to build software for others.</p></div></li>
          <li><span class="when">Q2 2026</span><div><h3>Ardena goes live</h3><p>The peer-to-peer car rental marketplace ships for hosts and renters. <a class="link" href="https://ardena.co.ke" ${ext}>ardena.co.ke</a></p></div></li>
          <li><span class="when">Q3 2026</span><div><h3>als launches on Android</h3><p>An AI study companion that answers only from a student&rsquo;s own coursework, with every answer cited. <a class="link" href="https://als.ardena.co.ke" ${ext}>als.ardena.co.ke</a></p></div></li>
          <li><span class="when">Q3 2026</span><div><h3>Tickopedia opens to organisers</h3><p>Event discovery and secure digital ticketing, with QR check-in and an organiser dashboard. <a class="link" href="https://tickopedia.com" ${ext}>tickopedia.com</a></p></div></li>
          <li><span class="when">Ahead</span><div><h3>More markets, more partners, more builds</h3><p>Taking our platforms to more African cities, onboarding hosts, insurers and organisers, and taking on client projects alongside our own.</p></div></li>
        </ol>
      </div>
    </section>

    <section class="section tone-white" aria-labelledby="values-title">
      <div class="container">
        <h2 id="values-title" class="h2 mb-6">Our values.</h2>
        <div class="columns four">
          <div><h3>Africa-native thinking</h3><p>Every product decision starts with Africa&rsquo;s realities, not global averages. We design for local payment methods, local connectivity and diverse regulation.</p></div>
          <div><h3>Radical simplicity</h3><p>The best technology disappears. We remove friction so our products feel natural, not complicated or foreign.</p></div>
          <div><h3>Trust by default</h3><p>Security, compliance and privacy are foundations, not afterthoughts. On als, a student&rsquo;s coursework is never used to train models.</p></div>
          <div><h3>We ship what we sell</h3><p>Three products live on the web and both app stores. When we say we can build something, we have already built one for ourselves.</p></div>
        </div>
      </div>
    </section>

    <section class="section tone-navy" aria-labelledby="facts-title">
      <div class="container">
        <div class="cols even mb-6">
          <h2 id="facts-title" class="h2 mw-16">Africa is the world&rsquo;s fastest-growing digital economy.</h2>
          <p class="lede mw-prose" style="align-self:end">A mobile-first continent with the youngest population on earth. Africa doesn&rsquo;t need to catch up; it needs the right tools to lead. We are building them.</p>
        </div>
        <div class="facts">
          <div><strong>1.4B</strong><span>People, the largest growing digital market on earth</span></div>
          <div><strong>19</strong><span>Median age: we build for them from day one</span></div>
          <div><strong>3</strong><span>Sectors being digitised at once: mobility, education, events</span></div>
          <div><strong>2026</strong><span>The year we started, in Nakuru</span></div>
        </div>
      </div>
    </section>
${closing('Build what&rsquo;s next with us.', '<a class="btn btn-cta" href="/partner">Partner with us</a><a class="btn btn-line" href="/team">Meet the team</a>')}`)

/* ================= PRODUCTS ================= */
const stores = `<div class="store-row mt-4"><a href="${PLAY}" ${ext}><img src="/assets/badge-play.webp" alt="Get it on Google Play" width="148" height="44" loading="lazy" /></a><a href="${APPSTORE}" ${ext}><img src="/assets/badge-appstore.webp" alt="Download on the App Store" width="130" height="44" loading="lazy" /></a></div>`

page('products.html', {
  title: 'Products | Ardena Platforms Africa Ltd',
  description: 'Ardena, als and Tickopedia: the three platforms built by Ardena Platforms Africa Ltd, plus the web, mobile and custom software services we build for other businesses.',
  social: 'Ardena, als and Tickopedia, plus the web, mobile and custom software we build for other businesses.',
  path: '/products', crumb: 'Products',
  schema: [{
    '@type': 'ItemList', name: `Products by ${COMPANY}`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, item: { '@type': 'SoftwareApplication', name: 'Ardena', url: 'https://ardena.co.ke', applicationCategory: 'TravelApplication', operatingSystem: 'Android, iOS', description: 'Peer-to-peer car rental marketplace connecting hosts, renters and chauffeurs.' } },
      { '@type': 'ListItem', position: 2, item: { '@type': 'SoftwareApplication', name: 'als', url: 'https://als.ardena.co.ke', applicationCategory: 'EducationalApplication', operatingSystem: 'Android', description: 'AI study companion that answers only from a student\'s own uploaded coursework, with citations.' } },
      { '@type': 'ListItem', position: 3, item: { '@type': 'SoftwareApplication', name: 'Tickopedia', url: 'https://tickopedia.com', applicationCategory: 'LifestyleApplication', description: 'Event discovery and secure digital ticketing platform with organiser tools and QR check-in.' } },
    ],
  }],
}, 'products', `${pageHero('Three products. One standard.', 'Mobility, education and live events. Each one live, each one built in-house by the same team that builds for our clients.')}
    <section class="section tone-white" aria-label="Product index" style="padding-top:2rem">
      <div class="container">
        <ul class="index">
          ${products.map((p) => `<li><a href="#${p.id}"><h3>${p.name}</h3><p>${p.sector} &middot; ${p.host}</p><span class="go" aria-hidden="true">&darr;</span></a></li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <section class="section tone-white" id="ardena" aria-labelledby="ardena-title" style="padding-top:0">
      <div class="container">
        <div class="cols even" style="align-items:center">
          <div class="reveal">
            <span class="status">Mobility &middot; Live</span>
            <h2 id="ardena-title" class="h2 mt-3">Ardena: rent, list or drive.</h2>
            <p class="lede mt-3 mw-prose">A peer-to-peer car rental marketplace. Book a verified car, list your own or hire a chauffeur, all from a single account on Android and iPhone.</p>
            <div class="actions mt-5"><a class="btn btn-cta" href="https://ardena.co.ke" ${ext}>Visit ardena.co.ke</a></div>
            ${stores}
          </div>
          <figure class="shot reveal" style="--d:100ms"><img src="/assets/ardena-ios.webp" alt="The Ardena app on iPhone: browsing cars, a car listing, and hiring a chauffeur on the map" width="1200" height="1200" loading="lazy" /></figure>
        </div>
        <div class="columns four mt-6">
          <div><h3>Rent</h3><p>Verified cars across Kenya, with delivery to you.</p></div>
          <div><h3>List</h3><p>Hosts list a car, set the price and approve every booking.</p></div>
          <div><h3>Drive</h3><p>Hire a chauffeur near you, right on the map.</p></div>
          <div><h3>Trust</h3><p>Identity checks, reviews and ratings on both sides.</p></div>
        </div>
      </div>
    </section>

    <section class="section tone-purple" id="als" aria-labelledby="als-title">
      <div class="container cols even">
        <div class="reveal">
          <span class="status">Education &middot; Live on Android</span>
          <h2 id="als-title" class="h2 mt-3 mw-16">als: an AI study companion that only knows your notes.</h2>
          <p class="lede mt-3 mw-prose">Students upload lecture notes, slides and past papers by unit, then ask questions in plain language. Answers come strictly from what they uploaded, cited to the lecture and page. If the materials don&rsquo;t cover it, als says so.</p>
          <div class="actions mt-5"><a class="btn btn-cta" href="https://als.ardena.co.ke" ${ext}>Visit als</a></div>
        </div>
        <dl class="spec reveal" style="--d:100ms">
          <div><dt>What it is</dt><dd>AI study companion</dd></div>
          <div><dt>Answers from</dt><dd>The student&rsquo;s own notes, slides and past papers</dd></div>
          <div><dt>Citations</dt><dd>Every answer, to the lecture and page</dd></div>
          <div><dt>Practice</dt><dd>Quizzes generated from your notes</dd></div>
          <div><dt>Planning</dt><dd>Timetables, deadlines and streaks</dd></div>
          <div><dt>Privacy</dt><dd>Coursework never used to train models</dd></div>
          <div><dt>Platforms</dt><dd>Android, iOS soon</dd></div>
        </dl>
      </div>
    </section>

    <section class="section tone-navy" id="tickopedia" aria-labelledby="tickopedia-title">
      <div class="container cols even">
        <div class="reveal">
          <span class="status">Live events &middot; Live</span>
          <h2 id="tickopedia-title" class="h2 mt-3 mw-16">Tickopedia: find it, book it, scan in.</h2>
          <p class="lede mt-3 mw-prose">Event discovery and secure digital ticketing. Attendees find experiences across music, sports, business, technology, arts and food. Organisers publish events, sell tickets, message attendees and check people in by QR code.</p>
          <div class="actions mt-5"><a class="btn btn-cta" href="https://tickopedia.com" ${ext}>Visit tickopedia.com</a></div>
        </div>
        <dl class="spec reveal" style="--d:100ms">
          <div><dt>What it is</dt><dd>Event discovery and ticketing</dd></div>
          <div><dt>Discovery</dt><dd>By city and category</dd></div>
          <div><dt>Tickets</dt><dd>Secure, digital, on your phone</dd></div>
          <div><dt>At the door</dt><dd>QR check-in</dd></div>
          <div><dt>Organisers</dt><dd>Dashboard, sales and attendee messaging</dd></div>
          <div><dt>For</dt><dd>Attendees and organisers</dd></div>
        </dl>
      </div>
    </section>
${closing('The team behind these builds for you too.', `<a class="btn btn-cta" href="/services">Our services</a><a class="btn btn-line" href="${PLAY}" ${ext}>Google Play</a><a class="btn btn-line" href="${APPSTORE}" ${ext}>App Store</a>`)}`)

/* ================= SERVICES ================= */
page('services.html', {
  title: 'Services | Software, AI, Automation and Commerce | Ardena Platforms Africa Ltd',
  description: 'Software development, AI solutions, automation, consultancy, digital commerce, payments, cloud hosting, maintenance, data, design, AI training and developer outsourcing, from the Nakuru team behind Ardena, als and Tickopedia.',
  social: 'Software development, AI solutions, business automation, consultancy and digital commerce for businesses across Africa.',
  path: '/services', crumb: 'Services',
  schema: [{
    '@type': 'OfferCatalog', '@id': `${SITE}/services#catalog`, name: 'Services',
    itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: plain(s.short), url: `${SITE}/services#${s.id}`, provider: { '@id': `${SITE}/#organization` }, areaServed: 'Africa' } })),
  }],
}, 'services', `${pageHero('One team for everything digital.', 'The people who build and run Ardena, als and Tickopedia take on your software, AI, automation, payments and commerce projects, then host, support and grow them with you.', '<a class="btn btn-cta" href="/contact">Start a project</a><a class="btn btn-line" href="#engage">Ways to work with us</a>')}
    <section class="section tone-white" aria-label="All services" style="padding-top:2rem">
      <div class="container">
        ${services.map((s, i) => `<article class="detail" id="${s.id}">
          <div class="detail-grid">
            <div><span class="num">${String(i + 1).padStart(2, '0')} / 12</span><h2>${s.name}</h2><p>${s.body}</p></div>
            <div><h3>What&rsquo;s included</h3><ul>${s.items.map((x) => `<li>${x}</li>`).join('')}</ul></div>
            <div><h3>In practice</h3><p class="note">${s.note}</p></div>
          </div>
        </article>`).join('\n        ')}
      </div>
    </section>

    <section class="section tone-purple" id="engage" aria-labelledby="plans-title">
      <div class="container">
        <div class="cols even mb-6">
          <h2 id="plans-title" class="h2 mw-12">Three ways to work with us.</h2>
          <p class="lede mw-prose" style="align-self:end">Pick the shape that fits the work. Every engagement starts with a discovery call.</p>
        </div>
${plans}
      </div>
    </section>
${closing('Tell us what you&rsquo;re building.', '<a class="btn btn-cta" href="/contact">Start a project</a><a class="btn btn-line" href="/products">See our products</a>')}`)

/* ================= TEAM ================= */
const team = [
  ['deon', 'Deon Orina', 'CEO and Founder', 'Engineer and two-time founder. Leads engineering and strategy across Ardena Platforms. Computer Science, Egerton University; background in machine learning and distributed systems.', [['X', 'https://x.com/_deongideon'], ['LinkedIn', 'https://www.linkedin.com/in/deonorinahq']]],
  ['kelvin', 'Kelvin Mukaria', 'Co-Founder and COO', 'Oversees day-to-day operations across the company and its platforms.', [['X', 'https://x.com/kevrollin012'], ['LinkedIn', 'https://www.linkedin.com/in/kelvin-mukaria-mk-98008b230']]],
  ['erick', 'Erick Jillo', 'Chief Technology Officer', 'Leads technology and product development across Ardena, als and Tickopedia.', []],
  ['linet', 'Linet Ochieng', 'Chief of Staff', 'Drives growth, retention and customer experience.', []],
  ['isaac', 'Isaac Muchuma', 'Head of Finance and Risk', 'Oversees finance and risk management.', []],
  ['joan', 'Joan Muse', 'Chief Business Officer', 'Oversees business administration and sales operations.', [['X', 'https://x.com/MuseJoan'], ['LinkedIn', 'https://www.linkedin.com/in/joan-muse-mba-mbl-6a725736']]],
  ['brian', 'Brian Mokaya', 'Head of Marketing', 'Leads marketing strategy and brand growth.', [['X', 'https://x.com/__mokaya__'], ['LinkedIn', 'https://www.linkedin.com/in/brian-mokaya-97b804364']]],
  ['keter', 'Keter Vincent', 'Sales and Partnership Associate', 'Builds relationships with clients, hosts and partners across Kenya.', []],
]

page('team.html', {
  title: 'Team | Ardena Platforms Africa Ltd',
  description: 'Meet the engineers, designers and operators behind Ardena, als and Tickopedia: the team at Ardena Platforms Africa Ltd in Nakuru.',
  social: 'The engineers, designers and operators building Ardena, als and Tickopedia from Nakuru.',
  path: '/team', crumb: 'Team',
  schema: team.map(([, name, role]) => ({ '@type': 'Person', name, jobTitle: role, worksFor: { '@id': `${SITE}/#organization` } })),
}, 'team', `${pageHero('The people behind it.', 'Engineers, operators and builders working out of Nakuru. No layers and no handoffs: the people who design it are the people who ship it, and the people you will talk to.')}
    <section class="section tone-white" aria-labelledby="people-title" style="padding-top:2rem">
      <div class="container">
        <div class="cols even mb-6">
          <h2 id="people-title" class="h2 mw-12">Leadership and team.</h2>
          <p class="lede mw-prose" style="align-self:end">Every product on this site was designed, built and shipped by this team.</p>
        </div>
        <ul class="people">
          ${team.map(([img, name, role, bio, links], i) => `<li class="person">
            <figure><img src="/assets/team/${img}.webp" alt="${name}, ${role}" width="640" height="800" loading="${i < 4 ? 'eager' : 'lazy'}" /></figure>
            <h3>${name}</h3>
            <p class="role">${role}</p>
            <p class="bio">${bio}</p>
            ${links.length ? `<p class="links">${links.map(([l, u]) => `<a class="link" href="${u}" ${ext}>${l}</a>`).join('')}</p>` : ''}
          </li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <section class="section tone-purple" aria-labelledby="how-title">
      <div class="container">
        <h2 id="how-title" class="h2 mb-5">How we work.</h2>
        <p class="big-text reveal" style="max-width:52rem">Three platforms out of one small team isn&rsquo;t an accident. It comes from keeping the loop between deciding and shipping as short as possible.</p>
        <div class="columns three mt-6">
          <div><h3>Builders talk to customers</h3><p>The engineer who wrote the feature is in the conversation with the host, organiser or client using it. Nothing gets lost in translation.</p></div>
          <div><h3>Ship, then refine</h3><p>We would rather have something real in a user&rsquo;s hands this month than something perfect next year. Every one of our products started small.</p></div>
          <div><h3>Own it end to end</h3><p>Whoever builds a thing owns it in production: the bugs, the support questions, the 2am alert. It is the fastest way to learn what quality means.</p></div>
        </div>
      </div>
    </section>
${closing('Want to build with us?', '<a class="btn btn-cta" href="/contact">Work with us</a><a class="btn btn-line" href="/services">What we build</a>')}`)

/* ================= PARTNER ================= */
const partnerFaq = [
  ['Do I need to invest to partner with you?', 'No. Every partnership on this page is commercial: a defined agreement with defined terms. No equity, no capital contribution. If you have vehicles, cover, events, students or a project to build, that is what we are interested in.'],
  ['I own one car. Am I too small to be a partner?', 'Not at all. Individual hosts are the backbone of Ardena. You can list a single vehicle, set your own price and availability, and approve every booking yourself. Select "Individual vehicle host" in the form, or start straight away at <a class="link" href="https://ardena.co.ke" target="_blank" rel="noopener">ardena.co.ke</a>.'],
  ['We&rsquo;re an insurer. What would integration look like?', 'Cover offered inside the booking flow, at the moment a renter confirms a trip, priced per trip and bound automatically, with trip duration, vehicle details and verified identity passed through our API. Hosts and renters never leave the app, and you get structured data on every policy written. We will scope the exact shape with your underwriting team.'],
  ['Can you build software for my company?', 'Yes. Websites, web platforms, Android and iOS apps, APIs, payment and M-Pesa integrations, and admin backends. See <a class="link" href="/services">what we build</a>. Select "Business needing software built" in the form, or go straight to the <a class="link" href="/contact">contact page</a>.'],
  ['How quickly can a partnership go live?', 'It depends on the depth. Listing vehicles or publishing events can happen within days; the platforms are already live. A technical integration like embedded insurance or a financing product takes longer, because it involves your systems as well as ours. We will give you an honest timeline on the first call.'],
  ['We&rsquo;re outside Kenya. Can we still partner?', 'Talk to us. We are headquartered in Nakuru and our platforms are strongest in Kenya, but software services have no borders, and we are actively looking for partners who can help us expand into new African markets. Say where you are in the form.'],
]
const req = '<span class="req" aria-hidden="true">*</span>'

page('partner.html', {
  title: 'Partner With Us | Ardena Platforms Africa Ltd',
  description: 'Partner with Ardena Platforms Africa Ltd, a Nakuru technology company. We work with technology and channel partners, financial institutions, schools, event organisers, insurers, fleets and businesses that need software built.',
  social: 'Technology partners, institutions, organisers, insurers and businesses: partner with the team behind Ardena, als and Tickopedia.',
  path: '/partner', crumb: 'Partner',
  schema: [faqSchema(`${SITE}/partner#faq`, partnerFaq)],
}, 'partner', `${pageHero('Build what&rsquo;s next with us.', 'We partner with businesses, institutions and builders who want to reach more people, offer better digital services or grow alongside our platforms: technology and channel partners, financial institutions, schools, event organisers, insurers and fleet owners.', '<a class="btn btn-cta" href="#interest">Send a partnership interest</a><a class="btn btn-line" href="#who">Who we work with</a>')}
    <section class="section tone-white" id="who" aria-labelledby="who-title" style="padding-top:2rem">
      <div class="container cols">
        <div class="aside">
          <h2 id="who-title" class="h2">Who we partner with</h2>
          <p class="body mt-3 mw-prose">Our platforms are marketplaces. They only work when the supply side is strong. These are the partners we are actively looking for.</p>
        </div>
        <ul class="index">
          <li><div class="row"><h3>Hosts and fleet operators</h3><p>Individual owners with one idle car, fleet operators, dealerships, leasing companies and corporate fleets. List on Ardena with your own pricing, availability control and verified renters, and no platform of your own to build.</p><span class="go muted">01</span></div></li>
          <li><div class="row"><h3>Insurance companies</h3><p>Underwriters who can offer short-term, host-to-renter cover embedded in the booking flow, priced at the point of transaction, with clean trip-level data on our end.</p><span class="go muted">02</span></div></li>
          <li><div class="row"><h3>Event organisers and venues</h3><p>Promoters, venues, festivals, conferences and university societies. Publish on Tickopedia, sell digital tickets, message attendees and check them in by QR.</p><span class="go muted">03</span></div></li>
          <li><div class="row"><h3>Banks, schools and businesses</h3><p>Banks, microfinance and fintechs offering vehicle financing or rental credit. Schools that want als in front of their students. Companies that need software built by a team that ships its own products.</p><span class="go muted">04</span></div></li>
        </ul>
      </div>
    </section>

    <section class="section tone-purple" aria-labelledby="gives-title">
      <div class="container">
        <h2 id="gives-title" class="h2 mw-20">What a partnership actually gives you.</h2>
        <p class="big-text mt-5 reveal" style="max-width:52rem">No equity, no long lock-ins, no vague memoranda of understanding. Commercial agreements with a defined scope, and a working platform on day one.</p>
        <div class="columns four mt-6">
          <div><h3>Distribution from day one</h3><p>Our platforms are live on the web and both app stores. You plug into demand that already exists.</p></div>
          <div><h3>Real technical integration</h3><p>APIs, webhooks and embedded flows built by the engineers who built the platform.</p></div>
          <div><h3>Verified users on both sides</h3><p>Identity checks, reviews and ratings are built in for every host, renter and organiser.</p></div>
          <div><h3>A direct line to the builders</h3><p>Small team, short chain, decisions in days rather than quarters.</p></div>
        </div>
      </div>
    </section>

    <section class="section tone-blue" id="interest" aria-labelledby="interest-title">
      <div class="container cols">
        <div class="aside">
          <h2 class="h2">Register your interest.</h2>
          <p class="body mt-3 mw-prose">We read every submission ourselves and reply within one business day, with a real answer about whether and how we can work together.</p>
          <ol class="steps-list mt-5">
            <li><h3>You send this form</h3><p>Tell us your organisation and where you fit.</p></li>
            <li><h3>We reply within a business day</h3><p>A short call or email thread to understand what you have and need.</p></li>
            <li><h3>We scope it together</h3><p>Terms, integration scope and timelines. No equity involved.</p></li>
            <li><h3>You go live</h3><p>Onboarding, integration where needed, and a named contact on our side.</p></li>
          </ol>
        </div>
        <div class="form-card">
          <h2 id="interest-title" class="h3">Partnership interest</h2>
          <p class="small mt-1">Fields marked ${req} are required.</p>
          <form class="form mt-4 js-form" action="${FORM}" method="POST" data-success="Interest received. We will be back to you within one business day.">
            <input type="hidden" name="form_type" value="Partnership Interest" />
            <input type="hidden" name="_subject" value="New partnership interest from corp.ardena.co.ke" />
            <input type="text" name="_gotcha" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <div class="two">
              <div class="field"><label for="pFirst">First name ${req}</label><input id="pFirst" name="first_name" autocomplete="given-name" required /></div>
              <div class="field"><label for="pLast">Last name ${req}</label><input id="pLast" name="last_name" autocomplete="family-name" required /></div>
            </div>
            <div class="field"><label for="pEmail">Email ${req}</label><input id="pEmail" type="email" name="email" autocomplete="email" placeholder="you@company.com" required /></div>
            <div class="two">
              <div class="field"><label for="pOrg">Organisation ${req}</label><input id="pOrg" name="organisation" autocomplete="organization" required /></div>
              <div class="field"><label for="pPhone">Phone <span class="hint">Optional</span></label><input id="pPhone" type="tel" name="phone" autocomplete="tel" placeholder="+254" /></div>
            </div>
            <div class="field"><label for="pType">I represent ${req}</label>
              <select id="pType" name="partner_type" required>
                <option value="" disabled selected>Select a category</option>
                <option>Individual vehicle host</option>
                <option>Fleet operator, dealership or leasing</option>
                <option>Insurance company or underwriter</option>
                <option>Event organiser, promoter or venue</option>
                <option>Bank, microfinance or fintech</option>
                <option>School, college or university</option>
                <option>Business needing software built</option>
                <option>Other</option>
              </select>
            </div>
            <div class="field"><label for="pInterest">Area of interest</label>
              <select id="pInterest" name="interest">
                <option value="" disabled selected>Select an area</option>
                ${['Ardena (mobility)', 'Tickopedia (events)', 'als (education)', 'Software services'].map((v) => `<option>${v}</option>`).join('\n                ')}
              </select>
            </div>
            <div class="field"><label for="pMessage">Tell us about the partnership ${req}</label><textarea id="pMessage" name="message" required placeholder="What do you bring: vehicles, cover, events, students, a project? And what are you hoping to get out of it?"></textarea></div>
            <p class="form-status" role="alert"></p>
            <div class="actions"><button type="submit" class="btn btn-cta">Send partnership interest</button></div>
            <p class="small">We respond within one business day. No equity, no obligation. We use your details only to handle your enquiry, as set out in our <a class="link" href="${PRIVACY}">Privacy Notice</a>.</p>
          </form>
        </div>
      </div>
    </section>
${faqBlock('faq-title', 'Questions about partnering', `Still unsure? <a class="link" href="/contact">Talk to us directly</a>.`, partnerFaq)}`)

/* ================= CONTACT ================= */
const topics = ['Software development', 'AI solutions', 'Business automation', 'Technology consultancy', 'Digital commerce', 'Payments and M-Pesa', 'Cloud hosting', 'Maintenance and support', 'Data and analytics', 'UI/UX design', 'AI training', 'Developer outsourcing', 'Ardena', 'als', 'Tickopedia', 'Partnership', 'Careers', 'Press', 'Something else']

page('contact.html', {
  title: 'Contact | Ardena Platforms Africa Ltd',
  description: 'Talk to Ardena Platforms Africa Ltd in Nakuru. Start a software project, partner with us, or ask about Ardena, als or Tickopedia. We reply within one business day.',
  social: 'Start a project, partner with us, or ask about our products. We reply within one business day.',
  path: '/contact', crumb: 'Contact',
  schema: [{ '@type': 'ContactPage', '@id': `${SITE}/contact#contactpage`, url: `${SITE}/contact`, about: { '@id': `${SITE}/#organization` } }],
}, 'contact', `${pageHero('Let&rsquo;s build something together.', 'A website or an app, vehicles or events on our platforms, or a question about what we do: tell us a little and we will reply within one business day.', `<a class="btn btn-cta" href="#form-title">Send a message</a><a class="btn btn-line" href="mailto:${EMAIL}">${EMAIL}</a>`)}
    <section class="section tone-purple" aria-labelledby="form-title">
      <div class="container cols">
        <div class="aside">
          <h2 class="h3">What happens next</h2>
          <ol class="steps-list mt-3">
            <li><h3>We read your message</h3><p>Every enquiry is read by the team, not a bot.</p></li>
            <li><h3>We reply within one business day</h3><p>With questions, a call time, or a plan.</p></li>
            <li><h3>Scope and price in writing</h3><p>For projects, a written scope, timeline and price. No obligation.</p></li>
          </ol>
          <p class="body mt-4">Or email <a class="link" href="mailto:${EMAIL}">${EMAIL}</a></p>
          <p class="body mt-2">Looking to partner? <a class="link" href="/partner#interest">Send a partnership interest</a></p>
        </div>
        <div class="form-card">
          <h2 id="form-title" class="h3">Send us a message</h2>
          <p class="small mt-1">Fields marked ${req} are required.</p>
          <form class="form mt-4 js-form js-steps" action="${FORM}" method="POST" data-success="Message received. We will be in touch within one business day.">
            <input type="hidden" name="form_type" value="Contact Enquiry" />
            <input type="hidden" name="_subject" value="New enquiry from corp.ardena.co.ke" />
            <input type="text" name="_gotcha" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <fieldset class="step" data-title="Your enquiry">
              <legend class="sr-only">Your enquiry</legend>
              <div class="field"><label for="topic">What is it about? ${req}</label>
                <select id="topic" name="topic" required>
                  <option value="" disabled selected>Select a topic</option>
                  ${topics.map((v) => `<option>${v}</option>`).join('\n                  ')}
                </select>
              </div>
              <div class="field"><label for="message">Message ${req}</label><textarea id="message" name="message" placeholder="Tell us what you are working on." required></textarea></div>
            </fieldset>
            <fieldset class="step" data-title="About you">
              <legend class="sr-only">About you</legend>
              <div class="two">
                <div class="field"><label for="firstName">First name ${req}</label><input id="firstName" name="first_name" autocomplete="given-name" required /></div>
                <div class="field"><label for="lastName">Last name ${req}</label><input id="lastName" name="last_name" autocomplete="family-name" required /></div>
              </div>
              <div class="field"><label for="email">Email ${req}</label><input id="email" type="email" name="email" autocomplete="email" placeholder="you@company.com" required /></div>
              <div class="two">
                <div class="field"><label for="org">Organisation <span class="hint">Optional</span></label><input id="org" name="organisation" autocomplete="organization" /></div>
                <div class="field"><label for="phone">Phone <span class="hint">Optional</span></label><input id="phone" type="tel" name="phone" autocomplete="tel" placeholder="+254" /></div>
              </div>
            </fieldset>
            <p class="form-status" role="alert"></p>
            <div class="actions"><button type="submit" class="btn btn-cta">Send message</button></div>
            <p class="small">We use your details only to reply to you, as set out in our <a class="link" href="${PRIVACY}">Privacy Notice</a>.</p>
          </form>
        </div>
      </div>
    </section>

    <section class="section tone-white" aria-labelledby="hiring-title">
      <div class="container">
        <div class="cols even mb-6">
          <h2 id="hiring-title" class="h2 mw-12">Hiring and partnering.</h2>
          <p class="lede mw-prose" style="align-self:end">We build software for African mobility, education and live events, and for the businesses around us. If you want to work on hard problems at that intersection, we want to hear from you.</p>
        </div>
        <div class="columns three">
          <div><h3>For businesses</h3><p>Need a website, a mobile app or a system built? Tell us the project and we will tell you honestly whether we are the right team.</p></div>
          <div><h3>For developers</h3><p>Interested in our platform APIs, or in joining the team? Send us something you have built: a repo, a shipped app, anything real.</p></div>
          <div><h3>For partners</h3><p>Hosts, fleets, insurers, event organisers and institutions have a defined commercial route in. Start on the <a class="link" href="/partner">Partner page</a>.</p></div>
        </div>
      </div>
    </section>`)

/* ================= INVESTORS ================= */
/*
 * Our progress. Only figures verified and approved by the company are shown.
 * To publish one, set its value, set verified: true and update PROGRESS_AS_OF.
 * Keep the definitions strict: listed vehicles are not active vehicles, enquiries
 * are not completed bookings, and gross booking value is not company revenue.
 * While nothing is verified, the figures block is left out entirely.
 */
const PROGRESS_AS_OF = '' // e.g. '30 November 2026'
const progressMetrics = [
  { label: 'Vehicles listed on the platform', note: 'All listings, not only vehicles active today', value: null, verified: false },
  { label: 'Active vehicles', note: 'Vehicles available to book in the period', value: null, verified: false },
  { label: 'Vehicle partners', note: 'Individual hosts and fleet operators', value: null, verified: false },
  { label: 'Completed bookings', note: 'Trips completed, not enquiries or requests', value: null, verified: false },
  { label: 'Customers served', note: 'Renters with at least one completed booking', value: null, verified: false },
  { label: 'Company revenue', note: 'Ardena&rsquo;s own revenue, not gross booking value', value: null, verified: false },
  { label: 'Markets served', note: 'Countries or cities with live bookings', value: null, verified: false },
]
// Milestones already published elsewhere on this site.
const milestones = [
  ['17 March 2026', 'Company incorporated', 'Ardena Platforms Africa Ltd is incorporated in Kenya, headquartered in Nakuru.'],
  ['Q2 2026', 'Ardena marketplace goes live', 'Vehicle owners can list cars and renters can book them on the web.'],
  ['2026', 'Apps on both stores', 'Ardena is published on Google Play and the App Store under Ardena Platforms Africa Ltd.'],
  ['2026', 'Chauffeur hire', 'Customers can hire a chauffeur near them from the same account.'],
]

const INVESTOR_NOTICE = 'Ardena Early Partners is an investor relations and engagement programme. The information on this page is provided for general informational purposes only and does not constitute an offer, invitation or solicitation to purchase or subscribe for shares, securities or other financial instruments. Submitting an expression of interest does not create any investment commitment or entitlement. Any future investment opportunity will be subject to applicable Kenyan laws and regulations, eligibility requirements, due diligence, corporate approvals and definitive legal documentation.'

const investorFaq = [
  ['Can anyone invest in Ardena?', 'Ardena welcomes enquiries from individuals and organisations interested in its development. Any actual investment opportunity will be subject to eligibility, applicable regulations and formal company approval.'],
  ['Is Ardena publicly listed?', 'No. Ardena Platforms Africa Ltd is a privately held company.'],
  ['Can I purchase Ardena shares through this page?', 'No. This page is for investor enquiries only. It does not facilitate share purchases or subscriptions.'],
  ['What investment structures does Ardena consider?', 'Depending on the circumstances, Ardena may explore legally appropriate private investment structures, including equity and convertible instruments.'],
  ['Is submitting an enquiry a commitment?', 'No. It is entirely non-binding.'],
  ['How will I receive further information?', 'The Ardena team may contact you to discuss your interest and, where appropriate, arrange further engagement.'],
]

const verified = progressMetrics.filter((m) => m.verified && m.value != null)
const opt = (list) => list.map((v) => `<option>${v}</option>`).join('\n                ')

page('investors.html', {
  title: 'Ardena Investor Relations | Ardena Platforms Africa Ltd',
  description: 'Explore Ardena&rsquo;s mobility technology vision, company progress and opportunities to connect through Ardena Early Partners.',
  path: '/investors', crumb: 'Investor Relations',
  schema: [faqSchema(`${SITE}/investors#faq`, investorFaq)],
}, 'investors', `${pageHero('Be part of what moves Africa forward.', 'Ardena is building technology to simplify mobility, connect vehicle owners with customers and unlock new opportunities across Africa. We&rsquo;re building for the long term, and we&rsquo;re interested in connecting with people and institutions who share that ambition.', `<a class="btn btn-cta" href="#interest">Express Investor Interest</a><a class="btn btn-line" href="https://ardena.co.ke" ${ext}>Explore Ardena</a>`, 'Investor Relations &middot; Ardena Early Partners')}
    <section class="section tone-white" aria-labelledby="about-title" style="padding-top:2rem">
      <div class="container cols">
        <div class="aside"><h2 id="about-title" class="h2">About Ardena</h2></div>
        <div class="reveal">
          <p class="big-text">Ardena Platforms Africa Ltd is a Kenyan technology company. Our first focus is mobility infrastructure.</p>
          <p class="body mt-4 mw-prose">Our marketplace connects people who own vehicles with people who need them. Owners list their cars, set their prices and approve bookings; customers find a verified vehicle, book and pay in one place. The same platform lets customers hire a chauffeur. Ardena provides the technology, verification and booking layer. The vehicles belong to the owners who list them.</p>
          <p class="body mt-3 mw-prose">Our long-term ambition is to simplify mobility through technology, starting in Kenya and expanding across African markets.</p>
        </div>
      </div>
    </section>

    <section class="section tone-purple" aria-labelledby="opportunity-title">
      <div class="container">
        <div class="cols even mb-6">
          <h2 id="opportunity-title" class="h2 mw-16">The opportunity.</h2>
          <p class="lede mw-prose" style="align-self:end">Ardena runs a marketplace: we do not own the vehicles. Owners bring supply, customers bring demand, and Ardena provides the software that lets them find each other, agree terms, verify identity and complete bookings.</p>
        </div>
        <div class="columns four">
          <div><span class="k">01</span><h3>Mobility marketplace infrastructure</h3><p>Listings, search, verification, booking and payments: the shared layer that a fragmented rental market otherwise rebuilds one operator at a time.</p></div>
          <div><span class="k">02</span><h3>Digitising rental operations</h3><p>Much vehicle rental still runs on phone calls, paper and manual payment checks. Software can make availability, pricing and records easier to manage.</p></div>
          <div><span class="k">03</span><h3>Opportunities for owners</h3><p>Individual owners and mobility businesses can put vehicles in front of more customers without building and running a platform of their own.</p></div>
          <div><span class="k">04</span><h3>Broader mobility services</h3><p>With rentals and chauffeur hire on one account, the same technology can extend to further mobility services over time.</p></div>
        </div>
      </div>
    </section>

    <section class="section tone-white" aria-labelledby="progress-title">
      <div class="container cols">
        <div class="aside">
          <h2 id="progress-title" class="h2">Our progress</h2>
          <p class="body mt-3 mw-prose">Milestones we have reached so far.${verified.length ? ' Figures are verified by the company and defined below each number.' : ''}</p>
        </div>
        <div>
          ${verified.length ? `<div class="facts mb-6">
            ${verified.map((m) => `<div><strong>${m.value}</strong><span>${m.label}. ${m.note}.</span></div>`).join('\n            ')}
          </div>
          ${PROGRESS_AS_OF ? `<p class="small mb-5">Figures as of ${PROGRESS_AS_OF}.</p>` : ''}` : ''}
          <ol class="timeline">
            ${milestones.map(([when, t, d]) => `<li><span class="when">${when}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('\n            ')}
          </ol>
        </div>
      </div>
    </section>

    <section class="section tone-navy" aria-labelledby="why-title">
      <div class="container">
        <h2 id="why-title" class="h2 mw-20 mb-6">Why partner with Ardena.</h2>
        <div class="columns four">
          <div><h3>Early-stage participation</h3><p>Follow and take part in the development of an African mobility technology business while it is still being shaped.</p></div>
          <div><h3>Long-term development</h3><p>We are building for the long term: the product, the partner network and the markets we serve.</p></div>
          <div><h3>Strategic partnerships</h3><p>Automotive and mobility businesses can work with us commercially, from vehicle supply to services built into the platform.</p></div>
          <div><h3>Potential investment</h3><p>Where appropriate, we may discuss investment opportunities, subject to due diligence and applicable legal requirements.</p></div>
        </div>
        <p class="small mt-5 mw-prose">We make no promise of financial returns, growth in value, liquidity or any future sale of the company.</p>
      </div>
    </section>

    <section class="section tone-purple" aria-labelledby="programme-title">
      <div class="container cols even">
        <div class="reveal">
          <span class="status">The programme</span>
          <h2 id="programme-title" class="h2 mt-3 mw-16">Ardena Early Partners.</h2>
          <p class="lede mt-3 mw-prose">Ardena Early Partners is our investor and strategic engagement programme. It connects us with individuals, businesses and institutions interested in following our development and exploring potential investment or strategic partnership opportunities.</p>
          <div class="actions mt-5"><a class="btn btn-cta" href="#interest">Express Investor Interest</a></div>
        </div>
        <dl class="spec reveal" style="--d:100ms">
          <div><dt>Cost to register</dt><dd>Free</dd></div>
          <div><dt>Commitment</dt><dd>None. Registration is non-binding</dd></div>
          <div><dt>Eligibility</dt><dd>Not guaranteed by submitting the form</dd></div>
          <div><dt>Any investment</dt><dd>Considered separately, subject to due diligence, legal review and formal documentation</dd></div>
        </dl>
      </div>
    </section>

    <section class="section tone-white" aria-labelledby="who-title">
      <div class="container cols">
        <div class="aside">
          <h2 id="who-title" class="h2">Who we&rsquo;re looking to connect with</h2>
        </div>
        <ul class="index">
          <li><div class="row"><h3>Individual investors</h3><p>Entrepreneurs, professionals and private investors who want to follow and support our development.</p><span class="go muted">01</span></div></li>
          <li><div class="row"><h3>Angel investors</h3><p>Individuals interested in early-stage businesses and in being involved from the start.</p><span class="go muted">02</span></div></li>
          <li><div class="row"><h3>Strategic investors</h3><p>Automotive businesses, mobility companies and commercial partners whose work connects with ours.</p><span class="go muted">03</span></div></li>
          <li><div class="row"><h3>Institutional investors</h3><p>Investment firms, funds and other eligible institutions.</p><span class="go muted">04</span></div></li>
        </ul>
      </div>
    </section>

    <section class="section tone-navy" id="interest" aria-labelledby="interest-title">
      <div class="container cols">
        <div class="aside">
          <h2 class="h2">Express your interest.</h2>
          <p class="body mt-3 mw-prose">Tell us who you are and what you are interested in. The Ardena team reviews every enquiry.</p>
          <ol class="steps-list mt-5">
            <li><h3>You register your interest</h3><p>Free and non-binding.</p></li>
            <li><h3>We review your enquiry</h3><p>The team reads every submission.</p></li>
            <li><h3>We may contact you</h3><p>To discuss your interest and, where appropriate, arrange further engagement.</p></li>
          </ol>
          <p class="notice mt-5">${INVESTOR_NOTICE} <a class="link" href="/investor-notice">Read the full Investor Relations Notice</a>.</p>
        </div>
        <div class="form-card">
          <h2 id="interest-title" class="h3">Investor interest</h2>
          <p class="small mt-1">Fields marked ${req} are required.</p>
          <form class="form mt-4 js-form" action="${FORM}" method="POST" data-success="Thank you. Your expression of interest has been received." data-detail="The Ardena team will review your enquiry and may contact you to discuss it. Receiving your enquiry does not mean an investment opportunity has been offered or approved.">
            <input type="hidden" name="form_type" value="Investor Interest" />
            <input type="hidden" name="_subject" value="New investor interest (Ardena Early Partners)" />
            <input type="text" name="_gotcha" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <div class="field"><label for="iName">Full name ${req}</label><input id="iName" name="full_name" autocomplete="name" required /></div>
            <div class="two">
              <div class="field"><label for="iEmail">Email address ${req}</label><input id="iEmail" type="email" name="email" autocomplete="email" required /></div>
              <div class="field"><label for="iPhone">Phone number <span class="hint">Optional</span></label><input id="iPhone" type="tel" name="phone" autocomplete="tel" placeholder="+254" /></div>
            </div>
            <div class="two">
              <div class="field"><label for="iCountry">Country of residence ${req}</label><input id="iCountry" name="country" autocomplete="country-name" required /></div>
              <div class="field"><label for="iOrg">Organisation name <span class="hint">Optional</span></label><input id="iOrg" name="organisation" autocomplete="organization" /></div>
            </div>
            <div class="field"><label for="iCategory">Investor category ${req}</label>
              <select id="iCategory" name="investor_category" required>
                <option value="" disabled selected>Select a category</option>
                ${opt(['Individual investor', 'Angel investor', 'Strategic investor', 'Institutional investor', 'Other'])}
              </select>
            </div>
            <div class="two">
              <div class="field"><label for="iRange">Preferred discussion range ${req}</label>
                <select id="iRange" name="discussion_range" required>
                  <option value="" disabled selected>Select a range</option>
                  ${opt(['Below KSh 100,000', 'KSh 100,000 to 250,000', 'KSh 250,000 to 500,000', 'KSh 500,000 to 1,000,000', 'Above KSh 1,000,000', 'Prefer not to disclose'])}
                </select>
              </div>
              <div class="field"><label for="iInterest">Interest ${req}</label>
                <select id="iInterest" name="interest" required>
                  <option value="" disabled selected>Select an interest</option>
                  ${opt(['Potential equity investment', 'Convertible investment', 'Strategic partnership', 'Exploring available opportunities', 'Other'])}
                </select>
              </div>
            </div>
            <div class="field"><label for="iMessage">Message to the Ardena team ${req}</label><textarea id="iMessage" name="message" required placeholder="A little about you and what interests you about Ardena."></textarea></div>
            <label class="check"><input type="checkbox" name="acknowledgement" value="Accepted" required /><span>I understand that submitting this form is only an expression of interest. It is not an offer, application for securities, investment commitment or guarantee of an investment opportunity. ${req}</span></label>
            <label class="check"><input type="checkbox" name="privacy_consent" value="Accepted" required /><span>I agree that Ardena Platforms Africa Ltd may store and use these details to respond to my enquiry, as described in the <a class="link" href="${PRIVACY}" ${ext}>Privacy Notice</a>. ${req}</span></label>
            <p class="form-status" role="alert"></p>
            <div class="actions"><button type="submit" class="btn btn-cta">Submit expression of interest</button></div>
          </form>
        </div>
      </div>
    </section>
${faqBlock('faq-title', 'Questions', `Anything else? Write to <a class="link" href="mailto:${EMAIL}">${EMAIL}</a>.`, investorFaq)}
    <section class="closing tone-purple" aria-labelledby="closing-title">
      <div class="container">
        <h2 id="closing-title" class="display mw-16 reveal">Let&rsquo;s build the future of mobility together.</h2>
        <p class="lede mt-5 mw-prose reveal">We&rsquo;re always interested in connecting with people who see the potential of what we&rsquo;re building.</p>
        <div class="actions mt-5 reveal"><a class="btn btn-cta" href="#interest">Express Investor Interest</a><a class="btn btn-line" href="/contact">Contact Ardena</a></div>
      </div>
    </section>`, { footerNote: INVESTOR_NOTICE })

/* ================= LEGAL ================= */
const slug = (t) => t.toLowerCase().replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

for (const doc of legalDocs) {
  page(doc.file, { title: doc.metaTitle, description: doc.description, path: doc.path, crumb: doc.short }, '', `
    <section class="page-hero tone-white" aria-labelledby="page-title">
      <div class="container">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/legal">Legal</a><span aria-hidden="true">/</span><span>${doc.short}</span></nav>
        <h1 id="page-title" class="display mw-16">${doc.title}</h1>
        <div class="hero-foot">
          <p class="lede mw-prose" style="margin:0">${doc.summary}</p>
          <p class="small effective">Effective ${EFFECTIVE}</p>
        </div>
      </div>
    </section>

    <section class="section tone-white" style="padding-top:0">
      <div class="container cols">
        <nav class="aside toc" aria-label="Contents">
          <h2 class="small">Contents</h2>
          <ol>
            ${doc.sections.map(([h], n) => `<li><a href="#${slug(h)}">${n + 1}. ${h}</a></li>`).join('\n            ')}
          </ol>
        </nav>
        <article class="prose legal">
          <p class="intro">${doc.intro}</p>
          ${doc.sections.map(([h, body], n) => `<section id="${slug(h)}"><h2>${n + 1}. ${h}</h2>${body}</section>`).join('\n          ')}
          <p class="small mt-5">Questions about this document? Email <a href="mailto:${EMAIL}">${EMAIL}</a>${doc.path === '/privacy' ? ` or our Data Protection Officer at <a href="mailto:${DPO}">${DPO}</a>` : ''}.</p>
        </article>
      </div>
    </section>
`)
}

const statutes = [
  ['Data Protection Act, 2019 and its 2021 Regulations', 'The General, Registration of Data Controllers and Data Processors, and Complaints Handling Procedure and Enforcement Regulations. Govern how we handle personal data. Enforced by the Office of the Data Protection Commissioner.'],
  ['Companies Act, 2015', 'Under which the company is incorporated, governed and keeps its statutory records. As a private company, Ardena does not offer its securities to the public.'],
  ['Capital Markets Act (Cap. 485A)', 'Regulates offers of securities to the public and investment advice. Our Investor Relations page is not an offer of securities.'],
  ['Proceeds of Crime and Anti-Money Laundering Act, 2009', 'Shapes the identity and source-of-funds checks carried out before any investment.'],
  ['Bribery Act, 2016 and Anti-Corruption and Economic Crimes Act, 2003', 'Require procedures to prevent bribery. See our Anti-Bribery and Ethics Policy.'],
  ['Consumer Protection Act, 2012', 'Protects consumers who buy our services or use our products.'],
  ['Law of Contract Act and Kenya Information and Communications Act', 'Govern how our client agreements are formed, including by electronic records and signatures.'],
  ['Computer Misuse and Cybercrimes Act, 2018', 'Protects our systems and those we build against unauthorised access and misuse.'],
  ['Copyright Act, 2001 and Trade Marks Act', 'Protect our software and brands, and govern how code ownership passes to clients.'],
  ['Employment Act, 2007', 'Governs our relationship with our people, including developers placed with clients.'],
  ['National Payment System Act, 2011', 'Relevant to the payment and M-Pesa integrations we build. Clients that provide payment services hold their own authorisations.'],
  ['Tax Procedures Act, Income Tax Act and VAT Act', 'Govern our invoicing, withholding and record keeping.'],
]

page('legal.html', {
  title: 'Legal | Ardena Platforms Africa Ltd',
  description: 'The legal home of Ardena Platforms Africa Ltd: company details, privacy notice, website terms, terms of business, data processing terms, investor relations notice and anti-bribery policy.',
  path: '/legal', crumb: 'Legal',
}, '', `${pageHero('Legal', `The company behind this website, the documents that govern our work with visitors, clients, partners and investors, and how to reach us about anything legal.`)}
    <section class="section tone-white" aria-labelledby="entity-title" style="padding-top:2rem">
      <div class="container cols">
        <div class="aside"><h2 id="entity-title" class="h2">The company</h2></div>
        <dl class="spec">
          <div><dt>Legal name</dt><dd>${COMPANY}</dd></div>
          <div><dt>Incorporated</dt><dd>17 March 2026, in Kenya, under the Companies Act, 2015</dd></div>
          ${COMPANY_NO ? `<div><dt>Company number</dt><dd>${COMPANY_NO}</dd></div>` : ''}
          <div><dt>Type</dt><dd>Private limited company</dd></div>
          <div><dt>Place of business</dt><dd>Nakuru, Kenya</dd></div>
          <div><dt>Data protection</dt><dd>Data controller under the Data Protection Act, 2019${ODPC_REG ? `, ODPC registration ${ODPC_REG}` : ''}. Data Protection Officer: <a class="link" href="mailto:${DPO}">${DPO}</a></dd></div>
          <div><dt>Contact</dt><dd><a class="link" href="mailto:${EMAIL}">${EMAIL}</a> &middot; ${PHONE}</dd></div>
        </dl>
      </div>
    </section>

    <section class="section tone-white" aria-labelledby="docs-title" style="padding-top:0">
      <div class="container cols">
        <div class="aside">
          <h2 id="docs-title" class="h2">Documents</h2>
          <p class="body mt-3 mw-prose">Each document is effective from ${EFFECTIVE}. Our products have their own terms and privacy policies: <a class="link" href="https://ardena.co.ke/legal" ${ext}>Ardena</a>, and on the als and Tickopedia sites.</p>
        </div>
        <ul class="index">
          ${legalDocs.map((d) => `<li><a href="${d.path}"><h3>${d.title}</h3><p>${d.summary}</p><span class="go" aria-hidden="true">&rarr;</span></a></li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <section class="section tone-purple" aria-labelledby="laws-title">
      <div class="container cols">
        <div class="aside">
          <h2 id="laws-title" class="h2">The laws we work under</h2>
          <p class="body mt-3 mw-prose">The main Kenyan laws that shape how we run this company, build for clients and talk to investors.</p>
        </div>
        <ul class="index">
          ${statutes.map(([n, d]) => `<li><div class="row"><h3>${n}</h3><p>${d}</p><span class="go" aria-hidden="true"></span></div></li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <section class="section tone-white" id="complaints" aria-labelledby="complaints-title">
      <div class="container cols">
        <div class="aside">
          <h2 id="complaints-title" class="h2">Complaints and disputes</h2>
          <p class="body mt-3 mw-prose">The same path applies whatever the topic. Contracts may set out their own process, which then applies instead.</p>
        </div>
        <ol class="timeline">
          <li><span class="when">Step 1</span><div><h3>Tell us</h3><p>Email <a class="link" href="mailto:${EMAIL}">${EMAIL}</a> with the details and the outcome you want. We acknowledge within 2 business days.</p></div></li>
          <li><span class="when">Step 2</span><div><h3>Formal complaint</h3><p>If you are not satisfied, write again marked &ldquo;Formal complaint&rdquo;. A director reviews it and we reply in writing within 10 business days.</p></div></li>
          <li><span class="when">Step 3</span><div><h3>Regulator</h3><p>Data protection complaints can go to the Office of the Data Protection Commissioner at <a class="link" href="https://www.odpc.go.ke" ${ext}>odpc.go.ke</a>. Consumer matters can go to the relevant consumer protection authority.</p></div></li>
          <li><span class="when">Step 4</span><div><h3>Mediation</h3><p>Contract disputes are first negotiated in good faith, then referred to mediation under the rules of the Nairobi Centre for International Arbitration, in Nairobi and in English.</p></div></li>
          <li><span class="when">Step 5</span><div><h3>Court</h3><p>Disputes not resolved by mediation go to the courts of Kenya. Either side may seek urgent relief from a Kenyan court at any time.</p></div></li>
        </ol>
      </div>
    </section>

    <section class="section tone-white" id="requests" aria-labelledby="requests-title" style="padding-top:0">
      <div class="container cols">
        <div class="aside">
          <h2 id="requests-title" class="h2">Legal requests</h2>
          <p class="body mt-3 mw-prose">For courts, police, regulators and counsel.</p>
        </div>
        <ul class="index">
          <li><div class="row"><h3>Lawful process only</h3><p>We respond to requests from Kenyan courts, the National Police Service, the Directorate of Criminal Investigations, the ODPC, the Capital Markets Authority, the Kenya Revenue Authority and other competent authorities, when supported by appropriate legal process.</p><span class="go" aria-hidden="true"></span></div></li>
          <li><div class="row"><h3>Minimum necessary</h3><p>We disclose only what the specific request requires, scoped to the named person, account or matter. We do not give bulk access to data.</p><span class="go" aria-hidden="true"></span></div></li>
          <li><div class="row"><h3>Notice where allowed</h3><p>Where the law does not prevent it, we tell the affected person before disclosing, so that they can challenge the request.</p><span class="go" aria-hidden="true"></span></div></li>
          <li><div class="row"><h3>How to send one</h3><p>Email <a class="link" href="mailto:${EMAIL}">${EMAIL}</a> with the subject &ldquo;Legal request: [agency], [reference]&rdquo;. We aim to respond within 10 business days, and within 24 hours where life or safety is at risk.</p><span class="go" aria-hidden="true"></span></div></li>
        </ul>
      </div>
    </section>
`)
