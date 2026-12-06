import type { ImageMetadata } from 'astro';

// Group hero is user-supplied; source/licence not independently verified — confirm
// usage rights before going live, or swap for a licensed equivalent.
import groupTravelSunset from '../assets/hero/group-travel-sunset.jpg';
// Temple hero from Pexels (Pexels License — free for commercial use, no attribution).
// Source: https://www.pexels.com/photo/34148386/
import templeGopuram from '../assets/hero/temple-gopuram.jpg';
// Honeymoon feature photo by Asad Photo Maldives on Unsplash (Unsplash License —
// free for commercial use, no attribution required).
import honeymoonCouple from '../assets/hero/honeymoon-couple.jpg';
import swissAlpineVillage from '../assets/hero/swiss-alpine-village.jpg';
import hawaMahalJaipur from '../assets/hero/hawa-mahal-jaipur.jpg';
import rockCutTempleHall from '../assets/hero/rock-cut-temple-hall.jpg';
import gangaAarti from '../assets/heritage-tour-of-india.jpg';
// Family feature photo from Pexels (Pexels License — free for commercial use, no
// attribution required). Source: https://www.pexels.com/photo/12932347/
import familyWithKids from '../assets/hero/family-with-kids.jpg';
// Trip-planning photo from Pexels (Pexels License — free for commercial use, no
// attribution required). Source: https://www.pexels.com/photo/6108074/
import tripPlanningMap from '../assets/hero/trip-planning-map.jpg';

// Line-icon inner markup, drawn in a 24×24 viewBox with the site's stroke style.
export const ICONS: Record<string, string> = {
  listen: '<path d="M21 14a2 2 0 0 1-2 2H8l-4 3V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z" />',
  pin: '<path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" />',
  checklist: '<path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" /><path d="M8.5 11.5l3 3 7-7" />',
  hotel: '<path d="M3 18v-5.5A2.5 2.5 0 0 1 5.5 10H19a2 2 0 0 1 2 2v6" /><path d="M3 15h18" /><path d="M7 10V8.5A1.5 1.5 0 0 1 8.5 7h4A1.5 1.5 0 0 1 14 8.5V10" />',
  calendar: '<rect x="4" y="5" width="16" height="16" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" />',
  phone: '<path d="M3 5a2 2 0 0 1 2-2h2.3a1 1 0 0 1 .95.68l1.1 3.3a1 1 0 0 1-.4 1.15l-1.8 1.2a11 11 0 0 0 5 5l1.2-1.8a1 1 0 0 1 1.15-.4l3.3 1.1a1 1 0 0 1 .68.95V19a2 2 0 0 1-2 2A16 16 0 0 1 3 5z" />',
  people: '<circle cx="9" cy="9" r="3" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0" /><path d="M16 6.4a3 3 0 0 1 0 5.9" /><path d="M17.8 19a5.5 5.5 0 0 0-2.6-4.7" />',
  guide: '<circle cx="12" cy="8" r="3.5" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" />',
  pace: '<circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" />',
  heart: '<path d="M12 20s-7-4.6-9.2-9A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 9.2 5C19 15.4 12 20 12 20z" />',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3z" /><path d="M9 11.5l2 2 4-4.2" />',
  leaf: '<path d="M5 20c0-7 4-12 14-13-1 10-6 14-13 13z" /><path d="M8 17c3-4 6-6 9-7" />',
  temple: '<path d="M12 3l9 5H3z" /><path d="M5 8v9M9.5 8v9M14.5 8v9M19 8v9" /><path d="M3 21h18" />',
  droplet: '<path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z" />',
};

export type Highlight = { kind: 'region' | 'country'; slug: string; label?: string };

export interface StylePage {
  slug: string;
  eyebrow: string;
  h1: string;
  intro: string;
  heroImg: ImageMetadata;
  heroAlt: string;
  waMessage: string;
  secondaryHref: string;
  secondaryLabel: string;
  handleHeading?: string;
  handle?: { title: string; body: string; icon: keyof typeof ICONS }[];
  // Optional numbered process timeline (with a side image), like the About page.
  process?: {
    heading: string;
    steps: { n: string; title: string; body: string }[];
    image: ImageMetadata;
    imageAlt: string;
  };
  highlightsHeading: string;
  highlightsBlurb: string;
  highlights: Highlight[];
  audienceHeading: string;
  audience: string[];
  ticks: string[];
  customiseText?: string;
  // Optional editorial bands (image + copy), shown just under the hero. Each one
  // alternates the image side, so two read as a pair.
  features?: {
    eyebrow: string;
    title: string;
    blurb: string;
    bullets: string[];
    image: ImageMetadata;
    imageAlt: string;
  }[];
  // Optional deep-dive blocks, used only on the pilgrimage page for now.
  jyotirlingas?: {
    heading: string;
    blurb: string;
    image: ImageMetadata;
    imageAlt: string;
    items: { name: string; place: string }[];
  };
  pushkaram?: {
    heading: string;
    blurb: string;
    note: string;
    image: ImageMetadata;
    imageAlt: string;
    rivers: { name: string; sign: string }[];
  };
}

export const STYLE_PAGES: StylePage[] = [
  {
    slug: 'group-tours',
    eyebrow: 'Travel as a group',
    h1: 'Group tours, planned to keep everyone together',
    intro:
      'For friends, extended families, colleagues and community or temple groups — we organise the whole party as one, so the only thing anyone has to do is show up and enjoy the trip.',
    heroImg: groupTravelSunset,
    heroAlt: 'A large group holding hands and leaping on a beach at sunset',
    waMessage: "Hi Charrish Travels, I'd like to plan a group tour.",
    secondaryHref: '/tours/domestic',
    secondaryLabel: 'Browse destinations',
    handleHeading: 'What we handle for groups',
    handle: [
      { title: 'One coordinator', body: 'A single planner organises the whole group, so nobody is left chasing details.', icon: 'phone' },
      { title: 'Group-rate stays', body: 'Hotels and transport booked at group rates, with rooms blocked together.', icon: 'hotel' },
      { title: 'A tour manager', body: 'On bigger trips, someone travels with you to keep each day running smoothly.', icon: 'guide' },
      { title: 'Everyone together', body: 'Vehicles and timings sized to the group, so you move and arrive as one.', icon: 'people' },
      { title: 'Paced for all ages', body: 'Comfortable pacing and shorter walks wherever the group needs them.', icon: 'pace' },
      { title: 'Private or shared', body: 'Travel as your own private group, or join a scheduled shared departure.', icon: 'calendar' },
    ],
    highlightsHeading: 'Popular group trips',
    highlightsBlurb: 'A few routes groups love — each one planned around your dates and your numbers.',
    highlights: [
      { kind: 'region', slug: 'kerala' },
      { kind: 'region', slug: 'rajasthan' },
      { kind: 'region', slug: 'himachal-pradesh' },
      { kind: 'region', slug: 'goa' },
      { kind: 'region', slug: 'uttarakhand' },
      { kind: 'region', slug: 'tamil-nadu' },
    ],
    audienceHeading: 'Who it is for',
    audience: ['Extended families', 'Friend groups', 'Office & club trips', 'Senior groups', 'Temple & satsang groups', 'School & college trips'],
    ticks: ['One planner for the whole group', 'Group rates on hotels & transport', 'A tour manager on bigger trips'],
  },
  {
    slug: 'family-holidays',
    eyebrow: 'Honeymoon',
    h1: 'Quiet escapes for two — and holidays the whole family loves',
    intro:
      'Honeymoons planned for a little romance and a lot of calm, and family trips that work for toddlers and grandparents on the same itinerary. We handle the comfort so you can simply be together.',
    heroImg: swissAlpineVillage,
    heroAlt: 'Wooden chalets beneath a Swiss alpine peak',
    waMessage: "Hi Charrish Travels, I'd like to plan a honeymoon or family holiday.",
    secondaryHref: '/tours/international',
    secondaryLabel: 'Browse destinations',
    handleHeading: 'What we handle for families & couples',
    handle: [
      { title: 'Paced for every age', body: 'Relaxed days that work for little ones and grandparents alike.', icon: 'pace' },
      { title: 'The right rooms', body: 'Family and interconnecting rooms, or a quiet room for two.', icon: 'hotel' },
      { title: 'Honeymoon touches', body: 'Candle-lit dinners, room decor and private moments arranged.', icon: 'heart' },
      { title: 'Comfort for elders', body: 'Shorter walks, wheelchair help and easy transfers where needed.', icon: 'shield' },
      { title: 'Things kids enjoy', body: 'Activities and stops chosen so the little ones stay happy.', icon: 'people' },
      { title: 'One planner throughout', body: 'The same person, reachable before, during and after the trip.', icon: 'phone' },
    ],
    highlightsHeading: 'Loved by families & couples',
    highlightsBlurb: 'Easy-going favourites for a first family trip or a honeymoon to remember.',
    highlights: [
      { kind: 'region', slug: 'kerala' },
      { kind: 'country', slug: 'maldives' },
      { kind: 'region', slug: 'goa' },
      { kind: 'country', slug: 'switzerland' },
      { kind: 'region', slug: 'andaman-and-nicobar-islands', label: 'Andaman' },
      { kind: 'region', slug: 'himachal-pradesh' },
    ],
    audienceHeading: 'Who it is for',
    audience: ['Couples', 'Honeymooners', 'Multi-generation families', 'Travelling with kids', 'First-time flyers', 'Senior parents'],
    ticks: ['Honeymoon touches & romantic stays', 'Relaxed, all-ages pacing', 'Comfort and help for elders'],
    features: [
      {
        eyebrow: 'Just the two of you',
        title: 'Honeymoons & quiet escapes',
        blurb:
          'For couples and honeymooners, we plan the romance and the calm — an overwater villa or a hill retreat, sunset dinners, and privacy whenever you want it.',
        bullets: ['Romantic stays & room upgrades', 'Candle-lit dinners arranged', 'Slow mornings and private moments'],
        image: honeymoonCouple,
        imageAlt: 'A couple embracing at sunset by an overwater resort',
      },
      {
        eyebrow: 'For the whole family',
        title: 'Trips the kids and grandparents both love',
        blurb:
          'Days paced so little ones stay happy and elders stay comfortable — easy transfers, the right rooms, and stops everyone looks forward to.',
        bullets: ['Relaxed, all-ages pacing', 'Family & interconnecting rooms', 'Kid-friendly stops and activities'],
        image: familyWithKids,
        imageAlt: 'Parents and their child on a sunny mountain-village holiday',
      },
    ],
  },
  {
    slug: 'custom-tours',
    eyebrow: 'Built from scratch',
    h1: 'Fully custom trips, designed around you',
    intro:
      "Customisation isn't a feature we add on — it's our main service. Instead of fitting you into a fixed package, we build the itinerary around how you want to travel, from a blank page.",
    heroImg: hawaMahalJaipur,
    heroAlt: 'Hawa Mahal, Jaipur',
    waMessage: "Hi Charrish Travels, I'd like a fully custom itinerary.",
    secondaryHref: '/tours/domestic',
    secondaryLabel: 'Browse destinations',
    process: {
      heading: 'Every itinerary starts as an empty page',
      image: tripPlanningMap,
      imageAlt: 'Planning a route over a large map with a notebook, camera and coffee',
      steps: [
        { n: '01', title: 'We listen first', body: 'Who is travelling, what the trip is for, the pace that suits you, the budget you have in mind, and the things you would rather not do.' },
        { n: '02', title: 'We draft a route', body: 'A first itinerary with real distances, honest travel times and stays chosen for where you actually need to be each night.' },
        { n: '03', title: 'We reshape it with you', body: 'Cut what does not excite you. We swap, re-pace and rebalance until the plan reads like your trip rather than ours.' },
        { n: '04', title: 'We arrange everything', body: 'Vehicles, hotels, guides, visas, darshan assistance and the logistics between them — booked and confirmed before you leave.' },
        { n: '05', title: 'We stay reachable', body: 'One point of contact from the first message to your return, so a change of plan on the road is a phone call, not a problem.' },
      ],
    },
    highlightsHeading: 'Go anywhere',
    highlightsBlurb: 'India or abroad, one place or several — a custom trip can start anywhere on the map.',
    highlights: [
      { kind: 'region', slug: 'kerala' },
      { kind: 'region', slug: 'rajasthan' },
      { kind: 'country', slug: 'switzerland' },
      { kind: 'country', slug: 'uae', label: 'Dubai' },
      { kind: 'country', slug: 'thailand' },
      { kind: 'country', slug: 'maldives' },
    ],
    audienceHeading: 'Who it is for',
    audience: ['Anyone, really', 'Special occasions', 'Multi-country trips', 'Slow travel', 'Bucket-list journeys', 'Business + leisure'],
    ticks: ['No fixed packages — ever', 'Every detail shaped to you', 'Change anything, anytime'],
    customiseText: "This is the whole idea: nothing is fixed. Tell us what you'd change and we'll rebuild the trip around you.",
  },
  {
    slug: 'pilgrimage-tours',
    eyebrow: 'Pilgrimage & temples',
    h1: 'Temple & pilgrimage tours, with every detail taken care of',
    intro:
      'Spiritual journeys planned around the temples themselves — darshan, timings and comfort all arranged — so elders travel with ease and every day is unhurried and meaningful.',
    heroImg: templeGopuram,
    heroAlt: 'A vividly carved and painted South Indian temple gopuram against a blue sky',
    waMessage: "Hi Charrish Travels, I'd like to plan a pilgrimage tour.",
    secondaryHref: '/tours/domestic',
    secondaryLabel: 'Browse destinations',
    handleHeading: 'What we handle on a yatra',
    handle: [
      { title: 'Darshan assistance', body: 'Help with darshan, special-entry and queue logistics where available.', icon: 'temple' },
      { title: 'Pure-veg & Jain meals', body: 'Sattvic, vegetarian and Jain food arranged throughout the journey.', icon: 'leaf' },
      { title: 'Timed around the temple', body: 'Travel planned around aarti, opening hours and auspicious timings.', icon: 'pace' },
      { title: 'Comfort for elders', body: 'Shorter walks, palki and transport help, and restful stays.', icon: 'shield' },
      { title: 'Stays near the temples', body: 'Trusted hotels and dharamshalas close to the sites.', icon: 'hotel' },
      { title: 'Guidance on the ground', body: 'Pandit and guide support so the rituals go smoothly.', icon: 'guide' },
    ],
    highlightsHeading: 'Popular pilgrimages',
    highlightsBlurb: 'Well-loved circuits across India — combine them or plan one at your own pace.',
    highlights: [
      { kind: 'region', slug: 'uttarakhand', label: 'Char Dham' },
      { kind: 'region', slug: 'andhra-pradesh', label: 'Tirupati' },
      { kind: 'region', slug: 'uttar-pradesh', label: 'Kashi / Varanasi' },
      { kind: 'region', slug: 'tamil-nadu', label: 'Temple trail' },
      { kind: 'region', slug: 'maharashtra', label: 'Shirdi' },
      { kind: 'region', slug: 'jammu-and-kashmir', label: 'Vaishno Devi' },
    ],
    audienceHeading: 'Who it is for',
    audience: ['Senior parents', 'Family yatras', 'First-time pilgrims', 'Temple groups', 'Char Dham & Do Dham', 'South India circuits'],
    ticks: ['Darshan & timings handled', 'Pure-veg / Jain meals throughout', 'Comfort and care for elders'],
    jyotirlingas: {
      heading: 'The 12 Jyotirlingas',
      blurb:
        'The Dwadasha Jyotirlingas are the twelve most revered abodes of Lord Shiva, where he is worshipped as a lingam of light. We plan a single shrine, a regional pair, or the full circuit across the country — paced in comfort, with darshan and travel handled.',
      image: rockCutTempleHall,
      imageAlt: 'Pilgrims in the carved, pillared hall of an ancient rock-cut temple',
      items: [
        { name: 'Somnath', place: 'Gujarat' },
        { name: 'Mallikarjuna', place: 'Srisailam, Andhra Pradesh' },
        { name: 'Mahakaleshwar', place: 'Ujjain, Madhya Pradesh' },
        { name: 'Omkareshwar', place: 'Madhya Pradesh' },
        { name: 'Kedarnath', place: 'Uttarakhand' },
        { name: 'Bhimashankar', place: 'Maharashtra' },
        { name: 'Kashi Vishwanath', place: 'Varanasi, Uttar Pradesh' },
        { name: 'Trimbakeshwar', place: 'Nashik, Maharashtra' },
        { name: 'Baidyanath', place: 'Deoghar, Jharkhand' },
        { name: 'Nageshwar', place: 'Dwarka, Gujarat' },
        { name: 'Rameshwaram', place: 'Tamil Nadu' },
        { name: 'Grishneshwar', place: 'Ellora, Maharashtra' },
      ],
    },
    pushkaram: {
      heading: 'River Pushkaralu',
      blurb:
        'Pushkaram is a twelve-day festival honouring India’s sacred rivers. Each river has its Pushkaram once every twelve years — when Jupiter (Brihaspati) enters that river’s zodiac sign — and pilgrims gather for a holy dip, pitru tarpana and river worship at the ghats.',
      note:
        'The Godavari and Krishna Pushkaralu draw the largest crowds in the South. We book stays well in advance, arrange ghat access and keep the days comfortable for elders through the rush.',
      image: gangaAarti,
      imageAlt: 'Evening aarti performed with a flame at a sacred river ghat',
      rivers: [
        { name: 'Ganga', sign: 'Aries' },
        { name: 'Narmada', sign: 'Taurus' },
        { name: 'Saraswati', sign: 'Gemini' },
        { name: 'Yamuna', sign: 'Cancer' },
        { name: 'Godavari', sign: 'Leo' },
        { name: 'Krishna', sign: 'Virgo' },
        { name: 'Kaveri', sign: 'Libra' },
        { name: 'Bhima', sign: 'Scorpio' },
        { name: 'Tapti', sign: 'Sagittarius' },
        { name: 'Tungabhadra', sign: 'Capricorn' },
        { name: 'Sindhu', sign: 'Aquarius' },
        { name: 'Pranhita', sign: 'Pisces' },
      ],
    },
  },
];
