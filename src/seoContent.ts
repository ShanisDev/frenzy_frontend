export type LandingFilter = {
  q?: string
  destination?: string
  durationMin?: number
  durationMax?: number
}

export type SeoLandingPage = {
  path: string
  kind: 'safari' | 'destination' | 'experience' | 'guide'
  label: string
  title: string
  description: string
  primaryKeyword: string
  secondaryKeywords: string[]
  introduction: string
  sections: Array<{ heading: string; text: string }>
  filters?: LandingFilter
  showPackages: boolean
  packageHeading?: string
  externalLink?: { label: string; href: string }
  relatedLinks?: Array<{ label: string; href: string }>
  detailSections?: Array<{
    heading: string
    paragraphs: string[]
    bullets?: string[]
    inlineLinks?: Array<{ text: string; href: string }>
    highlightedPhrases?: string[]
    italicizedPhrases?: string[]
  }>
  faqs?: Array<{ question: string; answer: string }>
  documentedItineraries?: Array<{
    title: string
    duration: string
    route: string
    summary: string
    days: Array<{ day: string; title: string; description: string }>
    listingHref?: string
  }>
}

type SeoPageEnrichment = Pick<SeoLandingPage, 'detailSections' | 'faqs' | 'documentedItineraries'> & {
  summary?: string
  summaryLinks?: Array<{ text: string; href: string }>
}

export const documentKeywordResearch = {
  commercial: [
    'Kenya tours and safaris',
    'Kenya safari packages',
    'private safari tour',
    'exclusive private safari tours',
    'luxury safari experience in Kenya',
    'economical safari',
    'comfortable yet affordable safari',
    'tailor-made excursions',
  ],
  secondary: [
    'personalized private tour',
    'safari lodges and tented camps',
    'economy, comfort, and luxury accommodation',
    'game viewing drives',
    'park entrance fees',
    '4x4 Land Cruiser Jeep',
    'experienced safari driver/guide',
  ],
  destinations: [
    'Masai Mara National Reserve',
    'Maasai Mara National Reserve',
    'Amboseli National Park',
    'Tsavo East National Park',
    'Tsavo West National Park',
    'Samburu National Reserve',
    'Lake Nakuru National Park',
    'Lake Naivasha',
    'Lake Bogoria',
    'Nairobi National Park',
    'Ol Pejeta Conservancy',
    'Mount Kenya National Park',
    'Meru National Park',
    'Aberdare National Park',
    'Mara North Conservancy',
  ],
  safariPackages: [
    '3-day Masai Mara private safari',
    '3-day Amboseli / Mount Kilimanjaro safari',
    '3-day Tsavo East & Amboseli wildlife safari',
    '3-day multi-lakes safari',
    '4-day Masai Mara Game Reserve safari',
    '7-day fly/drive safari from Diani Beach',
  ],
  experiences: [
    'Big Five',
    'Great Migration',
    '4x4 Land Cruiser Jeep safari',
    'hot air balloon ride',
    'Maasai village visit',
    'wildlife photography',
    'bird watching',
    'guided walking safari',
    'boat safari',
    'bicycle safari',
  ],
  locationsAndDepartures: [
    'Nairobi departure and return',
    'Nairobi hotel or airport pickup',
    'Mombasa',
    'Diani Beach',
    'Malindi',
    'Watamu',
    'Nanyuki',
  ],
  informational: [
    'safari itinerary',
    'safari prices by season',
    'number of travelers',
    'safari accommodation options',
    'tour price includes',
    'park fees',
    'best time to visit Kenya',
  ],
}

export const safariLandingPages: SeoLandingPage[] = [
  {
    path: 'kenya-safaris/luxury',
    kind: 'safari',
    label: 'Luxury Kenya Safaris',
    title: 'Luxury Kenya Safaris | Frenzy Adventures',
    description: 'Explore Kenya safari packages that mention luxury accommodation and confirm current lodge or tented-camp options with Frenzy Adventures.',
    primaryKeyword: 'luxury safari experience in Kenya',
    secondaryKeywords: ['luxury safari', 'safari lodges and tented camps', 'Kenya safari packages'],
    introduction: 'The Frenzy Adventures safari guide describes lodge and tented-camp choices across economy, comfort, and luxury levels. Published package data does not consistently confirm current accommodation, so ask us to verify the options for your dates.',
    sections: [{ heading: 'Confirm luxury accommodation options', text: 'The brochure names luxury safari lodges and tented camps, but availability can change. Share your route and dates so we can confirm current accommodation rather than assume a property or rate.' }],
    filters: { q: 'luxury' },
    showPackages: true,
    packageHeading: 'Packages mentioning luxury accommodation',
    relatedLinks: [
      { label: 'Kenya safari accommodation guide', href: '/travel-guide/accommodation-guide/' },
      { label: 'Kenya safari packages', href: '/safaris/' },
    ],
  },
  {
    path: 'kenya-safaris/budget',
    kind: 'safari',
    label: 'Affordable Kenya Safaris',
    title: 'Affordable Kenya Safaris | Frenzy Adventures',
    description: 'Compare Kenya safari packages with economy accommodation options and request a current quote for your dates and travel party.',
    primaryKeyword: 'comfortable yet affordable safari',
    secondaryKeywords: ['economical safari', 'economy accommodation', 'Kenya safari packages'],
    introduction: 'The source guide describes economical safaris and comfort-level options. Its rates include dated 2024 notes, so we do not repeat those figures as current; ask us for a quote based on your route and travel dates.',
    sections: [{ heading: 'Ask for a current safari quote', text: 'The brochure compares accommodation categories and traveler numbers, but its prices are historical. Contact Frenzy Adventures for current package availability, inclusions, and pricing.' }],
    filters: { q: 'economy' },
    showPackages: true,
    packageHeading: 'Packages mentioning economy accommodation',
    relatedLinks: [
      { label: 'Kenya safari costs and prices', href: '/travel-guide/kenya-safari-cost/' },
      { label: 'Kenya safari packages', href: '/safaris/' },
    ],
  },
  {
    path: 'kenya-safaris/private',
    kind: 'safari',
    label: 'Private Kenya Safaris',
    title: 'Private Kenya Safari Tours | Frenzy Adventures',
    description: 'Browse Kenya safari packages mentioning private tours and confirm the vehicle, departure point, and itinerary for your dates.',
    primaryKeyword: 'private safari tour',
    secondaryKeywords: ['personalized private tour', 'private 4x4 Land Cruiser Jeep', 'Nairobi departure and return'],
    introduction: 'Private tours and 4x4 Jeep travel feature throughout the supplied safari guide. We show only current catalogue entries whose published details match; contact us to confirm private arrangements for a specific package.',
    sections: [{ heading: 'Plan a private safari tour', text: 'Share your preferred destinations, departure point, dates, and travel party. The team can check which published itineraries can be arranged as a private tour.' }],
    filters: { q: 'private' },
    showPackages: true,
    packageHeading: 'Packages mentioning private safari arrangements',
    relatedLinks: [
      { label: '4x4 Land Cruiser Jeep safaris', href: '/experiences/4x4-land-cruiser-jeep/' },
      { label: 'Safari itineraries', href: '/travel-guide/safari-itineraries/' },
    ],
  },
  {
    path: 'kenya-safaris/family',
    kind: 'safari',
    label: 'Family Safaris',
    title: 'Family Safaris in Kenya | Frenzy Adventures',
    description: 'Plan a Kenya family safari around your chosen route, travel dates, and accommodation; confirm child arrangements with our team.',
    primaryKeyword: 'family Kenya safari',
    secondaryKeywords: ['private safari tour', 'safari accommodation options', 'Nairobi departure and return'],
    introduction: 'The supplied guide mentions family travel and child-seat requests, but does not confirm current child policies for every package. Include traveler ages in your enquiry so we can check the details for your chosen itinerary.',
    sections: [{ heading: 'Confirm family arrangements before booking', text: 'Ask about suitable routes, accommodation, and any child-seat availability for your dates. We do not assume that every published safari is appropriate for every age group.' }],
    filters: { q: 'family safari' },
    showPackages: true,
    packageHeading: 'Packages mentioning family travel',
    relatedLinks: [
      { label: 'Kenya safari itineraries', href: '/travel-guide/safari-itineraries/' },
      { label: 'Contact Frenzy Adventures', href: '/#contact' },
    ],
  },
  {
    path: 'kenya-safaris/group',
    kind: 'safari',
    label: 'Short Group Safaris',
    title: 'Short Group Safaris in Kenya | Frenzy Adventures',
    description: 'Explore shorter Kenya safari options for groups and confirm the route, travel dates, and arrangements with our local team.',
    primaryKeyword: 'short group safaris in Kenya',
    secondaryKeywords: ['Kenya group safari', 'short Kenya safari', 'safari duration'],
    introduction: 'A short group safari needs a route that makes good use of limited time. Browse published trips of up to three days that mention group travel, then confirm current availability and arrangements with our team.',
    sections: [{ heading: 'Choose a short route that suits your group', text: 'Share your group size, dates, and preferred departure point. We can help check whether a listed short itinerary is suitable or discuss a tailor-made option.' }],
    filters: { q: 'group', durationMax: 3 },
    showPackages: true,
    packageHeading: 'Short packages mentioning group travel',
    relatedLinks: [
      { label: 'Private Kenya safaris', href: '/kenya-safaris/private/' },
      { label: 'Kenya safari costs and prices', href: '/travel-guide/kenya-safari-cost/' },
    ],
  },
  {
    path: 'kenya-safaris/wildlife',
    kind: 'safari',
    label: 'Wildlife Safaris',
    title: 'Kenya Wildlife Safaris | Frenzy Adventures',
    description: 'Explore Kenya wildlife safari packages featuring the Big Five, game viewing drives, and routes in the published catalogue.',
    primaryKeyword: 'Big Five wildlife safari',
    secondaryKeywords: ['Big Five', 'game viewing drives', 'Kenya safari packages'],
    introduction: 'The supplied guide highlights Kenya parks and reserves as homes for the Big Five. Browse published package routes and remember that wildlife sightings are never guaranteed.',
    sections: [{ heading: 'Explore wildlife safari routes', text: 'The brochure names the Big Five as elephant, lion, leopard, rhinoceros, and buffalo. Use each package itinerary to review its route and planned game viewing drives.' }],
    filters: { q: 'wildlife' },
    showPackages: true,
    packageHeading: 'Kenya wildlife safari packages',
    relatedLinks: [
      { label: 'Big Five safaris', href: '/experiences/big-five-safari/' },
      { label: 'Maasai Mara safari tours', href: '/destinations/maasai-mara/' },
    ],
  },
  {
    path: 'kenya-safaris/by-duration',
    kind: 'safari',
    label: 'Kenya Safaris by Duration',
    title: 'Kenya Safaris by Duration | Frenzy Adventures',
    description: 'Compare Kenya safari packages by trip length, from short wildlife breaks to longer multi-park journeys.',
    primaryKeyword: 'Kenya safaris by duration',
    secondaryKeywords: ['short Kenya safaris', 'multi-day Kenya safaris', 'Kenya safari itineraries'],
    introduction: 'The right trip length depends on where you want to go and how much time you want to spend travelling between parks. Explore the current safari listings by duration and check each itinerary for the day-by-day route.',
    sections: [
      { heading: 'Short safaris: 1–3 days', text: 'Short trips can work well for a focused park visit or a safari from the coast. Review transfer times alongside the game-drive schedule when comparing itineraries.' },
      { heading: 'Multi-day journeys: 4–7 days', text: 'With several days, you can compare routes that visit more than one park. Check the listed overnight stops and travel time between destinations.' },
      { heading: 'Extended journeys: 8 days or more', text: 'Longer trips can combine several regions or add time at the coast. Confirm the full route, accommodation, and inclusions for your dates before booking.' },
    ],
    showPackages: false,
    relatedLinks: [
      { label: 'Browse 1–3 day safaris', href: '/safaris/?durationMin=1&durationMax=3' },
      { label: 'Browse 4–7 day safaris', href: '/safaris/?durationMin=4&durationMax=7' },
      { label: 'Browse safaris of 8+ days', href: '/safaris/?durationMin=8' },
    ],
    detailSections: [
      { heading: 'Compare the itinerary, not only the number of days', paragraphs: ['Package durations do not tell the whole story. Check the start and end points, included transfers, time in each park, and whether the listed days include arrival or departure travel.', 'Published itineraries and availability can change. Ask us to confirm the route and current details for your travel dates.'] },
    ],
  },
  {
    path: 'kenya-safaris/starting-ending-points',
    kind: 'safari',
    label: 'Kenya Safaris by Starting or Ending Point',
    title: 'Kenya Safaris by Starting or Ending Point | Frenzy Adventures',
    description: 'Find Kenya safari packages that match your Nairobi or coast departure plans, and verify exact pickup and return arrangements.',
    primaryKeyword: 'Kenya safari starting and ending points',
    secondaryKeywords: ['Nairobi safari departure', 'Mombasa safari departure', 'Diani safari departure'],
    introduction: 'A safari may start or finish in Nairobi, Mombasa, Diani, or another point specified in its itinerary. Search the published listings by location, then confirm the exact pickup, drop-off, and transfer arrangements for your trip.',
    sections: [
      { heading: 'Starting from Nairobi', text: 'Browse packages mentioning Nairobi and check the itinerary for the pickup point, park route, and final drop-off.' },
      { heading: 'Starting from the coast', text: 'Some listed safaris depart from Mombasa or Diani. Confirm whether your accommodation is included in the pickup area and how the trip returns.' },
    ],
    showPackages: false,
    relatedLinks: [
      { label: 'Search safaris mentioning Nairobi', href: '/safaris/?q=Nairobi' },
      { label: 'Search safaris mentioning Mombasa', href: '/safaris/?q=Mombasa' },
      { label: 'Search safaris mentioning Diani', href: '/safaris/?q=Diani' },
      { label: 'Browse all Kenya safaris', href: '/safaris/' },
    ],
    detailSections: [
      { heading: 'Confirm both ends of your route', paragraphs: ['Search results may mention a location in a safari title, destination, or itinerary as well as a pickup point. Open the package details and ask us to confirm the actual start and end locations before you book.'] },
    ],
  },
  {
    path: 'kenya-safaris/lamu-island-extension',
    kind: 'safari',
    label: 'Lamu Island Safari Holiday Extensions',
    title: 'Lamu Island Holiday Extensions | Frenzy Adventures',
    description: 'Plan a Lamu Island stay alongside a Kenya safari and confirm the connecting travel and accommodation for your dates.',
    primaryKeyword: 'Lamu Island safari holiday extension',
    secondaryKeywords: ['Lamu Island holiday', 'Kenya safari and beach extension', 'Lamu travel planning'],
    introduction: 'Add time on the coast after a Kenya safari with a Lamu Island stay. Ask our team to confirm how the island extension can fit your safari dates, including current transport and accommodation options.',
    sections: [
      { heading: 'Plan the connection from safari to island', text: 'Travel connections and stay options depend on your dates and chosen safari route. We will help check the practical details before confirming an extension.' },
      { heading: 'Allow time to enjoy Lamu', text: 'Share how many nights you would like to spend on the island and whether you need the extension to connect with an international departure.' },
    ],
    showPackages: false,
    relatedLinks: [
      { label: 'Browse Kenya safari packages', href: '/safaris/' },
      { label: 'Ask about a Lamu extension', href: '/#contact' },
    ],
    detailSections: [
      { heading: 'Availability and inclusions', paragraphs: ['Lamu extension transport, accommodation, and activities are not currently listed as bookable packages in our safari catalogue. Contact us to confirm availability, pricing, and what is included for your travel dates.'] },
    ],
  },
  {
    path: 'kenya-safaris/diani-beach-extension',
    kind: 'safari',
    label: 'Diani Beach Safari Holiday Extensions',
    title: 'Diani Beach Safari Holiday Extensions | Frenzy Adventures',
    description: 'Explore safari and beach packages with time in Diani, and confirm the stay, transfers, and inclusions for your dates.',
    primaryKeyword: 'Diani Beach safari holiday extension',
    secondaryKeywords: ['Diani safari packages', 'Kenya safari and beach holiday', 'Diani Beach extension'],
    introduction: 'Combine wildlife viewing with time on the coast. Current listings include safari and beach stays connected with Diani; compare the published route and ask us to verify accommodation, transfers, and availability.',
    sections: [
      { heading: 'Combine a safari with a Diani stay', text: 'Some listed packages pair a Diani beach stay with time in Kenya’s parks. Review the itinerary to see how many nights are allocated to the coast and where the safari begins and ends.' },
      { heading: 'Check the details for your dates', text: 'Accommodation, transfer arrangements, and package inclusions can vary. Confirm the current details with our team before making travel plans.' },
    ],
    filters: { destination: 'Diani' },
    showPackages: true,
    packageHeading: 'Current safari and beach packages mentioning Diani',
    relatedLinks: [
      { label: 'Browse all Kenya safari packages', href: '/safaris/' },
      { label: 'Ask about a Diani extension', href: '/#contact' },
    ],
  },
]

export const destinationLandingPages: SeoLandingPage[] = [
  {
    path: 'destinations/tsavo-east',
    kind: 'destination',
    label: 'Tsavo East National Park',
    title: 'Tsavo East Safari Tours | Frenzy Adventures',
    description: 'Discover Tsavo East National Park’s arid plains, baobab trees, rivers, and wildlife, then explore current safari packages.',
    primaryKeyword: 'Tsavo East National Park safari',
    secondaryKeywords: ['Tsavo East safari tours', '4x4 Land Cruiser Jeep', 'Kenya wildlife safari'],
    introduction: 'Explore Kenya’s largest national park, where arid plains, baobab trees, river landscapes, and remarkable wildlife shape an expansive safari destination.',
    sections: [{ heading: 'Tsavo East safari routes', text: 'Frenzy Adventures’ published packages include Tsavo East routes, including trips that combine the park with Ngutuni Sanctuary or other southern Kenya parks. Open each itinerary to check its current details.' }],
    filters: { q: 'Tsavo East' },
    showPackages: true,
    relatedLinks: [
      { label: 'Tsavo West National Park', href: '/destinations/tsavo-west/' },
      { label: 'Kenya safari packages', href: '/safaris/' },
    ],
  },
  {
    path: 'destinations/tsavo-west',
    kind: 'destination',
    label: 'Tsavo West National Park',
    title: 'Tsavo West Safari Tours | Frenzy Adventures',
    description: 'Compare current safari itineraries that include Tsavo West National Park with Tsavo East or Amboseli.',
    primaryKeyword: 'Tsavo West National Park safari',
    secondaryKeywords: ['Tsavo West safari tours', 'Tsavo East and Tsavo West safari', 'Kenya safari itinerary'],
    introduction: 'The supplied guide features Tsavo West in multi-park itineraries. Browse current packages to see which routes combine Tsavo West with Tsavo East or Amboseli.',
    sections: [{ heading: 'Compare Tsavo West itineraries', text: 'Package descriptions and routes vary. Review the published itinerary and confirm the current park visits and inclusions with Frenzy Adventures.' }],
    filters: { q: 'Tsavo West' },
    showPackages: true,
    relatedLinks: [
      { label: 'Tsavo East National Park', href: '/destinations/tsavo-east/' },
      { label: 'Amboseli safari tours', href: '/destinations/amboseli/' },
    ],
  },
  {
    path: 'destinations/samburu',
    kind: 'destination',
    label: 'Samburu National Reserve',
    title: 'Samburu Safari Tours | Frenzy Adventures',
    description: 'Explore Samburu National Reserve’s quiet wildlife viewing, semi-desert scenery, and distinctive Samburu cultural heritage.',
    primaryKeyword: 'Samburu National Reserve safari',
    secondaryKeywords: ['Samburu safari tours', 'Nairobi departure and return', 'Kenya safari itinerary'],
    introduction: 'Set in northern Kenya near Mount Kenya, Samburu National Reserve offers a tranquil retreat among riverine thickets, rugged terrain, and semi-desert landscapes.',
    sections: [],
    filters: { q: 'Samburu' },
    showPackages: true,
    relatedLinks: [
      { label: 'Mount Kenya tours and safaris', href: '/destinations/mount-kenya/' },
      { label: 'Kenya safari itineraries', href: '/travel-guide/safari-itineraries/' },
    ],
  },
  {
    path: 'destinations/lake-nakuru',
    kind: 'destination',
    label: 'Lake Nakuru National Park',
    title: 'Lake Nakuru Safari Tours | Frenzy Adventures',
    description: 'Explore Lake Nakuru safari itineraries mentioning its escarpments, acacia woodlands, and wildlife.',
    primaryKeyword: 'Lake Nakuru National Park safari',
    secondaryKeywords: ['Lake Nakuru safari tours', 'bird watching safari', 'Kenya safari itinerary'],
    introduction: 'The source guide describes Lake Nakuru National Park between escarpments and acacia woodlands, with birdlife and wildlife among its highlights. Browse current package routes that mention the park.',
    sections: [{ heading: 'Lake Nakuru safari packages', text: 'Some published itineraries combine Lake Nakuru with Lake Naivasha, Lake Bogoria, or the Maasai Mara. Check each package page for the route currently listed.' }],
    filters: { q: 'Lake Nakuru' },
    showPackages: true,
    relatedLinks: [
      { label: 'Lake Naivasha safaris', href: '/destinations/lake-naivasha/' },
      { label: 'Lake Bogoria tours', href: '/destinations/lake-bogoria/' },
    ],
  },
  {
    path: 'destinations/lake-naivasha',
    kind: 'destination',
    label: 'Lake Naivasha',
    title: 'Lake Naivasha Safari Tours | Frenzy Adventures',
    description: 'Discover Lake Naivasha’s freshwater, abundant birdlife, lakeside wildlife, and gardens at Elsamere.',
    primaryKeyword: 'Lake Naivasha safari',
    secondaryKeywords: ['boat safari', 'guided walking safari', 'Lake Naivasha itinerary'],
    introduction: 'About an hour and a half north of Nairobi, Lake Naivasha is a tranquil freshwater lake known for its yellow-barked acacias, birdlife, and diverse wildlife.',
    sections: [],
    filters: { q: 'Lake Naivasha' },
    showPackages: true,
    relatedLinks: [
      { label: 'Lake Nakuru National Park', href: '/destinations/lake-nakuru/' },
      { label: 'Boat safaris', href: '/experiences/boat-safaris/' },
      { label: 'Guided walking safaris', href: '/experiences/guided-walking-safaris/' },
    ],
  },
  {
    path: 'destinations/hells-gate',
    kind: 'destination',
    label: "Hell's Gate National Park",
    title: "Hell's Gate Safari Tours | Frenzy Adventures",
    description: "Explore source-documented bicycle and walking activities near Hell's Gate and check current safari availability.",
    primaryKeyword: "Hell's Gate National Park safari",
    secondaryKeywords: ['bicycle safari', 'guided walking safari', 'Lake Naivasha safari'],
    introduction: "The supplied multi-lake itinerary mentions an optional bicycle safari to Hell's Gate. Check the current catalogue and ask us to confirm whether this activity can be arranged.",
    sections: [{ heading: "Check Hell's Gate activity details", text: 'The brochure refers to bicycle and walking activities in the Lake Naivasha and Hell’s Gate area. Confirm current access, activity arrangements, and availability with the team before travel.' }],
    filters: { q: "Hell's Gate" },
    showPackages: true,
    relatedLinks: [
      { label: 'Lake Naivasha safaris', href: '/destinations/lake-naivasha/' },
      { label: 'Bicycle safaris', href: '/experiences/bicycle-safaris/' },
    ],
  },
  {
    path: 'destinations/mount-kenya',
    kind: 'destination',
    label: 'Mount Kenya',
    title: 'Mount Kenya Tours & Safaris | Frenzy Adventures',
    description: 'Explore Kenya safari itineraries that mention Mount Kenya and check current routes with Frenzy Adventures.',
    primaryKeyword: 'Mount Kenya safari',
    secondaryKeywords: ['Mount Kenya National Park', 'Samburu National Reserve', 'Kenya safari itinerary'],
    introduction: 'The supplied guide covers Mount Kenya National Park and routes through the surrounding region. Browse the current catalogue to see which itineraries mention Mount Kenya.',
    sections: [{ heading: 'Mount Kenya routes and nearby parks', text: 'Some source itineraries combine Mount Kenya region destinations with Samburu or Ol Pejeta. Package details show the currently published route; ask the team to confirm your preferred stops.' }],
    filters: { q: 'Mount Kenya' },
    showPackages: true,
    relatedLinks: [
      { label: 'Samburu National Reserve', href: '/destinations/samburu/' },
      { label: 'Ol Pejeta Conservancy', href: '/destinations/ol-pejeta/' },
    ],
  },
  {
    path: 'destinations/aberdare',
    kind: 'destination',
    label: 'Aberdare National Park',
    title: 'Aberdare Safari Tours | Frenzy Adventures',
    description: 'Browse Kenya safari routes that mention Aberdare National Park and confirm current park visits with our team.',
    primaryKeyword: 'Aberdare National Park safari',
    secondaryKeywords: ['Aberdare safari tours', 'Nairobi departure and return', 'Kenya safari itinerary'],
    introduction: 'The source document includes Aberdare in multi-park safari itineraries. Check the current packages to see which routes are available and where they travel.',
    sections: [{ heading: 'Aberdare in a multi-park itinerary', text: 'The brochure places Aberdare alongside destinations including Samburu and Ol Pejeta. Confirm current route details and accommodation directly with Frenzy Adventures.' }],
    filters: { q: 'Aberdare' },
    showPackages: true,
    relatedLinks: [
      { label: 'Samburu National Reserve', href: '/destinations/samburu/' },
      { label: 'Ol Pejeta Conservancy', href: '/destinations/ol-pejeta/' },
    ],
  },
  {
    path: 'destinations/lake-bogoria',
    kind: 'destination',
    label: 'Lake Bogoria',
    title: 'Lake Bogoria Tours & Safaris | Frenzy Adventures',
    description: 'Discover Lake Bogoria’s geysers, hot springs, and flamingos, then explore nearby Lake Baringo’s rugged terrain and birdlife.',
    primaryKeyword: 'Lake Bogoria safari',
    secondaryKeywords: ['Lake Bogoria tours', 'Lake Nakuru and Lake Naivasha safari', 'multi-lakes safari'],
    introduction: 'Lake Bogoria’s alkaline waters, geysers, hot springs, and flamingos make a striking contrast to nearby Lake Baringo’s rocky shores and rich birdlife.',
    sections: [],
    filters: { q: 'Lake Bogoria' },
    showPackages: true,
    relatedLinks: [
      { label: 'Lake Nakuru National Park', href: '/destinations/lake-nakuru/' },
      { label: 'Lake Naivasha safaris', href: '/destinations/lake-naivasha/' },
    ],
  },
  {
    path: 'destinations/nairobi-national-park',
    kind: 'destination',
    label: 'Nairobi National Park',
    title: 'Nairobi National Park Safaris | Frenzy Adventures',
    description: 'Discover Nairobi National Park, a 45-square-mile wildlife sanctuary within Kenya’s capital, known for its open plains, rhinos, and rare urban setting.',
    primaryKeyword: 'Nairobi National Park safari',
    secondaryKeywords: ['Nairobi safari', 'Nairobi departure and return', 'Kenya wildlife safari'],
    introduction: 'Nairobi National Park brings wildlife, open plains, and river corridors into the heart of Kenya’s capital. This compact park offers a distinctive contrast between city life and the natural landscape.',
    sections: [{ heading: 'Plan a park visit', text: 'A safari that departs from Nairobi does not necessarily visit Nairobi National Park. Check the route in each package and confirm current access and fees before travelling.' }],
    filters: { q: 'Nairobi National Park' },
    showPackages: true,
    externalLink: {
      label: 'Read the Nairobi National Park guide',
      href: 'https://www.frenzyadventures.com/destination/nairobi-national-park/',
    },
    relatedLinks: [
      { label: 'All Kenya safari packages', href: '/safaris/' },
      { label: 'Nairobi departure safaris', href: '/safaris/?q=Nairobi' },
    ],
  },
  {
    path: 'destinations/meru',
    kind: 'destination',
    label: 'Meru National Park',
    title: 'Meru National Park Safaris | Frenzy Adventures',
    description: 'Explore Meru National Park as described in the source guide and check whether current safari routes include the park.',
    primaryKeyword: 'Meru National Park safari',
    secondaryKeywords: ['Meru safari tours', 'Kenya wildlife safari', 'Kenya safari itinerary'],
    introduction: 'The supplied guide describes Meru National Park as a wildlife and conservation destination east of Meru town. Browse the current catalogue and contact the team to check available routes.',
    sections: [{ heading: 'Ask about Meru National Park', text: 'The current safari records may not include a Meru itinerary. We will not substitute another park’s trip; ask us whether a route can be arranged for your dates.' }],
    filters: { q: 'Meru National Park' },
    showPackages: true,
    relatedLinks: [
      { label: 'Mount Kenya tours and safaris', href: '/destinations/mount-kenya/' },
      { label: 'Kenya safari packages', href: '/safaris/' },
    ],
  },
  {
    path: 'destinations/maasai-mara-conservancies',
    kind: 'destination',
    label: 'Maasai Mara Conservancies',
    title: 'Maasai Mara Conservancy Safaris | Frenzy Adventures',
    description: 'Explore conservancies named in the supplied Mara accommodation guide and confirm current access and itinerary details.',
    primaryKeyword: 'Maasai Mara conservancy safari',
    secondaryKeywords: ['Mara North Conservancy', 'Mara Triangle Conservancy', 'Lemek Conservancy'],
    introduction: 'The source document names Mara North, Lemek, and Mara Triangle conservancies in connection with Mara accommodation. These references may be dated, so confirm the specific property and game-drive access for your trip.',
    sections: [{ heading: 'Confirm the conservancy and game-drive area', text: 'Accommodation location and game-drive access can differ. The brochure itself notes that one named camp uses game drives in the main reserve rather than its nearby conservancy; verify current arrangements before booking.' }],
    filters: { q: 'conservancy' },
    showPackages: true,
    relatedLinks: [
      { label: 'Maasai Mara National Reserve', href: '/destinations/maasai-mara/' },
      { label: 'Kenya safari accommodation guide', href: '/travel-guide/accommodation-guide/' },
    ],
  },
]

export const experienceLandingPages: SeoLandingPage[] = [
  {
    path: 'experiences/big-five-safari',
    kind: 'experience',
    label: 'Big Five Safaris',
    title: 'Big Five Safari Packages in Kenya | Frenzy Adventures',
    description: 'Browse Kenya safari packages mentioning the Big Five and review the published route before you enquire.',
    primaryKeyword: 'Big Five safari',
    secondaryKeywords: ['Big Five wildlife safari', 'Kenya safari packages', 'game viewing drives'],
    introduction: 'The supplied guide names elephant, lion, leopard, rhinoceros, and buffalo as the Big Five. Explore current package itineraries; wildlife sightings are never guaranteed.',
    sections: [{ heading: 'Big Five safari packages', text: 'Use each package itinerary to review its destinations and game viewing drives. Ask Frenzy Adventures to confirm current route details for your travel dates.' }],
    filters: { q: 'Big Five' },
    showPackages: true,
    relatedLinks: [
      { label: 'Maasai Mara safari tours', href: '/destinations/maasai-mara/' },
      { label: 'Kenya wildlife safaris', href: '/kenya-safaris/wildlife/' },
    ],
  },
  {
    path: 'experiences/wildebeest-migration',
    kind: 'experience',
    label: 'Great Wildebeest Migration',
    title: 'Great Wildebeest Migration Safaris | Frenzy Adventures',
    description: 'Find Kenya safari packages that mention wildebeest migration and confirm current seasonal guidance before booking.',
    primaryKeyword: 'Great Wildebeest Migration safari',
    secondaryKeywords: ['Great Migration', 'Maasai Mara safari', 'Kenya wildlife safari'],
    introduction: 'The source guide describes wildebeest migration in the Maasai Mara. It also contains historical seasonal dates, which are not repeated here; check current advice for your travel dates.',
    sections: [{ heading: 'Ask about current migration conditions', text: 'Migration timing and wildlife movement vary. Review packages that mention wildebeest and contact the team for current guidance without assuming a sighting or arrival date.' }],
    filters: { q: 'wildebeest' },
    showPackages: true,
    relatedLinks: [
      { label: 'Maasai Mara National Reserve', href: '/destinations/maasai-mara/' },
      { label: 'Best time to visit Kenya', href: '/travel-guide/best-time-to-visit-kenya/' },
    ],
  },
  {
    path: 'experiences/4x4-land-cruiser-jeep',
    kind: 'experience',
    label: '4x4 Land Cruiser Jeep Safaris',
    title: '4x4 Land Cruiser Jeep Safaris | Frenzy Adventures',
    description: 'Explore Kenya safari packages mentioning a 4x4 Land Cruiser Jeep and confirm the vehicle for your trip.',
    primaryKeyword: '4x4 Land Cruiser Jeep safari',
    secondaryKeywords: ['private safari tour', 'game viewing drives', 'Nairobi departure and return'],
    introduction: 'The supplied guide describes a customized 4x4 Land Cruiser Jeep with a pop-up roof. Vehicle and equipment details can vary by package; confirm what is included for your chosen itinerary.',
    sections: [{ heading: 'Confirm the safari vehicle', text: 'Search current safari listings for Land Cruiser details and contact Frenzy Adventures to confirm the vehicle, departure point, and inclusions for your dates.' }],
    filters: { q: 'Land Cruiser' },
    showPackages: true,
    relatedLinks: [
      { label: 'Private Kenya safaris', href: '/kenya-safaris/private/' },
      { label: 'Safari itineraries', href: '/travel-guide/safari-itineraries/' },
    ],
  },
  {
    path: 'experiences/hot-air-balloon-safaris',
    kind: 'experience',
    label: 'Hot Air Balloon Safaris',
    title: 'Hot Air Balloon Safaris in Kenya | Frenzy Adventures',
    description: 'Check Kenya safari itineraries for hot-air balloon experiences and confirm current availability before booking.',
    primaryKeyword: 'hot air balloon safari',
    secondaryKeywords: ['Maasai Mara balloon ride', 'Maasai Mara safari', 'Kenya safari experiences'],
    introduction: 'The supplied Mara itinerary describes a hot-air balloon ride as an optional activity. Availability, operating details, and prices must be confirmed for current travel dates.',
    sections: [{ heading: 'Ask about a balloon ride', text: 'Browse Mara packages and ask Frenzy Adventures whether a balloon experience can be arranged for your chosen itinerary. No historical brochure rate is presented as current.' }],
    filters: { q: 'balloon' },
    showPackages: true,
    relatedLinks: [
      { label: 'Maasai Mara safari tours', href: '/destinations/maasai-mara/' },
      { label: 'Great Wildebeest Migration', href: '/experiences/wildebeest-migration/' },
    ],
  },
  {
    path: 'experiences/wildlife-photography',
    kind: 'experience',
    label: 'Wildlife Photography Safaris',
    title: 'Wildlife Photography Safaris in Kenya | Frenzy Adventures',
    description: 'Browse safari itineraries mentioning photography and discuss destinations and viewing plans with Frenzy Adventures.',
    primaryKeyword: 'wildlife photography safari',
    secondaryKeywords: ['Kenya wildlife photography', '4x4 Land Cruiser Jeep', 'game viewing drives'],
    introduction: 'The supplied guide refers to observing and photographing wildlife during safari drives. The current catalogue does not label specialist photography tours, so confirm whether a package suits your needs.',
    sections: [{ heading: 'Plan a photography-focused safari', text: 'Tell the team what you hope to photograph, your dates, and preferred destinations. They can check the currently published route and vehicle arrangements.' }],
    filters: { q: 'photograph' },
    showPackages: true,
    relatedLinks: [
      { label: 'Big Five safaris', href: '/experiences/big-five-safari/' },
      { label: '4x4 Land Cruiser Jeep safaris', href: '/experiences/4x4-land-cruiser-jeep/' },
    ],
  },
  {
    path: 'experiences/bird-watching',
    kind: 'experience',
    label: 'Bird Watching Safaris',
    title: 'Bird Watching Safaris in Kenya | Frenzy Adventures',
    description: 'Find Kenya safari itineraries mentioning birdlife and ask about bird-watching options for your dates.',
    primaryKeyword: 'bird watching safari',
    secondaryKeywords: ['Kenya birdlife', 'Lake Naivasha safari', 'Lake Nakuru National Park'],
    introduction: 'The supplied guide describes birdlife around several parks and lakes. The catalogue does not classify specialist birding tours; review matching routes and ask us to confirm activities.',
    sections: [{ heading: 'Check bird-watching options by route', text: 'Tell us which locations and dates you prefer. We can confirm which current packages mention birdlife and whether a specialist activity is available.' }],
    filters: { q: 'bird' },
    showPackages: true,
    relatedLinks: [
      { label: 'Lake Naivasha safaris', href: '/destinations/lake-naivasha/' },
      { label: 'Lake Nakuru safari tours', href: '/destinations/lake-nakuru/' },
    ],
  },
  {
    path: 'experiences/guided-walking-safaris',
    kind: 'experience',
    label: 'Guided Walking Safaris',
    title: 'Guided Walking Safaris in Kenya | Frenzy Adventures',
    description: 'Explore itineraries mentioning guided walking safaris and confirm the activity and location before travel.',
    primaryKeyword: 'guided walking safari',
    secondaryKeywords: ['Crescent Island walking safari', 'Lake Naivasha safari', 'Kenya safari experiences'],
    introduction: 'The source guide describes a guided walk on Crescent Island near Lake Naivasha. Walking activities depend on location and itinerary; confirm current availability and arrangements with the team.',
    sections: [{ heading: 'Walking safari locations', text: 'Check the package details for the named location and activity. The source material also mentions walking activities near Hell’s Gate; ask us to confirm current access and arrangements.' }],
    filters: { q: 'walking' },
    showPackages: true,
    relatedLinks: [
      { label: 'Lake Naivasha safaris', href: '/destinations/lake-naivasha/' },
      { label: 'Hell’s Gate National Park', href: '/destinations/hells-gate/' },
    ],
  },
  {
    path: 'experiences/boat-safaris',
    kind: 'experience',
    label: 'Boat Safaris',
    title: 'Boat Safaris in Kenya | Frenzy Adventures',
    description: 'Find safari itineraries mentioning boat trips and confirm current routes and activities before booking.',
    primaryKeyword: 'boat safari',
    secondaryKeywords: ['Lake Naivasha boat safari', 'Lake Baringo boat safari', 'Kenya safari itinerary'],
    introduction: 'The supplied multi-lakes itinerary describes boat rides on Lake Baringo and sailing on Lake Naivasha. Check current package details to confirm where a boat activity is available.',
    sections: [{ heading: 'Check boat safari routes', text: 'Boat trips are activity-specific and may not be included in every itinerary. Ask the team to confirm the route, activity, and any current arrangements for your chosen package.' }],
    filters: { q: 'boat' },
    showPackages: true,
    relatedLinks: [
      { label: 'Lake Naivasha safaris', href: '/destinations/lake-naivasha/' },
      { label: 'Lake Bogoria tours', href: '/destinations/lake-bogoria/' },
    ],
  },
  {
    path: 'experiences/bicycle-safaris',
    kind: 'experience',
    label: 'Bicycle Safaris',
    title: 'Bicycle Safaris in Kenya | Frenzy Adventures',
    description: 'Explore safari material mentioning bicycle activities and confirm current routes, access, and availability.',
    primaryKeyword: 'bicycle safari',
    secondaryKeywords: ['Hell’s Gate bicycle safari', 'Lake Naivasha safari', 'Kenya safari experiences'],
    introduction: 'The source multi-lakes itinerary describes an optional bicycle safari near Hell’s Gate. This is not a guarantee of current availability; confirm the route and activity before booking.',
    sections: [{ heading: 'Ask about bicycle safari options', text: 'The source material places cycling within a multi-lake route. Contact Frenzy Adventures to verify whether a bicycle activity can be arranged for your dates.' }],
    filters: { q: 'bicycle' },
    showPackages: true,
    relatedLinks: [
      { label: 'Hell’s Gate National Park', href: '/destinations/hells-gate/' },
      { label: 'Lake Naivasha safaris', href: '/destinations/lake-naivasha/' },
    ],
  },
  {
    path: 'experiences/cultural-experiences',
    kind: 'experience',
    label: 'Maasai Cultural Experiences',
    title: 'Maasai Cultural Experiences | Frenzy Adventures',
    description: 'Explore safari listings mentioning Maasai village visits and confirm current cultural activities with our team.',
    primaryKeyword: 'Maasai cultural safari experience',
    secondaryKeywords: ['Maasai village visit', 'Maasai Mara safari', 'private safari tour'],
    introduction: 'The source guide mentions an optional Maasai village visit. Check whether a cultural activity is currently available for the package you choose; the brochure’s fee is historical and is not shown.',
    sections: [{ heading: 'Confirm cultural visit arrangements', text: 'Ask about the specific community visit, timing, and current arrangements before booking. We do not assume that an activity is included in every safari.' }],
    filters: { q: 'village' },
    showPackages: true,
    relatedLinks: [
      { label: 'Maasai Mara National Reserve', href: '/destinations/maasai-mara/' },
      { label: 'Family safari experiences', href: '/kenya-safaris/family/' },
    ],
  },
  {
    path: 'experiences/nature-and-hiking',
    kind: 'experience',
    label: 'Nature and Hiking Experiences',
    title: 'Nature & Hiking Experiences in Kenya | Frenzy Adventures',
    description: 'Browse safari itineraries mentioning nature walks or hiking and confirm current activity arrangements.',
    primaryKeyword: 'Kenya safari hiking experiences',
    secondaryKeywords: ['guided walking safari', 'Lake Naivasha safari', 'Kenya safari itinerary'],
    introduction: 'The source guide describes hiking and guided walks in its multi-lake routes. Browse current package details and confirm activity locations and availability before travel.',
    sections: [{ heading: 'Confirm walking and hiking activities', text: 'The brochure’s activities are itinerary-specific. Ask the team to verify route details and current arrangements for the package you are considering.' }],
    filters: { q: 'hiking' },
    showPackages: true,
    relatedLinks: [
      { label: 'Guided walking safaris', href: '/experiences/guided-walking-safaris/' },
      { label: 'Lake Naivasha safaris', href: '/destinations/lake-naivasha/' },
    ],
  },
  {
    path: 'experiences/beach-and-safari',
    kind: 'experience',
    label: 'Beach and Safari Holidays',
    title: 'Kenya Beach & Safari Holidays | Frenzy Adventures',
    description: 'Browse Kenya packages that combine a safari with time at the coast and review the itinerary details currently listed.',
    primaryKeyword: 'Kenya beach and safari holiday',
    secondaryKeywords: ['Diani Beach safari', 'Mombasa safari', 'Kenya safari packages'],
    introduction: 'The current catalogue includes safari, beach, and combined safari-and-beach packages. Open each listing to check the route and details currently available.',
    sections: [{ heading: 'Combine coast and safari', text: 'The supplied guide features departures from the coast as well as itineraries that combine parks. Confirm the current dates, departure point, and package inclusions with the team.' }],
    filters: { q: 'beach' },
    showPackages: true,
    relatedLinks: [
      { label: 'Diani departure safari packages', href: '/safaris/?q=Diani' },
      { label: 'All Kenya safari packages', href: '/safaris/' },
    ],
  },
]

export const travelGuidePages: SeoLandingPage[] = [
  {
    path: 'travel-guide',
    kind: 'guide',
    label: 'Kenya Safari Travel Guide',
    title: 'Kenya Safari Travel Guide | Frenzy Adventures',
    description: 'Plan a Kenya safari with guide pages on destinations, itineraries, accommodation, costs, and park fees.',
    primaryKeyword: 'Kenya safari travel guide',
    secondaryKeywords: ['Kenya safari itinerary', 'safari accommodation options', 'park fees'],
    introduction: 'The supplied Kenya Tours and Safaris guide covers park destinations, multi-day itineraries, accommodation categories, vehicle details, and activities. Use the pages below for current planning information.',
    sections: [
      { heading: 'Plan from the published safari details', text: 'Start with an itinerary, then confirm the current route, departure point, accommodation, inclusions, and costs with Frenzy Adventures.' },
      { heading: 'Verify dates, rates, and park fees', text: 'The source document contains historical prices and fee-adjustment notes. They are not reproduced here as current; check official park information and request a dated quote.' },
    ],
    showPackages: false,
    relatedLinks: [
      { label: 'Best time to visit Kenya', href: '/travel-guide/best-time-to-visit-kenya/' },
      { label: 'Kenya safari costs and prices', href: '/travel-guide/kenya-safari-cost/' },
      { label: 'Kenya safari itineraries', href: '/travel-guide/safari-itineraries/' },
      { label: 'Kenya safari accommodation', href: '/travel-guide/accommodation-guide/' },
      { label: 'Kenya national park fees', href: '/travel-guide/kenya-national-park-fees/' },
      { label: 'Kenya safari packing guide', href: '/travel-guide/safari-packing-list/' },
      { label: 'Frequently asked questions', href: '/travel-guide/frequently-asked-questions/' },
      { label: 'Kenya safari packages', href: '/safaris/' },
    ],
  },
  {
    path: 'travel-guide/best-time-to-visit-kenya',
    kind: 'guide',
    label: 'Best Time to Visit Kenya',
    title: 'Best Time to Visit Kenya for a Safari | Frenzy Adventures',
    description: 'Plan a Kenya safari around your destinations and travel dates, then confirm current seasonal guidance with the local team.',
    primaryKeyword: 'best time to visit Kenya',
    secondaryKeywords: ['Great Migration', 'Kenya safari seasons', 'Maasai Mara safari'],
    introduction: 'The source guide discusses the Great Migration and seasonal travel, but its dates are historical. Ask for current conditions for your chosen destination and travel dates.',
    sections: [
      { heading: 'Choose destinations and dates', text: 'Compare current itineraries for the parks you want to visit, then confirm seasonal conditions with Frenzy Adventures.' },
      { heading: 'Do not rely on historical migration dates', text: 'The supplied brochure includes dated seasonal notes. Wildlife movement changes, so confirm current guidance without treating any sighting or timing as guaranteed.' },
    ],
    filters: { q: 'Maasai Mara' },
    showPackages: true,
    packageHeading: 'Maasai Mara safari packages',
    relatedLinks: [
      { label: 'Great Wildebeest Migration safaris', href: '/experiences/wildebeest-migration/' },
      { label: 'Maasai Mara National Reserve', href: '/destinations/maasai-mara/' },
    ],
  },
  {
    path: 'travel-guide/kenya-safari-cost',
    kind: 'guide',
    label: 'Kenya Safari Costs and Prices',
    title: 'Kenya Safari Costs and Prices | Frenzy Adventures',
    description: 'Learn which trip details affect Kenya safari costs and request a current, dated quote from Frenzy Adventures.',
    primaryKeyword: 'Kenya safari costs and prices',
    secondaryKeywords: ['safari prices by season', 'number of travelers', 'safari accommodation options'],
    introduction: 'The supplied document lists rates by season, traveler numbers, and lodge or camp category, with explicit 2024 notes. Those historical figures are not published as current prices; request a quote for your dates.',
    sections: [
      { heading: 'What affects a safari quote?', text: 'The source brochure groups rates by season, number of travelers, and accommodation category. Ask us which of these options are available for the itinerary you want.' },
      { heading: 'Request current prices', text: 'Historical brochure rates and park-fee adjustments are not current quotations. Contact Frenzy Adventures for a dated quote and confirmation of what is included.' },
    ],
    showPackages: false,
    relatedLinks: [
      { label: 'Affordable Kenya safaris', href: '/kenya-safaris/budget/' },
      { label: 'Kenya safari packages', href: '/safaris/' },
    ],
  },
  {
    path: 'travel-guide/safari-itineraries',
    kind: 'guide',
    label: 'Safari Itineraries',
    title: 'Kenya Safari Itineraries | Frenzy Adventures',
    description: 'Compare Kenya safari itineraries by destination and duration, then review the route details recorded for each package.',
    primaryKeyword: 'Kenya safari itineraries',
    secondaryKeywords: ['3-day safari itinerary', 'multi-day safari', 'Nairobi departure and return'],
    introduction: 'The supplied guide contains day-by-day routes from Nairobi and the coast. Browse currently listed packages; itinerary details are shown only where present in the catalogue.',
    sections: [
      { heading: 'Choose a route and duration', text: 'Start with the destinations you want to visit and the time you have available, then compare the listed itineraries.' },
      { heading: 'Review the package details', text: 'Open a safari page to see the itinerary, accommodation information, inclusions, and pricing details currently recorded for that package.' },
    ],
    showPackages: true,
    packageHeading: 'Browse Kenya safari itineraries',
    relatedLinks: [
      { label: 'Short safaris', href: '/safaris/?durationMin=1&durationMax=3' },
      { label: 'Multi-day safaris', href: '/safaris/?durationMin=4' },
      { label: 'Current six-day southern Kenya safari', href: '/safaris/6-days-ngutuni-sanctuary-taita-salt-lick-amboseli-tsavo-west-tsavo-east/' },
      { label: 'Current nine-day Diani safari and beach stay', href: '/safaris/swahili-beach-resort/' },
      { label: 'Current ten-day Kenya safari', href: '/safaris/adventure-art-architecture-and-mediterranean/' },
    ],
  },
  {
    path: 'travel-guide/kenya-travel-tips',
    kind: 'guide',
    label: 'Kenya Travel Tips',
    title: 'Kenya Travel Tips for Safari Visitors | Frenzy Adventures',
    description: 'Prepare for a Kenya safari with practical planning tips and confirm current travel requirements before departure.',
    primaryKeyword: 'Kenya safari travel tips',
    secondaryKeywords: ['Nairobi departure and return', 'safari itinerary', 'park fees'],
    introduction: 'The source guide describes departures from Nairobi and the coast, with pickup details that vary by itinerary. Confirm your pickup point, travel requirements, and package details before departure.',
    sections: [
      { heading: 'Check current travel requirements', text: 'Requirements can change. Consult official government travel information and confirm any trip-specific questions before you travel.' },
      { heading: 'Keep your itinerary details handy', text: 'Save your confirmed booking information and the contact details provided by your travel team.' },
    ],
    showPackages: false,
    relatedLinks: [
      { label: 'Kenya safari packing guide', href: '/travel-guide/safari-packing-list/' },
      { label: 'Kenya safari itineraries', href: '/travel-guide/safari-itineraries/' },
      { label: 'Kenya safari FAQs', href: '/travel-guide/frequently-asked-questions/' },
    ],
  },
  {
    path: 'travel-guide/safari-packing-list',
    kind: 'guide',
    label: 'Safari Packing List',
    title: 'Kenya Safari Packing List | Frenzy Adventures',
    description: 'Prepare for your Kenya safari and confirm vehicle-specific luggage requirements and request items before departure.',
    primaryKeyword: 'Kenya safari packing guide',
    secondaryKeywords: ['4x4 Land Cruiser Jeep', 'guide books', 'baby seats available on request'],
    introduction: 'The supplied brochure notes guide books and baby seats as request items. Confirm whether these are available for your current package and check luggage requirements with the team.',
    sections: [
      { heading: 'Check request items before travel', text: 'Ask whether guide books, child seats, or other requested equipment can be provided for your selected trip; do not assume availability from older brochure material.' },
      { heading: 'Confirm luggage requirements', text: 'Vehicle and transfer arrangements vary by package. Check the luggage allowance and any equipment needs with Frenzy Adventures before packing.' },
    ],
    showPackages: false,
    relatedLinks: [
      { label: '4x4 Land Cruiser Jeep details', href: '/experiences/4x4-land-cruiser-jeep/' },
      { label: 'Safari accommodation guide', href: '/travel-guide/accommodation-guide/' },
      { label: 'Kenya safari FAQs', href: '/travel-guide/frequently-asked-questions/' },
    ],
  },
  {
    path: 'travel-guide/accommodation-guide',
    kind: 'guide',
    label: 'Accommodation Guide',
    title: 'Kenya Safari Accommodation Guide | Frenzy Adventures',
    description: 'Review accommodation categories mentioned in the supplied safari guide and confirm current properties for your itinerary.',
    primaryKeyword: 'Kenya safari accommodation',
    secondaryKeywords: ['safari lodges and tented camps', 'economy accommodation', 'luxury safari'],
    introduction: 'The supplied guide groups accommodation into economy, comfort, luxury, and superior-luxury categories and names individual lodges and camps. These references may be dated; confirm current properties and availability for your package.',
    sections: [
      { heading: 'Check the current package listing', text: 'Review the accommodation information shown on the selected safari page. Do not assume a property, room type, or category that is not listed there.' },
      { heading: 'Confirm the lodge or tented camp', text: 'Share your dates and accommodation preferences so the team can verify which current options are available.' },
    ],
    showPackages: false,
    relatedLinks: [
      { label: 'Kenya safari costs and prices', href: '/travel-guide/kenya-safari-cost/' },
      { label: 'Luxury Kenya safaris', href: '/kenya-safaris/luxury/' },
      { label: 'Kenya safari itineraries', href: '/travel-guide/safari-itineraries/' },
    ],
  },
  {
    path: 'travel-guide/kenya-national-park-fees',
    kind: 'guide',
    label: 'Kenya National Park Fees',
    title: 'Kenya National Park Fees | Visitor Planning Guide',
    description: 'Check official Kenya Wildlife Service updates for current park fees and confirm inclusions in your safari itinerary.',
    primaryKeyword: 'Kenya national park fees',
    secondaryKeywords: ['park entrance fees', 'safari package inclusions', 'Kenya safari costs'],
    introduction: 'The source document warns that government park fees may be adjusted. It contains historical fee references, not current prices; check Kenya Wildlife Service and confirm package inclusions.',
    sections: [
      { heading: 'Check official fee information', text: 'Use the Kenya Wildlife Service website for current park fee information before your trip.' },
      { heading: 'Confirm package inclusions', text: 'Included fees vary by package. Review the current itinerary and ask the team if an item is not clearly listed.' },
    ],
    showPackages: false,
    externalLink: { label: 'Visit Kenya Wildlife Service', href: 'https://www.kws.go.ke/' },
    relatedLinks: [
      { label: 'Kenya safari costs and prices', href: '/travel-guide/kenya-safari-cost/' },
      { label: 'Kenya safari itineraries', href: '/travel-guide/safari-itineraries/' },
    ],
  },
  {
    path: 'travel-guide/frequently-asked-questions',
    kind: 'guide',
    label: 'Frequently Asked Questions',
    title: 'Kenya Safari FAQs | Frenzy Adventures',
    description: 'Answers to common questions about Kenya safari packages, itineraries, departure points, costs, and park fees.',
    primaryKeyword: 'Kenya safari frequently asked questions',
    secondaryKeywords: ['Kenya safari packages', 'Nairobi departure and return', 'safari accommodation options'],
    introduction: 'Use the current package listings for route details, then ask Frenzy Adventures to confirm availability, pickup point, accommodation, prices, and park-fee inclusions.',
    sections: [
      { heading: 'Where can I get current safari prices?', text: 'Ask for a dated quote. Historical brochure rates are not presented as current prices.' },
      { heading: 'Where do safaris depart from?', text: 'The current safari records include departures from Nairobi and Mombasa & Diani. Check the specific package for its starting point.' },
      { heading: 'Where are day-by-day details listed?', text: 'Open a safari package. Itinerary and accommodation details appear there when they are available for that trip.' },
      { heading: 'Are park fees included?', text: 'Inclusions vary by package. Review the current itinerary and confirm any park entrance fees that are not clearly listed.' },
    ],
    showPackages: false,
    relatedLinks: [
      { label: 'Kenya safari packages', href: '/safaris/' },
      { label: 'Kenya safari travel guide', href: '/travel-guide/' },
    ],
  },
]

export const lakeBogoriaSafariGuide = {
  routes: [
    {
      title: '3-Day Multi-Lake Safari',
      details: 'Nakuru, Baringo, Bogoria, and Naivasha. The main four-lake route; full brochure details are below.',
    },
    {
      title: '6-Day Lakes and Maasai Mara',
      details: 'Day 2 links Nakuru, Bogoria, and Naivasha. The source estimates about 340 km and 6 hours for the day.',
    },
    {
      title: '9-Day, 8-Night Northern Circuit',
      details: 'Day 6 travels from Nakuru to Bogoria for the geothermal features, then onward to Naivasha; about 340 km and 6 hours in the source.',
    },
    {
      title: '10-Day Best of Kenya',
      details: 'Day 5 travels from Samburu to Bogoria. Day 6 explores its geothermal features before continuing to Naivasha.',
    },
    {
      title: '12-Day Magical Kenya',
      details: 'Day 7 goes from Ol Pejeta to Bogoria, about 230 km and 6 hours. Day 8 continues to Naivasha, about 160 km and 3 hours, with a boat ride to look for birdlife, crocodiles, and hippos noted in the source.',
    },
    {
      title: 'Optional Bogoria swaps and add-ons',
      details: 'The source also mentions Bogoria instead of Nakuru or as an add-on on a 5/6-day Amboseli–Naivasha–Nakuru route, a 7-day Amboseli–Naivasha–Nakuru–Mara route, and one Nakuru-to-Mara day.',
    },
  ],
  accommodation: [
    {
      safari: '3-Day Multi-Lake',
      luxury: 'Island Camp Baringo',
      comfort: 'Bogoria Spa; Soi Safari Lodge',
      economy: 'Roberts Camp',
    },
    {
      safari: '9-, 10-, and 12-day safaris',
      luxury: 'Lake Bogoria Spa Resort',
      comfort: 'Lake Bogoria Spa Resort',
      economy: 'Lake Bogoria Spa Resort',
    },
  ],
  multiLake: {
    route: 'Nairobi → Nakuru → Baringo → Bogoria → Naivasha → Nairobi',
    overview: 'A three-day private trip across four Rift Valley lakes by road, boat, on foot, and by bicycle. The brochure describes a customizable itinerary, accommodation and meal choices, a multilingual driver-guide, and park fees as included. Confirm the current route, activities, vehicle, accommodation, and inclusions before booking.',
    lakeHighlights: [
      {
        lake: 'Lake Nakuru National Park',
        details: 'Rhino sanctuary, birdlife, escarpments, black rhinos, Rothschild’s giraffes, and lions. The source notes that flamingo numbers have declined.',
      },
      {
        lake: 'Lake Baringo',
        details: 'Rocky terrain, birdwatching, and boat trips to look for crocodiles and hippos.',
      },
      {
        lake: 'Lake Bogoria',
        details: 'Geysers, hot springs, alkaline shoreline, and flamingos when the season permits; cheetahs, baboons, and warthogs may also be seen.',
      },
      {
        lake: 'Lake Naivasha',
        details: 'Sailing to look for hippos and a guided walk on Crescent Island Game Sanctuary.',
      },
      {
        lake: 'Manguo Swamp',
        details: 'Listed as the final stop on the route.',
      },
    ],
    included: [
      'Airport and hotel transfers',
      'Customized pop-top 4WD Land Cruiser',
      'Experienced English-speaking or other-language driver-guide',
      'Lodge or camp accommodation',
      'Boat safaris at Naivasha and Baringo',
      'Guided walking safari at Crescent Island',
      'Game drives',
      'Park entrance fees',
      'All meals',
      'Bottled water in the vehicle',
      'Flying Doctors cover',
      'Taxes and levies',
    ],
    excluded: ['Bottled and soft drinks', 'Personal items', 'Tips'],
    pricingRules: [
      'Children under 3 are free.',
      'Children aged 3–12 pay 75% of the adult rate, with a $65 discount.',
      'Children aged 12–18 receive a $65 discount.',
      'A solo traveller pays the 2-person price plus 50%.',
      'Christmas and New Year supplement per person per night: Economy $30, Comfort $40, Luxury $50.',
      'Easter supplement in Low season: $35 per person per night at selected hotels.',
      'Sarova Lion Hill adds $50 per person.',
      'From 15–31 March, Low season rates apply at selected lodges and camps.',
    ],
    nakuruAccommodation: [
      { level: 'Luxury', stays: 'Sarova Lion Hill Game Lodge; Flamingo Hill Tented Camp' },
      { level: 'Comfort', stays: 'Lake Nakuru Sopa Lodge' },
      { level: 'Economy', stays: 'Lake Nakuru Lodge' },
    ],
    threeDayRates: [
      {
        season: 'High',
        dates: '3 Jan–31 Mar; 16 Oct–22 Dec (year not stated)',
        rows: [
          { group: '2 people', economy: '$865', comfort: '$895', luxury: '$920' },
          { group: '4 people', economy: '$720', comfort: '$765', luxury: '$775' },
          { group: '6 people', economy: '$660', comfort: '$690', luxury: '$710' },
          { group: 'Single-room extra', economy: '$110', comfort: '$120', luxury: '$220' },
        ],
      },
      {
        season: 'Peak',
        dates: '1 Jul–15 Oct; 23 Dec–2 Jan (year not stated)',
        rows: [
          { group: '2 people', economy: '$885', comfort: '$945', luxury: '$990' },
          { group: '4 people', economy: '$730', comfort: '$790', luxury: '$815' },
          { group: '6 people', economy: '$680', comfort: '$740', luxury: '$775' },
          { group: 'Single-room extra', economy: '$120', comfort: '$140', luxury: '$220' },
        ],
      },
      {
        season: 'Low',
        dates: '1 Apr–30 Jun (year not stated)',
        rows: [
          { group: '2 people', economy: '$775', comfort: '$815', luxury: '$885' },
          { group: '4 people', economy: '$630', comfort: '$680', luxury: '$720' },
          { group: '6 people', economy: '$600', comfort: '$620', luxury: '$680' },
          { group: 'Single-room extra', economy: '—', comfort: '—', luxury: '—' },
        ],
      },
    ],
    sixDayRates: [
      {
        season: 'High',
        rows: [
          { group: '2 people', economy: '$1,445', comfort: '$1,590', luxury: '$1,615' },
          { group: '4 people', economy: '$1,165', comfort: '$1,310', luxury: '$1,355' },
          { group: '6 people', economy: '$1,080', comfort: '$1,220', luxury: '$1,250' },
        ],
      },
      {
        season: 'Peak',
        rows: [
          { group: '2 people', economy: '$1,530', comfort: '$1,720', luxury: '$2,165' },
          { group: '4 people', economy: '$1,250', comfort: '$1,440', luxury: '$1,885' },
          { group: '6 people', economy: '$1,155', comfort: '$1,350', luxury: '$1,790' },
        ],
      },
      {
        season: 'Low',
        rows: [
          { group: '2 people', economy: '$1,365', comfort: '$1,445', luxury: '$1,470' },
          { group: '4 people', economy: '$1,080', comfort: '$1,165', luxury: '$1,185' },
          { group: '6 people', economy: '$990', comfort: '$1,070', luxury: '$1,095' },
        ],
      },
    ],
  },
}

const destinationEnrichmentBySlug: Record<string, SeoPageEnrichment> = {
  'maasai-mara': {
    summary: 'Set in southwestern Kenya along the Tanzania border, the Maasai Mara National Reserve covers roughly 583 square miles of open grasslands and rolling hills, crossed by the Mara and Talek rivers. Named for the Maasai people, it supports lions, cheetahs, elephants, leopards, zebras, black rhinos, hippos, and abundant birdlife. Seasonal wildebeest migration can bring great herds across the plains; timing and sightings vary.',
    summaryLinks: [{ text: 'Maasai Mara National Reserve', href: '/destinations/maasai-mara/' }],
    detailSections: [
      {
        heading: 'Landscape and setting',
        paragraphs: [
          'The reserve lies in south-western Kenya beside the Tanzania border, with broad grasslands, rolling hills, and the Mara and Talek rivers shaping its landscape. Its name honours the Maasai people, whose history is closely connected with this region.',
          'The reserve covers about 583 square miles. Routes and wildlife activity vary across this wide area, so check the planned game-drive locations in your chosen itinerary.',
        ],
      },
      {
        heading: 'Wildlife and safari highlights',
        paragraphs: [
          'The Mara is known for its lions, cheetahs, elephants, leopards, zebras, black rhinos, hippos, and diverse birdlife. It is also celebrated for Big Five game viewing; drives across the plains and near the rivers offer opportunities to look for wildlife in its natural habitat.',
          'During seasonal wildebeest migration, large herds may cross the plains in search of water. Wildlife movement and sightings vary, so ask for current seasonal guidance rather than relying on a guaranteed date or encounter.',
        ],
        inlineLinks: [
          { text: 'Big Five', href: '/experiences/big-five-safari/' },
          { text: 'wildebeest migration', href: '/experiences/wildebeest-migration/' },
        ],
        highlightedPhrases: [
          'lions, cheetahs, elephants, leopards, zebras, black rhinos, hippos, and diverse birdlife',
          'wildebeest migration',
        ],
        bullets: ['Big Five game-viewing drives', 'Mara and Talek river landscapes', 'Seasonal migration viewing, subject to wildlife movement'],
      },
      {
        heading: 'Experiences, routes and stays',
        paragraphs: [
          'The source guide describes optional hot-air balloon rides and Maasai village visits; neither should be assumed to be included in a package. Ask the team to confirm current availability, arrangements, and any extra cost.',
          'Nairobi is the documented start and return point for several Mara itineraries. The brochure groups accommodation into comfort, luxury, and superior-luxury levels and names camps in the main reserve and Mara North/Mara Triangle areas. These are source references, not confirmation of current availability or game-drive access.',
        ],
        inlineLinks: [
          { text: 'hot-air balloon rides', href: '/experiences/hot-air-balloon-safaris/' },
          { text: 'Nairobi', href: '/kenya-safaris/starting-ending-points/' },
        ],
      },
    ],
    faqs: [
      { question: 'Can I see the Great Migration in the Maasai Mara?', answer: 'The source guide discusses the migration, but animal movement varies and no arrival date or sighting is guaranteed. Ask for current seasonal guidance for your travel dates.' },
      { question: 'Are balloon rides or Maasai village visits included?', answer: 'The guide describes these as optional experiences. Confirm current availability, arrangements, and charges for the package you choose.' },
      { question: 'Where do Maasai Mara safaris depart from?', answer: 'Several brochure itineraries begin and end in Nairobi. Check the individual current package for its pickup point and return arrangements.' },
    ],
  },
  amboseli: {
    summary: 'Amboseli National Park in southern Kenya is one of the country’s best-known wildlife destinations, with open plains, wetlands, and views of Mount Kilimanjaro just across the Tanzanian border. Large elephant herds, including tuskers, share the park with hippos, buffalo, zebras, wildebeest, and hyenas, with occasional sightings of lions and wild dogs. Heavy rains can flood the central basin and draw wildlife; sightings and mountain views depend on conditions. Amboseli has been a UNESCO-MAB Biosphere Reserve since 1991, reflecting its ecological value and the importance of local community involvement.',
    summaryLinks: [{ text: 'elephant herds', href: '/experiences/big-five-safari/' }],
    detailSections: [
      {
        heading: 'Amboseli’s landscape',
        paragraphs: [
          'Amboseli lies in southern Kenya near the Tanzanian border. Its open plains, wetlands, and central basin sit beneath views of Mount Kilimanjaro, Africa’s highest peak, which rises across the border in Tanzania.',
          'Heavy rainfall can flood the central basin and attract wildlife. Conditions change through the year, and clear views of Kilimanjaro depend on the weather.',
        ],
        highlightedPhrases: ['Kilimanjaro'],
      },
      {
        heading: 'Elephants, wildlife and birdlife',
        paragraphs: [
          'The park is renowned for its large elephant gatherings, including tuskers. Hippos, buffalo, zebras, wildebeest, hyenas, and waterbirds also inhabit the area, while lions and wild dogs are seen less often.',
          'Game drives explore the plains and wetland habitats. Wildlife is free-ranging, so sightings vary from one trip and season to another.',
        ],
        inlineLinks: [{ text: 'elephant gatherings', href: '/experiences/big-five-safari/' }],
        highlightedPhrases: [
          'elephant gatherings',
          'Hippos',
          'buffalo',
          'zebras',
          'wildebeest',
          'hyenas',
          'waterbirds',
          'lions',
          'wild dogs',
          'Game drives',
          'wetland habitats',
          'Elephant viewing',
          'Kilimanjaro',
        ],
        bullets: ['Elephant viewing across the plains', 'Swamps and waterfowl below observation areas', 'Game drives with views of Kilimanjaro when conditions allow'],
      },
      {
        heading: 'Itineraries and practical planning',
        paragraphs: [
          'Frenzy Adventures listings include a three-day Amboseli safari from Nairobi and multi-park routes linking Amboseli with Tsavo. Open each package page for its daily plan, accommodation, and inclusions.',
          'Amboseli is part of the UNESCO-MAB Biosphere Reserve programme, designated in 1991. The reserve supports biodiversity and local community participation. Confirm your pickup point, drive times, accommodation, and activity arrangements before booking.',
        ],
        inlineLinks: [{ text: 'Nairobi', href: '/kenya-safaris/starting-ending-points/' }],
        highlightedPhrases: [
          'three-day Amboseli safari',
          'Nairobi',
          'multi-park routes linking Amboseli with Tsavo',
        ],
      },
    ],
    faqs: [
      { question: 'What is Amboseli known for?', answer: 'The PDF highlights elephant viewing, wetlands, and views of Mount Kilimanjaro. Wildlife sightings and clear mountain views depend on conditions.' },
      { question: 'Can I visit a Maasai village during an Amboseli safari?', answer: 'The guide describes a village visit as an optional activity arranged with the driver-guide. Ask Frenzy Adventures to confirm current arrangements and any cost.' },
      { question: 'Are there current safari packages to Amboseli?', answer: 'The catalogue includes an existing three-day Amboseli listing and multi-park routes. Check each package page for its current route and details.' },
    ],
  },
  tsavo: {
    detailSections: [
      {
        heading: 'Two parks, different landscapes',
        paragraphs: [
          'The source presents Tsavo East as a vast, dry landscape with baobabs, the Voi and Galana rivers, and the Yatta Plateau. It describes Tsavo West through Mzima Springs, lava formations, and volcanic scenery.',
          'Many listed itineraries combine Tsavo East and Tsavo West with Amboseli or coastal stays. Check the package route rather than assuming a visit to both parks from a general Tsavo listing.',
        ],
      },
      {
        heading: 'Wildlife and places to explore',
        paragraphs: [
          'Tsavo East highlights in the guide include elephants, buffalo, leopard, lion, zebra, giraffe, antelope, ostrich, and warthog. Aruba Dam and Mudanda Rock are described as wildlife-viewing landmarks.',
          'In Tsavo West, the PDF points to Mzima Springs, where hippos and crocodiles may be observed, and to lava landscapes. Wildlife remains wild; sightings are not guaranteed.',
        ],
        bullets: ['Tsavo East: Aruba Dam, Mudanda Rock, Voi and Galana river landscapes', 'Tsavo West: Mzima Springs and lava formations', 'Game drives on multi-park routes'],
      },
      {
        heading: 'Getting there and choosing a safari',
        paragraphs: [
          'Frenzy Adventures listings include coast-starting routes and trips that continue between Tsavo, Amboseli, and other southern Kenya parks. Nairobi departures are also described in the supplied guide.',
          'Review each itinerary for the actual start point, park sequence, nights, accommodation, and meal plan. Historical rates and park fees in the brochure are not current quotations.',
        ],
      },
    ],
    faqs: [
      { question: 'What is the difference between Tsavo East and Tsavo West?', answer: 'The PDF describes Tsavo East through arid plains, baobabs, rivers, Aruba Dam, and Mudanda Rock; Tsavo West is associated with Mzima Springs and lava scenery.' },
      { question: 'Can I visit both parks on one safari?', answer: 'Existing package listings include routes combining Tsavo East and Tsavo West. Check the itinerary to confirm which parks are included.' },
      { question: 'Are wildlife sightings guaranteed?', answer: 'No. The itinerary describes planned game drives, but wildlife is free-ranging and sightings vary.' },
    ],
  },
  'tsavo-east': {
    summary: 'Tsavo East National Park is Kenya’s largest national park, spanning 4,535 square miles of arid terrain, baobab-dotted plains, and river landscapes. Its wildlife includes the Big Five as well as rarer species such as oryx, lesser kudu, and klipspringer.',
    detailSections: [
      {
        heading: 'Vast, arid landscapes',
        paragraphs: [
          'Tsavo East National Park, the largest of Kenya’s national parks, spans an expansive 4,535 square miles. Its landscape is characterized by sprawling, arid terrain adorned with colossal baobab trees, creating an ideal setting for encountering the famed Big Five.',
        ],
        inlineLinks: [{ text: 'Big Five', href: '/experiences/big-five-safari/' }],
        highlightedPhrases: [
          'largest of Kenya’s national parks',
          'sprawling, arid terrain',
          'baobab trees',
          'Big Five',
        ],
      },
      {
        heading: 'Rivers, water and open horizons',
        paragraphs: [
          'Safaris in Tsavo East take place south of the Galana River, across an immense area where visitors may experience a sense of solitude. The Voi River and Galana River cross the park, while Aruba Dam, built across the Voi River, attracts a variety of avian species.',
          'A captivating highlight is the extensive Yatta Plateau, which stretches for a remarkable 180 miles. It is one of the world’s longest lava flows, running parallel to the Mombasa Highway.',
        ],
        highlightedPhrases: [
          'Galana River',
          'solitude',
          'Voi River',
          'Aruba Dam',
          'avian species',
          'Yatta Plateau',
          'lava flows',
          'Mombasa Highway',
        ],
      },
      {
        heading: 'Wildlife beyond the Big Five',
        paragraphs: [
          'The abundance of wildlife adds to Tsavo East’s appeal. Beyond commonly encountered animals, visitors may also see rarer species such as the oryx, the lesser kudu, and the klipspringer—a small African antelope adept at hopping from rock to rock.',
        ],
        highlightedPhrases: ['wildlife', 'oryx', 'lesser kudu', 'klipspringer'],
      },
    ],
    faqs: [
      { question: 'Which landmarks are mentioned for Tsavo East?', answer: 'The guide highlights Aruba Dam, Mudanda Rock, the Voi and Galana rivers, and the Yatta Plateau.' },
      { question: 'What animals may be seen in Tsavo East?', answer: 'The brochure names elephants, buffalo, leopard, lion, zebra, giraffe, antelope, ostrich, warthog, baboons, and birds. Sightings are not guaranteed.' },
      { question: 'Does the three-day Tsavo East and Amboseli route have a current package page?', answer: 'The route is described in the supplied PDF, but there is no matching catalogue package record. Contact the team to check whether it is currently offered.' },
    ],
  },
  'tsavo-west': {
    detailSections: [
      {
        heading: 'A landscape of springs and volcanic features',
        paragraphs: [
          'The supplied guide presents Tsavo West as a contrasting landscape to Tsavo East, with Mzima Springs, lava flows, and recent volcanic features. The route descriptions include a visit to Mzima Springs, where hippos and crocodiles may be observed.',
          'The park is often combined with Tsavo East or Amboseli in the source itineraries. The exact sequence depends on the package and should be confirmed from its day-by-day plan.',
        ],
      },
      {
        heading: 'Wildlife and safari activities',
        paragraphs: [
          'The brochure mentions rhinos, elephants, giraffes, antelopes, zebras, birds, hippos, and crocodiles across its Tsavo West route descriptions. Game drives and the springs visit are documented experiences.',
          'Wildlife viewing varies by route and conditions. Check whether the package includes a Mzima Springs stop and which activities are included rather than assuming every Tsavo West itinerary is identical.',
        ],
      },
      {
        heading: 'Connect Tsavo West with nearby parks',
        paragraphs: [
          'Existing safari listings combine Tsavo West with Tsavo East and/or Amboseli, and some routes begin or end on the coast. Open the package itinerary to review the travel days, overnight stops, and return location.',
          'The brochure contains historical rates and fee references; ask for current prices and confirm what is included in the selected package.',
        ],
      },
    ],
    faqs: [
      { question: 'What is Mzima Springs?', answer: 'The source guide describes it as a notable Tsavo West stop where hippos and crocodiles may be observed.' },
      { question: 'Can I combine Tsavo West with Amboseli?', answer: 'Existing catalogue itineraries include combinations of Tsavo West and Amboseli. Check the specific package page for its route and nights.' },
      { question: 'Are Mzima Springs visits included on every safari?', answer: 'No. Stops vary by package; confirm the planned visit in the itinerary before booking.' },
    ],
  },
  samburu: {
    detailSections: [
      {
        heading: 'A remote northern retreat',
        paragraphs: [
          'Samburu National Reserve, nestled in the northern reaches of Kenya near Mount Kenya, offers a remote and tranquil retreat. Uncrowded and serene, Samburu delivers exceptional wildlife encounters against a breathtaking backdrop of undulating terrain, riverine thickets, and semi-desert landscapes.',
        ],
        inlineLinks: [{ text: 'Mount Kenya', href: '/destinations/mount-kenya/' }],
        highlightedPhrases: [
          'northern reaches of Kenya',
          'Mount Kenya',
          'Uncrowded and serene',
          'wildlife encounters',
          'undulating terrain',
          'riverine thickets',
          'semi-desert landscapes',
        ],
      },
      {
        heading: 'Landscapes shaped by river and rock',
        paragraphs: [
          'Unlike other reserves, you can relish the absence of crowds of vehicles while taking in the kopjes, small hills, and colossal rocky formations encircling the Ewaso Ng’iro River. This distinct topography nurtures a diversity of creatures adapted to the arid, rocky environment.',
        ],
        highlightedPhrases: [
          'kopjes',
          'rocky formations',
          'Ewaso Ng’iro River',
          'topography',
          'arid, rocky environment',
        ],
      },
      {
        heading: 'Samburu culture and camel safaris',
        paragraphs: [
          'With a little luck, you may glimpse the Samburu people, adorned in their distinctive red robes, guiding their cattle to the river for a drink.',
          'The Samburu people reside in manyattas, movable villages that shift with the grazing patterns of their livestock. This is also one of the rare corners of Africa where you might see a camel safari leisurely traversing the arid plains.',
        ],
        highlightedPhrases: ['Samburu people', 'red robes', 'manyattas', 'camel safari'],
      },
    ],
    faqs: [
      { question: 'What landscapes are described in Samburu?', answer: 'The PDF mentions semi-desert country, riverine thickets, kopjes, rocky formations, and the Ewaso Ng’iro River.' },
      { question: 'Does the current catalogue list a Samburu package?', answer: 'The current catalogue may not include a matching route. Contact Frenzy Adventures to confirm availability rather than relying on a brochure itinerary.' },
    ],
  },
  'lake-nakuru': {
    detailSections: [
      {
        heading: 'Lake Nakuru’s Rift Valley setting',
        paragraphs: [
          'The PDF places Lake Nakuru National Park among rugged escarpments, acacia woodlands, and waterfalls around a Rift Valley lake. It describes the lakeshore as a notable birdlife area.',
          'The six-day Nairobi-to-Nairobi itinerary in the brochure begins with a drive to Nakuru and describes game viewing for flamingos and endangered black and white rhinos.',
        ],
      },
      {
        heading: 'Wildlife and activities',
        paragraphs: [
          'The source material highlights flamingos, diverse birdlife, and both black and white rhinos. Other itinerary notes mention lions, hippos, waterbucks, zebra, and leopard; wildlife sightings depend on current conditions.',
          'Lake Nakuru is included in some multi-day routes alongside Lake Bogoria, Lake Naivasha, or the Maasai Mara. Check the listed package itinerary to confirm which combination is currently available.',
        ],
      },
      {
        heading: 'Linking Nakuru to a longer safari',
        paragraphs: [
          'The PDF documents a six-day route from Nairobi through Lake Nakuru, Lake Bogoria, and Lake Naivasha before continuing to the Maasai Mara and returning to Nairobi. This is a source itinerary, not a claim that the exact route is presently listed for sale.',
          'Use the enquiry form to confirm current availability, daily drive sequence, accommodation, meals, and park-fee inclusions.',
        ],
      },
    ],
    faqs: [
      { question: 'What wildlife does the guide highlight at Lake Nakuru?', answer: 'It mentions flamingos, diverse birdlife, black and white rhinos, and other wildlife in itinerary descriptions. Sightings vary.' },
      { question: 'Can Lake Nakuru be combined with other destinations?', answer: 'The PDF describes routes linking Nakuru with Bogoria, Naivasha, and the Maasai Mara. Confirm which combinations are currently available.' },
    ],
  },
  'lake-naivasha': {
    detailSections: [
      {
        heading: 'Freshwater and wildlife at Lake Naivasha',
        paragraphs: [
          'Situated approximately an hour and a half’s drive north of Nairobi, Lake Naivasha beckons with its tranquil freshwater lake. The lake is renowned for its distinctive yellow-barked acacia trees and is a haven for diverse wildlife, including a thriving population of hippopotamuses.',
          'Lake Naivasha hosts more than 400 bird species, including pelicans, flamingos, herons, egrets, and kingfishers. Its verdant fringes, adorned with lush flora, provide habitat and grazing grounds for giraffes, zebras, buffaloes, antelopes, warthogs, and monkeys.',
        ],
        inlineLinks: [{ text: 'Nairobi', href: '/kenya-safaris/starting-ending-points/' }],
        highlightedPhrases: [
          'Nairobi',
          'freshwater lake',
          'yellow-barked acacia trees',
          'wildlife',
          'hippopotamuses',
          '400 bird species',
          'pelicans, flamingos, herons, egrets, and kingfishers',
          'giraffes, zebras, buffaloes, antelopes, warthogs, and monkeys',
        ],
      },
      {
        heading: 'Game spotting and Elsamere',
        paragraphs: [
          'Lake Naivasha offers more than its aquatic allure. Enjoy game spotting around the lake or a serene tea experience amid the gardens of Elsamere, the former residence of Joy Adamson, the acclaimed author of Born Free.',
        ],
        highlightedPhrases: ['game spotting', 'tea experience', 'Elsamere', 'Joy Adamson'],
        italicizedPhrases: ['Born Free'],
      },
    ],
    faqs: [
      { question: 'What activities are mentioned at Lake Naivasha?', answer: 'The PDF describes boat trips, birdlife viewing, and a guided walk on Crescent Island. A separate itinerary mentions optional cycling near Hell’s Gate.' },
      { question: 'Are boat trips included in every package?', answer: 'No. Activities depend on the itinerary and current arrangements. Check the package inclusions and confirm with the team.' },
    ],
  },
  'hells-gate': {
    detailSections: [
      {
        heading: 'Hell’s Gate in the Lake Naivasha itinerary',
        paragraphs: [
          'The source PDF refers to an optional bicycle safari to Hell’s Gate National Park as part of a broader Lake Naivasha and Rift Valley route. It does not confirm that cycling is included in every safari or that the activity is available on every date.',
          'The destination should be planned as a specific stop with its own route and activity arrangements. Confirm access, transport, bicycle availability, and any current fees before travelling.',
        ],
      },
      {
        heading: 'Plan the activity responsibly',
        paragraphs: [
          'Use the current itinerary to see whether Hell’s Gate is actually included. Ask the operator which activities are guided, what equipment is provided, and what visitor requirements apply.',
          'The current catalogue may not list a matching Hell’s Gate package. Related Lake Naivasha and bicycle experience pages explain the documented connection without promising a current booking.',
        ],
      },
    ],
    faqs: [
      { question: 'Does the PDF describe cycling at Hell’s Gate?', answer: 'Yes. It mentions an optional bicycle safari near Hell’s Gate on a Lake Naivasha and Maasai Mara itinerary.' },
      { question: 'Can I book this activity through every safari package?', answer: 'No. The brochure reference is itinerary-specific. Confirm current availability, access, and inclusions with the team.' },
    ],
  },
  'lake-bogoria': {
    detailSections: [
      {
        heading: 'Lake Bogoria & Baringo: A Dual Delight',
        paragraphs: [
          'Lake Bogoria unveils mesmerizing geysers, hot springs, and flamingos along its shores. This alkaline lake is home to diverse wildlife, including cheetahs, baboons, warthogs, and more; sightings vary.',
          'Nearby Lake Baringo offers a contrasting experience, with rocky terrain and abundant bird species. Embark on a boat safari to look for crocodiles and hippos while exploring the striking landscapes; confirm current access and activity details before travelling.',
        ],
        inlineLinks: [{ text: 'boat safari', href: '/experiences/boat-safaris/' }],
      },
    ],
    faqs: [
      { question: 'What is Lake Bogoria known for?', answer: 'Lake Bogoria is known for its alkaline waters, geysers, hot springs, and flamingos. Bird and wildlife sightings vary.' },
      { question: 'What can I do at Lake Baringo?', answer: 'Lake Baringo offers abundant birdlife and boat safaris where available. Confirm current access, activity details, and wildlife conditions before travelling.' },
      { question: 'Are the Lake Bogoria safari prices current?', answer: 'The detailed rates on this page come from an undated brochure. They are planning references, not current quotes; ask Frenzy Adventures to confirm today’s prices, availability, and inclusions.' },
      { question: 'Can I book the 3-day Multi-Lake Safari?', answer: 'The brochure describes a Nairobi round-trip through Nakuru, Baringo, Bogoria, and Naivasha, but that does not confirm current availability. Check current package listings and contact the team to ask about your dates.' },
      { question: 'Are flamingos guaranteed at Lake Bogoria?', answer: 'No. Flamingo numbers and sightings vary by season and conditions, so they cannot be guaranteed.' },
    ],
  },
  'nairobi-national-park': {
    detailSections: [
      {
        heading: 'A national park within the capital',
        paragraphs: [
          'Covering about 45 square miles, Nairobi National Park is one of the few national parks located within a capital city. Its open plains, rugged rocky formations, and meandering streams create a striking wildlife landscape beside Nairobi.',
          'Streams flow southeast toward the acacia-fringed Mbagathi and Athi Rivers. Fencing separates the park from neighboring Langata and Karen, marking a distinctive meeting point between the city and protected nature.',
        ],
        highlightedPhrases: ['45 square miles', 'within a capital city', 'open plains', 'rugged rocky formations', 'Mbagathi and Athi Rivers', 'Langata and Karen'],
      },
      {
        heading: 'Wildlife and elephant conservation',
        paragraphs: [
          'The park offers a chance to see lions, buffalo, leopards, and rhinos—the other four of the Big Five—but it has no wild elephants. The supplied description cites up to 40 black rhinos; population figures and wildlife sightings can change.',
          'Near the park’s main entrance, the Sheldrick Wildlife Trust nursery offers visitors an opportunity to learn about orphaned baby elephants. This is a separate conservation visit, not a wild-elephant sighting inside the park; check current visiting arrangements.',
        ],
        highlightedPhrases: ['other four of the Big Five', 'no wild elephants', 'up to 40 black rhinos', 'Sheldrick Wildlife Trust nursery', 'orphaned baby elephants'],
      },
      {
        heading: 'Experience Nairobi’s urban wilderness',
        paragraphs: [
          'The park’s proximity to the suburbs makes it possible to pair a city stay with a wildlife visit. A Nairobi departure alone does not mean an itinerary includes the national park, so review the route and confirm current park access and fees before booking.',
        ],
        highlightedPhrases: ['A Nairobi departure alone does not mean an itinerary includes the national park'],
      },
    ],
    faqs: [
      { question: 'How large is Nairobi National Park?', answer: 'The supplied description gives its area as about 45 square miles.' },
      { question: 'Does Nairobi National Park have wild elephants?', answer: 'No. The park has no wild elephants. The nearby Sheldrick Wildlife Trust nursery is a separate conservation visit; check current access and visiting arrangements.' },
      { question: 'How many black rhinos live in the park?', answer: 'The supplied description cites up to 40 black rhinos. Wildlife populations change, so check current conservation information for the latest figures.' },
      { question: 'Is Nairobi National Park the same as a Nairobi safari departure?', answer: 'No. A package starting in Nairobi may travel to another park. Check the itinerary to confirm whether Nairobi National Park is visited.' },
    ],
  },
  'mount-kenya': {
    detailSections: [
      {
        heading: 'Mountain ecosystems and lower slopes',
        paragraphs: [
          'The supplied guide describes Mount Kenya National Park as covering lower slopes around Africa’s second-highest peak. Its varied elevation and habitats distinguish it from the savannah and lake destinations elsewhere in the brochure.',
          'The PDF records elephants, buffalo, black rhinos, leopards, colobus monkeys, and rare or endangered animals including the Sunni buck and albino zebra. These are source-listed wildlife, not guaranteed sightings.',
        ],
      },
      {
        heading: 'Connecting Mount Kenya with a safari route',
        paragraphs: [
          'The source places Mount Kenya near northern destinations such as Samburu and Ol Pejeta. Confirm whether a current package includes the park itself, a nearby viewpoint, or simply travels through the region.',
          'The PDF does not establish current climbing permits, route conditions, or mountain logistics. Consult the relevant park authority and confirm specialist arrangements before planning a climb.',
        ],
      },
    ],
    faqs: [
      { question: 'Does a Mount Kenya safari include a mountain climb?', answer: 'Not necessarily. The source guide discusses the national park and nearby safari region, but it does not confirm climbing arrangements. Ask about the exact itinerary and consult park authorities for climb planning.' },
      { question: 'Which wildlife does the guide mention?', answer: 'It names elephants, buffalo, black rhinos, leopards, colobus monkeys, and rare species. Sightings are not guaranteed.' },
    ],
  },
  meru: {
    detailSections: [
      {
        heading: 'A broad wilderness east of Meru town',
        paragraphs: [
          'The PDF locates Meru National Park east of Meru town and describes a large protected area with varied wildlife. It also recounts a history of severe poaching followed by restoration work in the early 2000s.',
          'The source lists elephants, leopards, cheetahs, eastern black and southern white rhinos, Grevy’s zebras, and hippos. These describe the guide’s wildlife overview, not guaranteed sightings on a visit.',
        ],
      },
      {
        heading: 'Availability and visitor planning',
        paragraphs: [
          'Meru is named as a destination in the supplied guide, but a matching current package may not appear in the catalogue. Do not substitute another park’s safari; contact the team to ask whether a Meru route can be arranged.',
          'The PDF does not establish current access conditions, accommodation availability, or park fees. Confirm each with the operator and relevant park authority before travel.',
        ],
      },
    ],
    faqs: [
      { question: 'Where is Meru National Park?', answer: 'The PDF places it east of Meru town, approximately 200 miles from Nairobi.' },
      { question: 'Can I book a Meru safari from the current catalogue?', answer: 'A matching listing may not be available. Contact Frenzy Adventures to confirm rather than assuming another itinerary includes Meru.' },
    ],
  },
  aberdare: {
    detailSections: [
      {
        heading: 'Aberdare in a northern Kenya safari',
        paragraphs: [
          'The source document includes Aberdare National Park in a Nairobi-starting northern itinerary alongside Ol Pejeta, Samburu, Lake Nakuru, and the Maasai Mara. It presents the park as part of a wider multi-stop journey rather than detailing every visitor activity.',
          'The route itself is the most useful planning detail available in the brochure. Confirm the current sequence, accommodation, drive times, park access, and whether Aberdare is included in the package you are considering.',
        ],
      },
      {
        heading: 'Set expectations from the published information',
        paragraphs: [
          'The PDF’s available Aberdare material is limited compared with its descriptions of the Mara, Amboseli, and Tsavo. We avoid adding unverified wildlife promises, lodge names, or activity details to fill that gap.',
          'Ask the team for current destination-specific details and check official park information before booking.',
        ],
      },
    ],
    faqs: [
      { question: 'Which route in the PDF includes Aberdare?', answer: 'A Nairobi-starting northern safari combines Aberdare with Ol Pejeta, Samburu, Lake Nakuru, and the Maasai Mara.' },
      { question: 'Are current Aberdare activities and accommodation confirmed here?', answer: 'No. The source provides limited detail. Confirm current park access, activities, and accommodation with the operator.' },
    ],
  },
  'ol-pejeta': {
    detailSections: [
      {
        heading: 'A Laikipia conservation landscape',
        paragraphs: [
          'The PDF locates Ol Pejeta Conservancy on the Laikipia Plateau near the foothills of the Aberdares and Mount Kenya. It describes semi-arid grassland, woodland, riverine forest, and wetlands along the Ewaso Nyiro River.',
          'The brochure presents the conservancy as an important wildlife-preservation area and names the Big Five among its wildlife. Confirm which current activities and access areas are included on any particular itinerary.',
        ],
      },
      {
        heading: 'Northern circuit and practical planning',
        paragraphs: [
          'The source lists Ol Pejeta alongside Aberdare and Samburu in a multi-day northern route from Nairobi. It also names accommodation options in the area, but those historical references do not establish present availability.',
          'Check the current package itinerary for route, nights, accommodation, and inclusions. Ask the team to verify conservation activities and any separate fees before booking.',
        ],
      },
    ],
    faqs: [
      { question: 'Where is Ol Pejeta Conservancy?', answer: 'The PDF places it on the Laikipia Plateau near Mount Kenya and the Aberdares.' },
      { question: 'Does the brochure confirm current accommodation?', answer: 'It names accommodation examples, but availability can change. Confirm the property and category for your dates.' },
    ],
  },
  'maasai-mara-conservancies': {
    detailSections: [
      {
        heading: 'Conservancy names and Mara accommodation',
        paragraphs: [
          'The source guide names Mara North, Mara Triangle, and Lemek in accommodation descriptions. It distinguishes accommodation location from game-drive areas and notes that one named camp uses drives in the main reserve rather than the nearby conservancy.',
          'That distinction matters when comparing stays. Ask which conservancy or reserve the accommodation is in, where game drives operate, and what access is included for the exact package.',
        ],
      },
      {
        heading: 'Verify current access and stay options',
        paragraphs: [
          'The brochure’s property references may be dated and are not a current accommodation directory. Frenzy Adventures should confirm the property, location, availability, and permitted activities for your travel dates.',
          'The present package catalogue may not list a conservancy-specific safari. Review the itinerary and ask the team before assuming a reserve or conservancy visit.',
        ],
      },
    ],
    faqs: [
      { question: 'Does staying in a Mara conservancy mean game drives take place there?', answer: 'Not always. The PDF explicitly distinguishes one camp located in Mara North from game drives conducted in the main reserve. Confirm access for the specific stay.' },
      { question: 'Are the accommodation names in the PDF current?', answer: 'They are source-document references and may be historical. Confirm current property availability and details before booking.' },
    ],
  },
}

const safariCategoryEnrichmentByPath: Record<string, SeoPageEnrichment> = {
  'kenya-safaris/luxury': {
    detailSections: [
      { heading: 'Accommodation levels described in the guide', paragraphs: ['The supplied document distinguishes economy, comfort, luxury, and superior-luxury lodge or tented-camp categories. These are planning categories, not a guarantee that a specific property or room is available on your dates.', 'The brochure names properties in the Maasai Mara across the main reserve and conservancies. Confirm both the current property and where its game drives operate.'] },
      { heading: 'Compare the complete itinerary', paragraphs: ['A luxury safari is more than a room category: compare the route, number of nights, game drives, transport, and listed inclusions. Use the package detail page to see what is actually recorded, then request confirmation before booking.'] },
    ],
    faqs: [{ question: 'Does “luxury” guarantee a particular lodge?', answer: 'No. The brochure describes accommodation levels and historical property examples. Confirm the current property, room category, and availability for your dates.' }, { question: 'Can I request a different accommodation level?', answer: 'The source guide describes choices across accommodation levels. Ask the team which categories can be arranged for your selected route.' }],
  },
  'kenya-safaris/budget': {
    detailSections: [
      { heading: 'What an affordable safari can mean', paragraphs: ['The PDF describes economical and comfortable-yet-affordable safari choices, including economy, comfort, and luxury lodging or tented camps. Actual options depend on the itinerary, dates, party size, and current availability.', 'Historical brochure prices and park-fee notes are intentionally not repeated as current offers. Request a dated quote with the route, accommodation level, vehicle, and inclusions itemised.'] },
      { heading: 'Compare value, not just headline cost', paragraphs: ['Review the number of nights, daily travel, game drives, meals, accommodation, transport, and park fees included in each listing. Ask the team to clarify any item that is not stated on the package page.'] },
    ],
    faqs: [{ question: 'Can I see current safari prices on these pages?', answer: 'Use the package listings as a starting point and request a current dated quote. Historical rates from the supplied PDF are not presented as current prices.' }, { question: 'What affects the cost?', answer: 'The guide groups rates by season, traveller count, and accommodation category. Vehicle and route options may also vary by package; confirm the current quote.' }],
  },
  'kenya-safaris/private': {
    detailSections: [
      { heading: 'Private travel and vehicle arrangements', paragraphs: ['The PDF describes private safari tours with Nairobi hotel, residence, or airport pickup on selected itineraries and a dedicated driver-guide. Private transport and pickup points must be confirmed on the package you choose.', 'The brochure describes a customized pop-top 4x4 Land Cruiser. Current vehicle assignment and equipment can vary, so ask the team to confirm what will be provided.'] },
      { heading: 'Tailor a route to your party', paragraphs: ['Share preferred parks, departure location, travel dates, group size, and accommodation level. The team can check which existing itineraries can be arranged privately without assuming every listing has the same flexibility.'] },
    ],
    faqs: [{ question: 'Are all listed safaris private?', answer: 'The source describes private arrangements for some tours. Confirm the vehicle and operating format on the exact package.' }, { question: 'Can I choose a pickup point?', answer: 'Some brochure routes offer Nairobi hotel, residence, or airport pickup. Ask the team to confirm the pickup options for your itinerary.' }],
  },
  'kenya-safaris/family': {
    detailSections: [
      { heading: 'Plan around ages and travel pace', paragraphs: ['The source guide mentions family travel and baby seats available on request in its vehicle description. It does not establish current child policies, minimum ages, family room availability, or seat availability for every package.', 'Share the ages of all travellers and ask about drive duration, accommodation, vehicle seating, and any child-specific arrangements before choosing an itinerary.'] },
      { heading: 'Choose a route with clear details', paragraphs: ['Compare the daily route and overnight stops on each package page. A private itinerary may allow more flexibility, but the operator must confirm what changes can be made and whether they affect availability or cost.'] },
    ],
    faqs: [{ question: 'Are child seats available?', answer: 'The PDF says baby seats may be available on request, but this needs current confirmation for the specific vehicle and dates.' }, { question: 'Are there age limits for family safaris?', answer: 'The supplied material does not set current age policies. Ask the team to confirm suitability and any restrictions for your children’s ages.' }],
  },
  'kenya-safaris/group': {
    detailSections: [
      { heading: 'Plan around your group size', paragraphs: ['The brochure presents private safari pricing by number of travellers, but its rates are historical and are not republished here. Group size can affect vehicle arrangements, rooming, and per-person quotations; verify the current details with the team.', 'Send the number of adults and children, preferred route, dates, and accommodation level to receive a relevant current quote.'] },
      { heading: 'Check the vehicle and rooming plan', paragraphs: ['The PDF describes a six-person 4x4 Land Cruiser configuration in its general vehicle overview. Do not assume the same vehicle or seating layout is assigned to every current booking; confirm capacity, luggage, and accommodation arrangements.'] },
    ],
    faqs: [{ question: 'How does group size affect a safari quote?', answer: 'The source groups rates by traveller count. Request a current quote for your exact party size; historic brochure amounts are not current offers.' }, { question: 'Can a group request a private safari?', answer: 'The guide describes private tours. Ask whether a private vehicle and suitable accommodation can be confirmed for your party and dates.' }],
  },
  'kenya-safaris/wildlife': {
    detailSections: [
      { heading: 'Wildlife routes across Kenya', paragraphs: ['The PDF introduces Kenya’s parks and reserves as habitats for the Big Five—elephant, lion, leopard, rhinoceros, and buffalo—and describes game-viewing drives as a core safari activity.', 'The destination pages explain distinct landscapes and wildlife references from the source. Use package itineraries to see where each trip travels rather than expecting the same species or experience in every park.'] },
      { heading: 'Responsible expectations on game drives', paragraphs: ['Wild animals move freely, and neither the Big Five nor a particular sighting can be guaranteed. A driver-guide follows the itinerary and current park conditions; visitors should allow time and remain flexible.'] },
    ],
    faqs: [{ question: 'Will I see all of the Big Five?', answer: 'Sightings are never guaranteed. The PDF lists the Big Five as a wildlife focus, but animals move freely and encounters vary.' }, { question: 'How do I choose a wildlife itinerary?', answer: 'Start with the landscapes and parks you want to visit, compare trip duration and route, then confirm current wildlife guidance for your dates.' }],
  },
}

const experienceEnrichmentByPath: Record<string, SeoPageEnrichment> = {
  'experiences/big-five-safari': {
    detailSections: [
      { heading: 'What the Big Five means', paragraphs: ['The supplied guide defines the Big Five as elephant, lion, leopard, rhinoceros, and buffalo. The name describes a well-known wildlife grouping; it does not mean all five will appear on one drive or in every park.', 'Use the actual package route to compare which parks are visited and how much time is set aside for game viewing.'] },
      { heading: 'Game drives and wildlife expectations', paragraphs: ['The PDF describes game-viewing drives across parks including the Maasai Mara, Tsavo East, and Amboseli. Landscapes, habitat, and wildlife differ by location, and sightings are never guaranteed.', 'A driver-guide can help interpret animal behaviour and current conditions. Follow park guidance and keep a respectful distance from wildlife.'] },
    ],
    faqs: [{ question: 'Does a Big Five safari guarantee all five animals?', answer: 'No. The Big Five are elephant, lion, leopard, rhinoceros, and buffalo, but wildlife is free-ranging and sightings cannot be guaranteed.' }, { question: 'Which destinations are mentioned for Big Five viewing?', answer: 'The guide discusses several parks and reserves, including the Mara, Tsavo East, and Amboseli. Review the package itinerary for the destinations included.' }],
  },
  'experiences/wildebeest-migration': {
    detailSections: [
      { heading: 'The migration and the Maasai Mara', paragraphs: ['The supplied guide describes the Maasai Mara as part of the wider Great Wildebeest Migration story and highlights game drives across its plains and around the Mara River. The Mara is also home to many other wildlife species throughout the year.', 'The source includes historical seasonal dates. We do not repeat those as current guidance: herds move in response to natural conditions, and crossing or sighting dates cannot be guaranteed.'] },
      { heading: 'Plan for wildlife, not a promised sighting', paragraphs: ['Choose a Mara itinerary based on the full experience—days in the reserve, route, accommodation, and available game drives—not on a guaranteed migration event. Ask the team for current local guidance close to your travel dates.', 'The PDF describes optional balloon and Maasai village experiences on some Mara routes. Confirm if either can be arranged and whether it is included.'] },
    ],
    faqs: [{ question: 'When will the migration be in the Mara?', answer: 'The source document’s dates are historical. Timing varies with wildlife movement and conditions; confirm current advice and do not treat a sighting as guaranteed.' }, { question: 'Does a migration safari include a balloon ride?', answer: 'The PDF describes balloon rides as optional on some itineraries. Ask about current availability and inclusions.' }],
  },
  'experiences/4x4-land-cruiser-jeep': {
    detailSections: [
      { heading: 'Why a 4x4 safari vehicle is used', paragraphs: ['The PDF describes a pop-up-roof 4x4 Land Cruiser Jeep for game viewing. The elevated roof opening supports wildlife observation and photography, while four-wheel drive is suited to the varied road and track conditions described across the safari routes.', 'The brochure’s general vehicle description says it can accommodate six guests. Confirm the current vehicle, seating configuration, luggage capacity, and whether your trip uses a Land Cruiser or another vehicle.'] },
      { heading: 'Equipment described in the brochure', paragraphs: ['For one private itinerary, the PDF lists a cooler box, binoculars, long-range radio, sandbags, Wi-Fi, power outlets, first-aid kit, guide books, side steps, and baby seats on request. This is a source-document equipment list, not a guarantee of current vehicle fit-out.', 'Ask Frenzy Adventures what will be available on your specific booking, including child seats and any equipment needed for photography.'] },
    ],
    faqs: [{ question: 'How many people fit in the safari Land Cruiser?', answer: 'The PDF describes a standard vehicle accommodating six people. Confirm the configuration, guide seating, and luggage capacity for your current booking.' }, { question: 'Does every vehicle have the listed equipment?', answer: 'No guarantee is made. The equipment list is from the supplied brochure and may change; verify the current vehicle and equipment before travel.' }],
  },
  'experiences/hot-air-balloon-safaris': {
    detailSections: [
      { heading: 'A balloon experience over the Maasai Mara', paragraphs: ['The source brochure describes a hot-air balloon ride as an optional experience on a Maasai Mara itinerary. It offers a different vantage point over the landscape, while the rest of the safari continues by the package’s stated transport and game drives.', 'Balloon operating details, departure arrangements, weather decisions, availability, and costs are not fixed by the historic document. Confirm them for your travel dates and do not treat the activity as included unless the current package says so.'] },
      { heading: 'Add it to the right itinerary', paragraphs: ['Start with a Mara package and ask whether a balloon experience can fit its schedule. The brochure’s optional activity reference does not guarantee a departure on a particular date or wildlife sightings from the air.'] },
    ],
    faqs: [{ question: 'Is a balloon ride included in a Maasai Mara safari?', answer: 'The source guide describes it as optional. Check current package inclusions and confirm availability and cost.' }, { question: 'Does a balloon safari guarantee wildlife sightings?', answer: 'No. Wildlife moves freely and visibility depends on conditions.' }],
  },
  'experiences/wildlife-photography': {
    detailSections: [
      { heading: 'Photography from a safari vehicle', paragraphs: ['The PDF highlights a pop-up roof on its 4x4 Land Cruiser as a way to observe and photograph wildlife. Its vehicle description also mentions binoculars and power outlets on a specific private-tour configuration; confirm whether these are available for your booking.', 'A pop-up roof provides an elevated viewing position while the vehicle is stopped, but it does not guarantee a particular animal, light, or unobstructed view. Follow your guide’s instructions and park rules.'] },
      { heading: 'Choose a route for the subjects you want', paragraphs: ['Tell Frenzy Adventures what you hope to photograph and which landscapes interest you. The current catalogue does not identify a specialist photography departure, so request confirmation of the vehicle, route, time allocated for game drives, and any equipment arrangements.'] },
    ],
    faqs: [{ question: 'Are photography-specific vehicles available?', answer: 'The supplied guide describes a pop-up roof and some vehicle equipment, but does not confirm a specialist photography vehicle. Ask about the current setup for your trip.' }, { question: 'Can wildlife sightings be guaranteed for a photography trip?', answer: 'No. Wildlife sightings and photographic conditions are not guaranteed.' }],
  },
  'experiences/bird-watching': {
    detailSections: [
      { heading: 'Birdlife across lakes and parks', paragraphs: ['The PDF describes more than 400 bird species around Lake Naivasha, naming pelicans, flamingos, herons, egrets, and kingfishers. It also mentions birdlife at Lake Nakuru, Lake Bogoria, Amboseli wetlands, and along river corridors.', 'A route through lakes and wetlands can offer varied habitats, but the guide does not establish a current specialist birding departure or promise particular sightings.'] },
      { heading: 'Plan birding time into the route', paragraphs: ['Ask which parks and lakes are included, how much time is available at each location, and whether a bird-focused guide can be arranged. Confirm current access and activity details before travelling.'] },
    ],
    faqs: [{ question: 'Which places in the PDF are highlighted for birdlife?', answer: 'Lake Naivasha, Lake Nakuru, Lake Bogoria, and Amboseli wetlands are among the locations discussed.' }, { question: 'Does Frenzy Adventures list a specialist birding package?', answer: 'The existing material does not identify a dedicated birding departure. Ask the team whether a current route can be suited to your interests.' }],
  },
  'experiences/guided-walking-safaris': {
    detailSections: [
      { heading: 'A guided walk at Crescent Island', paragraphs: ['The supplied multi-lake itinerary describes a guided walk at Crescent Island Game Sanctuary near Lake Naivasha, among grazing wildlife. It is a location-specific experience, not a general permission to walk in any national park.', 'The guide also references walking activities near the Lake Naivasha and Hell’s Gate area. Confirm the location, guide arrangements, access, safety instructions, and whether the walk is included or optional.'] },
      { heading: 'Follow local guidance', paragraphs: ['Walking activities differ from vehicle game drives and must follow the operator’s and site’s current rules. Ask who leads the walk and what to expect before booking; do not approach or feed wildlife.'] },
    ],
    faqs: [{ question: 'Where does the source document describe a guided walk?', answer: 'It describes a walk on Crescent Island Game Sanctuary near Lake Naivasha.' }, { question: 'Are walking safaris available at every destination?', answer: 'No. Activities depend on the location and itinerary. Confirm the exact site and current arrangements.' }],
  },
  'experiences/boat-safaris': {
    detailSections: [
      { heading: 'Boat and sailing trips on Kenya’s lakes', paragraphs: ['The PDF describes boating or sailing on Lake Naivasha to look for hippos and birdlife, and boat rides on Lake Baringo. These are lake-based experiences and are distinct from a conventional vehicle game drive.', 'Confirm whether a boat trip is included in your package, which lake it uses, the current operator and schedule, and any additional charge. Historical brochure costs are not presented as current.'] },
      { heading: 'Pair a boat trip with a lakes itinerary', paragraphs: ['The source connects Lake Naivasha boating with a guided walk on Crescent Island and places both within a multi-day Rift Valley route. Review the package itinerary before assuming these activities are included.'] },
    ],
    faqs: [{ question: 'Where can I take a boat safari?', answer: 'The supplied guide refers to Lake Naivasha and Lake Baringo. Confirm the current route and activity with the package operator.' }, { question: 'Are hippo sightings guaranteed on a boat trip?', answer: 'No. Wildlife sightings vary, and operators determine routes and safety arrangements.' }],
  },
  'experiences/bicycle-safaris': {
    detailSections: [
      { heading: 'Cycling near Hell’s Gate', paragraphs: ['The supplied six-day itinerary mentions an optional bicycle safari to Hell’s Gate National Park as part of a Lake Naivasha and Maasai Mara route. The document does not say that cycling is included in every package.', 'Confirm the current route, bicycle provision, guide, safety requirements, access, and any separate charges before you book. Do not rely on historical activity pricing.'] },
      { heading: 'Check the itinerary before you travel', paragraphs: ['A bicycle activity needs to fit the package schedule and local access rules. Ask the team whether the stop is currently available for your dates and what equipment or preparation is expected.'] },
    ],
    faqs: [{ question: 'Does the PDF describe a bicycle safari?', answer: 'Yes. It describes an optional bicycle activity near Hell’s Gate on a Lake Naivasha and Mara itinerary.' }, { question: 'Is a bicycle provided?', answer: 'The source does not confirm current equipment arrangements. Ask the team what is provided and what requirements apply.' }],
  },
  'experiences/cultural-experiences': {
    detailSections: [
      { heading: 'Optional Maasai village visits', paragraphs: ['The brochure mentions an optional Maasai village visit associated with Amboseli and some Mara itineraries. It says arrangements are made with the driver-guide, but the historical document does not establish current community arrangements or fees.', 'Ask whether a visit is currently offered, what it includes, how community consent and respectful conduct are handled, and whether it is included in your trip.'] },
      { heading: 'Travel with respect', paragraphs: ['Cultural visits should be approached as an opportunity to listen and learn, not as a guaranteed performance. Confirm photography expectations and follow guidance from community hosts and your guide.'] },
    ],
    faqs: [{ question: 'Are Maasai village visits included in safari prices?', answer: 'The PDF describes them as optional on some routes. Confirm current arrangements and any cost for your package.' }, { question: 'Can I take photographs during a visit?', answer: 'Ask your hosts and guide first and follow their direction; the source document does not define current photography permissions.' }],
  },
  'experiences/nature-and-hiking': {
    detailSections: [
      { heading: 'Walking and nature experiences in the source', paragraphs: ['The supplied guide documents a guided Crescent Island walk, nature walks on selected routes, and an optional bicycle activity near Hell’s Gate. These experiences are location- and itinerary-specific.', 'The document does not provide verified current hiking permits, trail conditions, or mountain-climbing logistics. Confirm those details with the relevant park authority and operator before planning a hike.'] },
      { heading: 'Match activity to destination', paragraphs: ['Choose the destination first, then confirm whether the current package includes a guided walk, boat activity, cycling, or a separate hike. Ask about the guide, duration, equipment, safety requirements, and any extra fees.'] },
    ],
    faqs: [{ question: 'Does a Kenya safari package include hiking?', answer: 'Not necessarily. The source describes some walking and cycling activities but does not establish hiking as a standard inclusion. Confirm your chosen route.' }, { question: 'Can I use a safari package to climb Mount Kenya?', answer: 'The brochure does not confirm climbing arrangements. Consult park authorities and request specialist logistics separately.' }],
  },
  'experiences/beach-and-safari': {
    detailSections: [
      { heading: 'Join Kenya’s coast with inland parks', paragraphs: ['The supplied document includes departures and returns from coastal locations such as Mombasa and Diani, as well as itineraries that travel between the coast, Tsavo, Amboseli, and other parks. It also includes beach stays alongside safari days.', 'Check whether a package begins at your coastal hotel, ends in Nairobi, or returns to the coast. Transport between regions, nights, meals, and beach accommodation differ by itinerary.'] },
      { heading: 'Keep the route and inclusions clear', paragraphs: ['The catalogue includes existing Kenya safari and beach packages. Use each detail page for its published daily sequence and ask the team to confirm any flights, transfers, resort stays, optional activities, and current costs.'] },
    ],
    faqs: [{ question: 'Can a Kenya safari start from Diani or Mombasa?', answer: 'The supplied guide and existing package listings include coast-starting routes. Check each package for its specific pickup and return point.' }, { question: 'Does every safari-and-beach package include the same resort stay?', answer: 'No. Accommodation and route details vary. Confirm the specific package page and current availability.' }],
  },
}

const travelGuideEnrichmentByPath: Record<string, SeoPageEnrichment> = {
  'travel-guide': {
    detailSections: [
      { heading: 'Start with destination, duration, and departure point', paragraphs: ['The source guide covers itineraries starting in Nairobi and routes from the coast. Decide which landscapes matter to you, how many days you have, and where you need to begin and end; then compare the route and daily travel on existing package pages.', 'Do not infer a park visit from a departure city or a package title. Check each itinerary for overnight stops, game drives, and activities.'] },
      { heading: 'Choose accommodation and transport with the route', paragraphs: ['The PDF groups stays into economy, comfort, luxury, and superior-luxury categories, and describes lodge rooms and tented camps. Property names are source references and may not reflect current availability.', 'A pop-top 4x4 Land Cruiser is described for selected private safari routes. Confirm the current vehicle, seating, luggage, and any requested items for the specific booking.'] },
      { heading: 'Confirm inclusions and current information', paragraphs: ['The brochure describes package elements such as transport, driver-guide services, game drives, accommodation, meals, bottled drinking water, and park entrance fees on particular itineraries. Inclusions vary; use the current package details and request clarification in writing.', 'The document contains historical prices, park fees, seasonal notes, and optional activity charges. We do not publish those figures as current. Check official park information and request a dated quote.'] },
    ],
    faqs: [{ question: 'What should I compare when choosing a safari?', answer: 'Compare the destinations, duration, departure and return points, accommodation, transport, activities, meals, and stated inclusions.' }, { question: 'Are the brochure prices and park fees current?', answer: 'No. The PDF contains historical figures. Check official park information and request a dated quote from Frenzy Adventures.' }],
  },
  'travel-guide/best-time-to-visit-kenya': {
    detailSections: [
      { heading: 'Choose the season around your destination', paragraphs: ['The PDF discusses seasonal travel and wildlife movement, especially in the Maasai Mara, and includes dated seasonal notes. Those dates are historical and are not reproduced as current travel guarantees.', 'Weather, road conditions, and animal movement can vary between destinations and from year to year. Ask for current local advice for the parks and dates on your itinerary.'] },
      { heading: 'Migration and wildlife viewing', paragraphs: ['The guide connects the Maasai Mara with the Great Wildebeest Migration. Herd movement is natural and variable; no crossing, arrival, or specific sighting can be promised.', 'A good itinerary should remain worthwhile beyond one wildlife event. Review how many days are spent in each destination and what other activities and habitats the route includes.'] },
      { heading: 'Get current advice before booking', paragraphs: ['Confirm seasonal accommodation availability, current park fees, departure logistics, and any optional activities with the operator. Use official sources for current park notices and weather information.'] },
    ],
    faqs: [{ question: 'When is the best time to visit Kenya?', answer: 'It depends on the destinations and interests. The PDF contains historical seasonal notes; ask for current advice rather than relying on old dates.' }, { question: 'Can migration sightings be guaranteed?', answer: 'No. Wildlife movement and river crossings vary naturally and cannot be guaranteed.' }],
  },
  'travel-guide/kenya-safari-cost': {
    detailSections: [
      { heading: 'What affects a safari quotation?', paragraphs: ['The source document groups rates by travel season, number of guests, and accommodation category. It also describes different routes and vehicle choices, which can affect the package being quoted.', 'The PDF’s prices and park-fee amounts are historical. They are intentionally omitted; request a current, dated quote for your exact route, dates, party size, and accommodation preference.'] },
      { heading: 'Check exactly what is included', paragraphs: ['Some brochure itineraries list transport, a driver-guide, accommodation, meals, game drives, drinking water, and park entrance fees among inclusions. Others can differ. Check the current package terms for transfers, flights, optional activities, tips, drinks, and personal expenses.', 'Ask the operator to identify any fees or services that are paid separately before confirming your booking.'] },
    ],
    faqs: [{ question: 'Can I use the PDF prices to budget?', answer: 'No. They are historical and may be outdated. Request a current quote based on your dates and choices.' }, { question: 'What details should I provide for a quote?', answer: 'Share your dates, number and ages of travellers, preferred destinations, departure point, duration, and accommodation level.' }],
  },
  'travel-guide/safari-itineraries': {
    detailSections: [
      { heading: 'Read the route as well as the trip length', paragraphs: ['The PDF documents Nairobi-to-Nairobi journeys, coast-starting safaris, and multi-park routes. A short itinerary may involve long transfers, while a longer route can combine game drives, lakes, walking, and beach time.', 'The brochure itineraries below are presented as source material, not confirmation of current sale or unchanged logistics. Current catalogue listings are linked only where a matching package exists.'] },
      { heading: 'Accommodation, activities, and meals', paragraphs: ['The source describes accommodation categories from economy through luxury and selected daily meal plans. It also mentions boat trips, Crescent Island walks, optional cycling, and a Maasai village visit on specific routes.', 'Verify the current package inclusions, daily timings, property names, vehicle, and optional activity availability before travel. No historical prices or fees are shown here.'] },
    ],
    documentedItineraries: [
      {
        title: 'Tsavo East and Amboseli wildlife safari',
        duration: '3 days, 2 nights',
        route: 'Nairobi → Tsavo East → Amboseli → Nairobi',
        summary: 'The PDF describes a private Nairobi-to-Nairobi route with one night in each park, game drives, and an optional Maasai village visit at Amboseli. The exact itinerary is not a matching package record in the current catalogue; enquire to confirm whether it is offered.',
        days: [
          { day: 'Day 1', title: 'Nairobi to Tsavo East', description: 'The guide describes a 06:00 pickup from a Nairobi hotel, residence, or airport, then an approximately 320 km / five-hour drive. The day includes Tsavo East game drives and an overnight lodge or tented-camp stay. The source lists breakfast, lunch, and dinner.' },
          { day: 'Day 2', title: 'Tsavo East to Amboseli', description: 'An early game drive and breakfast precede the journey to Amboseli, described as approximately 300 km / six hours. The route includes further game viewing and an overnight stay in Amboseli. The source lists all three meals.' },
          { day: 'Day 3', title: 'Amboseli to Nairobi', description: 'The source describes an early Amboseli game drive, breakfast, a further mid-morning drive, lunch, and the return to Nairobi, approximately 250 km / four hours, with hotel, residence, or airport drop-off in the afternoon.' },
        ],
      },
      {
        title: 'Rift Valley lakes and Maasai Mara',
        duration: '6 days',
        route: 'Nairobi → Lake Nakuru → Lake Bogoria → Lake Naivasha → Maasai Mara → Nairobi',
        summary: 'This six-day Nairobi loop appears in the supplied PDF. It links lakes, boat and walking activities, and two full days in the Mara. The current catalogue’s listed six-day package is a different southern Kenya route, so confirm whether this PDF itinerary can currently be arranged.',
        days: [
          { day: 'Day 1', title: 'Nairobi to Lake Nakuru', description: 'The brochure describes a pickup from a Nairobi-area hotel or residence and an approximately 160 km / three-hour drive, with Great Rift Valley escarpment views and game viewing at Lake Nakuru for flamingos, birdlife, and black and white rhinos.' },
          { day: 'Day 2', title: 'Lake Nakuru, Lake Bogoria, and Lake Naivasha', description: 'The PDF outlines an early Nakuru visit followed by Lake Bogoria’s geysers, hot springs, and flamingos, then travel to Naivasha for a boat trip and guided Crescent Island walk. Confirm the precise timing and activity sequence before booking.' },
          { day: 'Day 3', title: 'Lake Naivasha to the Maasai Mara', description: 'The source describes a morning boat trip and Crescent Island walk, with optional cycling near Hell’s Gate, before travelling approximately 240 km / five hours to the Maasai Mara.' },
          { day: 'Days 4–5', title: 'Full days in the Maasai Mara', description: 'The itinerary allows full-day game drives across the Mara landscape to look for predators and herbivores. The PDF includes historical migration-season language; wildlife movement and sightings are not guaranteed.' },
          { day: 'Day 6', title: 'Maasai Mara to Nairobi', description: 'The brochure describes a final game drive, safari breakfast, and return to Nairobi, approximately 265 km / five hours, with drop-off at a hotel or airport.' },
        ],
      },
    ],
    faqs: [{ question: 'Are the three-day and six-day PDF routes current packages?', answer: 'They are documented source itineraries, not confirmed current catalogue listings. Contact the team to check whether either route can currently be arranged.' }, { question: 'Does Frenzy Adventures have a current six-day package?', answer: 'The catalogue has a six-day southern Kenya itinerary through Ngutuni, Taita Hills, Amboseli, and Tsavo. It differs from the PDF’s six-day lakes-and-Mara route; compare the actual package page.' }],
  },
  'travel-guide/kenya-travel-tips': {
    detailSections: [
      { heading: 'Confirm pickup and route logistics', paragraphs: ['The supplied guide describes pickups at Nairobi hotels, residences, and the airport on selected Nairobi routes, as well as departures from Mombasa and Diani for coastal safaris. These are itinerary-specific arrangements, not a universal transfer promise.', 'Confirm the exact pickup time and location, return point, journey sequence, and contact details with the operator before departure.'] },
      { heading: 'Prepare for a multi-day safari', paragraphs: ['Read the day-by-day itinerary and check accommodation, meal plans, game drives, activities, and transfers. The PDF lists bottled drinking water and some requested equipment on certain packages; verify current inclusions and availability.', 'Park requirements, fees, road conditions, and travel requirements can change. Check official sources and ask the operator about trip-specific details close to travel.'] },
      { heading: 'Respect wildlife and local guidance', paragraphs: ['Follow your driver-guide’s instructions and park rules during game drives and any optional walk, boat trip, cycling activity, or cultural visit. Ask permission before photographing people and follow guidance from community hosts.'] },
    ],
    faqs: [{ question: 'Where do the safaris depart from?', answer: 'The source and current listings include Nairobi and Mombasa/Diani departures. Verify the starting point on the specific package.' }, { question: 'Should I rely on printed park fees?', answer: 'No. Fees can change. Check the relevant official park authority and confirm package inclusions.' }],
  },
  'travel-guide/safari-packing-list': {
    detailSections: [
      { heading: 'Pack for your confirmed itinerary', paragraphs: ['The supplied PDF does not provide a complete universal packing list. It does refer to safari guide books and baby seats on request in its vehicle description, and lists bottled drinking water on selected package inclusions.', 'Ask the operator about luggage limits, the vehicle assigned, and whether any requested items are available. Do not assume the same equipment is supplied on every trip.'] },
      { heading: 'Confirm personal and activity-specific needs', paragraphs: ['Check what your accommodation and package provide before packing personal essentials. For optional walking, boating, or cycling activities, ask about clothing, footwear, equipment, and safety requirements from the current activity provider.', 'The PDF does not verify current medical, entry, or weather requirements. Use official travel guidance and consult a qualified health professional for personal medical advice.'] },
    ],
    faqs: [{ question: 'Does Frenzy Adventures provide baby seats?', answer: 'The brochure says baby seats may be available on request. Confirm availability for the vehicle and dates before booking.' }, { question: 'Is there a published luggage allowance?', answer: 'The supplied material does not establish one. Ask the team to confirm limits for your specific transport and itinerary.' }],
  },
  'travel-guide/accommodation-guide': {
    detailSections: [
      { heading: 'Understand the accommodation categories', paragraphs: ['The PDF groups safari stays into economy, comfort, luxury, and superior-luxury levels, with lodge rooms and tented camps. Names and categories in the brochure are historical examples; they are not a guarantee of a current reservation.', 'The right choice depends on the route, location, room configuration, and what is available for your dates. Confirm the property, meal plan, and room type in writing.'] },
      { heading: 'Check location and game-drive access', paragraphs: ['The Mara accommodation section distinguishes the main reserve from Mara North and Mara Triangle locations. It specifically warns that one named camp’s game drives take place in the main reserve, not its nearby conservancy.', 'Ask where the property is located, which area game drives use, how many nights are included, and whether transfers or park fees are part of the package.'] },
    ],
    faqs: [{ question: 'What accommodation levels are mentioned in the PDF?', answer: 'Economy, comfort, luxury, and superior-luxury lodges or tented camps.' }, { question: 'Are named lodges guaranteed?', answer: 'No. The PDF contains dated property references. Confirm current property and room availability for your itinerary.' }],
  },
  'travel-guide/kenya-national-park-fees': {
    detailSections: [
      { heading: 'Use current official fee information', paragraphs: ['The PDF warns that government park fees may be adjusted and includes historical fee references. Those amounts are not republished here as current; check the relevant official authority for the park and visitor category before travel.', 'The Kenya Wildlife Service is the official source for fees at parks it manages. Other destinations or conservancies may have different operators and charges, so verify the relevant authority for each stop.'] },
      { heading: 'Check what the package includes', paragraphs: ['Some brochure itineraries list park entrance fees among included services, but package terms differ. Review the current listing and ask which park, conservancy, activity, and concession fees are included or paid separately.'] },
    ],
    faqs: [{ question: 'Are the park fees in the PDF current?', answer: 'No. They are historical references. Check the relevant official authority for current fees.' }, { question: 'Are park fees included in every safari package?', answer: 'Inclusions vary by package. Confirm the current terms for every park and conservancy on your route.' }],
  },
  'travel-guide/frequently-asked-questions': {
    detailSections: [
      { heading: 'Before requesting a safari quote', paragraphs: ['Share your travel dates, party size and ages, preferred destinations, departure location, trip duration, and accommodation level. These details help the team check a relevant itinerary and current availability.', 'For existing packages, open the detail page to review the route, daily itinerary, accommodation when listed, and stated inclusions or exclusions.'] },
      { heading: 'Prices, activities, and wildlife', paragraphs: ['The PDF includes historical prices and park fees; ask for a current dated quote and confirm what is included. Optional activities such as balloon rides, village visits, boats, walks, and cycling are itinerary-specific and need confirmation.', 'Wildlife sightings and seasonal events are never guaranteed. Ask for current local advice, especially when planning around migration movement.'] },
    ],
    faqs: [
      { question: 'Where can I see the current itinerary?', answer: 'Open the relevant safari package page. It displays the daily itinerary and accommodation information where those details are recorded.' },
      { question: 'Are package prices and park fees in the PDF current?', answer: 'No. They are historical references. Request a dated quote and check official fee sources.' },
      { question: 'Where can my safari depart from?', answer: 'Existing records include Nairobi and Mombasa/Diani starting points. Check the package details for your exact pickup and return arrangements.' },
      { question: 'Are optional experiences included?', answer: 'Not necessarily. Confirm the current availability, cost, and inclusion of each optional activity with the team.' },
    ],
  },
}

const pageEnrichmentByPath: Record<string, SeoPageEnrichment> = {
  ...safariCategoryEnrichmentByPath,
  ...experienceEnrichmentByPath,
  ...travelGuideEnrichmentByPath,
}

export const seoLandingPages = [
  ...safariLandingPages,
  ...destinationLandingPages,
  ...experienceLandingPages,
  ...travelGuidePages,
].map((page) => {
  const destinationSlug = page.kind === 'destination' ? page.path.split('/').pop() ?? '' : ''
  const enrichment = pageEnrichmentByPath[page.path]
    ?? (page.kind === 'destination' ? destinationEnrichmentBySlug[destinationSlug] : undefined)
  return enrichment ? { ...page, ...enrichment } : page
})

export function getDestinationEnrichment(slug: string) {
  return destinationEnrichmentBySlug[slug]
}

export const siteNavigationMenus = [
  {
    id: 'safaris',
    label: 'Kenya Safaris',
    eyebrow: 'Plan your trip',
    heading: 'Find your kind of wild.',
    introLink: { label: 'Ask our safari team', href: '/#contact' },
    links: [
      { label: 'All Kenya Safaris', href: '/safaris/' },
      { label: 'Kenya Safaris By Duration', href: '/kenya-safaris/by-duration/' },
      { label: 'Kenya Safaris By Starting/Ending Point', href: '/kenya-safaris/starting-ending-points/' },
      { label: 'Masai Mara Safari Packages And Holidays', href: '/destinations/maasai-mara/' },
      { label: 'Amboseli Kenya Safaris', href: '/destinations/amboseli/' },
      { label: 'Kenya Fly In Safaris', href: '/safaris/?category=Air%20safari' },
      { label: 'Short Group Safaris', href: '/kenya-safaris/group/' },
      { label: 'Lamu Island Safari Holiday Extensions', href: '/kenya-safaris/lamu-island-extension/' },
      { label: 'Diani Beach Safari Holiday Extensions', href: '/kenya-safaris/diani-beach-extension/' },
    ],
  },
  {
    id: 'destinations',
    label: 'Destinations',
    eyebrow: 'Explore Kenya',
    heading: 'Choose your landscape.',
    introLink: { label: 'All destinations', href: '/destinations/' },
    links: [
      { label: 'Maasai Mara', href: '/destinations/maasai-mara/' },
      { label: 'Amboseli', href: '/destinations/amboseli/' },
      { label: 'Tsavo East', href: '/destinations/tsavo-east/' },
      { label: 'Tsavo West', href: '/destinations/tsavo-west/' },
      { label: 'Samburu', href: '/destinations/samburu/' },
      { label: 'Lake Nakuru', href: '/destinations/lake-nakuru/' },
      { label: 'Lake Naivasha', href: '/destinations/lake-naivasha/' },
      { label: 'Lake Bogoria', href: '/destinations/lake-bogoria/' },
      { label: 'Nairobi National Park', href: '/destinations/nairobi-national-park/' },
      { label: 'Ol Pejeta Conservancy', href: '/destinations/ol-pejeta/' },
      { label: 'Mount Kenya', href: '/destinations/mount-kenya/' },
      { label: 'Meru National Park', href: '/destinations/meru/' },
      { label: 'Maasai Mara Conservancies', href: '/destinations/maasai-mara-conservancies/' },
      { label: "Hell's Gate National Park", href: '/destinations/hells-gate/' },
      { label: 'Aberdare National Park', href: '/destinations/aberdare/' },
      { label: 'Tsavo', href: '/destinations/tsavo/' },
    ],
  },
  {
    id: 'experiences',
    label: 'Experiences',
    eyebrow: 'Make it yours',
    heading: 'Find your experience.',
    introLink: { label: 'Browse safari packages', href: '/safaris/' },
    links: [
      ...experienceLandingPages.slice(0, 10).map((page) => ({ label: page.label, href: `/${page.path}/` })),
      { label: 'Family Safari Experiences', href: '/kenya-safaris/family/' },
      ...experienceLandingPages.slice(10).map((page) => ({ label: page.label, href: `/${page.path}/` })),
    ],
  },
  {
    id: 'travel-guide',
    label: 'Travel Guide',
    eyebrow: 'Plan with confidence',
    heading: 'Know before you go.',
    introLink: { label: 'Kenya Safari Travel Guide', href: '/travel-guide/' },
    links: travelGuidePages
      .filter((page) => page.path !== 'travel-guide')
      .map((page) => ({ label: page.label, href: `/${page.path}/` })),
  },
  {
    id: 'about',
    label: 'About Us',
    eyebrow: 'Meet our team',
    heading: 'Travel with Frenzy Adventures.',
    introLink: { label: 'About Frenzy Adventures', href: '/about/#about-frenzy-adventures' },
    links: [
      { label: 'Our Safari Vehicles', href: '/about/#safari-vehicles' },
      { label: 'Why Travel With Us?', href: '/about/#why-travel-with-us' },
      { label: 'Our Guides', href: '/about/#our-guides' },
    ],
  },
]

export function getSeoLandingPage(pathname: string) {
  const normalizedPath = pathname.replace(/\/+$/, '')
  return seoLandingPages.find((page) => `/${page.path}` === normalizedPath)
}
