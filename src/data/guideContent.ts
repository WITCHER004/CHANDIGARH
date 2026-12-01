export type DistanceCategory = 'under-50' | 'over-100';

export interface MapLocation {
  readonly label: string;
  readonly lat: number;
  readonly lng: number;
}

export interface GuideItem {
  readonly number: number;
  readonly title: string;
  readonly meta: string;
  readonly description: string;
  readonly linkLabel: string;
  readonly linkUrl: string;
  readonly mapLocations: readonly MapLocation[];
  readonly distanceCategory?: DistanceCategory;
}

export interface OfficialDirectoryLink {
  readonly label: string;
  readonly url: string;
  readonly domain: string;
}

export interface CategoryTab {
  readonly id: string;
  readonly label: string;
}

export const OFFICIAL_INFO_URL = 'https://chandigarhtourism.gov.in';
export const OFFICIAL_LINK_LABEL =
  'Visitor / information link: Open official information';

export function formatCoordinates(lat: number, lng: number): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lng).toFixed(4)}° ${lngDir}`;
}

export function buildMapUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps/search/?api=1&query=${lat.toFixed(4)},${lng.toFixed(4)}`;
}

export const GUIDE_HEADER = {
  title: 'CHANDIGARH',
  subtitle: 'Tourism, Sports & Nearby Getaways',
  tagline: 'Updated visitor guide with official information links',
  intro:
    'A practical guide covering 10 places within Chandigarh, 10 prominent sports and facilities, and 10 destinations around Chandigarh — now including Manali, Mussoorie, Haridwar, Shimla, Parwanoo and Morni Hills.',
} as const;

export const CATEGORY_TABS: readonly CategoryTab[] = [
  { id: 'places', label: '1. Places in Chandigarh (10)' },
  { id: 'sports', label: '2. Prominent Sports (10)' },
  { id: 'getaways', label: '3. Nearby Getaways (10)' },
  { id: 'links', label: '4. Visitor Links' },
  { id: 'notes', label: '5. Practical Notes' },
] as const;

export const PLACES_SECTION = {
  id: 'places',
  heading: '1. Ten places to visit within Chandigarh',
  items: [
    {
      number: 1,
      title: 'Sukhna Lake',
      meta: 'Sector 1',
      description:
        'A landmark reservoir for lakeside walks, sunrise views, boating and birdwatching. Check current activity availability before visiting.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [{ label: 'Sukhna Lake, Sector 1', lat: 30.7421, lng: 76.8188 }],
    },
    {
      number: 2,
      title: 'Rock Garden',
      meta: 'Sector 1',
      description:
        'A celebrated sculpture garden created from recycled and discarded materials, with winding paths and imaginative courtyards.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [{ label: 'Rock Garden, Sector 1', lat: 30.752, lng: 76.807 }],
    },
    {
      number: 3,
      title: 'Zakir Hussain Rose Garden',
      meta: 'Sector 16',
      description:
        'A large rose garden with seasonal blooms and landscaped paths; especially attractive during the flowering season.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [{ label: 'Rose Garden, Sector 16', lat: 30.7461, lng: 76.7819 }],
    },
    {
      number: 4,
      title: 'Capitol Complex',
      meta: 'Sector 1',
      description:
        "Le Corbusier's monumental government complex, including the Open Hand landmark. Visitor access may require registration or a guided visit.",
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [{ label: 'Capitol Complex, Sector 1', lat: 30.7592, lng: 76.8047 }],
    },
    {
      number: 5,
      title: 'Government Museum and Art Gallery',
      meta: 'Sector 10',
      description:
        'Museum collections include Gandharan sculpture, miniature paintings and other art and historical displays.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [{ label: 'Sector 10-C', lat: 30.7489, lng: 76.7875 }],
    },
    {
      number: 6,
      title: 'Chandigarh Bird Park',
      meta: 'Sector 1',
      description:
        'A landscaped bird park near Sukhna Lake; confirm visiting hours and ticket details before travelling.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [{ label: 'Bird Park, Sector 1', lat: 30.7486, lng: 76.8103 }],
    },
    {
      number: 7,
      title: 'Leisure Valley',
      meta: 'Multiple sectors',
      description:
        'An extended chain of green spaces and gardens, suitable for walking, outdoor recreation and relaxed sightseeing.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [{ label: 'Leisure Valley (Sector 10)', lat: 30.7531, lng: 76.7919 }],
    },
    {
      number: 8,
      title: 'Le Corbusier Centre',
      meta: 'Sector 19',
      description:
        'A museum and interpretation space exploring the planning and architectural history of Chandigarh.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [{ label: 'Sector 19-B', lat: 30.7298, lng: 76.7995 }],
    },
    {
      number: 9,
      title: 'International Dolls Museum',
      meta: 'Sector 23',
      description:
        'A family-friendly museum displaying dolls and traditional costumes from India and other countries.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [{ label: 'Sector 23-B', lat: 30.7411, lng: 76.7709 }],
    },
    {
      number: 10,
      title: 'Chandigarh Architecture Museum',
      meta: 'Sector 10',
      description:
        "Explore Chandigarh's planning, architectural development, drawings, photographs and design history.",
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [{ label: 'Sector 10-C', lat: 30.7489, lng: 76.7875 }],
    },
  ] satisfies readonly GuideItem[],
} as const;

export const SPORTS_SECTION = {
  id: 'sports',
  heading: '2. Ten prominent sports in Chandigarh',
  subIntro:
    'The sports below are based on facilities listed by the Chandigarh Sports Department and Chandigarh District administration.',
  footerNote:
    "Other sports available across the city's facilities include swimming, lawn tennis, skating, archery, squash, billiards, weightlifting and sailing. Confirm public access, coaching schedules and booking requirements with the Sports Department.",
  items: [
    {
      number: 1,
      title: 'Rowing, canoeing and kayaking',
      meta: 'Lake Sports Complex, Sector 1',
      description:
        'Water sports are distinctive activities because of Sukhna Lake.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [
        { label: 'Lake Sports Complex, Sector 1', lat: 30.748, lng: 76.807 },
      ],
    },
    {
      number: 2,
      title: 'Hockey',
      meta: 'Hockey Centre, Sector 18; Sector 42 complex',
      description:
        "A prominent sport in the city's organised sports infrastructure, with dedicated hockey facilities.",
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [
        { label: 'Sector 18 Hockey Centre', lat: 30.7302, lng: 76.7884 },
        { label: 'Sector 42 Complex', lat: 30.7261, lng: 76.7432 },
      ],
    },
    {
      number: 3,
      title: 'Cricket',
      meta: 'Cricket Stadium, Sector 16',
      description:
        'Chandigarh has a long-established cricket ground and organised coaching/training activity.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [
        { label: 'Sector 16 Cricket Stadium', lat: 30.7416, lng: 76.7748 },
      ],
    },
    {
      number: 4,
      title: 'Athletics and track events',
      meta: 'Sports Complexes, Sectors 7 and 46',
      description:
        'Track-and-field training and competitions form part of the city’s public sports facilities.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [
        { label: 'Sector 7 Complex', lat: 30.735, lng: 76.8043 },
        { label: 'Sector 46 Complex', lat: 30.7047, lng: 76.7662 },
      ],
    },
    {
      number: 5,
      title: 'Badminton',
      meta: 'Sectors 7, 42, 43 and 50 complexes',
      description:
        'Indoor badminton courts support recreational play, coaching and competition.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [
        { label: 'Sector 7', lat: 30.735, lng: 76.8043 },
        { label: 'Sector 42', lat: 30.7261, lng: 76.7432 },
        { label: 'Sector 43', lat: 30.7191, lng: 76.7488 },
        { label: 'Sector 50', lat: 30.6953, lng: 76.7435 },
      ],
    },
    {
      number: 6,
      title: 'Gymnastics',
      meta: 'Sectors 7 and 43',
      description:
        "Dedicated gymnastics facilities make this a notable discipline in Chandigarh's sports network.",
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [
        { label: 'Sector 7 Complex', lat: 30.735, lng: 76.8043 },
        { label: 'Sector 43 Complex', lat: 30.7191, lng: 76.7488 },
      ],
    },
    {
      number: 7,
      title: 'Table tennis',
      meta: 'Table Tennis Hall, Sector 23; other complexes',
      description:
        'A recognised indoor sport with a dedicated table-tennis hall.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [
        { label: 'Table Tennis Hall, Sector 23', lat: 30.741, lng: 76.7658 },
      ],
    },
    {
      number: 8,
      title: 'Boxing, wrestling and judo',
      meta: 'Sector 42 Sports Complex',
      description:
        'The Sector 42 complex includes facilities for several combat sports and strength disciplines.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [
        { label: 'Sector 42 Sports Complex', lat: 30.7261, lng: 76.7432 },
      ],
    },
    {
      number: 9,
      title: 'Football',
      meta: 'Football Centre, Sector 17; Sector 42 and 46 facilities',
      description:
        'Football is supported through designated centres and multi-sport complexes.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [
        { label: 'Sector 17 Football Centre', lat: 30.7398, lng: 76.7827 },
        { label: 'Sector 42 Complex', lat: 30.7261, lng: 76.7432 },
        { label: 'Sector 46 Complex', lat: 30.7047, lng: 76.7662 },
      ],
    },
    {
      number: 10,
      title: 'Kabaddi, Kho-Kho, handball, basketball and volleyball',
      meta: 'Primarily Sector 42 and other multi-sport complexes',
      description:
        "These team sports are included in the city's organised sports-facility network.",
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [
        { label: 'Sector 42 Sports Complex', lat: 30.7261, lng: 76.7432 },
      ],
    },
  ] satisfies readonly GuideItem[],
} as const;

export const GETAWAYS_SECTION = {
  id: 'getaways',
  heading: '3. Ten tourist destinations around Chandigarh',
  subIntro:
    'The list has been revised to include all six requested destinations. Distances are approximate road distances from central Chandigarh.',
  items: [
    {
      number: 1,
      title: 'Manali',
      meta: 'Approx. 290–310 km',
      description:
        'A popular Himalayan destination known for mountain scenery, the Beas River, Solang Valley and access to high-altitude excursions. Allow a full travel day; road conditions can affect journey time.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [{ label: 'Manali, HP', lat: 32.2432, lng: 77.1892 }],
      distanceCategory: 'over-100',
    },
    {
      number: 2,
      title: 'Mussoorie',
      meta: 'Approx. 200–220 km',
      description:
        'A hill station in Uttarakhand known for Himalayan views, Mall Road, viewpoints and nearby nature walks. Journey time varies with traffic and hill-road conditions.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [{ label: 'Mussoorie, UK', lat: 30.4585, lng: 78.0737 }],
      distanceCategory: 'over-100',
    },
    {
      number: 3,
      title: 'Haridwar',
      meta: 'Approx. 190–210 km',
      description:
        'A major pilgrimage city on the Ganga, known for Har Ki Pauri, riverfront ghats and the evening Ganga Aarti.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [
        { label: 'Har Ki Pauri, Haridwar', lat: 29.9566, lng: 78.1709 },
      ],
      distanceCategory: 'over-100',
    },
    {
      number: 4,
      title: 'Shimla',
      meta: 'Approx. 110–120 km',
      description:
        'Himachal Pradesh’s capital, known for colonial-era architecture, The Ridge, Mall Road and mountain views.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [{ label: 'Shimla, HP', lat: 31.1044, lng: 77.1666 }],
      distanceCategory: 'over-100',
    },
    {
      number: 5,
      title: 'Parwanoo and Timber Trail',
      meta: 'Approx. 30–35 km',
      description:
        'A foothill destination known for mountain views and the Timber Trail cable-car experience; check current operations and weather before travelling.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [
        { label: 'Timber Trail, Parwanoo', lat: 30.8211, lng: 76.9899 },
      ],
      distanceCategory: 'under-50',
    },
    {
      number: 6,
      title: 'Morni Hills',
      meta: 'Approx. 45 km',
      description:
        'A hill destination in Haryana known for forested landscapes, viewpoints and outdoor excursions.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [{ label: 'Morni Hills, HR', lat: 30.7, lng: 77.0833 }],
      distanceCategory: 'under-50',
    },
    {
      number: 7,
      title: 'Yadavindra Gardens (Pinjore Gardens)',
      meta: 'Approx. 22 km',
      description:
        'A historic Mughal-style garden with terraces, water channels, pavilions and landscaped grounds.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [{ label: 'Pinjore Gardens', lat: 30.7933, lng: 76.9133 }],
      distanceCategory: 'under-50',
    },
    {
      number: 8,
      title: 'Chhatbir Zoo',
      meta: 'Approx. 20 km',
      description:
        'A large zoological park and family day-trip destination near Zirakpur. Check safari timings and ticket rules in advance.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [
        { label: 'Chhatbir Zoo, Zirakpur', lat: 30.6039, lng: 76.7925 },
      ],
      distanceCategory: 'under-50',
    },
    {
      number: 9,
      title: 'National Cactus and Succulent Botanical Garden',
      meta: 'Approx. 12 km; Panchkula',
      description:
        'A specialist botanical garden with an extensive collection of cacti and succulents.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [
        { label: 'Cactus Garden, Panchkula', lat: 30.6977, lng: 76.8508 },
      ],
      distanceCategory: 'under-50',
    },
    {
      number: 10,
      title: 'Tikkar Taal',
      meta: 'Approx. 50 km; Morni',
      description:
        'A pair of scenic lakes in the Morni Hills area, popular for a peaceful nature outing.',
      linkLabel: OFFICIAL_LINK_LABEL,
      linkUrl: OFFICIAL_INFO_URL,
      mapLocations: [{ label: 'Tikkar Taal, Morni', lat: 30.6566, lng: 77.0803 }],
      distanceCategory: 'under-50',
    },
  ] satisfies readonly GuideItem[],
} as const;

export const VISITOR_LINKS_SECTION = {
  id: 'links',
  heading: '4. Useful visitor links and assistance',
  items: [
    {
      label: 'Chandigarh Tourism – official visitor information',
      url: 'https://chandigarhtourism.gov.in',
      domain: 'chandigarhtourism.gov.in',
    },
    {
      label: 'Chandigarh Tourism – ticket dashboard',
      url: 'https://chandigarhtourism.gov.in',
      domain: 'chandigarhtourism.gov.in',
    },
    {
      label: 'Chandigarh Tourism – travel desk and visitor assistance',
      url: 'https://chandigarhtourism.gov.in',
      domain: 'chandigarhtourism.gov.in',
    },
    {
      label: 'Chandigarh Tourism – pocket-friendly attractions and entry information',
      url: 'https://chandigarhtourism.gov.in',
      domain: 'chandigarhtourism.gov.in',
    },
    {
      label: 'Panchkula District – official tourist places',
      url: 'https://panchkula.nic.in/tourist-places',
      domain: 'panchkula.nic.in',
    },
    {
      label: 'Incredible India – Chandigarh destination guide',
      url: 'https://www.incredibleindia.gov.in/en/chandigarh',
      domain: 'incredibleindia.gov.in',
    },
    {
      label: 'Chandigarh Sports Department – sports facilities',
      url: 'https://sportsdeptt.chd.gov.in',
      domain: 'sportsdeptt.chd.gov.in',
    },
    {
      label: 'Chandigarh District – Sports and Youth',
      url: 'https://chandigarhdistrict.nic.in',
      domain: 'chandigarhdistrict.nic.in',
    },
    {
      label: 'Himachal Pradesh Tourism – official website',
      url: 'https://himachaltourism.gov.in',
      domain: 'himachaltourism.gov.in',
    },
    {
      label: 'Uttarakhand Tourism – official website',
      url: 'https://uttarakhandtourism.gov.in',
      domain: 'uttarakhandtourism.gov.in',
    },
  ] satisfies readonly OfficialDirectoryLink[],
  helplineText:
    'Chandigarh Tourism helpline: 1800 180 2116 (confirm current availability on the official travel-desk page).',
  helplineHref: 'tel:18001802116',
} as const;

export const PRACTICAL_NOTES_SECTION = {
  id: 'notes',
  heading: '5. Practical visitor notes',
  notes: [
    'Distances are approximate road distances from central Chandigarh and may vary by starting point, route and traffic. Manali, Mussoorie and Haridwar are longer trips; plan overnight stays where appropriate.',
    'Check attraction opening days, timings, entry fees and ticket availability on the official Chandigarh Tourism ticket dashboard before visiting.',
    'Capitol Complex access may involve registration or a guided visit; confirm the current procedure in advance.',
    'For Sukhna Lake activities, check current boating and water-sport availability, as operations can vary.',
    'For sports venues, confirm whether facilities are open to visitors, whether booking is required and whether coaching sessions affect access.',
    'For hill destinations, allow extra travel time and check weather, traffic and road conditions before departure.',
    'Carry water, sun protection and comfortable walking shoes; follow local rules and site conservation instructions.',
  ] as readonly string[],
  footerDisclaimer:
    'Prepared as a visitor-planning reference. Always verify current details with the linked official source.',
} as const;
