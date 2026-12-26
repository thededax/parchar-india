import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const BUILT_APP_DIR = path.join(ROOT_DIR, '.next', 'server', 'app')

const EXPECTED_ROUTE_METADATA = [
  {
    file: 'index.html',
    title: 'Parchar India — Branding & AI Growth Studio in Bhagalpur',
    description:
      'Story-first branding, commercial reels, web design & AI marketing systems from Bhagalpur, Bihar. Turn your business story into real customer growth.',
    canonical: 'https://parcharindia.com',
  },
  {
    file: 'about.html',
    title: 'About Parchar India | Our Story & Roots in Bhagalpur',
    description:
      'Meet Parchar India — founded in 2024 in Bhagalpur, Bihar. Our story-first philosophy blends heritage storytelling with practical AI growth systems.',
    canonical: 'https://parcharindia.com/about',
  },
  {
    file: 'services.html',
    title: 'Branding, Reels, Web & AI Growth Services | Parchar India',
    description:
      'Six craft disciplines: Social Media, Commercial Reels, Brand Identity, Meta & Google Ads, Web Design, and AI Growth Systems for Indian businesses.',
    canonical: 'https://parcharindia.com/services',
  },
  {
    file: 'portfolio.html',
    title: 'Portfolio — 22 Reels & Case Studies | Parchar India',
    description:
      'Explore 22 commercial reels for Tanishq, Helios, Taneira, Mia by Tanishq & Titan Eye+, plus five 5-act Brand Story Blueprints.',
    canonical: 'https://parcharindia.com/portfolio',
  },
  {
    file: 'contact.html',
    title: 'Contact Parchar India | Book a Free 30-Min Strategy Call',
    description:
      'Start your brand story or AI marketing campaign with Parchar India in Bhagalpur, Bihar. Reach us via WhatsApp, email, or our inquiry form.',
    canonical: 'https://parcharindia.com/contact',
  },
  {
    file: 'privacy-policy.html',
    title: 'Privacy Policy (IT Act & DPDP Compliant) | Parchar India',
    canonical: 'https://parcharindia.com/privacy-policy',
  },
  {
    file: 'terms.html',
    title: 'Terms of Service | Parchar India',
    canonical: 'https://parcharindia.com/terms',
  },
]

const PORTFOLIO_SLUGS = [
  'tanishq',
  'helios',
  'taneira',
  'mia-by-tanishq',
  'titan-eye-plus',
]

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8')
}

function walkFiles(dirPath) {
  if (!fs.existsSync(dirPath)) return []
  const results = []
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = path.join(dirPath, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath))
    } else {
      results.push(fullPath)
    }
  }
  return results
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&#x27;/gi, "'")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

function parseAttributes(tag) {
  const attrs = {}
  const attrRegex = /([a-zA-Z0-9:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g
  let match
  while ((match = attrRegex.exec(tag)) !== null) {
    attrs[match[1].toLowerCase()] = decodeHtmlEntities(match[2] ?? match[3] ?? '')
  }
  return attrs
}

function extractTitle(html) {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  return match ? decodeHtmlEntities(match[1]) : null
}

function extractMetaTags(html) {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? []
  return tags.map(parseAttributes)
}

function getMetaContent(metaTags, keyAttr, keyVal) {
  const found = metaTags.find((attrs) => attrs[keyAttr] === keyVal)
  return found?.content ?? null
}

function extractCanonicalHref(html) {
  const links = html.match(/<link\b[^>]*>/gi) ?? []
  for (const link of links) {
    const attrs = parseAttributes(link)
    const relTokens = (attrs.rel ?? '').toLowerCase().split(/\s+/)
    if (relTokens.includes('canonical')) {
      return attrs.href ?? null
    }
  }
  return null
}

function extractJsonLdBlocks(html) {
  const blocks = []
  const scriptRegex =
    /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
  let match
  while ((match = scriptRegex.exec(html)) !== null) {
    blocks.push(JSON.parse(match[1]))
  }
  return blocks
}

test('Source & configuration remediation checks', async (t) => {
  await t.test('constants/siteContent.ts sets canonical website, digit-only whatsapp, and keeps TO CONFIRM empties', () => {
    const siteContent = readText('constants/siteContent.ts')
    assert.match(siteContent, /website:\s*'https:\/\/parcharindia\.com'/)
    assert.match(siteContent, /whatsapp:\s*'919279483979'/)
    assert.doesNotMatch(siteContent, /netlify\.app/)

    // TO CONFIRM / [CLIENT INPUT REQUIRED] blocks remain unpopulated
    assert.match(siteContent, /fullName:\s*null\s+as\s+string\s*\|\s*null/)
    assert.match(siteContent, /portraitSrc:\s*null\s+as\s+string\s*\|\s*null/)
    assert.match(siteContent, /legalEntityName:\s*'Parchar India'/)
    assert.match(siteContent, /registeredAddress:\s*'Bhagalpur, Bihar 812001, India'/)
    assert.match(
      siteContent,
      /grievanceOfficerName:\s*'Founder & Designated Grievance Officer, Parchar India'/
    )
    assert.match(siteContent, /testimonials:\s*\[\]\s+as\s+VerifiedTestimonial\[\]/)
    assert.match(siteContent, /useVerifiedStats:\s*false/)
    assert.match(siteContent, /verifiedStats:\s*\[\]\s+as\s+VerifiedStat\[\]/)
  })

  await t.test('zero netlify.app references across app/, constants/, components/, public/', () => {
    const dirs = ['app', 'constants', 'components', 'public']
    const matches = []
    for (const dir of dirs) {
      for (const filePath of walkFiles(path.join(ROOT_DIR, dir))) {
        const content = fs.readFileSync(filePath, 'utf8')
        if (content.includes('netlify.app')) {
          matches.push(path.relative(ROOT_DIR, filePath))
        }
      }
    }
    assert.deepEqual(matches, [])
  })

  await t.test('zero wa.me/+ occurrences across app/, constants/, components/', () => {
    const dirs = ['app', 'constants', 'components']
    const matches = []
    for (const dir of dirs) {
      for (const filePath of walkFiles(path.join(ROOT_DIR, dir))) {
        const content = fs.readFileSync(filePath, 'utf8')
        if (/wa\.me\/\+/.test(content)) {
          matches.push(path.relative(ROOT_DIR, filePath))
        }
      }
    }
    assert.deepEqual(matches, [])
  })

  await t.test('app/layout.tsx has no keywords metadata property', () => {
    const layout = readText('app/layout.tsx')
    assert.doesNotMatch(layout, /\bkeywords\s*:/)
  })

  await t.test('next.config.mjs does NOT contain Strict-Transport-Security', () => {
    const nextConfig = readText('next.config.mjs')
    assert.doesNotMatch(nextConfig, /Strict-Transport-Security/i)
  })

  await t.test('public/llms.txt is byte-for-byte identical to parcharindia.com-audit/fixes/02-llms.txt', () => {
    const actual = fs.readFileSync(path.join(ROOT_DIR, 'public/llms.txt'))
    const expected = fs.readFileSync(
      path.join(ROOT_DIR, 'parcharindia.com-audit/fixes/02-llms.txt')
    )
    assert.equal(Buffer.compare(actual, expected), 0)
  })

  await t.test('contact form keeps /__forms.html and adds safe client-side validation & accessibility fixes', () => {
    assert.equal(fs.existsSync(path.join(ROOT_DIR, 'public/__forms.html')), true)

    const client = readText('app/contact/ContactPageClient.tsx')
    assert.match(client, /fetch\(\s*['"]\/__forms\.html['"]/)
    assert.doesNotMatch(client, /\/api\/contact/)
    assert.doesNotMatch(client, /NEXT_PUBLIC_CONTACT_ENDPOINT/)

    assert.match(client, /if\s*\(\s*formState\s*===\s*'sending'\s*\)\s*return/)
    assert.match(client, /sanitizeServiceParam/)
    assert.match(client, /aria-invalid/)
    assert.match(client, /aria-describedby/)
    assert.match(client, /contact-form-error/)
    assert.match(client, /\.replace\(\/\\D\/g,\s*['"]['"]\)/)
    assert.match(client, /useRef\s*(?:<[^>]+>)?\s*\(/)
    assert.match(client, /clearTimeout\(/)
    // Email & phone digit-length validation (7..15 digits)
    assert.match(client, /7/)
    assert.match(client, /15/)
  })

  await t.test('parcharindia.com-audit/REMAINING-CHECKLIST.md covers required hosting, backend & off-site tasks', () => {
    const checklistPath = path.join(ROOT_DIR, 'parcharindia.com-audit/REMAINING-CHECKLIST.md')
    assert.equal(fs.existsSync(checklistPath), true)
    const checklist = fs.readFileSync(checklistPath, 'utf8')

    assert.match(checklist, /__forms\.html/)
    assert.match(checklist, /\/api\/contact|Hostinger/i)
    assert.match(checklist, /403/)
    assert.match(checklist, /hcdn-cgi\/jschallenge|bot[- ]?challenge/i)
    assert.match(checklist, /301/)
    assert.match(checklist, /www\./)
    assert.match(checklist, /Strict-Transport-Security|HSTS/i)
    assert.match(checklist, /parchar\.in/i)
    assert.match(checklist, /graphy\.com/i)
    assert.match(checklist, /TO CONFIRM/i)
  })
})

test('Built output (.next/server/app/) SEO, metadata & schema checks', async (t) => {
  assert.equal(
    fs.existsSync(BUILT_APP_DIR),
    true,
    '.next/server/app/ must exist (run npm run build before running this test suite)'
  )

  await t.test('robots.txt.body declares https://parcharindia.com/sitemap.xml and zero netlify.app', () => {
    const robots = fs.readFileSync(path.join(BUILT_APP_DIR, 'robots.txt.body'), 'utf8')
    assert.match(robots, /Sitemap:\s*https:\/\/parcharindia\.com\/sitemap\.xml/)
    assert.doesNotMatch(robots, /netlify\.app/)
  })

  await t.test('sitemap.xml.body uses https://parcharindia.com and zero netlify.app', () => {
    const sitemap = fs.readFileSync(path.join(BUILT_APP_DIR, 'sitemap.xml.body'), 'utf8')
    assert.match(sitemap, /<loc>https:\/\/parcharindia\.com<\/loc>/)
    assert.match(sitemap, /<loc>https:\/\/parcharindia\.com\/about<\/loc>/)
    assert.match(sitemap, /<loc>https:\/\/parcharindia\.com\/services<\/loc>/)
    assert.match(sitemap, /<loc>https:\/\/parcharindia\.com\/portfolio<\/loc>/)
    assert.match(sitemap, /<loc>https:\/\/parcharindia\.com\/contact<\/loc>/)
    for (const slug of PORTFOLIO_SLUGS) {
      assert.match(sitemap, new RegExp(`<loc>https://parcharindia\\.com/portfolio/${slug}</loc>`))
    }
    assert.doesNotMatch(sitemap, /netlify\.app/)
  })

  const allBuiltHtmlFiles = [
    'index.html',
    'about.html',
    'services.html',
    'portfolio.html',
    'contact.html',
    'privacy-policy.html',
    'terms.html',
    '_not-found.html',
    ...PORTFOLIO_SLUGS.map((slug) => path.join('portfolio', `${slug}.html`)),
  ]

  await t.test('every built route HTML has clean titles <= 60 chars, no keywords, no netlify.app, no wa.me/+, and complete OG/Twitter tags', () => {
    for (const relFile of allBuiltHtmlFiles) {
      const fullPath = path.join(BUILT_APP_DIR, relFile)
      assert.equal(fs.existsSync(fullPath), true, `Missing built route HTML: ${relFile}`)
      const html = fs.readFileSync(fullPath, 'utf8')

      assert.doesNotMatch(html, /parchar-india\.netlify\.app/, `${relFile} still references netlify.app`)
      assert.doesNotMatch(html, /wa\.me\/\+/, `${relFile} still contains wa.me/+`)

      const metaTags = extractMetaTags(html)
      assert.equal(
        getMetaContent(metaTags, 'name', 'keywords'),
        null,
        `${relFile} must not render <meta name="keywords">`
      )

      const title = extractTitle(html)
      assert.ok(title && title.length > 0, `${relFile} missing <title>`)
      assert.ok(
        title.length <= 60,
        `${relFile} <title> exceeds 60 chars (${title.length}): "${title}"`
      )
      assert.ok(
        !title.includes('| Parchar India | Parchar India'),
        `${relFile} has duplicate brand suffix in <title>: "${title}"`
      )

      assert.ok(getMetaContent(metaTags, 'property', 'og:image'), `${relFile} missing og:image`)
      assert.equal(
        getMetaContent(metaTags, 'property', 'og:type'),
        'website',
        `${relFile} og:type must be website`
      )
      assert.equal(
        getMetaContent(metaTags, 'property', 'og:site_name'),
        'Parchar India',
        `${relFile} og:site_name must be Parchar India`
      )
      assert.ok(getMetaContent(metaTags, 'name', 'twitter:title'), `${relFile} missing twitter:title`)
      assert.ok(
        getMetaContent(metaTags, 'name', 'twitter:description'),
        `${relFile} missing twitter:description`
      )
    }
  })

  await t.test('indexable routes have matching canonical, og:url, and route-specific OG/Twitter metadata', () => {
    const indexableFiles = allBuiltHtmlFiles.filter((f) => f !== '_not-found.html')

    for (const relFile of indexableFiles) {
      const html = fs.readFileSync(path.join(BUILT_APP_DIR, relFile), 'utf8')
      const metaTags = extractMetaTags(html)
      const canonical = extractCanonicalHref(html)
      const ogUrl = getMetaContent(metaTags, 'property', 'og:url')
      const title = extractTitle(html)
      const description = getMetaContent(metaTags, 'name', 'description')
      const ogTitle = getMetaContent(metaTags, 'property', 'og:title')
      const ogDescription = getMetaContent(metaTags, 'property', 'og:description')
      const twitterTitle = getMetaContent(metaTags, 'name', 'twitter:title')
      const twitterDescription = getMetaContent(metaTags, 'name', 'twitter:description')

      assert.ok(
        canonical && canonical.startsWith('https://parcharindia.com'),
        `${relFile} canonical must start with https://parcharindia.com, got: ${canonical}`
      )
      assert.equal(ogUrl, canonical, `${relFile} og:url (${ogUrl}) must match canonical (${canonical})`)
      assert.equal(ogTitle, title, `${relFile} og:title must match <title>`)
      assert.equal(twitterTitle, title, `${relFile} twitter:title must match <title>`)
      assert.equal(ogDescription, description, `${relFile} og:description must match description`)
      assert.equal(
        twitterDescription,
        description,
        `${relFile} twitter:description must match description`
      )

      if (relFile !== 'index.html') {
        assert.notEqual(
          twitterTitle,
          'Parchar India — We Craft Stories',
          `${relFile} must not fall back to homepage tagline in twitter:title`
        )
      }
    }
  })

  await t.test('core routes and portfolio blueprints match SPEC.md titles, descriptions, and canonicals', () => {
    for (const expected of EXPECTED_ROUTE_METADATA) {
      const html = fs.readFileSync(path.join(BUILT_APP_DIR, expected.file), 'utf8')
      const metaTags = extractMetaTags(html)
      const title = extractTitle(html)
      const description = getMetaContent(metaTags, 'name', 'description')
      const canonical = extractCanonicalHref(html)

      assert.equal(title, expected.title, `${expected.file} <title> mismatch`)
      if (expected.description) {
        assert.equal(description, expected.description, `${expected.file} description mismatch`)
      }
      if (expected.file === 'index.html') {
        assert.ok(
          canonical === 'https://parcharindia.com' || canonical === 'https://parcharindia.com/',
          `index.html canonical mismatch: ${canonical}`
        )
      } else {
        assert.equal(canonical, expected.canonical, `${expected.file} canonical mismatch`)
      }
    }

    for (const slug of PORTFOLIO_SLUGS) {
      const relFile = path.join('portfolio', `${slug}.html`)
      const html = fs.readFileSync(path.join(BUILT_APP_DIR, relFile), 'utf8')
      const title = extractTitle(html)
      const canonical = extractCanonicalHref(html)
      assert.match(title ?? '', /— Brand Story Blueprint \| Parchar India$/)
      assert.equal(canonical, `https://parcharindia.com/portfolio/${slug}`)
    }
  })

  await t.test('index.html Organization & LocalBusiness JSON-LD matches 01-organization-schema.jsonld without streetAddress or geo', () => {
    const html = fs.readFileSync(path.join(BUILT_APP_DIR, 'index.html'), 'utf8')
    const blocks = extractJsonLdBlocks(html)
    const graphContainer = blocks.find((b) => Array.isArray(b['@graph']))
    assert.ok(graphContainer, 'index.html must include JSON-LD @graph')

    const org = graphContainer['@graph'].find((n) => n['@type'] === 'Organization')
    assert.ok(org, 'JSON-LD @graph must include Organization')
    assert.equal(org['@id'], 'https://parcharindia.com/#organization')
    assert.equal(org.url, 'https://parcharindia.com')
    assert.equal(org.foundingDate, '2024')
    assert.equal(org.logo?.['@type'], 'ImageObject')
    assert.equal(org.logo?.url, 'https://parcharindia.com/brand-mark.png')
    assert.equal(org.logo?.width, 512)
    assert.equal(org.logo?.height, 512)
    assert.ok(Array.isArray(org.areaServed) && org.areaServed.length === 3)

    const localBiz = graphContainer['@graph'].find(
      (n) =>
        Array.isArray(n['@type']) &&
        n['@type'].includes('LocalBusiness') &&
        n['@type'].includes('ProfessionalService')
    )
    assert.ok(localBiz, 'JSON-LD @graph must include ["LocalBusiness", "ProfessionalService"]')
    assert.equal(localBiz['@id'], 'https://parcharindia.com/#localbusiness')
    assert.equal(localBiz.url, 'https://parcharindia.com')
    assert.equal(localBiz.image, 'https://parcharindia.com/og-image.png')
    assert.equal(localBiz.parentOrganization?.['@id'], 'https://parcharindia.com/#organization')
    assert.equal(localBiz.address?.addressLocality, 'Bhagalpur')
    assert.equal(localBiz.address?.addressRegion, 'Bihar')
    assert.equal(localBiz.address?.postalCode, '812001')
    assert.equal(localBiz.address?.addressCountry, 'IN')
    assert.equal('streetAddress' in (localBiz.address ?? {}), false)
    assert.equal('geo' in localBiz, false)
  })

  await t.test('services.html preserves valid FAQPage JSON-LD', () => {
    const html = fs.readFileSync(path.join(BUILT_APP_DIR, 'services.html'), 'utf8')
    const blocks = extractJsonLdBlocks(html)
    const faq = blocks.find((b) => b['@type'] === 'FAQPage')
    assert.ok(faq, 'services.html must preserve FAQPage JSON-LD')
    assert.ok(Array.isArray(faq.mainEntity) && faq.mainEntity.length > 0)
    for (const q of faq.mainEntity) {
      assert.equal(q['@type'], 'Question')
      assert.ok(q.name && q.acceptedAnswer?.text)
    }
  })
})
