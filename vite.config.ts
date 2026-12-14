import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { getDestinationEnrichment, seoLandingPages } from './src/seoContent.ts'
import { staticSeoSafaris } from './src/staticSeoSafaris.ts'

const staticSeoPages: Array<{
  path: string
  title: string
  description: string
  primaryKeyword: string
  secondaryKeywords: string[]
  schemaType: string
  image?: string
  faqs?: Array<{ question: string; answer: string }>
}> = [
  {
    path: 'safaris',
    title: 'Kenya Safari Packages & Tours | Frenzy Adventures',
    description: 'Browse private Kenya safari packages, compare destinations and experiences, and find a journey tailored to your dates and travel style.',
    primaryKeyword: 'Kenya safari packages',
    secondaryKeywords: ['Kenya safari tours', 'private Kenya safari tours', 'affordable Kenya safaris'],
    schemaType: 'CollectionPage',
  },
  {
    path: 'about',
    title: 'About Frenzy Adventures | Local Kenya Safari Experts',
    description: 'Meet the Kenya-based team behind Frenzy Adventures and learn how we plan personal safaris, beach holidays, and East African journeys.',
    primaryKeyword: 'Kenya tour operator',
    secondaryKeywords: ['Frenzy Adventures', 'Kenya safari guides', '4x4 Land Cruiser Jeep'],
    schemaType: 'AboutPage',
  },
  {
    path: 'gallery',
    title: 'Kenya Safari Photo Gallery | Frenzy Adventures',
    description: 'Explore wildlife, landscapes, and guest moments from Kenya with Frenzy Adventures.',
    primaryKeyword: 'Kenya safari wildlife photography',
    secondaryKeywords: ['Kenya wildlife gallery', 'Kenya safari destinations'],
    schemaType: 'CollectionPage',
  },
  {
    path: 'destinations',
    title: 'Kenya Safari Destinations | Maasai Mara, Amboseli & More',
    description: 'Explore Kenya safari destinations with Frenzy Adventures, from the Maasai Mara and Amboseli to Tsavo and Ol Pejeta.',
    primaryKeyword: 'Kenya safari destinations',
    secondaryKeywords: ['Kenya safari tours', 'Kenya wildlife safaris'],
    schemaType: 'CollectionPage',
  },
  {
    path: 'destinations/maasai-mara',
    title: 'Maasai Mara Safari Tours | Frenzy Adventures',
    description: 'Explore the Maasai Mara National Reserve, where vast savannahs and rich wildlife make every game drive feel different. Plan your Kenya safari with a local team.',
    primaryKeyword: 'Maasai Mara safari packages',
    secondaryKeywords: ['Maasai Mara National Reserve', 'Kenya wildlife safaris'],
    image: 'https://www.frenzyadventures.com/wp-content/uploads/2025/12/masaai-mara.jpg',
    schemaType: 'TouristDestination',
    faqs: getDestinationEnrichment('maasai-mara')?.faqs,
  },
  {
    path: 'destinations/amboseli',
    title: 'Amboseli Safari Tours | Frenzy Adventures',
    description: 'Discover Amboseli National Park beneath views of Mount Kilimanjaro. Plan a Kenya wildlife safari with Frenzy Adventures.',
    primaryKeyword: 'Amboseli safari tours',
    secondaryKeywords: ['Amboseli National Park', 'Kenya wildlife safaris'],
    image: 'https://www.frenzyadventures.com/wp-content/uploads/2025/11/Amboseli-National-Park.jpg',
    schemaType: 'TouristDestination',
    faqs: getDestinationEnrichment('amboseli')?.faqs,
  },
  {
    path: 'destinations/tsavo',
    title: 'Tsavo Safari Tours | Frenzy Adventures',
    description: 'Discover Tsavo’s broad landscapes, red earth, and far-reaching horizons with a private Kenya safari planned around you.',
    primaryKeyword: 'Tsavo safari tours',
    secondaryKeywords: ['Tsavo East National Park', 'Tsavo West National Park'],
    image: 'https://www.frenzyadventures.com/wp-content/uploads/2025/11/Tsavo-National-Park.jpg',
    schemaType: 'TouristDestination',
    faqs: getDestinationEnrichment('tsavo')?.faqs,
  },
  {
    path: 'destinations/ol-pejeta',
    title: 'Ol Pejeta Safari Tours | Frenzy Adventures',
    description: 'Visit Ol Pejeta Conservancy in Kenya’s Laikipia region for a safari shaped by wildlife viewing and conservation.',
    primaryKeyword: 'Ol Pejeta safari tours',
    secondaryKeywords: ['Ol Pejeta Conservancy', 'Kenya wildlife safaris'],
    image: 'https://www.frenzyadventures.com/wp-content/uploads/2025/11/Chimp_Ol_Pejeta_Kenia.jpg',
    schemaType: 'TouristDestination',
    faqs: getDestinationEnrichment('ol-pejeta')?.faqs,
  },
  ...seoLandingPages.map((page) => ({
    path: page.path,
    title: page.title,
    description: page.description,
    primaryKeyword: page.primaryKeyword,
    secondaryKeywords: page.secondaryKeywords,
    schemaType: page.kind === 'guide'
      ? 'Article'
      : page.kind === 'destination'
        ? 'TouristDestination'
        : 'CollectionPage',
    faqs: page.faqs,
  })),
  ...staticSeoSafaris.map((safari) => ({
    path: `safaris/${safari.slug}`,
    title: `${safari.title} (${safari.days}) | Frenzy Adventures`,
    description: safari.summary || `Explore the ${safari.title} itinerary with Frenzy Adventures and plan your Kenya safari with our local team.`,
    primaryKeyword: `${safari.title} ${safari.days} safari`,
    secondaryKeywords: [safari.place, safari.category],
    image: safari.image,
    schemaType: 'TouristTrip',
  })),
]

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function staticSeoRoutes(): Plugin {
  let outputDirectory = ''
  let isBuild = false

  return {
    name: 'static-seo-routes',
    configResolved(config) {
      outputDirectory = resolve(config.root, config.build.outDir)
      isBuild = config.command === 'build'
    },
    configurePreviewServer(server) {
      server.middlewares.use((request, response, next) => {
        const pathname = new URL(request.url ?? '/', 'http://localhost').pathname.replace(/\/+$/, '') || '/'
        const page = staticSeoPages.find((candidate) => pathname === `/${candidate.path}`)
        if (!page) {
          next()
          return
        }

        readFile(resolve(outputDirectory, page.path, 'index.html'), 'utf8')
          .then((html) => {
            response.statusCode = 200
            response.setHeader('Content-Type', 'text/html; charset=utf-8')
            response.end(html)
          })
          .catch((error: unknown) => next(error instanceof Error ? error : new Error(String(error))))
      })
    },
    async closeBundle() {
      if (!isBuild) return
      const source = await readFile(resolve(outputDirectory, 'index.html'), 'utf8')

      for (const page of staticSeoPages) {
        const title = escapeHtml(page.title)
        const description = escapeHtml(page.description)
        const keywords = [page.primaryKeyword, ...page.secondaryKeywords].join(', ')
        const canonical = `https://www.frenzyadventures.com/${page.path}`
        let html = source
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
          .replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${description}" />`)
          .replace(/<meta\s+name="keywords"[^>]*\/>/, `<meta name="keywords" content="${escapeHtml(keywords)}" />`)
          .replace(/<meta\s+property="og:title"[^>]*\/>/, `<meta property="og:title" content="${title}" />`)
          .replace(/<meta\s+property="og:description"[^>]*\/>/, `<meta property="og:description" content="${description}" />`)
          .replace(/<meta\s+property="og:url"[^>]*\/>/, `<meta property="og:url" content="${canonical}" />`)
          .replace(
            /<meta\s+property="og:image"[^>]*\/>/,
            `<meta property="og:image" content="${escapeHtml(page.image ?? 'https://www.frenzyadventures.com/wp-content/uploads/2025/12/masaai-mara.jpg')}" />`,
          )
          .replace(/<link\s+rel="canonical"[^>]*\/>/, `<link rel="canonical" href="${canonical}" />`)

        const breadcrumbItems = [
          { name: 'Home', url: 'https://www.frenzyadventures.com/' },
          ...(page.path.startsWith('destinations/')
            ? [{ name: 'Destinations', url: 'https://www.frenzyadventures.com/destinations' }]
            : page.path.startsWith('safaris/') || page.path.startsWith('kenya-safaris/')
              ? [{ name: 'Kenya Safaris', url: 'https://www.frenzyadventures.com/safaris' }]
              : []),
          { name: page.title, url: canonical },
        ]
        const jsonLd = JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': page.schemaType ?? 'WebPage',
              name: page.title,
              description: page.description,
              url: canonical,
              keywords: [page.primaryKeyword, ...page.secondaryKeywords],
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: breadcrumbItems.map((item, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: item.name,
                item: item.url,
              })),
            },
            ...(page.faqs?.length
              ? [{
                  '@type': 'FAQPage',
                  mainEntity: page.faqs.map((faq) => ({
                    '@type': 'Question',
                    name: faq.question,
                    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
                  })),
                }]
              : []),
          ],
        }).replace(/</g, '\\u003c')
        const pageJsonLdScript = `<script id="frenzy-page-jsonld" type="application/ld+json">${jsonLd}</script>`
        const existingPageJsonLd = /<script\s+id="frenzy-page-jsonld"[^>]*>[\s\S]*?<\/script>/
        html = existingPageJsonLd.test(html)
          ? html.replace(existingPageJsonLd, pageJsonLdScript)
          : html.replace('</head>', `${pageJsonLdScript}</head>`)

        const outputPath = resolve(outputDirectory, page.path, 'index.html')
        await mkdir(dirname(outputPath), { recursive: true })
        await writeFile(outputPath, html, 'utf8')
      }

      const sitemapEntries = [
        'https://www.frenzyadventures.com/',
        ...staticSeoPages.map((page) => `https://www.frenzyadventures.com/${page.path}`),
      ]
      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...sitemapEntries.map((url) => `  <url><loc>${url}</loc></url>`),
        '</urlset>',
        '',
      ].join('\n')
      await writeFile(resolve(outputDirectory, 'sitemap.xml'), sitemap, 'utf8')
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const useLocalApiProxy = mode === 'development' && !env.VITE_API_BASE_URL

  return {
    plugins: [react(), staticSeoRoutes()],
    ...(useLocalApiProxy
      ? {
          server: {
            proxy: {
              '/api': {
                target: 'http://localhost:3000',
                changeOrigin: true,
              },
            },
          },
        }
      : {}),
  }
})
