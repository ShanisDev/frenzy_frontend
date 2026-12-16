import { useEffect, useRef, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import {
  getDestination,
  getDestinations,
  getSafari,
  getSafariFilters,
  getSafaris,
  safariCategories,
  submitSafariInquiry,
  type DestinationCard,
  type SafariDetail,
  type SafariCard as Trip,
  type SafariCategory,
} from './api'
import {
  getDestinationEnrichment,
  getSeoLandingPage,
  lakeBogoriaSafariGuide,
  siteNavigationMenus,
  type SeoLandingPage,
} from './seoContent'
import LanguageSelector from './LanguageSelector'

const media = 'https://www.frenzyadventures.com/wp-content/uploads'
const siteOrigin = 'https://www.frenzyadventures.com'
const whatsappMessage = "Hello Frenzy Adventures, I'd love to plan a Kenya safari."
const whatsapp = `https://wa.me/254702317885?text=${encodeURIComponent(whatsappMessage)}`

function updateStructuredData(id: string, data: Record<string, unknown>) {
  let script = document.getElementById(id) as HTMLScriptElement | null
  if (!script) {
    script = document.createElement('script')
    script.id = id
    script.type = 'application/ld+json'
    document.head.append(script)
  }
  script.textContent = JSON.stringify(data).replace(/</g, '\\u003c')
}

function updatePageMetadata(
  title: string,
  description: string,
  path: string,
  image?: string,
  schemaType = 'WebPage',
  keywords: string[] = [],
  faqs: Array<{ question: string; answer: string }> = [],
) {
  document.title = title

  const setMeta = (selector: string, attribute: 'name' | 'property', key: string, content: string) => {
    let element = document.head.querySelector<HTMLMetaElement>(selector)
    if (!element) {
      element = document.createElement('meta')
      element.setAttribute(attribute, key)
      document.head.append(element)
    }
    element.content = content
  }

  const canonicalUrl = `${siteOrigin}${path}`
  setMeta('meta[name="description"]', 'name', 'description', description)
  if (keywords.length > 0) setMeta('meta[name="keywords"]', 'name', 'keywords', keywords.join(', '))
  setMeta('meta[property="og:title"]', 'property', 'og:title', title)
  setMeta('meta[property="og:description"]', 'property', 'og:description', description)
  setMeta('meta[property="og:type"]', 'property', 'og:type', 'website')
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)
  if (image) setMeta('meta[property="og:image"]', 'property', 'og:image', image)

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.append(canonical)
  }
  canonical.href = canonicalUrl

  const breadcrumbItems = [{ name: 'Home', url: `${siteOrigin}/` }]
  const segments = path.split('/').filter(Boolean)
  if (segments.length > 1 && segments[0] === 'destinations') {
    breadcrumbItems.push({ name: 'Destinations', url: `${siteOrigin}/destinations` })
  } else if (segments.length > 1 && (segments[0] === 'safaris' || segments[0] === 'kenya-safaris')) {
    breadcrumbItems.push({ name: 'Kenya Safaris', url: `${siteOrigin}/safaris` })
  }
  if (path !== '/') breadcrumbItems.push({ name: title.split('|')[0].trim(), url: canonicalUrl })

  const graph: Array<Record<string, unknown>> = [
    { '@type': schemaType, name: title, description, url: canonicalUrl, keywords },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url,
      })),
    },
  ]
  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    })
  }

  updateStructuredData('frenzy-page-jsonld', {
    '@context': 'https://schema.org',
    '@graph': graph,
  })
}

function EditorialText({
  text,
  links = [],
  highlights = [],
  italics = [],
}: {
  text: string
  links?: Array<{ text: string; href: string }>
  highlights?: string[]
  italics?: string[]
}) {
  const terms = [...new Set([...links.map((link) => link.text), ...highlights, ...italics])]
    .sort((first, second) => second.length - first.length)

  if (!terms.length) return text

  const expression = new RegExp(
    `(${terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
    'gi',
  )

  return text.split(expression).map((part, index) => {
    const link = links.find((item) => item.text.toLowerCase() === part.toLowerCase())
    const isHighlighted = highlights.some((phrase) => phrase.toLowerCase() === part.toLowerCase())
    const isItalicized = italics.some((phrase) => phrase.toLowerCase() === part.toLowerCase())
    if (link) {
      const className = isHighlighted ? 'kenya-inline-link seo-inline-highlight' : 'kenya-inline-link'
      return <a className={className} href={link.href} key={index}>{part}</a>
    }
    if (isHighlighted) {
      return <strong className="seo-inline-highlight" key={index}>{part}</strong>
    }
    if (isItalicized) {
      return <em key={index}>{part}</em>
    }
    return part
  })
}

function EditorialSections({ sections }: { sections?: SeoLandingPage['detailSections'] }) {
  if (!sections?.length) return null

  return (
    <section className="seo-editorial page-width" aria-label="Destination and safari information">
      {sections.map((section) => (
        <article className="seo-editorial-section" key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <EditorialText
                text={paragraph}
                links={section.inlineLinks}
                highlights={section.highlightedPhrases}
                italics={section.italicizedPhrases}
              />
            </p>
          ))}
          {section.bullets && (
            <ul>
              {section.bullets.map((item) => (
                <li key={item}>
                  <EditorialText
                    text={item}
                    links={section.inlineLinks}
                    highlights={section.highlightedPhrases}
                    italics={section.italicizedPhrases}
                  />
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </section>
  )
}

function FrequentlyAskedQuestions({ faqs }: { faqs?: SeoLandingPage['faqs'] }) {
  if (!faqs?.length) return null

  return (
    <section className="seo-faq page-width" aria-labelledby="seo-faq-title">
      <h2 id="seo-faq-title">Frequently asked questions</h2>
      <div>
        {faqs.map((faq) => (
          <details key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function DocumentedItineraries({ itineraries }: { itineraries?: SeoLandingPage['documentedItineraries'] }) {
  if (!itineraries?.length) return null

  return (
    <section className="seo-document-routes page-width" aria-labelledby="document-routes-title">
      <p className="eyebrow"><span className="eyebrow-line" /> Routes described in the supplied guide</p>
      <h2 id="document-routes-title">Documented Kenya safari itineraries</h2>
      <p className="seo-document-note">
        These routes are reproduced from the supplied brochure for planning context. They are not confirmation of current availability;
        ask Frenzy Adventures to verify the route, timing, accommodation, meals, and inclusions before booking.
      </p>
      {itineraries.map((itinerary) => (
        <article className="seo-document-route" key={itinerary.title}>
          <div className="seo-document-route-heading">
            <div>
              <h3>{itinerary.title}</h3>
              <p>{itinerary.duration} · {itinerary.route}</p>
            </div>
            {itinerary.listingHref && <a className="text-link" href={itinerary.listingHref}>View current package <ArrowIcon /></a>}
          </div>
          <p>{itinerary.summary}</p>
          <div className="safari-itinerary-list">
            {itinerary.days.map((day) => (
              <article className="safari-day" key={`${itinerary.title}-${day.day}`}>
                <span className="safari-day-number">{day.day}</span>
                <div>
                  <h4>{day.title}</h4>
                  <p>{day.description}</p>
                </div>
              </article>
            ))}
          </div>
        </article>
      ))}
    </section>
  )
}

type LakeBogoriaPriceRow = {
  group: string
  economy: string
  comfort: string
  luxury: string
}

function LakeBogoriaPriceTable({ rows, label }: { rows: LakeBogoriaPriceRow[]; label: string }) {
  return (
    <div className="safari-pricing-table-wrap">
      <table aria-label={label}>
        <thead>
          <tr>
            <th scope="col">Group size</th>
            <th scope="col">Economy</th>
            <th scope="col">Comfort</th>
            <th scope="col">Luxury</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.group}>
              <td>{row.group}</td>
              <td>{row.economy}</td>
              <td>{row.comfort}</td>
              <td>{row.luxury}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function LakeBogoriaSafariGuide() {
  const guide = lakeBogoriaSafariGuide

  return (
    <section className="lake-bogoria-guide safari-detail-content page-width" aria-label="Lake Bogoria safari details">
      <div className="safari-detail-grid">
        <div className="safari-detail-main">
          <section className="safari-detail-intro" id="bogoria-three-day">
            <p className="eyebrow"><span className="eyebrow-line" /> The journey · {guide.routes[0].title}</p>
            <h2 id="lake-bogoria-guide-title">3 days in the wild.</h2>
            <p>{guide.multiLake.overview}</p>
            <dl className="safari-overview-facts">
              <div><dt>Duration</dt><dd>3 days</dd></div>
              <div><dt>Route</dt><dd>{guide.multiLake.route}</dd></div>
              <div><dt>Starting point</dt><dd>Nairobi, round trip</dd></div>
              <div><dt>Vehicle in source</dt><dd>Private 4x4 pop-top Jeep</dd></div>
            </dl>
          </section>

          <aside className="lake-bogoria-source-note" aria-label="Important pricing and availability note">
            <strong>Brochure information</strong>
            <p>
              These routes, stays, inclusions, and rates come from an undated brochure and are not confirmed current
              offers. The three-day season dates have no year, and the six-day rates have no dates listed. Confirm
              availability, access, and a current quote with <a href="/#contact">our team</a>. Flamingo sightings vary by season.
            </p>
          </aside>

          <section className="safari-itinerary" aria-labelledby="bogoria-route-highlights">
            <p className="eyebrow"><span className="eyebrow-line" /> Lake by lake</p>
            <h2 id="bogoria-route-highlights">Your route highlights</h2>
            <div className="safari-itinerary-list">
              {guide.multiLake.lakeHighlights.map((highlight, index) => (
                <article className="safari-day" key={highlight.lake}>
                  <span className="safari-day-number">
                    {index === guide.multiLake.lakeHighlights.length - 1 ? 'FINAL STOP' : `STOP ${String(index + 1).padStart(2, '0')}`}
                  </span>
                  <div>
                    <h3>{highlight.lake}</h3>
                    <p>{highlight.details}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="safari-itinerary" aria-labelledby="bogoria-other-routes">
            <p className="eyebrow"><span className="eyebrow-line" /> More route options</p>
            <h2 id="bogoria-other-routes">Other safaris that include Bogoria</h2>
            <div className="safari-itinerary-list">
              {guide.routes.slice(1).map((route, index) => (
                <article className="safari-day" key={route.title}>
                  <span className="safari-day-number">ROUTE {String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{route.title}</h3>
                    <p>{route.details}</p>
                    {index === 0 && <a className="text-link" href="#bogoria-six-day-rates">See six-day base rates <ArrowIcon /></a>}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="safari-inclusions" aria-label="Three-day safari inclusions and exclusions">
            <div>
              <h2>Price includes</h2>
              <ul>{guide.multiLake.included.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div>
              <h2>Not included</h2>
              <ul>{guide.multiLake.excluded.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </section>

          <section className="safari-pricing" id="bogoria-three-day-rates" aria-labelledby="bogoria-three-day-rates-title">
            <p className="eyebrow"><span className="eyebrow-line" /> Seasonal rates in source</p>
            <h2 id="bogoria-three-day-rates-title">3-day Multi-Lake Safari prices</h2>
            <p className="safari-pricing-note">USD per person sharing a double/twin en-suite room. Single-room extras are shown separately; season dates are undated brochure figures.</p>
            {guide.multiLake.threeDayRates.map((season) => (
              <section className="lake-bogoria-rate-season" key={season.season}>
                <h3>{season.season} season <span>{season.dates}</span></h3>
                <LakeBogoriaPriceTable rows={season.rows} label={`${season.season} season 3-day multi-lake safari rates`} />
              </section>
            ))}
          </section>

          <section className="safari-pricing" id="bogoria-six-day-rates" aria-labelledby="bogoria-six-day-title">
            <p className="eyebrow"><span className="eyebrow-line" /> Base rates in source</p>
            <h2 id="bogoria-six-day-title">6-Day Nakuru, Bogoria, Naivasha &amp; Maasai Mara</h2>
            <p className="safari-pricing-note">USD per person. The source does not specify season dates or room-sharing terms for these figures.</p>
            {guide.multiLake.sixDayRates.map((season) => (
              <section className="lake-bogoria-rate-season" key={season.season}>
                <h3>{season.season} season</h3>
                <LakeBogoriaPriceTable rows={season.rows} label={`${season.season} season 6-day safari base prices`} />
              </section>
            ))}
          </section>

          <section className="safari-inclusions lake-bogoria-detail-lists" aria-label="Additional pricing and accommodation details">
            <div>
              <h2>Pricing rules in the source</h2>
              <ul>{guide.multiLake.pricingRules.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div>
              <h2>Nakuru accommodation</h2>
              <ul>
                {guide.multiLake.nakuruAccommodation.map((stay) => (
                  <li key={stay.level}><strong>{stay.level}:</strong> {stay.stays}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <aside className="safari-detail-sidebar">
          <section className="safari-price-card" aria-labelledby="bogoria-planning-title">
            <p className="eyebrow"><span className="eyebrow-line" /> Start planning</p>
            <h2 id="bogoria-planning-title">Ask about this safari</h2>
            <p className="safari-price-note">The brochure route is not confirmed as currently bookable. Ask us to check your dates, current itinerary, and final price.</p>
            <a className="button button-gold safari-booking-button" href="/#contact">Check availability <ArrowIcon /></a>
            <a className="safari-source-link" href="/safaris/">Browse current safari packages <ArrowIcon /></a>
          </section>

          <section className="safari-price-card lake-bogoria-sidebar-card" aria-labelledby="bogoria-accommodation-title">
            <p className="eyebrow"><span className="eyebrow-line" /> Stays in the brochure</p>
            <h2 id="bogoria-accommodation-title">Where to stay</h2>
            {guide.accommodation.map((stay) => (
              <article className="lake-bogoria-accommodation" key={stay.safari}>
                <h3>{stay.safari}</h3>
                <ul>
                  <li><strong>Luxury:</strong> {stay.luxury}</li>
                  <li><strong>Comfort:</strong> {stay.comfort}</li>
                  <li><strong>Economy:</strong> {stay.economy}</li>
                </ul>
              </article>
            ))}
          </section>
        </aside>
      </div>
    </section>
  )
}

function whatsappFor(message: string) {
  return `https://wa.me/254702317885?text=${encodeURIComponent(message)}`
}

const heroSlides = [
  {
    eyebrow: 'Your Kenya, your kind of wild',
    titleLineOne: 'Kenya safaris,',
    titleLineTwo: 'life feels',
    titleEmphasis: 'larger.',
    description: 'The first light over the Mara. Elephants on the horizon. A journey shaped around you, by people who call Kenya home.',
    location: 'Maasai Mara, Kenya',
    coordinates: '01° 29′ S',
    image: `${media}/2025/12/masaai-mara.jpg`,
    imageAlt: 'Elephants and open savannah in the Maasai Mara',
  },
  {
    eyebrow: 'A different view of the Mara',
    titleLineOne: 'A sunrise',
    titleLineTwo: 'Above',
    titleEmphasis: 'it all.',
    description: 'Lift off over the Maasai Mara at first light, then spend the day discovering its wildlife on the ground.',
    location: 'Maasai Mara, Kenya',
    coordinates: '01° 29′ S',
    image: `${media}/2025/11/mara-morning-baloon-and-elephants-650x450.webp`,
    imageAlt: 'A hot-air balloon above elephants in the Maasai Mara at sunrise',
  },
  {
    eyebrow: 'The red earth calls',
    titleLineOne: 'Tsavo’s',
    titleLineTwo: 'wild',
    titleEmphasis: 'heart.',
    description: 'Follow the tracks through Tsavo’s red earth and discover the wildlife drawn to Ngutuni’s waterholes.',
    location: 'Tsavo National Park, Kenya',
    coordinates: '02° 47′ S',
    image: `${media}/2025/11/Tsavo-National-Park.jpg`,
    imageAlt: 'The wide, open savannah of Tsavo National Park',
  },
  {
    eyebrow: 'Wildlife, up close',
    titleLineOne: 'Closer to',
    titleLineTwo: 'the',
    titleEmphasis: 'wild.',
    description: 'Share the quiet moments and thrilling encounters that stay with you long after the safari ends.',
    location: 'Maasai Mara, Kenya',
    coordinates: '01° 29′ S',
    image: `${media}/2025/11/lions-sleeping-near-elephant-650x450.webp`,
    imageAlt: 'Lions resting near an elephant in the Maasai Mara',
  },
]

type GalleryCategory = 'Wildlife' | 'Landscapes' | 'Safari life'

const galleryItems: Array<{ src: string; alt: string; category: GalleryCategory }> = [
  { src: `${media}/2026/06/bravo-guests-2-scaled.webp`, alt: 'Frenzy Adventures guests on safari', category: 'Safari life' },
  { src: `${media}/2026/06/bravo-duty-calls-scaled.webp`, alt: 'Safari guide preparing for a day in the wild', category: 'Safari life' },
  { src: `${media}/2026/06/bravo-guests1-scaled.webp`, alt: 'Guests enjoying a Kenya safari', category: 'Safari life' },
  { src: `${media}/2025/12/Elephants-min-scaled.webp`, alt: 'Elephants in Kenya', category: 'Wildlife' },
  { src: `${media}/2025/12/gazzel.jpg`, alt: 'Gazelle on the savannah', category: 'Wildlife' },
  { src: `${media}/2025/12/zebra.jpg`, alt: 'Zebra in Kenya', category: 'Wildlife' },
  { src: `${media}/2025/12/lion.jpg`, alt: 'Lion resting in the wild', category: 'Wildlife' },
  { src: `${media}/2025/12/zebras.jpg`, alt: 'Zebra herd in the open plains', category: 'Wildlife' },
  { src: `${media}/2025/12/elephanr-kenya.jpg`, alt: 'Elephant in Kenya', category: 'Wildlife' },
  { src: `${media}/2025/12/giraffe-kenya.jpg`, alt: 'Giraffe in Kenya', category: 'Wildlife' },
  { src: `${media}/2025/12/lioness.jpg`, alt: 'Lioness in Kenya', category: 'Wildlife' },
  { src: `${media}/2025/12/buffallo.jpg`, alt: 'Buffalo in the savannah', category: 'Wildlife' },
  { src: `${media}/2025/12/gazzelle-kenya.jpg`, alt: 'Gazelle in Kenya', category: 'Wildlife' },
  { src: `${media}/2025/12/leopard.jpg`, alt: 'Leopard spotted in Kenya', category: 'Wildlife' },
  { src: `${media}/2025/12/cheeter.jpg`, alt: 'Cheetah in the Kenyan wilderness', category: 'Wildlife' },
  { src: `${media}/2025/12/amboseli-elephant.jpg`, alt: 'Elephant with Mount Kenya scenery', category: 'Landscapes' },
  { src: `${media}/2025/12/national-park.jpg`, alt: 'Kenya national park landscape', category: 'Landscapes' },
  { src: `${media}/2025/12/kenya-elephant.jpg`, alt: 'Elephant moving through Kenya', category: 'Wildlife' },
  { src: `${media}/2025/12/sunrise.jpg`, alt: 'Sunrise over the Kenyan savannah', category: 'Landscapes' },
  { src: `${media}/2025/12/pick-ups.jpg`, alt: 'Safari vehicle ready for a journey', category: 'Safari life' },
  { src: `${media}/2025/12/zebra-sunrise.jpg`, alt: 'Zebras in the early morning light', category: 'Wildlife' },
  { src: `${media}/2025/12/sunrise-2.jpg`, alt: 'Golden sunrise across Kenya', category: 'Landscapes' },
  { src: `${media}/2025/12/masaai-mara.jpg`, alt: 'Open plains of the Maasai Mara', category: 'Landscapes' },
  { src: `${media}/2025/12/girraffe.jpg`, alt: 'Giraffe standing in the savannah', category: 'Wildlife' },
  { src: `${media}/2025/12/lephant-on-mud.jpg`, alt: 'Elephant walking through mud', category: 'Wildlife' },
  { src: `${media}/2025/12/lioness-cub.jpg`, alt: 'Lioness with her cub', category: 'Wildlife' },
  { src: `${media}/2025/12/guests-on-safari-van.jpg`, alt: 'Guests travelling in a safari vehicle', category: 'Safari life' },
  { src: `${media}/2025/12/frenzy-driver-at-mara-receiving-guests-1.jpg`, alt: 'Frenzy Adventures team welcoming guests', category: 'Safari life' },
  { src: `${media}/2025/12/bufalloes-grazing-in-mara.jpg`, alt: 'Buffalo grazing in the Maasai Mara', category: 'Wildlife' },
  { src: `${media}/2025/12/shimba-hills-view-point-1.jpg`, alt: 'View from Shimba Hills', category: 'Landscapes' },
]

function formatCurrency(value: number, currency: string) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value)
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong. Please try again.'
}

function safariLinkAttributes(url: string) {
  return /^https?:\/\//i.test(url) ? { target: '_blank' as const, rel: 'noreferrer' } : {}
}

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? 'arrow-icon arrow-diagonal' : 'arrow-icon'}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

type SocialPlatform = 'facebook' | 'x' | 'instagram' | 'tripadvisor' | 'youtube'

const announcementSocialLinks: Array<{ label: string; href: string; platform: SocialPlatform }> = [
  { label: 'Facebook', href: 'https://www.facebook.com/', platform: 'facebook' },
  { label: 'X', href: 'https://x.com/', platform: 'x' },
  { label: 'Instagram', href: 'https://www.instagram.com/', platform: 'instagram' },
  { label: 'Tripadvisor', href: 'https://www.tripadvisor.com/', platform: 'tripadvisor' },
  { label: 'YouTube', href: 'https://www.youtube.com/', platform: 'youtube' },
]

function SocialIcon({ platform }: { platform: SocialPlatform | 'whatsapp' }) {
  const commonProps = {
    'aria-hidden': true as const,
    viewBox: '0 0 24 24',
    fill: 'currentColor',
  }

  switch (platform) {
    case 'facebook':
      return <svg {...commonProps}><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.093 10.125 24v-8.437H7.078v-3.49h3.047V9.412c0-3.022 1.792-4.69 4.533-4.69 1.312 0 2.686.236 2.686.236v2.953h-1.513c-1.49 0-1.956.93-1.956 1.885v2.276h3.328l-.532 3.49h-2.796V24C19.612 23.093 24 18.1 24 12.073Z" /></svg>
    case 'x':
      return <svg {...commonProps}><path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.4L5.57 22H2.44l7.25-8.29L1.8 2h6.4l4.43 6.77L18.9 2Zm-1.1 17.9h1.73L7.28 4H5.42L17.8 19.9Z" /></svg>
    case 'instagram':
      return <svg {...commonProps}><path d="M7.1 2h9.8A5.1 5.1 0 0 1 22 7.1v9.8a5.1 5.1 0 0 1-5.1 5.1H7.1A5.1 5.1 0 0 1 2 16.9V7.1A5.1 5.1 0 0 1 7.1 2Zm0 2A3.1 3.1 0 0 0 4 7.1v9.8A3.1 3.1 0 0 0 7.1 20h9.8a3.1 3.1 0 0 0 3.1-3.1V7.1A3.1 3.1 0 0 0 16.9 4H7.1Zm10.4 1.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" /></svg>
    case 'tripadvisor':
      return <svg {...commonProps}><path d="M12 5.2c-2.6-1.8-6.1-2.2-9.4-1.4l-1.8.5 1.3 1.5c1 1.1 1.4 2.2 1.3 3.4-.1 1.1.1 2.2.6 3.2a5.3 5.3 0 0 0 9.5.2 5.3 5.3 0 0 0 9.5-.2c.5-1 .7-2.1.6-3.2-.1-1.2.3-2.3 1.3-3.4l1.3-1.5-1.8-.5c-3.3-.8-6.8-.4-9.4 1.4H12Zm-4.7 8.9a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6Zm9.4 0a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6ZM7.3 10a1.3 1.3 0 1 0 0 2.6A1.3 1.3 0 0 0 7.3 10Zm9.4 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z" /></svg>
    case 'youtube':
      return <svg {...commonProps}><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" /></svg>
    case 'whatsapp':
      return <svg {...commonProps}><path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.9a8.2 8.2 0 1 1 16-3.4ZM8.2 7.8c.2-.4.4-.4.7-.4h.4c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .7.5.9 1.3 1.7 2.2 2.2.3.2.5.2.7 0l.6-.7c.2-.2.4-.3.7-.2l1.5.7c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.6.5-1.3.7-2 .5-1.2-.3-2.7-1-4-2.3-1.1-1.1-2-2.5-2.3-3.5-.3-.8 0-1.6.4-2.1Z" /></svg>
  }
}

const reviewSources = [
  {
    name: 'Tripadvisor',
    href: 'https://www.tripadvisor.com/Attraction_Review-g294210-d19109751-Reviews-FRENZY_ADVENTURES_LIMITED-Mombasa_Coast_Province.html',
    reviewCount: 'No reviews listed',
    summary: 'No public reviews or rating are currently listed for Frenzy Adventures Limited.',
    platform: 'tripadvisor',
  },
  {
    name: 'Trustpilot',
    href: 'https://www.trustpilot.com/review/frenzyadventures.com',
    rating: '4.5',
    stars: '★★★★½',
    reviewCount: '7 reviews',
    summary: 'Customers mention memorable wildlife sightings and praise their driver’s experience.',
    platform: 'trustpilot',
  },
  {
    name: 'SafariBookings',
    href: 'https://www.safaribookings.com/reviews/p5085',
    rating: '5.0',
    stars: '★★★★★',
    reviewCount: '1 review',
    summary: 'The reviewer highlights timely communication, a knowledgeable guide, and a memorable family safari.',
    platform: 'safaribookings',
  },
]

function ReviewHighlights() {
  const cardsRef = useRef<HTMLDivElement>(null)

  function scrollCards(direction: number) {
    const cards = cardsRef.current
    if (cards) cards.scrollBy({ left: direction * cards.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <section className="review-highlights" aria-labelledby="review-highlights-title">
      <div className="page-width">
        <div className="review-highlights-heading">
          <div>
            <p className="review-highlights-eyebrow">From the people who travelled with us</p>
            <h2 id="review-highlights-title">Guest reviews &amp; contact</h2>
          </div>
          <div className="review-scroll-controls" aria-label="Review card controls">
            <button type="button" aria-label="Scroll reviews left" onClick={() => scrollCards(-1)}>‹</button>
            <button type="button" aria-label="Scroll reviews right" onClick={() => scrollCards(1)}>›</button>
          </div>
        </div>
        <div className="review-cards" ref={cardsRef} tabIndex={0} aria-label="Scrollable review summaries and contact information">
          {reviewSources.map((source) => (
            <article className={`review-card review-card-${source.platform}`} key={source.name}>
              <div className="review-card-brand">
                {source.platform === 'tripadvisor' && (
                  <img
                    src="https://static.tacdn.com/img2/brand_refresh/Tripadvisor_lockup_horizontal_secondary_registered.svg"
                    alt="Tripadvisor"
                  />
                )}
                {source.platform === 'trustpilot' && (
                  <img src={`${media}/2025/11/trustpilot.png`} alt="Trustpilot" />
                )}
                {source.platform === 'safaribookings' && (
                  <strong className="review-safaribookings-logo">Safari<span>Bookings</span></strong>
                )}
              </div>
              <p className="review-card-score">
                {source.rating ? (
                  <>
                    <strong>{source.rating}</strong><span> / 5 · {source.reviewCount}</span>
                  </>
                ) : (
                  <strong>{source.reviewCount}</strong>
                )}
              </p>
              {source.stars && <p className="review-card-stars" aria-label={`${source.rating} out of 5 stars`}>{source.stars}</p>}
              <p className="review-card-summary">{source.summary}</p>
              <a href={source.href} target="_blank" rel="noreferrer">
                Read reviews <ArrowIcon diagonal />
              </a>
            </article>
          ))}
          <article className="review-card review-contact-card">
            <img
              className="review-contact-logo"
              src="https://www.frenzyadventures.com/wp-content/uploads/2025/11/frenzy-brand-logo.jpg"
              alt="Frenzy Adventures"
            />
            <h3>Contact information</h3>
            <address>NSSF Building, 8th Floor, Room 24, Mombasa, Kenya · P.O. Box 80994 (80100)</address>
            <a href="mailto:bookings@frenzyadventures.com">bookings@frenzyadventures.com</a>
            <a href="tel:+254702317885">+254 702 317 885</a>
          </article>
        </div>
        <p className="review-source-note">Ratings and summaries are from public listings. Visit each source for the latest reviews.</p>
      </div>
    </section>
  )
}

function AnnouncementBar() {
  return (
    <>
      <div className="announcement">
        <div className="announcement-copy">
          <span className="announcement-dot" />
          <span>Locally rooted. Wildly unforgettable.</span>
          <a href="/#about">Meet your Kenya safari team <ArrowIcon /></a>
        </div>
        <nav className="announcement-socials" aria-label="Social media">
          {announcementSocialLinks.map((social) => (
            <a key={social.label} href={social.href} aria-label={social.label} title={social.label} target="_blank" rel="noreferrer">
              <SocialIcon platform={social.platform} />
            </a>
          ))}
          <a className="announcement-whatsapp" href={whatsapp} aria-label="WhatsApp +254 702 317 885" title="WhatsApp +254 702 317 885" target="_blank" rel="noreferrer">
            <SocialIcon platform="whatsapp" />
            <span>+254 702 317 885</span>
          </a>
        </nav>
      </div>
    </>
  )
}

function Brand({ light = false, homeHref = '#home' }: { light?: boolean; homeHref?: string }) {
  return (
    <a className={`brand${light ? ' brand-light' : ''}`} href={homeHref} aria-label="Frenzy Adventures home">
      <img
        className="brand-image"
        src="https://www.frenzyadventures.com/wp-content/uploads/2025/11/frenzy-brand-logo.jpg"
        alt=""
        width="225"
        height="133"
      />
    </a>
  )
}

const footerDestinations = [
  { label: 'Maasai Mara', href: '/destinations/maasai-mara' },
  { label: 'Amboseli', href: '/destinations/amboseli' },
  { label: 'Tsavo', href: '/destinations/tsavo' },
  { label: 'Ol Pejeta', href: '/destinations/ol-pejeta' },
]

const footerSocialLinks = [
  { label: 'Facebook', shortLabel: 'f', href: 'https://www.facebook.com/' },
  { label: 'X', shortLabel: 'x', href: 'https://twitter.com/' },
  { label: 'LinkedIn', shortLabel: 'in', href: 'https://www.linkedin.com/' },
  { label: 'Instagram', shortLabel: 'ig', href: 'https://www.instagram.com/' },
]

function Footer({
  backHref,
  backLabel = 'Back to the beginning ↑',
}: {
  backHref: string
  backLabel?: string
}) {
  return (
    <footer className="site-footer">
      <div className="footer-main page-width">
        <div className="footer-brand">
          <Brand light homeHref="/" />
          <p>Kenya, experienced personally.<br />Journeys made with heart.</p>
          <p className="footer-description">Locally rooted tours, stays, and East African excursions.</p>
          <a className="footer-book-link" href="/safaris">Book a tour <ArrowIcon /></a>
        </div>
        <nav className="footer-column" aria-label="Quick links">
          <p className="footer-label">Quick links</p>
          <a href="/about">About us</a>
          <a href="/destinations">Destinations</a>
          <a href="/safaris">Tour packages</a>
          <a href="/gallery">Gallery</a>
          <a href="/#contact">Contact us</a>
        </nav>
        <div className="footer-column footer-contact">
          <p className="footer-label">Contact</p>
          <a href="tel:+254702317885">+254 702 317 885</a>
          <a href="mailto:bookings@frenzyadventures.com">bookings@frenzyadventures.com</a>
          <a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp us</a>
          <address>NSSF Building, 8th Floor, Room 24, Mombasa, Coast Province, Kenya · P.O. Box 80994 (80100)</address>
        </div>
        <nav className="footer-column footer-destinations" aria-label="Top destinations">
          <p className="footer-label">Top destinations</p>
          <div className="footer-destination-grid">
            {footerDestinations.map((destination) => (
              <a key={destination.label} href={destination.href}>
                {destination.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
      <div className="footer-bottom page-width">
        <span className="footer-copyright">
          © {new Date().getFullYear()} Frenzy Adventures. All rights reserved.
        </span>
        <div className="footer-meta">
          <nav className="footer-socials" aria-label="Social media">
            {footerSocialLinks.map((social) => (
              <a key={social.label} href={social.href} aria-label={social.label} target="_blank" rel="noreferrer">
                {social.shortLabel}
              </a>
            ))}
          </nav>
          <div className="footer-legal" aria-label="Legal information">
            <span>Privacy policy</span>
            <span>Terms &amp; conditions</span>
          </div>
        </div>
        <a className="footer-back-link" href={backHref}>{backLabel}</a>
      </div>
    </footer>
  )
}

const emptyInquiryPreferences = {
  park: '',
  animals: '',
  accommodation: '',
  vehicle: '',
  budget: '',
  passengers: '',
  days: '',
}

function InquiryButton({ onOpen }: { onOpen?: () => void }) {
  const [isOpen, setIsOpen] = useState(false)
  const [preferences, setPreferences] = useState(emptyInquiryPreferences)
  const [contact, setContact] = useState({ name: '', email: '', phone: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ type: 'success' | 'warning' | 'error'; message: string } | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  function updatePreference(field: keyof typeof preferences, value: string) {
    setPreferences((current) => ({ ...current, [field]: value }))
  }

  function updateContact(field: keyof typeof contact, value: string) {
    setContact((current) => ({ ...current, [field]: value }))
  }

  const inquiryMessage = [
    "Hello Frenzy Adventures, I'd like to plan a safari.",
    `Parks: ${preferences.park || 'Not sure yet'}`,
    `Animals: ${preferences.animals || 'No preference'}`,
    `Accommodation: ${preferences.accommodation || 'No preference'}`,
    `Safari vehicle: ${preferences.vehicle || 'No preference'}`,
    `Budget: ${preferences.budget ? `${preferences.budget} USD` : 'Not specified'}`,
    `Travelers: ${preferences.passengers || 'Not specified'}`,
    `Duration: ${preferences.days || 'Not specified'}`,
  ].join('\n')

  async function handleInquirySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!contact.email.trim() && !contact.phone.trim()) {
      setFeedback({ type: 'error', message: 'Please provide an email address or phone number so our team can reach you.' })
      return
    }

    setIsSubmitting(true)
    setFeedback(null)
    try {
      const response = await submitSafariInquiry({
        name: contact.name.trim(),
        email: contact.email.trim() || undefined,
        phone: contact.phone.trim() || undefined,
        adults: Number(preferences.passengers) || 1,
        children: 0,
        message: inquiryMessage,
        consentToContact: true,
      })
      setContact({ name: '', email: '', phone: '' })
      setPreferences({ ...emptyInquiryPreferences })
      setFeedback(response.data.notificationSent
        ? { type: 'success', message: 'Your inquiry has been saved and emailed to our team. We will be in touch soon.' }
        : { type: 'warning', message: 'Your inquiry has been saved, but the notification email could not be sent. Please contact us directly if you need a quick response.' })
    } catch (error: unknown) {
      setFeedback({ type: 'error', message: getErrorMessage(error) })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <button
        className="nav-cta"
        type="button"
        onClick={() => {
          onOpen?.()
          setIsOpen(true)
        }}
      >
        Inquire <ArrowIcon />
      </button>
      {createPortal(
        <dialog
          className="inquiry-dialog"
          ref={dialogRef}
          aria-labelledby="inquiry-title"
          onClose={() => setIsOpen(false)}
          onClick={(event) => {
            if (event.target === dialogRef.current) dialogRef.current?.close()
          }}
        >
          <button
            className="inquiry-close"
            type="button"
            aria-label="Close inquiry form"
            onClick={() => dialogRef.current?.close()}
          >
            ×
          </button>
          <header className="inquiry-heading">
            <h2 id="inquiry-title">Get The Best Deal For The Best Travel Experience</h2>
            <p>Make your inquiry and start your travel with Frenzy!</p>
          </header>
          <form className="inquiry-form" onSubmit={handleInquirySubmit}>
            <div className="inquiry-fields">
              <div className="inquiry-field">
                <label htmlFor="inquiry-name">Your name *</label>
                <input
                  id="inquiry-name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={100}
                  value={contact.name}
                  onChange={(event) => updateContact('name', event.currentTarget.value)}
                />
              </div>
              <div className="inquiry-field">
                <label htmlFor="inquiry-email">Email address</label>
                <input
                  id="inquiry-email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  value={contact.email}
                  onChange={(event) => updateContact('email', event.currentTarget.value)}
                />
              </div>
              <div className="inquiry-field">
                <label htmlFor="inquiry-phone">Phone number</label>
                <input
                  id="inquiry-phone"
                  type="tel"
                  autoComplete="tel"
                  minLength={7}
                  maxLength={32}
                  value={contact.phone}
                  onChange={(event) => updateContact('phone', event.currentTarget.value)}
                />
              </div>
              <div className="inquiry-field">
                <label htmlFor="inquiry-park">Which parks would you like to visit in Kenya?</label>
                <select
                  id="inquiry-park"
                  value={preferences.park}
                  onChange={(event) => updatePreference('park', event.currentTarget.value)}
                >
                  <option value="">Select a park</option>
                  {footerDestinations.map((destination) => (
                    <option key={destination.label} value={destination.label}>{destination.label}</option>
                  ))}
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </div>
              <div className="inquiry-field">
                <label htmlFor="inquiry-animals">Which animals would you like to see?</label>
                <input
                  id="inquiry-animals"
                  type="text"
                  list="inquiry-animal-options"
                  placeholder="Enter animals or interests"
                  maxLength={200}
                  value={preferences.animals}
                  onChange={(event) => updatePreference('animals', event.currentTarget.value)}
                />
                <datalist id="inquiry-animal-options">
                  <option value="The Big Five" />
                  <option value="Elephants" />
                  <option value="Lions" />
                  <option value="Giraffes" />
                  <option value="Zebras" />
                  <option value="Cheetahs" />
                </datalist>
              </div>
              <div className="inquiry-field">
                <label htmlFor="inquiry-accommodation">What type of accommodation would you like?</label>
                <select
                  id="inquiry-accommodation"
                  value={preferences.accommodation}
                  onChange={(event) => updatePreference('accommodation', event.currentTarget.value)}
                >
                  <option value="">Choose accommodation</option>
                  <option>Budget camping</option>
                  <option>Mid-range lodge or camp</option>
                  <option>Luxury lodge or camp</option>
                  <option>Beach stay</option>
                  <option>No preference</option>
                </select>
              </div>
              <div className="inquiry-field">
                <label htmlFor="inquiry-vehicle">What type of safari vehicle would you prefer?</label>
                <select
                  id="inquiry-vehicle"
                  value={preferences.vehicle}
                  onChange={(event) => updatePreference('vehicle', event.currentTarget.value)}
                >
                  <option value="">Choose a vehicle</option>
                  <option>4x4 Land Cruiser</option>
                  <option>Safari minivan</option>
                  <option>Private safari vehicle</option>
                  <option>No preference</option>
                </select>
              </div>
              <div className="inquiry-field">
                <label htmlFor="inquiry-budget">What is your budget?</label>
                <input
                  id="inquiry-budget"
                  type="number"
                  min="0"
                  step="100"
                  placeholder="Enter budget (USD)"
                  value={preferences.budget}
                  onChange={(event) => updatePreference('budget', event.currentTarget.value)}
                />
              </div>
              <div className="inquiry-field">
                <label htmlFor="inquiry-passengers">How many travelers?</label>
                <select
                  id="inquiry-passengers"
                  value={preferences.passengers}
                  onChange={(event) => updatePreference('passengers', event.currentTarget.value)}
                >
                  <option value="">Select</option>
                  {Array.from({ length: 20 }, (_, index) => index + 1).map((count) => (
                    <option key={count} value={count}>{count}</option>
                  ))}
                </select>
              </div>
              <div className="inquiry-field">
                <label htmlFor="inquiry-days">How many days?</label>
                <select
                  id="inquiry-days"
                  value={preferences.days}
                  onChange={(event) => updatePreference('days', event.currentTarget.value)}
                >
                  <option value="">Select</option>
                  <option>1–2 days</option>
                  <option>3–5 days</option>
                  <option>6–8 days</option>
                  <option>9–12 days</option>
                  <option>13+ days</option>
                </select>
              </div>
            </div>
            <label className="inquiry-consent">
              <input type="checkbox" required />
              <span>I agree to be contacted about this safari inquiry. *</span>
            </label>
            {feedback && (
              <p className={`inquiry-feedback inquiry-feedback-${feedback.type}`} role="status">
                {feedback.message}
              </p>
            )}
            <button className="inquiry-submit" type="submit" disabled={isSubmitting || feedback?.type === 'success' || feedback?.type === 'warning'}>
              {isSubmitting ? 'Sending…' : feedback?.type === 'success' || feedback?.type === 'warning' ? 'Inquiry received' : 'Inquire Now'}
            </button>
          </form>
        </dialog>,
        document.body,
      )}
    </>
  )
}

const safariDurationOptions = [
  { value: '1', label: '1 day', min: 1, max: 1 },
  { value: '2', label: '2 days', min: 2, max: 2 },
  { value: '3', label: '3 days', min: 3, max: 3 },
  { value: '4', label: '4 days', min: 4, max: 4 },
  { value: '5', label: '5 days', min: 5, max: 5 },
  { value: '6', label: '6 days', min: 6, max: 6 },
  { value: '7', label: '7 days', min: 7, max: 7 },
  { value: '8', label: '8 days', min: 8, max: 8 },
  { value: '9', label: '9 days', min: 9, max: 9 },
  { value: '10', label: '10 days', min: 10, max: 10 },
  { value: '11', label: '11 days', min: 11, max: 11 },
  { value: '12', label: '12 days', min: 12, max: 12 },
  { value: '1-3', label: '1–3 days', min: 1, max: 3 },
  { value: '3-5', label: '3–5 days', min: 3, max: 5 },
  { value: '4-7', label: '4–7 days', min: 4, max: 7 },
  { value: '4+', label: '4+ days', min: 4, max: undefined },
  { value: '6+', label: '6+ days', min: 6, max: undefined },
  { value: '8+', label: '8+ days', min: 8, max: undefined },
] as const

const safariStartingEndingOptions = [
  { label: 'Nairobi Safaris', query: 'Nairobi' },
  { label: 'Nairobi To Mombasa – Kenya Beach Safaris', query: 'Nairobi to Mombasa' },
  { label: 'Kenya Beach To Nairobi Safaris', query: 'Kenya Beach to Nairobi' },
  { label: 'Mombasa Safaris', query: 'Mombasa' },
  { label: 'Diani Safaris', query: 'Diani' },
  { label: 'Kilifi Safaris', query: 'Kilifi' },
  { label: 'Malindi & Watamu Safaris', query: 'Malindi & Watamu' },
] as const

function getSafariFilterFromQuery<T extends string>(key: string, options: readonly T[]) {
  const value = new URLSearchParams(window.location.search).get(key)
  return options.find((option) => option === value) ?? null
}

function SafariNavigationMenu({ menuOpen, onNavigate }: { menuOpen: boolean; onNavigate: () => void }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [openSubmenu, setOpenSubmenu] = useState<'duration' | 'starting-ending' | null>(null)
  const dropdownSetRef = useRef<HTMLDivElement>(null)
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>())
  const submenuTriggerRefs = useRef(new Map<string, HTMLButtonElement>())
  const currentParams = new URLSearchParams(window.location.search)

  useEffect(() => {
    if (!menuOpen) setOpenMenu(null)
  }, [menuOpen])

  useEffect(() => {
    if (openMenu !== 'safaris') setOpenSubmenu(null)
  }, [openMenu])

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      if (event.target instanceof Node && !dropdownSetRef.current?.contains(event.target)) {
        setOpenMenu(null)
        setOpenSubmenu(null)
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [])

  function closeMenu() {
    setOpenMenu(null)
    setOpenSubmenu(null)
    onNavigate()
  }

  return (
    <>
      <a href="/" aria-current={window.location.pathname === '/' ? 'page' : undefined} onClick={closeMenu}>Home</a>
      <div
        className="nav-dropdown-set"
        ref={dropdownSetRef}
        onBlur={(event) => {
          const nextTarget = event.relatedTarget
          if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
            setOpenMenu(null)
            setOpenSubmenu(null)
          }
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && openMenu) {
            if (openSubmenu) {
              const submenu = openSubmenu
              setOpenSubmenu(null)
              submenuTriggerRefs.current.get(submenu)?.focus()
              return
            }
            setOpenMenu(null)
            triggerRefs.current.get(openMenu)?.focus()
          }
        }}
      >
        {siteNavigationMenus.map((menu) => {
          const isOpen = openMenu === menu.id
          const menuId = `nav-menu-${menu.id}`

          return (
            <div className={`nav-dropdown${isOpen ? ' is-open' : ''}`} key={menu.id}>
              <button
                className="nav-dropdown-trigger"
                type="button"
                aria-expanded={isOpen}
                aria-controls={menuId}
                onClick={() => setOpenMenu((current) => current === menu.id ? null : menu.id)}
                ref={(element) => {
                  if (element) triggerRefs.current.set(menu.id, element)
                  else triggerRefs.current.delete(menu.id)
                }}
              >
                {menu.label}
                <svg className="nav-chevron" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="m2.5 4.5 3.5 3 3.5-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div
                className={`nav-dropdown-menu${menu.id === 'safaris' ? ' nav-dropdown-menu-wide' : ''}`}
                id={menuId}
              >
                <div className="nav-dropdown-intro">
                  <div>
                    <span>{menu.eyebrow}</span>
                    <strong>{menu.heading}</strong>
                  </div>
                  <a href={menu.introLink.href} onClick={closeMenu}>{menu.introLink.label} <ArrowIcon /></a>
                </div>
                <div className={`nav-menu-panels${menu.id === 'safaris' ? ' nav-menu-panels-with-submenu' : ''}`}>
                  <div className="nav-dropdown-group nav-primary-list" role="group" aria-label={`${menu.label} navigation`}>
                    {menu.links.map((link) => {
                      const submenu = menu.id === 'safaris' && link.label === 'Kenya Safaris By Duration'
                        ? 'duration'
                        : menu.id === 'safaris' && link.label === 'Kenya Safaris By Starting/Ending Point'
                          ? 'starting-ending'
                          : null

                      if (submenu) {
                        return (
                          <div
                            className={`nav-primary-expandable${openSubmenu === submenu ? ' is-active' : ''}`}
                            key={`${link.label}-${link.href}`}
                          >
                            <a href={link.href} onClick={closeMenu}>
                              {link.label}<ArrowIcon />
                            </a>
                            <button
                              className="nav-submenu-toggle"
                              type="button"
                              aria-label={`${openSubmenu === submenu ? 'Hide' : 'Show'} ${link.label} options`}
                              aria-expanded={openSubmenu === submenu}
                              aria-controls={`nav-safari-submenu-panel-${submenu}`}
                              onClick={() => setOpenSubmenu((current) => current === submenu ? null : submenu)}
                              ref={(element) => {
                                if (element) submenuTriggerRefs.current.set(submenu, element)
                                else submenuTriggerRefs.current.delete(submenu)
                              }}
                            >
                              <svg className="nav-submenu-chevron" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                                <path d="m2.5 4.5 3.5 3 3.5-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </button>
                            <div
                              className={`nav-adjacent-panel${openSubmenu === submenu ? ' is-active' : ''}`}
                              id={`nav-safari-submenu-panel-${submenu}`}
                              role="region"
                              aria-hidden={openSubmenu !== submenu}
                              aria-label={submenu === 'duration' ? 'Safari durations' : 'Safaris by starting or ending point'}
                            >
                              {openSubmenu === submenu && (
                                <h3 className="nav-adjacent-heading">
                                  {submenu === 'duration'
                                    ? 'Kenya Safaris By Duration'
                                    : 'Kenya Safaris By Starting/Ending Point'}
                                </h3>
                              )}
                              {submenu === 'duration' && (
                                <div className="nav-dropdown-group" role="group" aria-label="Choose safari duration">
                                  {safariDurationOptions
                                    .filter((option) => /^\d+$/.test(option.value))
                                    .map((option) => (
                                      <a
                                        key={option.value}
                                        href={`/safaris/?durationMin=${option.min}&durationMax=${option.max}`}
                                        aria-current={
                                          String(option.min) === currentParams.get('durationMin') &&
                                          String(option.max) === currentParams.get('durationMax')
                                            ? 'page'
                                            : undefined
                                        }
                                        onClick={closeMenu}
                                      >
                                        {option.label} Kenyan Safaris<ArrowIcon />
                                      </a>
                                    ))}
                                </div>
                              )}
                              {submenu === 'starting-ending' && (
                                <div className="nav-dropdown-group" role="group" aria-label="Choose safari starting or ending point">
                                  {safariStartingEndingOptions.map((option) => (
                                    <a
                                      key={option.label}
                                      href={`/safaris/?q=${encodeURIComponent(option.query)}`}
                                      aria-current={currentParams.get('q') === option.query ? 'page' : undefined}
                                      onClick={closeMenu}
                                    >
                                      {option.label}<ArrowIcon />
                                    </a>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        )
                      }

                      return (
                        <a key={`${link.label}-${link.href}`} href={link.href} onClick={closeMenu}>
                          {link.label}<ArrowIcon />
                        </a>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}

function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-content">
        <p className="eyebrow"><span className="eyebrow-line" /> About Frenzy Adventures</p>
        <h2>What we do</h2>
        <p className="about-copy">We provide a complete range of ready-made and tailor-made solutions to all travel market segments including individual travel, business travel, and family holidays.</p>
        <p className="about-copy">The team comprises highly skilled and dynamic staff with vast experience in tourism, for both domestic and international tourists, we understand the business from the ground up, and that guarantees quality service at all levels during the guest&apos;s cycle. We specialize in a la carte safaris and beach packages.</p>
        <div className="about-principles">
          <article className="about-principle">
            <h3>Vision</h3>
            <p>To become the leading tour company in East Africa, recognised for outstanding service delivery, quality, value, and memorable experiences.</p>
          </article>
          <article className="about-principle">
            <h3>Mission</h3>
            <p>To serve every client with a passion that creates lifelong memories through professional, personalised travel services at competitive prices and with outstanding value.</p>
          </article>
          <article className="about-principle">
            <h3>Customer Oriented</h3>
            <p>We are dedicated to delivering personalised, safe, and unforgettable experiences. Customer satisfaction is our priority, and we strive to exceed expectations with friendly, professional service. Your adventure is our passion.</p>
          </article>
          <article className="about-principle">
            <h3>Core Values</h3>
            <p>Integrity <span aria-hidden="true">•</span> Personalisation <span aria-hidden="true">•</span> Quality <span aria-hidden="true">•</span> Value for money <span aria-hidden="true">•</span> Sustainable tourism</p>
          </article>
        </div>
        <div className="about-signoff">
          <span className="signoff-mark">✳</span>
          <span><strong>Explore. Experience. Remember.</strong><small>That’s the Frenzy way.</small></span>
        </div>
        <a className="text-link about-link" href="/safaris">Explore our safari packages <ArrowIcon /></a>
      </div>
      <div className="about-visual">
        <div className="about-image-wrap">
          <img src={`${media}/2025/12/girraffe.jpg`} alt="A giraffe standing tall in Kenya's open savannah" loading="lazy" />
          <div className="about-image-note"><span>01</span> Explore Kenya with us</div>
        </div>
        <div className="about-image-secondary">
          <img src={`${media}/2025/12/masaai-mara.jpg`} alt="Wildlife and open plains in the Maasai Mara" loading="lazy" />
        </div>
        <div className="about-stat-card">
          <strong>2.5K+</strong>
          <span>Successful tours</span>
        </div>
      </div>
    </section>
  )
}

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [destination, setDestination] = useState('Any destination')
  const [style, setStyle] = useState<SafariCategory | 'All experiences'>('All experiences')
  const [duration, setDuration] = useState('')
  const [searched, setSearched] = useState(false)
  const [trips, setTrips] = useState<Trip[]>([])
  const [destinations, setDestinations] = useState<DestinationCard[]>([])
  const [safariDestinations, setSafariDestinations] = useState<string[]>([])
  const [totalTrips, setTotalTrips] = useState(0)
  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState('')
  const [retryCount, setRetryCount] = useState(0)
  const [heroSlideState, setHeroSlideState] = useState<{ active: number; previous: number | null }>({ active: 0, previous: null })
  const [heroAutoPlay, setHeroAutoPlay] = useState(true)
  const [heroHovered, setHeroHovered] = useState(false)
  const [heroFocused, setHeroFocused] = useState(false)
  const [heroPageVisible, setHeroPageVisible] = useState(true)
  const requestVersion = useRef(0)
  const activeHeroSlide = heroSlideState.active
  const previousHeroSlide = heroSlideState.previous
  const activeSlide = heroSlides[activeHeroSlide]

  useEffect(() => {
    updatePageMetadata(
      'Kenya Tours and Safaris | Frenzy Adventures',
      'Explore Kenya safari packages, private Kenya safari tours, and wildlife journeys to the Maasai Mara, Amboseli, Tsavo, and more with Frenzy Adventures.',
      '/',
      undefined,
      'WebPage',
      ['Kenya tours and safaris', 'Kenya safari packages', 'Kenya safari tours', 'Kenya wildlife safaris'],
    )
    updateStructuredData('frenzy-organization-jsonld', {
      '@context': 'https://schema.org',
      '@type': 'TravelAgency',
      name: 'Frenzy Adventures',
      url: `${siteOrigin}/`,
      telephone: '+254 702 317 885',
      email: 'bookings@frenzyadventures.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'NSSF Building, 8th Floor, Room 24',
        addressLocality: 'Mombasa',
        addressRegion: 'Coast Province',
        addressCountry: 'KE',
      },
    })
  }, [])

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = () => {
      if (motionPreference.matches) setHeroAutoPlay(false)
    }

    updateMotionPreference()
    motionPreference.addEventListener('change', updateMotionPreference)
    return () => motionPreference.removeEventListener('change', updateMotionPreference)
  }, [])

  useEffect(() => {
    const updatePageVisibility = () => setHeroPageVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', updatePageVisibility)
    updatePageVisibility()
    return () => document.removeEventListener('visibilitychange', updatePageVisibility)
  }, [])

  useEffect(() => {
    if (!heroAutoPlay || heroHovered || heroFocused || !heroPageVisible) return

    const timer = window.setTimeout(() => {
      setHeroSlideState((current) => ({
        active: (current.active + 1) % heroSlides.length,
        previous: current.active,
      }))
    }, 7000)

    return () => window.clearTimeout(timer)
  }, [activeHeroSlide, heroAutoPlay, heroHovered, heroFocused, heroPageVisible])

  useEffect(() => {
    if (previousHeroSlide === null) return

    const timer = window.setTimeout(() => {
      setHeroSlideState((current) => (
        current.previous === previousHeroSlide ? { ...current, previous: null } : current
      ))
    }, 950)

    return () => window.clearTimeout(timer)
  }, [previousHeroSlide])

  useEffect(() => {
    const nextSlide = heroSlides[(activeHeroSlide + 1) % heroSlides.length]
    const image = new Image()
    image.src = nextSlide.image
  }, [activeHeroSlide])

  useEffect(() => {
    const controller = new AbortController()
    const requestId = ++requestVersion.current

    Promise.all([
      getSafaris({ limit: 6 }, controller.signal),
      getDestinations(controller.signal),
      getSafariFilters(controller.signal),
    ])
      .then(([safaris, places, filters]) => {
        setDestinations(places)
        setSafariDestinations(filters.data.destinations)
        if (requestId === requestVersion.current) {
          setTrips(safaris.items)
          setTotalTrips(safaris.total)
        }
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted && requestId === requestVersion.current) setApiError(getErrorMessage(error))
      })
      .finally(() => {
        if (!controller.signal.aborted && requestId === requestVersion.current) setLoading(false)
      })

    return () => controller.abort()
  }, [retryCount])

  async function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSearched(true)
    setLoading(true)
    setApiError('')
    const requestId = ++requestVersion.current

    try {
      const durationFilter = safariDurationOptions.find((option) => option.value === duration)
      const safaris = await getSafaris({
        ...(query.trim() ? { q: query.trim() } : {}),
        ...(destination === 'Any destination' ? {} : { destination }),
        ...(style === 'All experiences' ? {} : { category: style }),
        ...(durationFilter ? {
          durationMin: durationFilter.min,
          ...(durationFilter.max ? { durationMax: durationFilter.max } : {}),
        } : {}),
        limit: 6,
      })
      if (requestId === requestVersion.current) {
        setTrips(safaris.items)
        setTotalTrips(safaris.total)
      }
    } catch (error) {
      if (requestId === requestVersion.current) {
        setTrips([])
        setTotalTrips(0)
        setApiError(getErrorMessage(error))
      }
    } finally {
      if (requestId === requestVersion.current) setLoading(false)
    }

    document.getElementById('trips')?.scrollIntoView({ behavior: 'smooth' })
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  function changeHeroSlide(direction: number) {
    setHeroSlideState((current) => ({
      active: (current.active + direction + heroSlides.length) % heroSlides.length,
      previous: current.active,
    }))
  }

  return (
    <>
      <AnnouncementBar />

      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
            <SafariNavigationMenu menuOpen={menuOpen} onNavigate={closeMenu} />
            <a href="/#contact" onClick={closeMenu}>Contact / Book Your Safari</a>
            <a href="/gallery" onClick={closeMenu}>Gallery</a>
            <LanguageSelector />
            <InquiryButton onOpen={closeMenu} />
          </nav>
        </div>
      </header>

      <main className="homepage-main">
        <section
          className="hero"
          id="home"
          aria-roledescription="carousel"
          aria-label="Featured Kenya safari experiences"
          onMouseEnter={() => setHeroHovered(true)}
          onMouseLeave={() => setHeroHovered(false)}
          onFocusCapture={() => setHeroFocused(true)}
          onBlurCapture={(event) => {
            const nextTarget = event.relatedTarget
            if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) setHeroFocused(false)
          }}
        >
          {previousHeroSlide !== null && (
            <div
              key={`previous-${activeHeroSlide}`}
              className="hero-image hero-image-previous"
              style={{ backgroundImage: `url("${heroSlides[previousHeroSlide].image}")` }}
              aria-hidden="true"
            />
          )}
          <div
            key={`active-${activeHeroSlide}`}
            className="hero-image hero-image-active"
            style={{ backgroundImage: `url("${activeSlide.image}")` }}
            role="img"
            aria-label={activeSlide.imageAlt}
          />
          <div className="hero-shade" />
          <div className="hero-content page-width">
            <div className="hero-copy-slide" key={activeHeroSlide}>
              <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> {activeSlide.eyebrow}</p>
              <h1>{activeSlide.titleLineOne}<br />{activeSlide.titleLineTwo} <em>{activeSlide.titleEmphasis}</em></h1>
              <p className="hero-copy">{activeSlide.description}</p>
              <div className="hero-actions">
                <a className="button button-gold" href="#trips">Find your safari <ArrowIcon /></a>
                <a className="text-link hero-text-link" href="#about"><span className="hero-secondary-mark" aria-hidden="true">✳</span> Meet your local team</a>
              </div>
              <div className="hero-caption">
                <span className="caption-rule" /> {activeSlide.location} <span className="caption-separator">/</span> {activeSlide.coordinates}
              </div>
            </div>
          </div>
          <div className="hero-side-note">MADE FOR THE MOMENTS THAT STAY</div>
          <a className="scroll-cue" href="#trips" aria-label="Scroll to safari experiences"><span /> Scroll to explore</a>
          <div className="hero-carousel-controls">
            <button type="button" className="hero-carousel-button hero-carousel-arrow" aria-label="Previous featured experience" onClick={() => changeHeroSlide(-1)}>
              <ArrowIcon />
            </button>
            <span className="hero-slide-count" aria-hidden="true">
              <strong>{String(activeHeroSlide + 1).padStart(2, '0')}</strong> / {String(heroSlides.length).padStart(2, '0')}
            </span>
            <div className="hero-slide-indicators" role="group" aria-label="Choose a featured experience">
              {heroSlides.map((slide, index) => (
                <button
                  type="button"
                  key={slide.image}
                  className={`hero-slide-indicator${activeHeroSlide === index ? ' is-active' : ''}`}
                  aria-label={`Show slide ${index + 1}: ${slide.eyebrow}`}
                  aria-current={activeHeroSlide === index ? 'true' : undefined}
                  onClick={() => setHeroSlideState((current) => (
                    current.active === index ? current : { active: index, previous: current.active }
                  ))}
                />
              ))}
            </div>
            <button type="button" className="hero-carousel-button hero-carousel-arrow" aria-label="Next featured experience" onClick={() => changeHeroSlide(1)}>
              <ArrowIcon />
            </button>
            <button
              type="button"
              className="hero-carousel-button hero-carousel-play"
              aria-label={heroAutoPlay ? 'Pause slideshow' : 'Play slideshow'}
              aria-pressed={!heroAutoPlay}
              onClick={() => setHeroAutoPlay((playing) => !playing)}
            >
              <span aria-hidden="true">{heroAutoPlay ? 'Ⅱ' : '▶'}</span>
            </button>
          </div>
        </section>

        <section className="search-wrap page-width" aria-label="Find a safari">
          <form className="search-panel" onSubmit={handleSearch}>
            <label className="search-field">
              <span className="field-icon field-compass" aria-hidden="true">⌕</span>
              <span className="field-copy">
                <span className="field-label">Search by word</span>
                <input
                  type="search"
                  placeholder="Try Maasai Mara or wildlife"
                  aria-label="Search safaris by word"
                  maxLength={100}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </span>
            </label>
            <label className="search-field">
              <span className="field-icon field-pin" aria-hidden="true">⌖</span>
              <span className="field-copy">
                <span className="field-label">Where to?</span>
                <select value={destination} onChange={(event) => setDestination(event.target.value)} aria-label="Choose a destination">
                  <option>Any destination</option>
                  {safariDestinations.map((place) => <option key={place}>{place}</option>)}
                </select>
              </span>
            </label>
            <label className="search-field">
              <span className="field-icon field-compass" aria-hidden="true">✳</span>
              <span className="field-copy">
                <span className="field-label">Experience</span>
                <select
                  value={style}
                  onChange={(event) => setStyle(event.target.value as SafariCategory | 'All experiences')}
                  aria-label="Choose an experience"
                >
                  <option>All experiences</option>
                  <option>Road safari</option>
                  <option>Air safari</option>
                  <option>Safari &amp; beach</option>
                  <option>Beach stay</option>
                </select>
              </span>
            </label>
            <label className="search-field">
              <span className="field-icon field-duration" aria-hidden="true">◷</span>
              <span className="field-copy">
                <span className="field-label">Safari duration</span>
                <select
                  value={duration}
                  onChange={(event) => setDuration(event.target.value)}
                  aria-label="Filter by safari duration"
                >
                  <option value="">Any duration</option>
                  {safariDurationOptions.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </span>
            </label>
            <button className="button search-button" type="submit"><span>Explore trips</span><ArrowIcon /></button>
          </form>
          {searched && !loading && !apiError && (
            <p className="search-feedback" role="status">
              {totalTrips
                ? `${totalTrips} ${totalTrips === 1 ? 'journey' : 'journeys'} to explore.`
                : 'No exact matches yet. Try another destination or ask us to tailor a journey.'}
            </p>
          )}
        </section>

        <section className="trust-strip page-width" aria-label="Why travel with Frenzy Adventures">
          <p>GOOD TRAVEL STARTS WITH GOOD PEOPLE</p>
          <div className="trust-items">
            <span><span className="trust-icon">✳</span> Kenyan-owned &amp; locally led</span>
            <span><span className="trust-icon">↗</span> Tailor-made, never one-size-fits-all</span>
            <span><span className="trust-icon">♡</span> Thoughtful travel, lasting memories</span>
          </div>
        </section>

        <AboutSection />

        <section className="section trips-section" id="trips">
          <div className="page-width">
            <div className="section-heading trips-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> A good place to begin</p>
                <h2>Find your kind<br className="mobile-break" /> of <em>adventure.</em></h2>
              </div>
              <p className="section-intro">A few much-loved ways to explore. Every itinerary can be made your own, right down to the little details.</p>
            </div>

            {loading ? (
              <p className="api-state" role="status">Loading safari journeys…</p>
            ) : apiError ? (
              <div className="api-state" role="alert">
                <p>We couldn’t load safari journeys: {apiError}</p>
                <button className="text-link" type="button" onClick={() => setRetryCount((count) => count + 1)}>Try again</button>
              </div>
            ) : trips.length > 0 ? (
              <div className="trip-grid">
                {trips.map((trip) => (
                  <article className={`trip-card${trip.featured ? ' trip-featured' : ''}`} key={trip.slug}>
                    <a className="trip-image-link" href={trip.url} {...safariLinkAttributes(trip.url)} aria-label={`View ${trip.title}`}>
                      <img className="trip-image" src={trip.image} alt={trip.imageAlt} loading="lazy" />
                      <span className="trip-tag">{trip.category}</span>
                      <span className="trip-image-arrow"><ArrowIcon diagonal /></span>
                    </a>
                    <div className="trip-body">
                      <div className="trip-meta"><span>{trip.days}</span><span className="meta-dot" /><span>{trip.place}</span></div>
                      <h3><a href={trip.url} {...safariLinkAttributes(trip.url)}>{trip.title}</a></h3>
                      <div className="trip-foot">
                        <span className="trip-price">{trip.price}</span>
                        <a className="trip-details" href={trip.url} {...safariLinkAttributes(trip.url)}>The details <ArrowIcon /></a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-results">
                <p>That exact combination is a little off the beaten track.</p>
                <a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">Let’s build it together <ArrowIcon /></a>
              </div>
            )}
            {!loading && !apiError && totalTrips > trips.length && (
              <div className="section-bottom">
                <p>More ways to make the wild yours.</p>
                <a className="button button-outline" href="/safaris">See all safari packages <ArrowIcon /></a>
              </div>
            )}
          </div>
        </section>

        <section className="destination-section" id="destinations">
          <div className="page-width">
            <div className="section-heading destination-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> A country of many worlds</p>
                <h2>Top Parks<br /> You <em>Can Visit.</em></h2>
              </div>
              <div className="destination-intro">
                <p>From the red earth of Tsavo to the great sweep of the Mara, Kenya is full of places that stay with you. Start dreaming.</p>
                <a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">Ask a local expert <ArrowIcon /></a>
              </div>
            </div>
            <div className="destination-grid">
              {destinations.map((place, index) => (
                <a
                  className={`destination-card ${place.className}`}
                  href={`/destinations/${place.slug}`}
                  key={place.name}
                >
                  <img src={place.image} alt={place.imageAlt} loading="lazy" />
                  <span className="destination-number">0{index + 1}</span>
                  <span className="destination-card-content">
                    <span className="destination-detail">{place.detail}</span>
                    <span className="destination-name">{place.name}<ArrowIcon diagonal /></span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="accreditation-section" aria-labelledby="accreditation-title">
          <div className="page-width accreditation-layout">
            <div className="accreditation-heading">
              <p className="eyebrow"><span className="eyebrow-line" /> Why book with us</p>
              <h2 id="accreditation-title">Accreditation &amp;<br /><em>booking security.</em></h2>
              <p>Travel with confidence. Our business is registered, independently reviewed, and supported by clear, direct communication from the first enquiry.</p>
              <a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">Talk to our team <ArrowIcon /></a>
            </div>

            <div className="accreditation-content">
              <div className="accreditation-grid">
                <a
                  className="accreditation-card accreditation-card-wide"
                  href="https://www.tourism.go.ke/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="View Kenya Tourism Regulatory Authority information"
                >
                  <span className="accreditation-status"><span /> Registered operator</span>
                  <img
                    src={`${media}/2026/05/tourism-regulation-1024x305.jpg`}
                    alt="Kenya Tourism Regulatory Authority registration"
                    loading="lazy"
                  />
                  <span className="accreditation-card-label">Kenya Tourism Regulatory Authority <ArrowIcon diagonal /></span>
                </a>

                <a
                  className="accreditation-card"
                  href="https://www.safaribookings.com/reviews/p5085"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Read Frenzy Adventures reviews on SafariBookings"
                >
                  <span className="accreditation-status"><span /> Independent reviews</span>
                  <span className="accreditation-logo accreditation-safaribookings" aria-label="SafariBookings">
                    <strong>Safari<span>Bookings</span></strong>
                    <small>★★★★★</small>
                  </span>
                  <span className="accreditation-card-label">SafariBookings <ArrowIcon diagonal /></span>
                </a>

                <a
                  className="accreditation-card"
                  href="https://www.trustpilot.com/review/frenzyadventures.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Read Frenzy Adventures reviews on Trustpilot"
                >
                  <span className="accreditation-status"><span /> Guest feedback</span>
                  <img
                    className="accreditation-logo"
                    src={`${media}/2025/11/trustpilot.png`}
                    alt="Trustpilot"
                    loading="lazy"
                  />
                  <span className="accreditation-card-label">Trustpilot <ArrowIcon diagonal /></span>
                </a>

                <a
                  className="accreditation-card"
                  href="https://www.tripadvisor.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit TripAdvisor"
                >
                  <span className="accreditation-status"><span /> Global platform</span>
                  <img
                    className="accreditation-logo accreditation-logo-tripadvisor"
                    src="https://static.tacdn.com/img2/brand_refresh/Tripadvisor_lockup_horizontal_secondary_registered.svg"
                    alt="TripAdvisor"
                    loading="lazy"
                  />
                  <span className="accreditation-card-label">TripAdvisor <ArrowIcon diagonal /></span>
                </a>

                <a
                  className="accreditation-card"
                  href="https://www.touristlink.com/user/angeline-mwikali.html?sereferer=497C3272"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit Frenzy Adventures on TouristLink"
                >
                  <span className="accreditation-status"><span /> Travel community</span>
                  <img
                    className="accreditation-logo"
                    src={`${media}/2025/11/tourist.png`}
                    alt="TouristLink"
                    loading="lazy"
                  />
                  <span className="accreditation-card-label">TouristLink <ArrowIcon diagonal /></span>
                </a>
              </div>

              <div className="booking-security-strip" aria-label="Booking security features">
                <div><span className="security-icon" aria-hidden="true">⌁</span><span><strong>Direct enquiries</strong><small>Confirm details with our team</small></span></div>
                <div><span className="security-icon" aria-hidden="true">✓</span><span><strong>Clear itineraries</strong><small>Know what is included</small></span></div>
                <div><span className="security-icon" aria-hidden="true">◎</span><span><strong>Personal support</strong><small>From planning to travel</small></span></div>
              </div>
            </div>
          </div>
        </section>

        <ReviewHighlights />

        <section className="closing-cta" id="contact">
          <div className="closing-image" />
          <div className="closing-overlay" />
          <div className="closing-content">
            <p className="eyebrow"><span className="eyebrow-line" /> Your story starts here</p>
            <h2>So, where will<br />the wild take <em>you?</em></h2>
            <p>Share a little about the trip you have in mind. We’ll take it from there.</p>
            <a className="button button-gold" href={whatsapp} target="_blank" rel="noreferrer">Let’s plan something wild <ArrowIcon /></a>
            <a className="closing-email" href="mailto:bookings@frenzyadventures.com">bookings@frenzyadventures.com</a>
          </div>
        </section>
      </main>

      <Footer backHref="#home" />

      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Frenzy Adventures on WhatsApp">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.9a8.2 8.2 0 1 1 16-3.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.2 7.8c.2-.4.4-.4.7-.4h.4c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .7.5.9 1.3 1.7 2.2 2.2.3.2.5.2.7 0l.6-.7c.2-.2.4-.3.7-.2l1.5.7c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.6.5-1.3.7-2 .5-1.2-.3-2.7-1-4-2.3-1.1-1.1-2-2.5-2.3-3.5-.3-.8 0-1.6.4-2.1Z" fill="currentColor" />
        </svg>
      </a>
    </>
  )
}

function AboutPage() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    updatePageMetadata(
      'About Frenzy Adventures | Local Kenya Safari Experts',
      'Meet the Kenya-based team behind Frenzy Adventures and learn how we plan personal safaris, beach holidays, and East African journeys.',
      '/about',
      undefined,
      'AboutPage',
      ['Kenya tour operator', 'Frenzy Adventures', 'Kenya safari guides', '4x4 Land Cruiser Jeep'],
    )
  }, [])

  return (
    <>
      <AnnouncementBar />
      <header className="site-header">
        <div className="header-inner">
          <Brand homeHref="/" />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
            <SafariNavigationMenu menuOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
            <a href="/#contact" onClick={() => setMenuOpen(false)}>Contact / Book Your Safari</a>
            <a href="/gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
            <LanguageSelector />
            <InquiryButton onOpen={() => setMenuOpen(false)} />
          </nav>
        </div>
      </header>

      <main>
        <section className="catalog-hero about-page-hero" id="about-frenzy-adventures">
          <div className="page-width">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span><span aria-current="page">About Us</span>
            </nav>
            <p className="eyebrow"><span className="eyebrow-line" /> Meet your Kenya safari team</p>
            <h1>About Frenzy Adventures</h1>
            <p className="catalog-hero-copy">Frenzy Adventures Limited is a fully registered company under Kenyan law. We have highly skilled professionals for efficient service delivery. We offer a wide range of travel, hotel accommodation, sightseeing, budget packages, safaris &amp; excursions to the travel market in east Africa. We are represented on safari Bookings</p>
          </div>
        </section>

        <AboutSection />

        <section className="about-page-details" id="why-travel-with-us">
          <div className="page-width">
            <div className="about-page-details-heading">
              <h2>Why Travel With Us?</h2>
            </div>
            <div className="about-page-details-grid">
              <article className="about-page-detail">
                <h3>Convenience</h3>
                <p>Frenzy Adventures can arrange transfers, accommodation, safaris, and excursions, helping save the cost, time, and hassle of coordinating with different service providers.</p>
              </article>
              <article className="about-page-detail">
                <h3>Customer Oriented</h3>
                <p>If an unexpected problem arises during your stay, we will go the extra mile to help resolve it.</p>
              </article>
              <article className="about-page-detail">
                <h3>Personalized Service</h3>
                <p>We stay in close contact with guests, especially during arrival, their stay, and departure. After booking, a multilingual contact person is available through our 24-hour support line.</p>
              </article>
              <article className="about-page-detail">
                <h3>Value For Money</h3>
                <p>Our products are competitively priced to provide value for money.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="about-page-details" id="safari-vehicles">
          <div className="page-width">
            <div className="about-page-details-heading">
              <h2>Our Safari Vehicles</h2>
            </div>
            <div className="about-page-details-grid">
              <article className="about-page-detail">
                <h3>4x4 Land Cruiser Jeep</h3>
                <p>The supplied safari guide describes a customized 4x4 Land Cruiser Jeep with a pop-up roof. Confirm the vehicle and equipment listed for your chosen package.</p>
              </article>
              <article className="about-page-detail">
                <h3>Safari minivan</h3>
                <p>Safari minivan is an option in our enquiry form. Vehicle availability depends on the itinerary; ask us to confirm the arrangement for your dates.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="about-page-details" id="our-guides">
          <div className="page-width">
            <div className="about-page-details-heading">
              <h2>Our Guides</h2>
            </div>
            <div className="about-page-details-grid">
              <article className="about-page-detail">
                <h3>Safari driver-guides</h3>
                <p>The supplied guide describes a safari driver-guide accompanying guests on tour. Individual guide profiles and language availability are not listed in the current package catalogue; ask us to confirm for your trip.</p>
              </article>
              <article className="about-page-detail">
                <h3>Plan with our local team</h3>
                <p>Tell us your departure point, destinations, and interests so we can match your questions to the itinerary details currently available.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="closing-cta">
          <div className="closing-image" />
          <div className="closing-overlay" />
          <div className="closing-content">
            <p className="eyebrow"><span className="eyebrow-line" /> Your story starts here</p>
            <h2>So, where will<br />the wild take <em>you?</em></h2>
            <p>Tell us what you have in mind, and our team will help shape your next journey.</p>
            <a className="button button-gold" href={whatsapp} target="_blank" rel="noreferrer">Let’s plan something wild <ArrowIcon /></a>
            <a className="closing-email" href="mailto:bookings@frenzyadventures.com">bookings@frenzyadventures.com</a>
          </div>
        </section>
      </main>

      <ReviewHighlights />
      <Footer backHref="/" backLabel="Back to home ↑" />
      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Frenzy Adventures on WhatsApp">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.9a8.2 8.2 0 1 1 16-3.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.2 7.8c.2-.4.4-.4.7-.4h.4c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .7.5.9 1.3 1.7 2.2 2.2.3.2.5.2.7 0l.6-.7c.2-.2.4-.3.7-.2l1.5.7c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.6.5-1.3.7-2 .5-1.2-.3-2.7-1-4-2.3-1.1-1.1-2-2.5-2.3-3.5-.3-.8 0-1.6.4-2.1Z" fill="currentColor" />
        </svg>
      </a>
    </>
  )
}

function GalleryPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [category, setCategory] = useState<'All' | GalleryCategory>('All')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const filteredItems = category === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === category)

  useEffect(() => {
    updatePageMetadata(
      'Kenya Safari Photo Gallery | Frenzy Adventures',
      'Explore wildlife, landscapes, and guest moments from Kenya with Frenzy Adventures.',
      '/gallery',
      undefined,
      'CollectionPage',
      ['Kenya safari wildlife photography', 'Kenya wildlife gallery', 'Kenya safari destinations'],
    )
  }, [])

  useEffect(() => {
    if (selectedIndex === null) return

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setSelectedIndex(null)
      if (event.key === 'ArrowRight') setSelectedIndex((index) => (
        index === null ? null : (index + 1) % filteredItems.length
      ))
      if (event.key === 'ArrowLeft') setSelectedIndex((index) => (
        index === null ? null : (index - 1 + filteredItems.length) % filteredItems.length
      ))
    }

    document.body.classList.add('gallery-lightbox-open')
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.classList.remove('gallery-lightbox-open')
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [filteredItems.length, selectedIndex])

  function moveLightbox(direction: number) {
    setSelectedIndex((index) => {
      if (index === null) return null
      return (index + direction + filteredItems.length) % filteredItems.length
    })
  }

  return (
    <>
      <AnnouncementBar />
      <header className="site-header">
        <div className="header-inner">
          <Brand homeHref="/" />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
            <SafariNavigationMenu menuOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
            <a href="/#contact" onClick={() => setMenuOpen(false)}>Contact / Book Your Safari</a>
            <a href="/gallery" aria-current="page" onClick={() => setMenuOpen(false)}>Gallery</a>
            <LanguageSelector />
            <InquiryButton onOpen={() => setMenuOpen(false)} />
          </nav>
        </div>
      </header>

      <main>
        <section className="gallery-hero">
          <div className="page-width">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span><span aria-current="page">Gallery</span>
            </nav>
            <p className="eyebrow"><span className="eyebrow-line" /> Kenya, through our eyes</p>
            <h1>Kenya safari moments<br />from the <em>wild.</em></h1>
            <p className="gallery-hero-copy">Small encounters, wide horizons, and the people who make every journey personal.</p>
          </div>
        </section>

        <section className="gallery-section page-width" aria-label="Frenzy Adventures photo gallery">
          <div className="gallery-toolbar">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> The collection</p>
              <h2>Scenes worth keeping</h2>
            </div>
            <div className="gallery-filters" aria-label="Filter gallery">
              {(['All', 'Wildlife', 'Landscapes', 'Safari life'] as const).map((filter) => (
                <button
                  type="button"
                  className={category === filter ? 'is-active' : ''}
                  aria-pressed={category === filter}
                  onClick={() => {
                    setCategory(filter)
                    setSelectedIndex(null)
                  }}
                  key={filter}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="gallery-grid">
            {filteredItems.map((item, index) => (
              <button
                type="button"
                className={`gallery-item gallery-item-${(index % 7) + 1}`}
                onClick={() => setSelectedIndex(index)}
                aria-label={`Open photo: ${item.alt}`}
                key={item.src}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
                <span className="gallery-item-shade" />
                <span className="gallery-item-caption">
                  <span>{item.category}</span>
                  <strong>{item.alt}</strong>
                  <span className="gallery-expand" aria-hidden="true">↗</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="gallery-cta">
          <div className="page-width gallery-cta-inner">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> Your turn</p>
              <h2>Make your own<br /><em>wild memories.</em></h2>
            </div>
            <a className="button button-gold" href={whatsapp} target="_blank" rel="noreferrer">Plan a safari <ArrowIcon /></a>
          </div>
        </section>
      </main>

      {selectedIndex !== null && (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Photo preview" onMouseDown={() => setSelectedIndex(null)}>
          <button className="gallery-lightbox-close" type="button" aria-label="Close photo" onClick={() => setSelectedIndex(null)}>×</button>
          <button className="gallery-lightbox-arrow gallery-lightbox-prev" type="button" aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); moveLightbox(-1) }}>
            <ArrowIcon />
          </button>
          <figure onMouseDown={(event) => event.stopPropagation()}>
            <img src={filteredItems[selectedIndex].src} alt={filteredItems[selectedIndex].alt} />
            <figcaption>
              <span>{filteredItems[selectedIndex].category}</span>
              <strong>{filteredItems[selectedIndex].alt}</strong>
              <small>{selectedIndex + 1} / {filteredItems.length}</small>
            </figcaption>
          </figure>
          <button className="gallery-lightbox-arrow gallery-lightbox-next" type="button" aria-label="Next photo" onClick={(event) => { event.stopPropagation(); moveLightbox(1) }}>
            <ArrowIcon />
          </button>
        </div>
      )}

      <ReviewHighlights />
      <Footer backHref="/" />
    </>
  )
}

function DestinationsPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [destinations, setDestinations] = useState<DestinationCard[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    updatePageMetadata(
      'Kenya Safari Destinations | Maasai Mara, Amboseli & More',
      'Explore Kenya safari destinations with Frenzy Adventures, from the Maasai Mara and Amboseli to Tsavo and Ol Pejeta.',
      '/destinations',
      undefined,
      'CollectionPage',
      ['Kenya safari destinations', 'Kenya safari tours', 'Kenya wildlife safaris'],
    )
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    getDestinations(controller.signal)
      .then(setDestinations)
      .catch((requestError: unknown) => {
        if (!controller.signal.aborted) setError(getErrorMessage(requestError))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [])

  return (
    <>
      <AnnouncementBar />
      <header className="site-header">
        <div className="header-inner">
          <Brand homeHref="/" />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
            <SafariNavigationMenu menuOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
            <a href="/#contact" onClick={() => setMenuOpen(false)}>Contact / Book Your Safari</a>
            <a href="/gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
            <LanguageSelector />
            <InquiryButton onOpen={() => setMenuOpen(false)} />
          </nav>
        </div>
      </header>

      <main>
        <section className="catalog-hero destination-index-hero">
          <div className="page-width">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span><span aria-current="page">Destinations</span>
            </nav>
            <p className="eyebrow"><span className="eyebrow-line" /> A country of many worlds</p>
            <h1>Kenya safari<br /><em>destinations.</em></h1>
            <p className="catalog-hero-copy">Explore Kenya’s iconic parks and conservancies, then find a safari that takes you there.</p>
          </div>
        </section>

        <section className="destination-directory page-width" aria-labelledby="destination-directory-title">
          <div className="catalog-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> Choose your landscape</p>
              <h2 id="destination-directory-title">Kenya safari destinations</h2>
            </div>
            <p>Every destination offers a different way to experience Kenya. Start with a place that speaks to you.</p>
          </div>
          {loading ? (
            <p className="api-state" role="status">Loading destinations…</p>
          ) : error ? (
            <div className="api-state" role="alert">
              <p>We couldn’t load destinations: {error}</p>
              <button className="text-link" type="button" onClick={() => window.location.reload()}>Try again</button>
            </div>
          ) : destinations.length ? (
            <div className="destination-grid">
              {destinations.map((place, index) => (
                <a className={`destination-card ${place.className}`} href={`/destinations/${place.slug}`} key={place.slug}>
                  <img src={place.image} alt={place.imageAlt} loading="lazy" />
                  <span className="destination-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="destination-card-content">
                    <span className="destination-detail">{place.detail}</span>
                    <span className="destination-name">{place.name}<ArrowIcon diagonal /></span>
                  </span>
                </a>
              ))}
            </div>
          ) : (
            <p className="api-state">No destinations are available right now.</p>
          )}
        </section>

        <section className="catalog-cta">
          <div className="page-width catalog-cta-inner">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> Your journey, your way</p>
              <h2>Find the safari<br />that fits <em>you.</em></h2>
            </div>
            <div>
              <p>Browse our Kenya safari packages or talk to our local team about a tailor-made route.</p>
              <a className="button button-gold" href="/safaris">Explore safari packages <ArrowIcon /></a>
            </div>
          </div>
        </section>
      </main>

      <ReviewHighlights />
      <Footer backHref="/" backLabel="Back to home ↑" />
    </>
  )
}

function DestinationDetailPage({ slug }: { slug: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [destination, setDestination] = useState<DestinationCard | null>(null)
  const [trips, setTrips] = useState<Trip[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [safariError, setSafariError] = useState('')
  const editorial = getDestinationEnrichment(slug)

  useEffect(() => {
    const controller = new AbortController()
    getDestination(slug, controller.signal)
      .then(setDestination)
      .catch((requestError: unknown) => {
        if (!controller.signal.aborted) setError(getErrorMessage(requestError))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [slug])

  useEffect(() => {
    if (!destination) return
    updatePageMetadata(
      `${destination.name} Safari Tours | Frenzy Adventures`,
      editorial?.summary || destination.summary || `${destination.detail}. Plan a Kenya safari to ${destination.name} with Frenzy Adventures and our local travel team.`,
      `/destinations/${destination.slug}`,
      destination.image,
      'TouristDestination',
      [destination.name, `${destination.name} safari packages`, 'Kenya safari tours'],
      editorial?.faqs,
    )
  }, [destination, editorial])

  useEffect(() => {
    if (!destination) return
    const controller = new AbortController()
    getSafaris({ q: destination.name, limit: 6 }, controller.signal)
      .then((response) => setTrips(response.items))
      .catch((requestError: unknown) => {
        if (!controller.signal.aborted) setSafariError(getErrorMessage(requestError))
      })
    return () => controller.abort()
  }, [destination])

  return (
    <>
      <AnnouncementBar />
      <header className="site-header">
        <div className="header-inner">
          <Brand homeHref="/" />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
            <SafariNavigationMenu menuOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
            <a href="/#contact" onClick={() => setMenuOpen(false)}>Contact / Book Your Safari</a>
            <a href="/gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
            <LanguageSelector />
            <InquiryButton onOpen={() => setMenuOpen(false)} />
          </nav>
        </div>
      </header>

      <main>
        {loading ? (
          <section className="page-width safari-detail-state" role="status">Loading destination…</section>
        ) : error || !destination ? (
          <section className="page-width safari-detail-state" role="alert">
            <p>We couldn’t load this destination{error ? `: ${error}` : '.'}</p>
            <a className="text-link" href="/destinations">Browse all destinations <ArrowIcon /></a>
          </section>
        ) : (
          <>
            <section className="destination-detail-hero">
              <img className="destination-detail-background" src={destination.image} alt={destination.imageAlt} />
              <div className="destination-detail-shade" />
              <div className="page-width destination-detail-hero-content">
                <nav className="breadcrumbs" aria-label="Breadcrumb">
                  <a href="/">Home</a><span>/</span><a href="/destinations">Destinations</a><span>/</span>
                  <span aria-current="page">{destination.name}</span>
                </nav>
                <p className="eyebrow"><span className="eyebrow-line" /> Explore Kenya</p>
                <h1>{destination.name} Safari Tours</h1>
                <p>{destination.detail}</p>
                <a className="button button-gold" href={`/safaris?q=${encodeURIComponent(destination.name)}`}>
                  Find safaris here <ArrowIcon />
                </a>
              </div>
            </section>

            <section className="destination-story page-width">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> The destination</p>
                <h2>Discover {destination.name}</h2>
              </div>
              <div className="destination-story-copy">
                <p>
                  <EditorialText
                    text={editorial?.summary || destination.summary || destination.detail}
                    links={editorial?.summaryLinks}
                  />
                </p>
                <p>
                  Our <a className="kenya-inline-link" href="/about/">Kenya-based team</a> can help you choose an itinerary
                  and make the most of your time in the wild.
                </p>
                <a className="text-link" href="/safaris">Browse Kenya safari packages <ArrowIcon /></a>
              </div>
            </section>

            {slug === 'maasai-mara' && (
              <section className="destination-wildlife-feature page-width" aria-labelledby="mara-wildlife-title">
                <div className="destination-wildlife-copy">
                  <p className="eyebrow"><span className="eyebrow-line" /> Wildlife in the reserve</p>
                  <h2 id="mara-wildlife-title">A landscape alive with wildlife.</h2>
                  <p>
                    The <a className="kenya-inline-link" href="/experiences/wildebeest-migration/">Great Wildebeest Migration</a>
                    {' '}can bring herds across the plains, while <a className="kenya-inline-link" href="/experiences/big-five-safari/">lions and other Big Five wildlife</a>
                    {' '}feature throughout the reserve. Movement and sightings vary naturally.
                  </p>
                  <p>
                    Explore <a className="kenya-inline-link" href="/destinations/maasai-mara-conservancies/">Mara conservancies</a>
                    {' '}and confirm current camp, access, and itinerary details before you travel.
                  </p>
                  <a className="text-link" href="/safaris/?q=Maasai%20Mara">Explore Mara safaris <ArrowIcon /></a>
                </div>
                <div className="about-visual destination-wildlife-visual" aria-label="Wildebeest and lions in the Maasai Mara">
                  <div className="about-image-wrap">
                    <img
                      src={`${media}/2025/11/maasai-mara-2-650x450.webp`}
                      alt="A herd of wildebeest gathered on the Maasai Mara plains"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="about-image-note"><span>01</span> Wildebeest on the plains</div>
                  </div>
                  <div className="about-image-secondary">
                    <img
                      src={`${media}/2025/11/lions-in-mara-relaxing-650x450.webp`}
                      alt="Two lions resting in the Maasai Mara grassland"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="about-stat-card">
                    <strong>Big Five</strong>
                    <span>Wildlife country</span>
                  </div>
                </div>
              </section>
            )}
            {slug === 'amboseli' && (
              <section className="destination-wildlife-feature page-width" aria-labelledby="amboseli-wildlife-title">
                <div className="destination-wildlife-copy">
                  <p className="eyebrow"><span className="eyebrow-line" /> Wildlife in the park</p>
                  <h2 id="amboseli-wildlife-title">Elephants beneath open skies.</h2>
                  <p>
                    Amboseli’s plains and wetlands are known for large elephant herds, including tuskers. After heavy
                    rainfall, the central basin can flood and draw wildlife; on clear days, Mount Kilimanjaro may rise
                    beyond the horizon.
                  </p>
                  <p>
                    Explore the park on a guided game drive and check current safari routes, seasonal conditions, and
                    inclusions before you travel.
                  </p>
                  <a className="text-link" href="/safaris/?q=Amboseli">Explore Amboseli safaris <ArrowIcon /></a>
                </div>
                <div className="about-visual destination-wildlife-visual" aria-label="Elephants in Amboseli National Park">
                  <div className="about-image-wrap">
                    <img
                      src={`${media}/2025/11/amboseli-national-2-650x450.webp`}
                      alt="An elephant crossing the open plains of Amboseli National Park"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="about-image-note"><span>01</span> Elephants on the plains</div>
                  </div>
                  <div className="about-image-secondary">
                    <img
                      src={`${media}/2025/11/Amboseli-National-Park.jpg`}
                      alt="Two elephants walking on a road in Amboseli National Park"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="about-stat-card">
                    <strong>Amboseli</strong>
                    <span>Elephant country</span>
                  </div>
                </div>
              </section>
            )}
            <EditorialSections sections={editorial?.detailSections} />
            <FrequentlyAskedQuestions faqs={editorial?.faqs} />

            <section className="destination-safaris page-width" aria-labelledby="destination-safaris-title">
              <div className="catalog-heading">
                <div>
                  <p className="eyebrow"><span className="eyebrow-line" /> Make it your journey</p>
                  <h2 id="destination-safaris-title">Safaris in {destination.name}</h2>
                </div>
                <a className="text-link" href={`/safaris?q=${encodeURIComponent(destination.name)}`}>
                  See all matching safaris <ArrowIcon />
                </a>
              </div>
              {safariError ? (
                <p className="api-state" role="alert">We couldn’t load safari packages: {safariError}</p>
              ) : trips.length ? (
                <div className="catalog-grid">
                  {trips.map((trip) => (
                    <article className="trip-card catalog-card" key={trip.slug}>
                      <a className="trip-image-link" href={trip.url} {...safariLinkAttributes(trip.url)} aria-label={`View ${trip.title}`}>
                        <img className="trip-image" src={trip.image} alt={trip.imageAlt} loading="lazy" />
                        <span className="trip-tag">{trip.category}</span>
                        <span className="trip-image-arrow"><ArrowIcon diagonal /></span>
                      </a>
                      <div className="trip-body">
                        <div className="trip-meta"><span>{trip.days}</span><span className="meta-dot" /><span>{trip.place}</span></div>
                        <h3><a href={trip.url} {...safariLinkAttributes(trip.url)}>{trip.title}</a></h3>
                        <div className="trip-foot">
                          <span className="trip-price">{trip.price}</span>
                          <a className="trip-details" href={trip.url} {...safariLinkAttributes(trip.url)}>View safari <ArrowIcon /></a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="api-state">No matching packages are listed yet. <a href="/safaris">Browse all safaris</a> or ask us to plan a custom trip.</p>
              )}
            </section>
          </>
        )}
      </main>

      <ReviewHighlights />
      <Footer backHref="/destinations" backLabel="Back to destinations ↑" />
    </>
  )
}

const accommodationGuideEntries = [
  {
    name: 'Mara Serena Safari Lodge',
    paragraphs: [
      'The Mara Serena Safari Lodge stands as an elegant and luxurious 5-star establishment perched atop a hill, offering a commanding vista over the acacia-strewn expanses of the Masai Mara National Reserve.',
      "This reserve serves as a habitat for a diverse cast of wildlife, including wildebeests, giraffes, and elephants that freely traverse the landscape. The lodge's accommodations are thoughtfully designed, featuring charming domed huts reminiscent of a Masai village, providing a cultural touch while ensuring your comfort.",
      "From your abode, you'll gaze out upon vast savannahs that stretch before you, punctuated by the sinuous course of the Mara River, weaving its way through this captivating panorama.",
    ],
  },
  {
    name: 'Losokwan Luxury Tented Camp',
    paragraphs: [
      'Nestled within the Lemek Conservancy in the northern reaches of the Masai Mara, or specifically Mara North, the Losokwan Luxury Tented Camp presents a remarkable fusion of authentic African wilderness and lavish comfort. Comprising six spacious en-suite tents, this camp provides a true immersion into the African bush, while simultaneously offering a host of luxurious amenities.',
      'Each tent boasts a furnished balcony, adorned with premium linens that cocoon you in comfort. Modern conveniences, such as free Wi-Fi and round-the-clock room service, ensure a seamless stay. Further enhancing your experience, the camp offers laundry services and the tranquil surroundings of a well-tended garden.',
    ],
  },
  {
    name: 'Amboseli Serena Safari Lodge',
    paragraphs: [
      "Nestled within a serene enclave of towering acacia trees, adjacent to a pristine natural spring, Amboseli Serena Safari Lodge enjoys a remarkable setting directly beneath the imposing presence of Mount Kilimanjaro, the towering pinnacle that claims the title of Africa's highest mountain.",
      "The lodge's accommodations are adorned with captivating African murals, immersing you in the vibrant cultural tapestry of the region. Adding to the enchantment, the lodge's swimming pool is ingeniously supplied with crystalline waters derived from the melting ice of Kilimanjaro.",
      "The lodge's exceptional location ensures that your senses will be treated to the sight of elephants, lions, baboons, and an astonishing array of 450 bird species that grace the vicinity. Amboseli Serena Safari Lodge promises an unforgettable experience, where the frenzy and luxury convene in perfect harmony.",
    ],
  },
  {
    name: 'Ashnil Aruba Lodge',
    paragraphs: [
      'Situated within Tsavo East National Park, nestled on the northern bank of the Voi River near Aruba Dam, the distinguished 4-star Ashnil Aruba Lodge offers a captivating retreat.',
      'With a total of 46 rooms and six tents, this lodge presents a variety of accommodations, each designed to provide a comfortable and immersive experience.',
      'The outdoor pool serves as a refreshing haven, while the lodge’s strategic placement near numerous watering holes entices a diverse array of wildlife, facilitating exciting game-viewing opportunities across the flat grasslands surrounding the lodge.',
      'Adding to the allure, the Ashnil Aruba Lodge extends its offerings to include a resident naturalist, enriching your stay with insightful knowledge about the local ecosystem.',
      'Additionally, the convenience of a 24-hour business center ensures that practical needs are well taken care of. Embracing the natural wonders of Tsavo East National Park, the Ashnil Aruba Lodge invites you to indulge in a unique and captivating safari experience.',
    ],
  },
  {
    name: 'Sarova Shaba Game Lodge',
    paragraphs: [
      'Nestled alongside the Ewaso Nyiro River, within the captivating expanse of the Shaba National Reserve in Northern Kenya, Sarova Shaba Game Lodge beckons as an exceptional destination.',
      'The lodge boasts a collection of 85 luxurious rooms, each graced with terraces that open up to breathtaking vistas. An inviting swimming pool and a serene fishpond provide moments of relaxation amidst nature’s splendor.',
      'Every room and the inviting bar offer panoramic views overlooking the tranquil river, where the unfolding scene often includes sightings of majestic elephants and the ancient grace of crocodiles along the riverbank.',
      'Sarova Shaba Game Lodge promises an immersive encounter with the wild, where comfort and natural beauty blend seamlessly to create an unforgettable safari experience.',
    ],
  },
  {
    name: 'Naivasha Simba Lodge',
    paragraphs: [
      'Nestled serenely on the shores of Lake Naivasha, the Naivasha Simba Lodge offers a haven of tranquility with its 70 thoughtfully designed rooms. As the day transitions into the evening, the distant silhouette of Mount Longonot bathes in a soothing hue of purple.',
      'The lodge’s privileged location grants direct access to a private jetty, providing an avenue for guests to embark on a captivating sunset cruise across Lake Naivasha, bringing them closer to the captivating wildlife.',
      'Beyond the allure of the lake, the lodge offers a range of amenities to enhance your stay. A refreshing swimming pool invites relaxation, while a well-appointed spa promises moments of rejuvenation. An indoor fireplace adds a cozy touch, and the on-site restaurant and pub provide delectable dining options against the backdrop of the lodge’s picturesque grounds. The Naivasha Simba Lodge presents an opportunity to bask in both natural beauty and luxurious comfort.',
    ],
  },
]

function AccommodationGuideContent() {
  return (
    <section className="seo-editorial page-width accommodation-guide-content" aria-labelledby="accommodation-guide-properties-title">
      <article className="seo-editorial-section accommodation-guide-section-heading">
        <h2 id="accommodation-guide-properties-title">Best Kenya Tours in Safari Lodges &amp; Tented Camps</h2>
      </article>
      {accommodationGuideEntries.map((entry) => (
        <article className="seo-editorial-section accommodation-guide-entry" key={entry.name}>
          <h3>{entry.name}</h3>
          {entry.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </article>
      ))}
    </section>
  )
}

function CuratedLandingPage({ page }: { page: SeoLandingPage }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [trips, setTrips] = useState<Trip[]>([])
  const [loading, setLoading] = useState(page.showPackages)
  const [error, setError] = useState('')

  useEffect(() => {
    const schemaType = page.kind === 'guide'
      ? 'Article'
      : page.kind === 'destination'
        ? 'TouristDestination'
        : 'CollectionPage'
    updatePageMetadata(
      page.title,
      page.description,
      `/${page.path}`,
      undefined,
      schemaType,
      [page.primaryKeyword, ...page.secondaryKeywords],
      page.faqs,
    )
  }, [page])

  useEffect(() => {
    if (!page.showPackages) return
    const controller = new AbortController()
    getSafaris({ ...page.filters, limit: 6 }, controller.signal)
      .then((response) => setTrips(response.items))
      .catch((requestError: unknown) => {
        if (!controller.signal.aborted) setError(getErrorMessage(requestError))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [page])

  const parent = page.kind === 'safari'
    ? { label: 'Kenya Safaris', href: '/safaris/' }
    : page.kind === 'destination'
      ? { label: 'Destinations', href: '/destinations/' }
      : { label: page.kind === 'guide' ? 'Travel Guide' : 'Experiences' }
  const isAccommodationGuide = page.path === 'travel-guide/accommodation-guide'

  return (
    <>
      <AnnouncementBar />
      <header className="site-header">
        <div className="header-inner">
          <Brand homeHref="/" />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
            <SafariNavigationMenu menuOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
            <a href="/#contact" onClick={() => setMenuOpen(false)}>Contact / Book Your Safari</a>
            <a href="/gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
            <LanguageSelector />
            <InquiryButton onOpen={() => setMenuOpen(false)} />
          </nav>
        </div>
      </header>

      <main>
        <section className="catalog-hero">
          <div className="page-width">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span>
              {parent.href ? <a href={parent.href}>{parent.label}</a> : <span>{parent.label}</span>}
              <span>/</span><span aria-current="page">{page.label}</span>
            </nav>
            <p className="eyebrow"><span className="eyebrow-line" /> {parent.label}</p>
            <h1>{page.label}</h1>
            <p className="catalog-hero-copy">{page.introduction}</p>
          </div>
        </section>

        {page.path === 'destinations/lake-naivasha' && (
          <section className="destination-wildlife-feature page-width" aria-labelledby="naivasha-feature-title">
            <div className="destination-wildlife-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> Life around the lake</p>
              <h2 id="naivasha-feature-title">Water, wildlife, and a quieter pace.</h2>
              <p>
                Lake Naivasha’s freshwater setting, abundant birdlife, and green shores make it a rewarding stop.
                Elsamere’s gardens add a gentle lakeside pause, with wildlife sometimes wandering through.
              </p>
              <a className="text-link" href="/experiences/boat-safaris/">Explore boat safaris <ArrowIcon /></a>
            </div>
            <div className="about-visual destination-wildlife-visual" aria-label="Lake Naivasha at dusk and a giraffe at Elsamere">
              <div className="about-image-wrap">
                <img
                  src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Quiet_dusk_over_Lake_Naivasha_%285232083375%29.jpg/960px-Quiet_dusk_over_Lake_Naivasha_%285232083375%29.jpg"
                  alt="Twilight reflected on Lake Naivasha and its shoreline"
                  loading="lazy"
                  decoding="async"
                />
                <div className="about-image-note"><span>01</span> Dusk over Lake Naivasha</div>
                <p className="destination-image-credit destination-image-credit-top">
                  <a href="https://commons.wikimedia.org/wiki/File:Quiet_dusk_over_Lake_Naivasha_(5232083375).jpg" target="_blank" rel="noreferrer">
                    Photo: McKay Savage (cropped)
                  </a>
                  {' · '}
                  <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a>
                </p>
              </div>
              <div className="about-image-secondary">
                <img
                  src="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/A_Visitor_at_Breakfast%2C_Elsamere_Lodge%2C_Naivasha_%2846980568444%29.jpg/960px-A_Visitor_at_Breakfast%2C_Elsamere_Lodge%2C_Naivasha_%2846980568444%29.jpg"
                  alt="A giraffe walking through the gardens at Elsamere Lodge beside Lake Naivasha"
                  loading="lazy"
                  decoding="async"
                />
                <p className="destination-image-credit">
                  <a href="https://commons.wikimedia.org/wiki/File:A_Visitor_at_Breakfast,_Elsamere_Lodge,_Naivasha_(46980568444).jpg" target="_blank" rel="noreferrer">
                    Photo: Ray in Manila (cropped)
                  </a>
                  {' · '}
                  <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a>
                </p>
              </div>
              <div className="about-stat-card">
                <strong>400+</strong>
                <span>Bird species</span>
              </div>
            </div>
          </section>
        )}

        {page.path === 'destinations/samburu' && (
          <section className="destination-wildlife-feature page-width" aria-labelledby="samburu-feature-title">
            <div className="destination-wildlife-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> Samburu National Reserve</p>
              <h2 id="samburu-feature-title">A quieter safari, rooted in place.</h2>
              <p>
                Explore open northern landscapes and wildlife along the Ewaso Ng’iro River, with Samburu cultural
                traditions adding another dimension to the journey. Community visits and safari routes vary, so ask
                the team what can be arranged for your dates.
              </p>
              <a className="text-link" href="/#contact">Ask about Samburu itineraries <ArrowIcon /></a>
            </div>
            <div className="about-visual destination-wildlife-visual" aria-label="Scenes from Samburu National Reserve">
              <div className="about-image-wrap">
                <img
                  src={`${media}/2025/11/Samburu-National-Park-650x450.jpg`}
                  alt="Entrance gate to Samburu National Reserve"
                  loading="lazy"
                  decoding="async"
                />
                <div className="about-image-note"><span>01</span> Samburu National Reserve</div>
              </div>
              <div className="about-image-secondary">
                <img
                  src="https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Lioness_Samburu.jpg/960px-Lioness_Samburu.jpg"
                  alt="A lioness beside the Ewaso Ng’iro River in Samburu National Reserve"
                  loading="lazy"
                  decoding="async"
                />
                <p className="destination-image-credit">
                  <a href="https://commons.wikimedia.org/wiki/File:Lioness_Samburu.jpg" target="_blank" rel="noreferrer">
                    Photo: Julian Mason (cropped)
                  </a>
                  {' · '}
                  <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a>
                </p>
              </div>
              <div className="about-stat-card">
                <strong>Samburu</strong>
                <span>Northern Kenya reserve</span>
              </div>
            </div>
          </section>
        )}

        {!isAccommodationGuide && (
          <section className="seo-landing-content page-width">
            {page.sections.map((section) => (
              <article key={section.heading}>
                <h2>{section.heading}</h2>
                <p>{section.text}</p>
              </article>
            ))}
            {page.externalLink && (
              <a className="text-link" href={page.externalLink.href} target="_blank" rel="noreferrer">
                {page.externalLink.label} <ArrowIcon diagonal />
              </a>
            )}
            {page.relatedLinks && page.relatedLinks.length > 0 && (
              <nav className="seo-related-links" aria-label="Related safari pages">
                <h2>Explore related journeys and guides</h2>
                <div>
                  {page.relatedLinks.map((link) => (
                    <a className="text-link" href={link.href} key={link.href}>{link.label} <ArrowIcon /></a>
                  ))}
                </div>
              </nav>
            )}
          </section>
        )}

        {!isAccommodationGuide && <EditorialSections sections={page.detailSections} />}
        {isAccommodationGuide && <AccommodationGuideContent />}
        {page.path === 'destinations/lake-bogoria' && <LakeBogoriaSafariGuide />}
        <DocumentedItineraries itineraries={page.documentedItineraries} />
        {!isAccommodationGuide && <FrequentlyAskedQuestions faqs={page.faqs} />}

        {page.showPackages && (
          <section className="seo-landing-packages page-width" aria-labelledby="landing-packages-title">
            <div className="catalog-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> Explore current listings</p>
                <h2 id="landing-packages-title">{page.packageHeading ?? `${page.label} packages`}</h2>
              </div>
              <a className="text-link" href="/safaris/">Browse all Kenya safaris <ArrowIcon /></a>
            </div>
            {loading ? (
              <p className="api-state" role="status">Loading matching safari packages…</p>
            ) : error ? (
              <div className="api-state" role="alert">
                <p>We couldn’t load matching safari packages: {error}</p>
                <a className="text-link" href="/safaris/">Browse all safari packages <ArrowIcon /></a>
              </div>
            ) : trips.length ? (
              <div className="catalog-grid">
                {trips.map((trip) => (
                  <article className="trip-card catalog-card" key={trip.slug}>
                    <a className="trip-image-link" href={trip.url} {...safariLinkAttributes(trip.url)} aria-label={`View ${trip.title}`}>
                      <img className="trip-image" src={trip.image} alt={trip.imageAlt} loading="lazy" />
                      <span className="trip-tag">{trip.category}</span>
                      <span className="trip-image-arrow"><ArrowIcon diagonal /></span>
                    </a>
                    <div className="trip-body">
                      <div className="trip-meta"><span>{trip.days}</span><span className="meta-dot" /><span>{trip.place}</span></div>
                      <h3><a href={trip.url} {...safariLinkAttributes(trip.url)}>{trip.title}</a></h3>
                      <div className="trip-foot">
                        <span className="trip-price">{trip.price}</span>
                        <a className="trip-details" href={trip.url} {...safariLinkAttributes(trip.url)}>View safari <ArrowIcon /></a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-results">
                <p>No published packages currently match this category. We have not substituted unrelated trips; contact the team to check current options.</p>
                <a className="text-link" href="/#contact">Ask our Kenya safari team <ArrowIcon /></a>
              </div>
            )}
          </section>
        )}

        {!isAccommodationGuide && (
          <section className="catalog-cta">
            <div className="page-width catalog-cta-inner">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> Plan with a local team</p>
                <h2>Make your Kenya<br />journey <em>your own.</em></h2>
              </div>
              <div>
                <p>Browse current safari packages or contact us to check options for your dates and travel plans.</p>
                <a className="button button-gold" href="/#contact">Contact us <ArrowIcon /></a>
              </div>
            </div>
          </section>
        )}
      </main>

      {!isAccommodationGuide && <ReviewHighlights />}
      {!isAccommodationGuide && <Footer backHref="/safaris/" backLabel="Back to Kenya safaris ↑" />}
    </>
  )
}

const safariDestinationDiscoveries = [
  {
    name: 'Masai Mara National Reserve',
    href: '/destinations/maasai-mara/',
    description: 'Its grasslands and the Mara and Talek rivers support diverse wildlife and seasonal migration viewing.',
  },
  {
    name: 'Amboseli National Park',
    href: '/destinations/amboseli/',
    description: 'Open plains and wetlands offer elephant viewing beneath Mount Kilimanjaro when conditions allow.',
  },
  {
    name: 'Tsavo East National Park',
    href: '/destinations/tsavo-east/',
    description: 'Arid plains, baobab trees, and river landscapes define this expansive wildlife park.',
  },
  {
    name: 'Samburu National Reserve',
    href: '/destinations/samburu/',
    description: 'A northern Kenya reserve of semi-desert landscapes, rugged terrain, and riverine habitat.',
  },
  {
    name: 'Lake Naivasha',
    href: '/destinations/lake-naivasha/',
    description: 'A freshwater lake known for yellow-barked acacias, birdlife, and diverse wildlife.',
  },
  {
    name: 'Lake Nakuru National Park',
    href: '/destinations/lake-nakuru/',
    description: 'Escarpments and acacia woodlands frame the park’s birdlife and wildlife.',
  },
  {
    name: 'Nairobi National Park',
    href: '/destinations/nairobi-national-park/',
    description: 'Open plains and river corridors create a distinctive wildlife landscape beside Kenya’s capital.',
  },
  {
    name: 'Ol Pejeta Conservancy',
    href: '/destinations/ol-pejeta/',
    description: 'A Laikipia conservancy where safari experiences meet wildlife conservation.',
  },
  {
    name: 'Mount Kenya National Park',
    href: '/destinations/mount-kenya/',
    description: 'Explore a mountain landscape and routes through the surrounding region.',
  },
  {
    name: 'Meru National Park',
    href: '/destinations/meru/',
    description: 'A wildlife and conservation destination east of Meru town.',
  },
]

function SafarisPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState(() => new URLSearchParams(window.location.search).get('q') ?? '')
  const [category, setCategory] = useState<SafariCategory | 'All styles'>(() => (
    getSafariFilterFromQuery('category', safariCategories) ?? 'All styles'
  ))
  const [destination, setDestination] = useState(() => (
    new URLSearchParams(window.location.search).get('destination') ?? 'Any destination'
  ))
  const [duration, setDuration] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return safariDurationOptions.find((option) => (
      String(option.min) === params.get('durationMin') &&
      (option.max === undefined ? null : String(option.max)) === params.get('durationMax')
    ))?.value ?? ''
  })
  const [trips, setTrips] = useState<Trip[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [categories, setCategories] = useState<SafariCategory[]>([...safariCategories])
  const [availableDestinations, setAvailableDestinations] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState('')
  const [filtersError, setFiltersError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    updatePageMetadata(
      'Kenya Safari Packages & Tours | Frenzy Adventures',
      'Browse private Kenya safari packages, compare destinations and experiences, and find a journey tailored to your dates and travel style.',
      '/safaris',
      undefined,
      'CollectionPage',
      ['Kenya safari packages', 'Kenya safari tours', 'private Kenya safari tours', 'affordable Kenya safaris'],
    )
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    setFiltersError('')

    getSafariFilters(controller.signal)
      .then(({ data }) => {
        setCategories(data.categories)
        setAvailableDestinations(data.destinations)
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setFiltersError(getErrorMessage(error))
      })

    return () => controller.abort()
  }, [retryCount])

  useEffect(() => {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => {
      setLoading(true)
      setApiError('')
      const durationFilter = safariDurationOptions.find((option) => option.value === duration)

      getSafaris({
        ...(query.trim() ? { q: query.trim() } : {}),
        ...(category === 'All styles' ? {} : { category }),
        ...(destination === 'Any destination' ? {} : { destination }),
        ...(durationFilter ? {
          durationMin: durationFilter.min,
          ...(durationFilter.max ? { durationMax: durationFilter.max } : {}),
        } : {}),
        page,
        limit: 24,
      }, controller.signal)
        .then((response) => {
          setTrips(response.items)
          setTotal(response.total)
          setTotalPages(response.totalPages)
        })
        .catch((error: unknown) => {
          if (!controller.signal.aborted) {
            setTrips([])
            setTotal(0)
            setApiError(getErrorMessage(error))
          }
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false)
        })
    }, query ? 250 : 0)

    return () => {
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [category, destination, duration, page, query, retryCount])

  function clearFilters() {
    setQuery('')
    setCategory('All styles')
    setDestination('Any destination')
    setDuration('')
    setPage(1)
  }

  return (
    <>
      <AnnouncementBar />
      <header className="site-header">
        <div className="header-inner">
          <Brand homeHref="/" />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
            <SafariNavigationMenu menuOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
            <a href="/#contact" onClick={() => setMenuOpen(false)}>Contact / Book Your Safari</a>
            <a href="/gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
            <LanguageSelector />
            <InquiryButton onOpen={() => setMenuOpen(false)} />
          </nav>
        </div>
      </header>

      <main>
        <section className="catalog-hero">
          <div className="page-width">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span><span aria-current="page">Safari packages</span>
            </nav>
            <p className="eyebrow"><span className="eyebrow-line" /> A little more wild, your way</p>
            <h1>Kenya safari<br /><em>packages.</em></h1>
            <p className="catalog-hero-copy">Browse the journeys, wild places, and coast-to-savannah escapes we love sharing.</p>
          </div>
        </section>

        <section className="kenya-overview page-width" aria-labelledby="kenya-overview-title">
          <div className="kenya-overview-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Kenya tours and safaris</p>
            <h2 id="kenya-overview-title">The birthplace of safari.</h2>
            <p>
              From <a className="kenya-inline-link" href="/destinations/mount-kenya/">Mount Kenya’s</a> green foothills
              and the golden plains of the <a className="kenya-inline-link" href="/destinations/maasai-mara/">Maasai Mara</a>
              to the <a className="kenya-inline-link" href="/kenya-safaris/diani-beach-extension/">Indian Ocean coast</a>,
              Kenya brings together a remarkable range of landscapes. Its parks and reserves are home to the iconic{' '}
              <a className="kenya-inline-link" href="/experiences/big-five-safari/">Big Five</a>: elephants, lions,
              leopards, rhinos, and buffaloes.
            </p>
            <p>
              As a locally owned operator, Frenzy Adventures pairs knowledgeable guides with tailor-made journeys.
              Our six-seat <a className="kenya-inline-link" href="/experiences/4x4-land-cruiser-jeep/">4×4 Land Cruiser</a>
              is equipped with a pop-up roof and long-range radio for days out in the wild.
            </p>
            <div className="kenya-overview-highlights">
              <article>
                <span>01</span>
                <div>
                  <h3>Local knowledge</h3>
                  <p>Personal journeys shaped around your interests.</p>
                </div>
              </article>
              <article>
                <span>02</span>
                <div>
                  <h3>Ready for the wild</h3>
                  <p>Room for six, with a pop-up roof for viewing.</p>
                </div>
              </article>
            </div>
            <a className="text-link kenya-overview-link" href="#catalog-title">Explore Kenya safaris <ArrowIcon /></a>
          </div>
          <div className="kenya-overview-gallery" aria-label="Landscapes across Kenya">
            <figure className="kenya-overview-image kenya-overview-image-main">
              <img
                src={`${media}/2025/12/masaai-mara.jpg`}
                alt="Open savannah and wildlife in the Maasai Mara"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Maasai Mara · Open horizons</figcaption>
            </figure>
            <figure className="kenya-overview-image">
              <img
                src={`${media}/2025/11/Tsavo-National-Park.jpg`}
                alt="Safari vehicle parked beside a lodge in Kenya"
                loading="lazy"
                decoding="async"
              />
              <figcaption>On safari · Ready for the next drive</figcaption>
            </figure>
            <figure className="kenya-overview-image">
              <img
                src={`${media}/2025/11/amboseli-national-2-650x450.webp`}
                alt="Wildlife in Amboseli National Park"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Amboseli · Big sky country</figcaption>
            </figure>
          </div>
        </section>

        <section className="safari-destination-discovery page-width" aria-labelledby="safari-destination-title">
          <div className="catalog-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> Find your next wild place</p>
              <h2 id="safari-destination-title">Explore Kenya’s Top Safari Destinations</h2>
            </div>
            <p>Discover Kenya’s remarkable national parks, wildlife reserves and conservancies, each offering unique landscapes, wildlife encounters and unforgettable safari experiences.</p>
          </div>
          <div className="kenya-overview-highlights safari-destination-highlights">
            {safariDestinationDiscoveries.map((place, index) => (
              <article key={place.href}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3><a className="kenya-inline-link" href={place.href}>{place.name}</a></h3>
                  <p>{place.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="catalog-section page-width" aria-labelledby="catalog-title">
          <div className="catalog-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> The full collection</p>
              <h2 id="catalog-title">Safari packages</h2>
            </div>
            <p>Find a trip that feels like you. Then let our local team make it yours.</p>
          </div>

          <div className="catalog-toolbar">
            <label className="catalog-search">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Search trips or places"
                aria-label="Search trips or places"
                maxLength={100}
                value={query}
                onChange={(event) => {
                  setPage(1)
                  setQuery(event.target.value)
                }}
              />
            </label>
            <label className="catalog-select">
              <span>Experience</span>
              <select
                aria-label="Filter by experience"
                value={category}
                onChange={(event) => {
                  setPage(1)
                  setCategory(event.target.value as SafariCategory | 'All styles')
                }}
              >
                <option>All styles</option>
                {categories.map((style) => <option key={style}>{style}</option>)}
              </select>
            </label>
            <label className="catalog-select">
              <span>Destination</span>
              <select
                aria-label="Filter by destination"
                value={destination}
                onChange={(event) => {
                  setPage(1)
                  setDestination(event.target.value)
                }}
              >
                <option>Any destination</option>
                {availableDestinations.map((place) => <option key={place}>{place}</option>)}
              </select>
            </label>
            <label className="catalog-select">
              <span>Safari duration</span>
              <select
                aria-label="Filter by safari duration"
                value={duration}
                onChange={(event) => {
                  setPage(1)
                  setDuration(event.target.value)
                }}
              >
                <option value="">Any duration</option>
                {safariDurationOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
            {(query || category !== 'All styles' || destination !== 'Any destination' || duration) && (
              <button className="catalog-reset" type="button" onClick={clearFilters}>Clear filters</button>
            )}
          </div>

          {filtersError && !apiError && (
            <div className="api-state" role="status">
              <p>Safari filters could not be loaded: {filtersError}</p>
              <button className="text-link" type="button" onClick={() => setRetryCount((count) => count + 1)}>Retry filters</button>
            </div>
          )}

          <div className="catalog-results" aria-live="polite">
            <span>{loading || apiError ? '—' : `${total} ${total === 1 ? 'journey' : 'journeys'}`}</span>
            <span>Thoughtful trips, made for the way you travel</span>
          </div>

          {loading ? (
            <p className="api-state" role="status">Loading safari journeys…</p>
          ) : apiError ? (
            <div className="api-state" role="alert">
              <p>We couldn’t load safari journeys: {apiError}</p>
              <button className="text-link" type="button" onClick={() => setRetryCount((count) => count + 1)}>Try again</button>
            </div>
          ) : trips.length ? (
            <div className="catalog-grid">
              {trips.map((trip) => (
                <article className="trip-card catalog-card" key={trip.slug}>
                  <a className="trip-image-link" href={trip.url} {...safariLinkAttributes(trip.url)} aria-label={`View ${trip.title}`}>
                    <img className="trip-image" src={trip.image} alt={trip.imageAlt} loading="lazy" />
                    <span className="trip-tag">{trip.category}</span>
                    <span className="trip-image-arrow"><ArrowIcon diagonal /></span>
                  </a>
                  <div className="trip-body">
                    <div className="trip-meta"><span>{trip.days}</span><span className="meta-dot" /><span>{trip.place}</span></div>
                    <h3><a href={trip.url} {...safariLinkAttributes(trip.url)}>{trip.title}</a></h3>
                    <div className="trip-foot">
                      <span className="trip-price">{trip.price}</span>
                      <a className="trip-details" href={trip.url} {...safariLinkAttributes(trip.url)}>View safari <ArrowIcon /></a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <p>No trips match those filters yet. Try another destination or travel style.</p>
              <button className="text-link catalog-empty-reset" type="button" onClick={clearFilters}>
                Show all safaris <ArrowIcon />
              </button>
            </div>
          )}

          {!loading && !apiError && totalPages > 1 && (
            <nav className="catalog-pagination" aria-label="Safari pages">
              <button type="button" disabled={page <= 1} onClick={() => setPage((current) => current - 1)}>Previous</button>
              <span>Page {page} of {totalPages}</span>
              <button type="button" disabled={page >= totalPages} onClick={() => setPage((current) => current + 1)}>Next</button>
            </nav>
          )}
        </section>

        <section className="safari-accommodation-discovery page-width" aria-labelledby="safari-accommodation-title">
          <div className="catalog-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> Find your place to stay</p>
              <h2 id="safari-accommodation-title">Discover Kenya Safari Lodges &amp; Tented Camps</h2>
            </div>
            <p>Explore carefully selected safari lodges and tented camps across Kenya, offering memorable stays surrounded by the country’s remarkable landscapes and wildlife.</p>
          </div>
          <a className="text-link" href="/travel-guide/accommodation-guide/">Explore Safari Lodges &amp; Tented Camps <ArrowIcon /></a>
        </section>

        <section className="catalog-cta">
          <div className="page-width catalog-cta-inner">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> Made around you</p>
              <h2>Don’t see your kind<br />of <em>wild?</em></h2>
            </div>
            <div>
              <p>Tell us what you’re dreaming of and our Kenya-based team will help shape the right journey.</p>
              <a className="button button-gold" href={whatsapp} target="_blank" rel="noreferrer">Plan a tailor-made trip <ArrowIcon /></a>
            </div>
          </div>
        </section>
      </main>

      <ReviewHighlights />
      <Footer backHref="#catalog-title" />
      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Frenzy Adventures on WhatsApp">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.9a8.2 8.2 0 1 1 16-3.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.2 7.8c.2-.4.4-.4.7-.4h.4c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .7.5.9 1.3 1.7 2.2 2.2.3.2.5.2.7 0l.6-.7c.2-.2.4-.3.7-.2l1.5.7c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.6.5-1.3.7-2 .5-1.2-.3-2.7-1-4-2.3-1.1-1.1-2-2.5-2.3-3.5-.3-.8 0-1.6.4-2.1Z" fill="currentColor" />
        </svg>
      </a>
    </>
  )
}

function SafariBookingForm({ safari }: { safari: SafariDetail }) {
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ type: 'success' | 'warning' | 'error'; message: string } | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const name = fields.get('name')
    const email = fields.get('email')
    const phone = fields.get('phone')
    const message = fields.get('message')

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof phone !== 'string' ||
      typeof message !== 'string'
    ) {
      setFeedback({ type: 'error', message: 'Please complete all booking form fields and try again.' })
      return
    }

    setSubmitting(true)
    setFeedback(null)

    try {
      const response = await submitSafariInquiry({
        name,
        email,
        phone,
        safariSlug: safari.slug,
        message,
        consentToContact: true,
      })
      form.reset()
      setFeedback(response.data.notificationSent
        ? { type: 'success', message: 'Thanks for your enquiry. Your request has been received and emailed to our team.' }
        : { type: 'warning', message: 'Your enquiry has been saved, but the notification email could not be sent. Please contact us directly if you need a quick response.' })
    } catch (error: unknown) {
      setFeedback({ type: 'error', message: getErrorMessage(error) })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="safari-booking-card" aria-labelledby="safari-booking-title">
      <p className="eyebrow"><span className="eyebrow-line" /> Start planning</p>
      <h2 id="safari-booking-title">Book Your Tour</h2>
      <p className="safari-booking-intro">Share your details and our team will follow up about {safari.title}.</p>
      <form className="safari-booking-form" onSubmit={handleSubmit}>
        <div className="safari-booking-field">
          <label htmlFor="booking-name">Full Name <span aria-hidden="true">*</span></label>
          <input
            id="booking-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            minLength={2}
            maxLength={100}
            required
          />
        </div>
        <div className="safari-booking-field">
          <label htmlFor="booking-email">Email Address <span aria-hidden="true">*</span></label>
          <input
            id="booking-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email address"
            maxLength={254}
            required
          />
        </div>
        <div className="safari-booking-field">
          <label htmlFor="booking-phone">Phone Number <span aria-hidden="true">*</span></label>
          <input
            id="booking-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Enter your phone number"
            minLength={7}
            maxLength={32}
            required
          />
        </div>
        <div className="safari-booking-field safari-booking-message-field">
          <label htmlFor="booking-message">Write Your Message <span aria-hidden="true">*</span></label>
          <textarea
            id="booking-message"
            name="message"
            rows={5}
            minLength={5}
            maxLength={2000}
            placeholder="Tell us your preferred dates, group size, or any questions."
            required
          />
        </div>
        <label className="safari-booking-consent">
          <input name="consent" type="checkbox" required />
          <span>I agree to be contacted about this enquiry.</span>
        </label>
        {feedback && (
          <p className={`safari-booking-feedback ${feedback.type}`} role={feedback.type === 'error' ? 'alert' : 'status'}>
            {feedback.message}
          </p>
        )}
        <button className="button button-gold safari-booking-submit" type="submit" disabled={submitting}>
          {submitting ? 'Sending…' : 'Submit Now'} <ArrowIcon />
        </button>
      </form>
    </section>
  )
}

function SafariDetailPage({ slug }: { slug: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [safari, setSafari] = useState<SafariDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')

    getSafari(slug, controller.signal)
      .then(setSafari)
      .catch((requestError: unknown) => {
        if (!controller.signal.aborted) setError(getErrorMessage(requestError))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [retryCount, slug])

  useEffect(() => {
    if (!safari) return

    updatePageMetadata(
      `${safari.title} (${safari.days}) | Frenzy Adventures`,
      safari.summary || 'Explore this Kenya safari itinerary, pricing, and travel details with Frenzy Adventures.',
      `/safaris/${encodeURIComponent(slug)}`,
      safari.images.find((image) => image.isCover)?.url ?? safari.images[0]?.url,
      'TouristTrip',
      [`${safari.title} ${safari.days} safari`, ...safari.place.split(', '), safari.startingPoint].filter(Boolean),
    )
  }, [safari, slug])

  const coverImage = safari?.images.find((image) => image.isCover) ?? safari?.images[0]
  const bookingLink = safari
    ? whatsappFor(`Hello Frenzy Adventures, I’d like to enquire about the ${safari.title}.`)
    : whatsapp
  const placeAndSummary = `${safari?.place ?? ''} ${safari?.summary ?? ''}`.toLowerCase()
  const isMasaiMaraPrivateRoadSafari = safari?.slug === '3-day-masai-mara-private-road-safari'
  const isTsavoEastAmboseliSafari = safari?.slug === '3-day-tsavo-east-amboseli-wildlife-safari'
  const isMultiLakeSafari = safari?.slug === '3-day-multi-lakes-safari'
  const isLegendaryTsavoEastExcursion = safari?.slug === '1-day-legendary-tsavo-east-excursion'
  const isTsavoEastTaitaHillsSafari = safari?.slug === '2-day-tsavo-east-taita-hills-salt-lick'
  const isTsavoEastBeachToBeachSafari = safari?.slug === '2-day-tsavo-east-from-malindi-watamu'
  const isDianiTsavoEastSafari = safari?.slug === '2-day-diani-tsavo-east'
  const isBeachToTsavoEastWestSafari = safari?.slug === '2-day-diani-tsavo-east-west'
  const safariContentLinks = isMasaiMaraPrivateRoadSafari
    ? [
        { text: 'Masai Mara National Reserve', href: '/destinations/maasai-mara/' },
        { text: 'Masai Mara', href: '/destinations/maasai-mara/' },
        { text: '4×4 pop-top Land Cruiser Jeep', href: '/experiences/4x4-land-cruiser-jeep/' },
        { text: 'Big Five', href: '/experiences/big-five-safari/' },
        { text: 'Great Migration', href: '/experiences/wildebeest-migration/' },
        { text: 'Maasai village visit', href: '/experiences/cultural-experiences/' },
        { text: 'hot-air balloon safari', href: '/experiences/hot-air-balloon-safaris/' },
      ]
    : isTsavoEastAmboseliSafari
      ? [
          { text: 'Tsavo East National Park', href: '/destinations/tsavo-east/' },
          { text: 'Amboseli National Park', href: '/destinations/amboseli/' },
          { text: 'Aruba Dam', href: '/destinations/tsavo-east/' },
          { text: 'Mudanda Rock', href: '/destinations/tsavo-east/' },
          { text: 'Mount Kilimanjaro', href: '/destinations/amboseli/' },
          { text: 'pop-top 4×4 Toyota Land Cruiser Jeep', href: '/experiences/4x4-land-cruiser-jeep/' },
          { text: 'Maasai village visit', href: '/experiences/cultural-experiences/' },
          { text: 'birdlife', href: '/experiences/bird-watching/' },
          { text: 'waterbirds', href: '/experiences/bird-watching/' },
        ]
    : isMultiLakeSafari
    ? [
        { text: 'Lake Nakuru National Park', href: '/destinations/lake-nakuru/' },
        { text: 'Lake Bogoria', href: '/destinations/lake-bogoria/' },
        { text: 'Lake Naivasha', href: '/destinations/lake-naivasha/' },
        { text: 'Crescent Island', href: '/experiences/guided-walking-safaris/' },
        { text: 'Hot Springs and Geysers', href: '/destinations/lake-bogoria/' },
        { text: '4×4 Toyota Land Cruiser Jeep', href: '/experiences/4x4-land-cruiser-jeep/' },
        { text: 'Boat Safari', href: '/experiences/boat-safaris/' },
        { text: 'Boat safaris', href: '/experiences/boat-safaris/' },
        { text: 'Walking Safari', href: '/experiences/guided-walking-safaris/' },
        { text: 'Cycling Safari', href: '/experiences/bicycle-safaris/' },
        { text: 'Cycling safaris', href: '/experiences/bicycle-safaris/' },
        { text: 'Hiking', href: '/experiences/nature-and-hiking/' },
        { text: 'Bird Watching', href: '/experiences/bird-watching/' },
      ]
    : isLegendaryTsavoEastExcursion
      ? [
          { text: 'Tsavo East National Park', href: '/destinations/tsavo-east/' },
          { text: '4×4 Toyota Land Cruiser Jeep', href: '/experiences/4x4-land-cruiser-jeep/' },
          { text: '4×4 Land Cruiser Jeep', href: '/experiences/4x4-land-cruiser-jeep/' },
          { text: 'birdlife', href: '/experiences/bird-watching/' },
          { text: 'Bird Watching', href: '/experiences/bird-watching/' },
        ]
      : isTsavoEastTaitaHillsSafari
        ? [
            { text: 'Tsavo East National Park', href: '/destinations/tsavo-east/' },
            { text: '4×4 pop-top Toyota Land Cruiser Jeep', href: '/experiences/4x4-land-cruiser-jeep/' },
            { text: '4×4 pop-top Land Cruiser Jeep', href: '/experiences/4x4-land-cruiser-jeep/' },
            { text: 'birdlife', href: '/experiences/bird-watching/' },
            { text: 'bird species', href: '/experiences/bird-watching/' },
            { text: 'Accommodation Guides', href: '/travel-guide/accommodation-guide/' },
          ]
        : isTsavoEastBeachToBeachSafari
          ? [
              { text: 'Tsavo East National Park', href: '/destinations/tsavo-east/' },
              { text: '4×4 Safari Jeep', href: '/experiences/4x4-land-cruiser-jeep/' },
              { text: 'Aruba Dam', href: '/destinations/tsavo-east/' },
              { text: 'Mudanda Rock', href: '/destinations/tsavo-east/' },
              { text: 'bird species', href: '/experiences/bird-watching/' },
              { text: 'birdlife', href: '/experiences/bird-watching/' },
              { text: 'Accommodation Guides', href: '/travel-guide/accommodation-guide/' },
            ]
        : isDianiTsavoEastSafari
          ? [
              { text: 'Tsavo East National Park', href: '/destinations/tsavo-east/' },
              { text: '4×4 safari Land Cruiser Jeep', href: '/experiences/4x4-land-cruiser-jeep/' },
              { text: 'Mudanda Rock', href: '/destinations/tsavo-east/' },
              { text: 'Aruba Dam', href: '/destinations/tsavo-east/' },
              { text: 'bird species', href: '/experiences/bird-watching/' },
              { text: 'birdlife', href: '/experiences/bird-watching/' },
              { text: 'Accommodation Guides', href: '/travel-guide/accommodation-guide/' },
            ]
        : isBeachToTsavoEastWestSafari
          ? [
              { text: 'Tsavo East National Park', href: '/destinations/tsavo-east/' },
              { text: 'Tsavo West National Park', href: '/destinations/tsavo-west/' },
              { text: 'Mzima Springs', href: '/destinations/tsavo-west/' },
              { text: '4×4 pop-top safari Land Cruiser Jeep', href: '/experiences/4x4-land-cruiser-jeep/' },
              { text: 'birdlife', href: '/experiences/bird-watching/' },
              { text: 'bird species', href: '/experiences/bird-watching/' },
              { text: 'guided walk', href: '/experiences/guided-walking-safaris/' },
              { text: 'Accommodation Guides', href: '/travel-guide/accommodation-guide/' },
            ]
        : []
  const safariContentHighlights = isMasaiMaraPrivateRoadSafari
    ? [
        'Masai Mara National Reserve',
        'Big Five',
        'Great Rift Valley',
        'Great Migration',
        'Maasai village visit',
        'hot-air balloon safari',
        'Mara Simba Lodge – Lodge Rooms',
        'Mara Leisure Camp',
        'PrideInn Mara Camp',
        'Osero Camp',
        'Mara Serena Safari Lodge',
        'Ashnil Mara Camp',
        'Mara Eden Safari Camp',
        'Neptune Mara Rianta Luxury Camp',
        'Entim Mara Camp',
        'Fairmont Mara Safari Club',
        'Mara Crossings Camp',
      ]
    : isTsavoEastAmboseliSafari
      ? [
          'Tsavo East National Park',
          'Amboseli National Park',
          'red elephants',
          'Aruba Dam',
          'Mudanda Rock',
          'Mount Kilimanjaro',
          'elephant herds',
          'wetlands',
          'waterbirds',
          'Maasai village visit',
          'Satao Camp',
          'Ashnil Aruba Tents',
          'Ashnil Aruba Lodge',
          'Sentrim Tsavo Camp',
          'Voi Wildlife Lodge',
          'Galana Crocodile Camp',
          'Ngutuni Safari Lodge',
          'Voi Safari Lodge',
          'AA Lodge / Camp',
          'Sentrim Amboseli Camp',
          'Ol Tukai Lodge',
          'Amboseli Serena Safari Lodge',
          'Tortilis Camp',
          'Elerai Camp',
          'Tawi Lodge',
          'Kilima Safari Camp – Milima Tents',
          'Kibo Safari Camp',
          'Tulia Amboseli Safari Camp',
        ]
    : isMultiLakeSafari
    ? [
        'Lake Nakuru National Park',
        'Lake Baringo',
        'Lake Bogoria',
        'Lake Naivasha',
        'Crescent Island',
        'Manguo Swamp',
        'Great Rift Valley',
        'Game Drives',
        'Hot Springs and Geysers',
        'Sarova Lion Hill Game Lodge',
        'Flamingo Hill Tented Camp',
        'Lake Nakuru Sopa Lodge',
        'Lake Nakuru Lodge',
        'Island Camp Baringo',
        'Bogoria Spa',
        'Soi Safari Lodge',
        'Roberts Camp',
      ]
    : isLegendaryTsavoEastExcursion
      ? [
          'Tsavo East National Park',
          'Aruba Dam',
          'Mudanda Rock',
          'dust-red elephants',
          'Game drives',
          'birdlife',
        ]
      : isTsavoEastTaitaHillsSafari
        ? [
            'Tsavo East National Park',
            'Taita Hills Wildlife Sanctuary',
            'Aruba Dam',
            'Mudanda Rock',
            'dust-red elephants',
            'Salt Lick Safari Lodge',
            'Taita Hills Safari Resort & Spa',
            'Accommodation Guides',
            'wildlife photography',
            'lovebirds and sacred ibises',
          ]
        : isTsavoEastBeachToBeachSafari
          ? [
              'Tsavo East National Park',
              'Aruba Dam',
              'Mudanda Rock',
              'dust-red elephants',
              'Satao Camp',
              'Ashnil Aruba Tents',
              'Voi Wildlife Lodge',
              'Ashnil Aruba Lodge',
              'Sentrim Tsavo Camp',
              'Galana Crocodile Camp',
              'Ngutuni Safari Lodge',
              'Voi Safari Lodge',
            ]
        : isDianiTsavoEastSafari
          ? [
              'Diani Beach',
              'Tiwi Beach',
              'Tsavo East National Park',
              'dust-red elephants',
              'Mudanda Rock',
              'Aruba Dam',
              'Satao Camp',
              'Ashnil Aruba Tents',
              'Ashnil Aruba Lodge',
              'Sentrim Tsavo Camp',
              'Voi Wildlife Lodge',
              'Galana Crocodile Camp',
              'Ngutuni Safari Lodge',
              'Voi Safari Lodge',
            ]
        : isBeachToTsavoEastWestSafari
          ? [
              'Tsavo East National Park',
              'Tsavo West National Park',
              'Galana River',
              'Aruba Dam',
              'Kanderi Swamp',
              'dust-red elephants',
              'Mzima Springs',
              'Ngulia Rhino Sanctuary',
              'Soroi Lions Bluff Lodge',
              'wildlife photography',
            ]
        : []
  const relatedSafariPages = [
    { match: 'maasai mara', label: 'Maasai Mara safari information', href: '/destinations/maasai-mara/' },
    { match: 'amboseli', label: 'Amboseli safari information', href: '/destinations/amboseli/' },
    { match: 'tsavo east', label: 'Tsavo East destination guide', href: '/destinations/tsavo-east/' },
    { match: 'tsavo west', label: 'Tsavo West destination guide', href: '/destinations/tsavo-west/' },
    { match: 'lake nakuru', label: 'Lake Nakuru destination guide', href: '/destinations/lake-nakuru/' },
    { match: 'lake bogoria', label: 'Lake Bogoria destination guide', href: '/destinations/lake-bogoria/' },
    { match: 'lake naivasha', label: 'Lake Naivasha destination guide', href: '/destinations/lake-naivasha/' },
    { match: 'samburu', label: 'Samburu destination guide', href: '/destinations/samburu/' },
    { match: 'migration', label: 'Great Wildebeest Migration guide', href: '/experiences/wildebeest-migration/' },
  ].filter((link) => placeAndSummary.includes(link.match))
  const vehicleOptions = [...new Set(safari?.pricingOptions.map((option) => option.vehicle).filter((vehicle): vehicle is string => Boolean(vehicle)) ?? [])]

  return (
    <>
      <AnnouncementBar />
      <header className="site-header">
        <div className="header-inner">
          <Brand homeHref="/" />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
            <SafariNavigationMenu menuOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
            <a href="/#contact" onClick={() => setMenuOpen(false)}>Contact / Book Your Safari</a>
            <a href="/gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
            <LanguageSelector />
            <InquiryButton onOpen={() => setMenuOpen(false)} />
          </nav>
        </div>
      </header>

      <main>
        {loading ? (
          <section className="page-width safari-detail-state" role="status">Loading safari details…</section>
        ) : error ? (
          <section className="page-width safari-detail-state" role="alert">
            <p>We couldn’t load this safari: {error}</p>
            <button className="text-link" type="button" onClick={() => setRetryCount((count) => count + 1)}>Try again</button>
            <a className="text-link" href="/safaris">Back to safari packages <ArrowIcon /></a>
          </section>
        ) : safari ? (
          <>
            <section className="safari-detail-hero">
              {coverImage && <img className="safari-detail-cover" src={coverImage.url} alt={coverImage.altText} />}
              <div className="safari-detail-shade" />
              <div className="page-width safari-detail-hero-content">
                <nav className="breadcrumbs" aria-label="Breadcrumb">
                  <a href="/">Home</a><span>/</span><a href="/safaris">Safari packages</a><span>/</span>
                  <span aria-current="page">{safari.title}</span>
                </nav>
                <p className="eyebrow"><span className="eyebrow-line" /> {safari.category} · {safari.days}</p>
                <h1>{safari.title}</h1>
                <p className="safari-detail-place">{safari.place}</p>
              </div>
            </section>

            <section className="safari-detail-content page-width">
              <div className="safari-detail-grid">
                <div className="safari-detail-main">
                  <section className="safari-detail-intro">
                    <p className="eyebrow"><span className="eyebrow-line" /> The journey</p>
                    <h2>{safari.days} in the wild.</h2>
                    <p>{safari.summary || 'Get in touch with our local team to tailor this safari to your plans.'}</p>
                    <dl className="safari-overview-facts">
                      <div><dt>Duration</dt><dd>{safari.days}</dd></div>
                      <div><dt>Route</dt><dd>{safari.place}</dd></div>
                      <div><dt>Starting point</dt><dd>{safari.startingPoint}</dd></div>
                      {safari.route && <div><dt>Start and end</dt><dd>{safari.route}</dd></div>}
                      {safari.route && <div><dt>Transport</dt><dd>{safari.category}</dd></div>}
                      {safari.vehicle && (
                        <div>
                          <dt>Safari vehicle</dt>
                          <dd>
                            <EditorialText
                              text={safari.vehicle}
                              links={safariContentLinks}
                              highlights={safariContentHighlights}
                            />
                          </dd>
                        </div>
                      )}
                      {vehicleOptions.length > 0 && (
                        <div><dt>Vehicle options listed</dt><dd>{vehicleOptions.join(', ')}</dd></div>
                      )}
                    </dl>
                  </section>

                  {safari.itinerary.length > 0 && (
                    <section className="safari-itinerary" aria-labelledby="itinerary-title">
                      <p className="eyebrow"><span className="eyebrow-line" /> Day by day</p>
                      <h2 id="itinerary-title">Your itinerary</h2>
                      <div className="safari-itinerary-list">
                        {safari.itinerary.map((day) => (
                          <article className="safari-day" key={day.day}>
                            <span className="safari-day-number">DAY {String(day.day).padStart(2, '0')}</span>
                            <div>
                              <h3>{day.title}</h3>
                              <p>{day.description}</p>
                              {day.accommodation && <p className="safari-accommodation">Overnight: {day.accommodation}</p>}
                            </div>
                          </article>
                        ))}
                      </div>
                    </section>
                  )}

                  {safari.detailSections.length > 0 && (
                    <div className="safari-package-content">
                      {safari.detailSections.map((section) => (
                        <section className="safari-package-section" key={section.heading}>
                          <h2>{section.heading}</h2>
                          {section.paragraphs.map((paragraph) => (
                            <p key={paragraph}>
                              <EditorialText
                                text={paragraph}
                                links={safariContentLinks}
                                highlights={safariContentHighlights}
                              />
                            </p>
                          ))}
                        </section>
                      ))}
                    </div>
                  )}

                  {safari.highlights.length > 0 && (
                    <section className="safari-package-section">
                      <h2>Tour highlights</h2>
                      <ul>
                        {safari.highlights.map((highlight) => (
                          <li key={highlight}>
                            <EditorialText
                              text={highlight}
                              links={safariContentLinks}
                              highlights={safariContentHighlights}
                            />
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {safari.activities.length > 0 && (
                    <section className="safari-package-section">
                      <h2>Activities and experiences</h2>
                      <ul>
                        {safari.activities.map((activity) => (
                          <li key={activity}>
                            <EditorialText
                              text={activity}
                              links={safariContentLinks}
                              highlights={safariContentHighlights}
                            />
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {safari.accommodationOptions.length > 0 && (
                    <section className="safari-package-section">
                      <h2>Accommodation options</h2>
                      <div className="safari-package-accommodation-levels">
                        {safari.accommodationOptions.map((group) => (
                          <div className="safari-package-accommodation-level" key={group.level}>
                            <h3>{group.level}</h3>
                            <ul>
                              {group.properties.map((property) => (
                                <li key={`${property.area}-${property.name}`}>
                                  <EditorialText
                                    text={`${property.area}: ${property.name}`}
                                    links={safariContentLinks}
                                    highlights={safariContentHighlights}
                                  />
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <a className="text-link safari-package-guide-link" href="/travel-guide/accommodation-guide/">
                        Explore Accommodation Guides <ArrowIcon />
                      </a>
                    </section>
                  )}

                  {safari.pricingOptions.length > 0 && (
                    <section className="safari-pricing" aria-labelledby="safari-pricing-title">
                      <p className="eyebrow"><span className="eyebrow-line" /> Seasonal rates</p>
                      <h2 id="safari-pricing-title">{safari.pricingLabel || 'Pricing options'}</h2>
                      <p className="safari-pricing-note">
                        {safari.pricingLabel && safari.pricingNotes[0]
                          ? safari.pricingNotes[0]
                          : 'Rates are per person sharing and vary by group size, season, vehicle, and accommodation where listed.'}
                      </p>
                      <div className="safari-pricing-table-wrap">
                        <table aria-label="Safari pricing options">
                          <thead>
                            <tr>
                              <th scope="col">Group</th>
                              <th scope="col">Vehicle</th>
                              <th scope="col">Accommodation</th>
                              <th scope="col">Season</th>
                              <th scope="col">Price per person</th>
                            </tr>
                          </thead>
                          <tbody>
                            {safari.pricingOptions.map((option, index) => (
                              <tr key={`${option.vehicle ?? ''}-${option.accommodation ?? ''}-${option.travelers}-${option.season ?? ''}-${index}`}>
                                <td>{option.travelers} people</td>
                                <td>{option.vehicle ?? '—'}</td>
                                <td>{option.accommodation ?? '—'}</td>
                                <td>{option.season ?? '—'}</td>
                                <td>{formatCurrency(option.pricePerPerson, option.currency)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {safari.pricingNotes.length > 0 && (
                        <div className="safari-pricing-rules">
                          <h3>Additional pricing details</h3>
                          <ul>
                            {safari.pricingNotes.slice(safari.pricingLabel ? 1 : 0).map((note) => <li key={note}>{note}</li>)}
                          </ul>
                        </div>
                      )}
                    </section>
                  )}

                  {(safari.inclusions.length > 0 || safari.exclusions.length > 0) && (
                    <section className="safari-inclusions">
                      {safari.inclusions.length > 0 && (
                        <div>
                          <h2>Included</h2>
                          <ul>
                            {safari.inclusions.map((item) => (
                              <li key={item}>
                                <EditorialText
                                  text={item}
                                  links={safariContentLinks}
                                  highlights={safariContentHighlights}
                                />
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {safari.exclusions.length > 0 && (
                        <div>
                          <h2>Not included</h2>
                          <ul>
                            {safari.exclusions.map((item) => <li key={item}>{item}</li>)}
                          </ul>
                        </div>
                      )}
                    </section>
                  )}
                  {relatedSafariPages.length > 0 && (
                    <nav className="safari-related-links" aria-label="Related destination and experience guides">
                      <h2>Explore this route</h2>
                      <div>
                        {relatedSafariPages.map((link) => (
                          <a className="text-link" href={link.href} key={link.href}>{link.label} <ArrowIcon /></a>
                        ))}
                        <a className="text-link" href="/travel-guide/safari-itineraries/">Kenya safari itinerary guide <ArrowIcon /></a>
                      </div>
                    </nav>
                  )}
                  <SafariBookingForm safari={safari} />
                </div>

                <aside className="safari-detail-sidebar">
                  {(safari.pricingTiers.length > 0 || safari.pricingOptions.length > 0) && (
                    <section className="safari-price-card" aria-labelledby="safari-prices-title">
                      <p className="eyebrow"><span className="eyebrow-line" /> Safari rates</p>
                      {safari.pricingOptions.length > 0 ? (
                        <>
                          <h2 id="safari-prices-title">
                            {safari.pricingLabel || `From ${formatCurrency(
                              Math.min(...safari.pricingOptions.map((option) => option.pricePerPerson)),
                              safari.pricingOptions[0].currency,
                            )}`}
                          </h2>
                          <p className="safari-price-note">
                            {safari.pricingLabel && safari.pricingNotes[0]
                              ? safari.pricingNotes[0]
                              : 'Per person sharing. Rates vary by season, vehicle, and accommodation; see the full options for details.'}
                          </p>
                        </>
                      ) : (
                        <>
                          <h2 id="safari-prices-title">{safari.pricingLabel || 'Price per person'}</h2>
                          <table>
                            <thead><tr><th scope="col">Group size</th><th scope="col">Each</th></tr></thead>
                            <tbody>
                              {safari.pricingTiers.map((tier) => (
                                <tr key={tier.travelers}>
                                  <td>{tier.travelers} {tier.travelers === 1 ? 'person' : 'people'}</td>
                                  <td>{formatCurrency(tier.pricePerPerson, tier.currency)}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                          <p className="safari-price-note">
                            {safari.pricingNotes[0] ?? 'Rates shown per person in USD. Contact us to confirm availability and final pricing.'}
                          </p>
                          {safari.pricingNotes.length > 1 && (
                            <div className="safari-pricing-rules">
                              <h3>Additional pricing notes</h3>
                              <ul>
                                {safari.pricingNotes.slice(1).map((note) => <li key={note}>{note}</li>)}
                              </ul>
                            </div>
                          )}
                        </>
                      )}
                      <a className="button button-gold safari-booking-button" href={bookingLink} target="_blank" rel="noreferrer">
                        Ask about this safari <ArrowIcon />
                      </a>
                    </section>
                  )}
                  {safari.externalUrl && (
                    <a className="safari-source-link" href={safari.externalUrl} target="_blank" rel="noreferrer">
                      View the original safari listing <ArrowIcon diagonal />
                    </a>
                  )}
                </aside>
              </div>
            </section>
          </>
        ) : null}
      </main>

      <ReviewHighlights />
      <Footer backHref="/safaris" backLabel="Back to safari packages ↑" />
      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Frenzy Adventures on WhatsApp">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.9a8.2 8.2 0 1 1 16-3.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.2 7.8c.2-.4.4-.4.7-.4h.4c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .7.5.9 1.3 1.7 2.2 2.2.3.2.5.2.7 0l.6-.7c.2-.2.4-.3.7-.2l1.5.7c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.6.5-1.3.7-2 .5-1.2-.3-2.7-1-4-2.3-1.1-1.1-2-2.5-2.3-3.5-.3-.8 0-1.6.4-2.1Z" fill="currentColor" />
        </svg>
      </a>
    </>
  )
}

function RouteRedirect({ destination }: { destination: string }) {
  useEffect(() => {
    window.location.replace(destination)
  }, [destination])

  return <main className="page-width safari-detail-state" role="status">This safari page has moved. Redirecting…</main>
}

function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
  if (pathname === '/safaris/2-day-beach-to-tsavo-east-west') {
    return <RouteRedirect destination="/safaris/2-day-diani-tsavo-east-west" />
  }
  if (pathname === '/about') return <AboutPage />
  if (pathname === '/safaris') return <SafarisPage />
  if (pathname === '/gallery') return <GalleryPage />
  if (pathname === '/destinations') return <DestinationsPage />
  const landingPage = getSeoLandingPage(pathname)
  if (landingPage) return <CuratedLandingPage page={landingPage} />
  if (pathname.startsWith('/destinations/')) return <DestinationDetailPage slug={pathname.slice('/destinations/'.length)} />
  if (pathname.startsWith('/safaris/')) return <SafariDetailPage slug={pathname.slice('/safaris/'.length)} />
  return <HomePage />
}

export default App
