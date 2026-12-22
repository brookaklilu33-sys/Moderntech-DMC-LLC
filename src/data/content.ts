export const MEDIA_ASSETS = {
  logoStacked: '/img/logo.webp',
  heroAddisTower: '/img/hero-addis.webp',
  hotelSheraton: '/img/hotel-sheraton.webp',
  hotelSkylight: '/img/hotel-skylight.webp',
  hotelHilton: '/img/hotel-hilton.webp',
  hotelHyatt: '/img/hotel-hyatt.webp',
  fleetLandCruiser: '/img/fleet-land-cruiser.webp',
  fleetPrado: '/img/fleet-prado.webp',
  fleetSedan: '/img/fleet-sedan.webp',
  fleetHiace: '/img/fleet-hiace.webp',
  fleetCoaster: '/img/fleet-coaster.webp',
  driverPersonal247: '/img/driver-personal.webp',
  flightsLounge: '/img/flights-lounge.webp',
  conferenceHall: '/img/conference-hall.webp',
} as const;

export const IMAGE_META = {
  logoStacked: { width: 320, height: 360 },
  heroAddisTower: {
    width: 768,
    height: 1024,
    srcSet: '/img/hero-addis-480.webp 480w, /img/hero-addis.webp 768w',
  },
  driverPersonal247: {
    width: 1200,
    height: 670,
    srcSet: '/img/driver-personal-640.webp 640w, /img/driver-personal.webp 1200w',
  },
  flightsLounge: {
    width: 1040,
    height: 580,
    srcSet: '/img/flights-lounge-640.webp 640w, /img/flights-lounge.webp 1040w',
  },
  conferenceHall: {
    width: 1200,
    height: 670,
    srcSet: '/img/conference-hall-640.webp 640w, /img/conference-hall.webp 1200w',
  },
} as const;

export const COMPANY_CONTACT = {
  brandName: 'Moderntech DMC',
  tagline: 'Everything Addis Ababa. One Trusted Partner.',
  promise: 'One contact. Multiple services. Local expertise. Better coordination.',
  email: 'trade@moderntechethiopia.com',
  city: 'Addis Ababa, Ethiopia',
} as const;

export const HERO_PROMISE_PILLARS = [
  { index: '01', label: 'One Contact' },
  { index: '02', label: 'Multiple Services' },
  { index: '03', label: 'Local Expertise' },
  { index: '04', label: 'Better Coordination' },
] as const;

export const COP32_PILLARS = [
  {
    key: 'FLIGHT',
    title: 'Flight',
    description:
      'Coordinate international and domestic airline booking assistance.',
  },
  {
    key: 'HOTEL',
    title: 'Hotel',
    description:
      'Find suitable accommodation across premium, mid-range, and budget categories.',
  },
  {
    key: 'AIRPORT',
    title: 'Airport',
    description:
      'Arrange airport reception and private transfers.',
  },
  {
    key: 'TRANSPORT',
    title: 'Transport',
    description:
      'Provide coordinated access to executive vehicles, SUVs, vans, and buses.',
  },
  {
    key: 'DRIVERS',
    title: 'Drivers',
    description:
      'Arrange professional personal drivers and scheduled transportation.',
  },
  {
    key: 'CONFERENCE',
    title: 'Conference',
    description:
      'Coordinate daily movements, meeting arrangements, and event-related logistics.',
  },
  {
    key: 'HOSPITALITY',
    title: 'Hospitality',
    description:
      'Assist with restaurants, business meetings, and guest arrangements.',
  },
  {
    key: 'LOCAL SUPPORT',
    title: 'Local Support',
    description:
      'Provide local coordination throughout the confirmed visit.',
  },
] as const;

export interface HotelExample {
  id: string;
  name: string;
  category: string;
  district: string;
  description: string;
  image?: string;
  imageSrcSet?: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  imagePosition?: string;
  officialGalleryUrl: string;
  officialSiteUrl: string;
  photoCreditLabel?: string;
  photoCreditUrl?: string;
  usesGooglePlacesPhoto?: boolean;
  googlePlacesQuery?: string;
}

export const HOTEL_NETWORK_EXAMPLES: HotelExample[] = [
  {
    id: 'sheraton-addis',
    name: 'Sheraton Addis',
    category: 'Luxury Diplomatic Flagship',
    district: 'Taitu Street, Addis Ababa',
    description:
      'Landmark luxury hotel in central Addis Ababa featuring formal gardens, the iconic musical fountain courtyard, and meeting spaces suited for VIPs and high-level institutional stays.',
    image: MEDIA_ASSETS.hotelSheraton,
    imageSrcSet: '/img/hotel-sheraton-480.webp 480w, /img/hotel-sheraton.webp 800w',
    imageWidth: 800,
    imageHeight: 600,
    imageAlt:
      'Actual exterior courtyard and musical fountain of Sheraton Addis on Taitu Street, Addis Ababa',
    imagePosition: 'object-center',
    officialGalleryUrl:
      'https://www.marriott.com/en-us/hotels/addlc-sheraton-addis-a-luxury-collection-hotel-addis-ababa/photos/',
    officialSiteUrl:
      'https://www.marriott.com/en-us/hotels/addlc-sheraton-addis-a-luxury-collection-hotel-addis-ababa/overview/',
    photoCreditLabel: 'Photo: Francisco Anzola · CC BY 2.0 (Wikimedia Commons)',
    photoCreditUrl:
      'https://commons.wikimedia.org/wiki/File:Sheraton_hotel_(24606984094).jpg',
  },
  {
    id: 'skylight-hotel',
    name: 'Ethiopian Skylight Hotel',
    category: 'Airport & Conference Hub',
    district: 'Bole International Airport area, Addis Ababa',
    description:
      'Major contemporary hotel complex adjacent to Bole International Airport offering extensive guest rooms, dining venues, and large conference facilities for international delegations.',
    image: MEDIA_ASSETS.hotelSkylight,
    imageSrcSet: '/img/hotel-skylight-480.webp 480w, /img/hotel-skylight.webp 800w',
    imageWidth: 800,
    imageHeight: 533,
    imageAlt:
      'Actual main building facade and entrance canopy of Ethiopian Skylight Hotel in the Bole International Airport area, Addis Ababa',
    imagePosition: 'object-center',
    officialGalleryUrl: 'https://dev.ethiopianskylighthotel.com/gallery',
    officialSiteUrl: 'https://dev.ethiopianskylighthotel.com/virtual-tours',
    photoCreditLabel:
      'Photo: Office of the Prime Minister of Ethiopia · Public Domain',
    photoCreditUrl:
      'https://commons.wikimedia.org/wiki/File:Ethiopian_Skylight_Hotel.jpg',
  },
  {
    id: 'hilton-addis',
    name: 'Hilton Addis Ababa',
    category: 'Diplomatic & Business Classic',
    district: 'Menelik II Avenue, Addis Ababa',
    description:
      'Established garden-set international hotel on Menelik II Avenue with distinctive Ethiopian-inspired architecture, outdoor grounds, and convenient access to ministries and embassies.',
    image: MEDIA_ASSETS.hotelHilton,
    imageSrcSet: '/img/hotel-hilton-480.webp 480w, /img/hotel-hilton.webp 760w',
    imageWidth: 760,
    imageHeight: 534,
    imageAlt:
      'Actual exterior facade, balconies, colonnade, and gardens of Hilton Addis Ababa on Menelik II Avenue',
    imagePosition: 'object-top',
    officialGalleryUrl:
      'https://www.hilton.com/en/hotels/addhitw-hilton-addis-ababa/gallery/',
    officialSiteUrl: 'https://www.hilton.com/en/hotels/addhitw-hilton-addis-ababa/',
    photoCreditLabel: 'Photo: Ninaras · CC BY-SA 4.0 (Wikimedia Commons)',
    photoCreditUrl:
      'https://commons.wikimedia.org/wiki/File:Hotel_Hilton_in_Addis_Abeba.jpg',
  },
  {
    id: 'hyatt-regency',
    name: 'Hyatt Regency Addis Ababa',
    category: 'Modern Executive Standard',
    district: 'Meskel Square, Addis Ababa',
    description:
      'Contemporary international business hotel positioned at Meskel Square, connecting delegates directly with Kazanchis, UNECA, and central Addis Ababa conference districts.',
    image: MEDIA_ASSETS.hotelHyatt,
    imageSrcSet: '/img/hotel-hyatt-480.webp 480w, /img/hotel-hyatt.webp 800w',
    imageWidth: 800,
    imageHeight: 450,
    imageAlt:
      'Actual night exterior view of Hyatt Regency Addis Ababa at Meskel Square showing illuminated signage and main facade',
    imagePosition: 'object-[40%_50%]',
    officialGalleryUrl:
      'https://www.hyatt.com/hyatt-regency/en-US/addra-hyatt-regency-addis-ababa/gallery',
    officialSiteUrl:
      'https://www.hyatt.com/hyatt-regency/en-US/addra-hyatt-regency-addis-ababa',
    photoCreditLabel: 'Official Hyatt Regency Addis Ababa exterior photograph',
    photoCreditUrl:
      'https://www.hyatt.com/hyatt-regency/en-US/addra-hyatt-regency-addis-ababa/gallery',
    googlePlacesQuery:
      'Hyatt Regency Addis Ababa, Meskel Square, Addis Ababa, Ethiopia',
  },
];

export const HOTEL_SERVICE_CAPABILITIES = [
  'Premium hotel reservations',
  'Executive accommodation',
  'Business hotel bookings',
  'Mid-range hotel options',
  'Budget-conscious accommodation',
  'Delegation room blocks',
  'Multi-room reservations',
  'Extended-stay arrangements',
  'Hotel comparison based on location, budget, and requirements',
  'Coordination of special guest requests',
  'Hotel-to-conference transportation',
] as const;

export interface FleetCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  inquiryServiceLabel: string;
  description: string;
  image: string;
  imageSrcSet: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  imagePosition?: string;
  idealFor: string;
  featured?: boolean;
}

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: 'land-cruiser',
    index: '01',
    title: 'Toyota Land Cruiser',
    subtitle: 'Our Signature Executive Transportation Option',
    inquiryServiceLabel: 'Toyota Land Cruiser',
    description:
      'Premium SUVs with professional drivers, suitable for executives, VIP guests, and visiting delegations navigating Addis Ababa.',
    image: MEDIA_ASSETS.fleetLandCruiser,
    imageSrcSet:
      '/img/fleet-land-cruiser-640.webp 640w, /img/fleet-land-cruiser.webp 1040w',
    imageWidth: 1040,
    imageHeight: 777,
    imageAlt:
      'White Toyota Land Cruiser 300 Series SUV with a professional Ethiopian driver in modern Addis Ababa',
    imagePosition: 'object-[50%_68%]',
    idealFor: 'VIPs, executives, speakers, and visiting delegations',
    featured: true,
  },
  {
    id: 'prado-suv',
    index: '02',
    title: 'Toyota Prado and Other SUVs',
    subtitle: 'Executive Corporate Mobility',
    inquiryServiceLabel: 'Executive SUV',
    description:
      'Comfortable and practical executive vehicles for corporate transportation, diplomatic meetings, and multi-stop daily schedules.',
    image: MEDIA_ASSETS.fleetPrado,
    imageSrcSet: '/img/fleet-prado-480.webp 480w, /img/fleet-prado.webp 860w',
    imageWidth: 860,
    imageHeight: 642,
    imageAlt:
      'Dark charcoal Toyota Land Cruiser Prado arriving at a contemporary hotel portico in Addis Ababa',
    imagePosition: 'object-[50%_72%]',
    idealFor: 'Corporate managers, consultants, and institutional teams',
  },
  {
    id: 'executive-sedans',
    index: '03',
    title: 'Executive Sedans',
    subtitle: 'Individual Business & Airport Travel',
    inquiryServiceLabel: 'Sedan',
    description:
      'Comfortable sedans coordinated for individual business travelers, bilateral meetings, and direct airport transfers.',
    image: MEDIA_ASSETS.fleetSedan,
    imageSrcSet: '/img/fleet-sedan-480.webp 480w, /img/fleet-sedan.webp 860w',
    imageWidth: 860,
    imageHeight: 642,
    imageAlt:
      'Silver executive Toyota sedan on a palm-lined diplomatic avenue in Addis Ababa',
    imagePosition: 'object-[50%_76%]',
    idealFor: 'Solo business travelers, site visits, and hotel transfers',
  },
  {
    id: 'minivans',
    index: '04',
    title: 'Minivans and Passenger Vans',
    subtitle: 'Bole Airport Pickups & Small Groups',
    inquiryServiceLabel: 'Minivan',
    description:
      'Spacious passenger vans including Toyota HiAce options for families, small teams, airport arrivals, and compact working groups.',
    image: MEDIA_ASSETS.fleetHiace,
    imageSrcSet: '/img/fleet-hiace-480.webp 480w, /img/fleet-hiace.webp 860w',
    imageWidth: 860,
    imageHeight: 642,
    imageAlt:
      'White Toyota HiAce passenger van with airport coordinator outside Bole International Airport arrivals',
    imagePosition: 'object-[50%_62%]',
    idealFor: 'Small delegations, teams, and luggage-equipped arrivals',
  },
  {
    id: 'coaster-buses',
    index: '05',
    title: 'Coaster and Group Buses',
    subtitle: 'Delegation & Summit Group Movements',
    inquiryServiceLabel: 'Coaster or group bus',
    description:
      'Toyota Coaster minibuses and larger group buses arranged for conference participants, large delegations, and scheduled shuttle loops.',
    image: MEDIA_ASSETS.fleetCoaster,
    imageSrcSet: '/img/fleet-coaster-480.webp 480w, /img/fleet-coaster.webp 860w',
    imageWidth: 860,
    imageHeight: 642,
    imageAlt:
      'White Toyota Coaster group shuttle bus boarding corporate delegates in Addis Ababa',
    imagePosition: 'object-[50%_68%]',
    idealFor: 'Large delegations, exhibitors, and conference shuttles',
  },
];

export const PERSONAL_DRIVER_FEATURES = [
  '24/7 driver coordination and availability, subject to advance booking and vehicle confirmation',
  'Personal driver arrangements',
  'Airport pickup and drop-off',
  'Daily executive transportation',
  'Conference transportation',
  'Hotel transfers',
  'Business meeting transportation',
  'Flexible schedules',
  'Professional local coordination',
] as const;

export const AIRLINE_OPTIONS = [
  'Ethiopian Airlines',
  'flydubai',
  'Other available international and regional airlines',
] as const;

export const FLIGHT_SERVICES = [
  'International flight booking assistance',
  'Domestic flight booking assistance',
  'Airline fare comparisons',
  'Business and economy class options',
  'Group flight coordination',
  'Flight schedule assistance',
  'Travel itinerary coordination',
  'Flight changes and support where permitted by the booking provider',
] as const;

export const COMPETITIVE_VALUE_POINTS = [
  'Multiple hotel categories',
  'Competitive fleet sourcing',
  'Different vehicle classes',
  'Available airfare comparisons',
  'Tailored corporate packages',
  'Centralized booking coordination',
  'One point of contact',
] as const;

export const ONE_STOP_JOURNEY = [
  { step: '01', label: 'International Flight' },
  { step: '02', label: 'Bole International Airport' },
  { step: '03', label: 'Personal Driver' },
  { step: '04', label: 'Hotel Check-in' },
  { step: '05', label: 'Conference Transportation' },
  { step: '06', label: 'Business Meetings' },
  { step: '07', label: 'Return Airport Transfer' },
] as const;

export const CONFERENCE_SERVICES = [
  'Conference transportation',
  'Delegate movement coordination',
  'Hotel-to-venue transportation',
  'Meeting venue sourcing',
  'Corporate meeting arrangements',
  'Event equipment coordination',
  'Guest reception',
  'Conference hospitality',
  'Event logistics',
  'On-ground coordination',
] as const;

export interface AddisDistrict {
  id: string;
  name: string;
  category: string;
  searchQuery: string;
  summary: string;
  image: string;
  imageSrcSet: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  imagePosition?: string;
}

// Note: Coordinates, addresses, and Maps URIs are resolved dynamically via Google Maps Places API (New).
export const ADDIS_DISTRICTS: AddisDistrict[] = [
  {
    id: 'bole-airport',
    name: 'Bole International Airport',
    category: 'International Gateway',
    searchQuery: 'Addis Ababa Bole International Airport, Ethiopia',
    summary:
      'Main international arrival hub where our coordinated pickups, flight tracking, and group transfer staging begin.',
    image: '/img/districts/bole-airport.webp',
    imageSrcSet:
      '/img/districts/bole-airport-400.webp 400w, /img/districts/bole-airport.webp 760w',
    imageWidth: 760,
    imageHeight: 500,
    imageAlt: 'Ethiopian Airlines aircraft parked on the tarmac at Bole International Airport, Addis Ababa',
    imagePosition: 'object-center',
  },
  {
    id: 'bole-district',
    name: 'Bole Business District',
    category: 'Hotels & Commercial Hub',
    searchQuery: 'Bole, Addis Ababa, Ethiopia',
    summary:
      'Primary commercial corridor featuring international business hotels, dining venues, airlines, and quick airport access.',
    image: '/img/districts/bole-district.webp',
    imageSrcSet:
      '/img/districts/bole-district-400.webp 400w, /img/districts/bole-district.webp 760w',
    imageWidth: 760,
    imageHeight: 500,
    imageAlt: 'Bole Road commercial corridor and business offices in Addis Ababa',
    imagePosition: 'object-center',
  },
  {
    id: 'kazanchis',
    name: 'Kazanchis',
    category: 'Diplomatic & Hotel District',
    searchQuery: 'Kazanchis, Addis Ababa, Ethiopia',
    summary:
      'Strategic diplomatic quarter adjacent to international agencies, leading five-star hotels, and executive meeting venues.',
    image: '/img/districts/kazanchis.webp',
    imageSrcSet:
      '/img/districts/kazanchis-400.webp 400w, /img/districts/kazanchis.webp 760w',
    imageWidth: 760,
    imageHeight: 500,
    imageAlt: 'Illuminated modern skyline tower and boulevard in central Addis Ababa',
    imagePosition: 'object-center',
  },
  {
    id: 'uneca',
    name: 'UNECA Conference Centre',
    category: 'International Conference Area',
    searchQuery: 'United Nations Economic Commission for Africa, Addis Ababa, Ethiopia',
    summary:
      'Flagship continental conference venue area hosting major diplomatic summits, multilateral briefings, and high-level delegations.',
    image: '/img/districts/uneca.webp',
    imageSrcSet:
      '/img/districts/uneca-400.webp 400w, /img/districts/uneca.webp 760w',
    imageWidth: 760,
    imageHeight: 500,
    imageAlt: 'Plenary Hall at the United Nations Economic Commission for Africa in Addis Ababa during the AU Summit',
    imagePosition: 'object-center',
  },
  {
    id: 'meskel-square',
    name: 'Meskel Square',
    category: 'Central Civic Landmark',
    searchQuery: 'Meskel Square, Addis Ababa, Ethiopia',
    summary:
      'Central intersection linking Bole, Kazanchis, and the historic core—key orientation hub for city-wide shuttle scheduling.',
    image: '/img/districts/meskel-square.webp',
    imageSrcSet:
      '/img/districts/meskel-square-400.webp 400w, /img/districts/meskel-square.webp 760w',
    imageWidth: 760,
    imageHeight: 500,
    imageAlt: 'Meskel Square intersection and Addis Ababa Light Rail line in central Addis Ababa',
    imagePosition: 'object-center',
  },
  {
    id: 'convention-centre',
    name: 'Addis International Convention Centre',
    category: 'Exhibition & Summit Area',
    searchQuery: 'Addis Ababa International Convention Centre, Ethiopia',
    summary:
      'Major exhibition and convention district supporting large-scale trade events, international forums, and group transport logistics.',
    image: '/img/districts/convention-centre.webp',
    imageSrcSet:
      '/img/districts/convention-centre-400.webp 400w, /img/districts/convention-centre.webp 760w',
    imageWidth: 760,
    imageHeight: 500,
    imageAlt: 'Millennium Hall major exhibition and convention venue facade in Addis Ababa',
    imagePosition: 'object-center',
  },
  {
    id: 'national-museum',
    name: 'National Museum of Ethiopia',
    category: 'City Cultural Venue',
    searchQuery: 'National Museum of Ethiopia, Addis Ababa',
    summary:
      'Renowned Addis Ababa cultural institution suited for curated half-day delegate breaks and hosted visitor hospitality.',
    image: '/img/districts/national-museum.webp',
    imageSrcSet:
      '/img/districts/national-museum-400.webp 400w, /img/districts/national-museum.webp 760w',
    imageWidth: 760,
    imageHeight: 500,
    imageAlt: 'Main entrance and mosaic facade of the National Museum of Ethiopia in Addis Ababa',
    imagePosition: 'object-top',
  },
  {
    id: 'diplomatic-area',
    name: 'Old Airport & Diplomatic Area',
    category: 'Embassies & Residences',
    searchQuery: 'Old Airport, Addis Ababa, Ethiopia',
    summary:
      'Established diplomatic and residential district hosting embassies, international NGOs, and private executive residences.',
    image: '/img/districts/diplomatic-area.webp',
    imageSrcSet:
      '/img/districts/diplomatic-area-400.webp 400w, /img/districts/diplomatic-area.webp 760w',
    imageWidth: 760,
    imageHeight: 500,
    imageAlt: 'African Union Headquarters complex in the diplomatic quarter of Addis Ababa',
    imagePosition: 'object-center',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Share Your Requirements',
    description:
      'Tell us your arrival dates, number of travelers, room count, flight details, vehicle needs, and conference schedule.',
  },
  {
    number: '02',
    title: 'Receive Your Proposal',
    description:
      'We source competitive available options across hotels, fleet providers, and flight channels into one clear proposal.',
  },
  {
    number: '03',
    title: 'Confirm Your Arrangements',
    description:
      'Once approved, we coordinate the agreed bookings, driver schedules, and arrival briefings.',
  },
  {
    number: '04',
    title: 'Arrive in Addis Ababa',
    description:
      'Our local coordination team supports your confirmed arrangements throughout your stay.',
  },
] as const;

export const INQUIRY_MULTI_SERVICES = [
  'International flight assistance',
  'Hotel accommodation',
  'Airport pickup',
  'Personal driver',
  'Executive SUV',
  'Toyota Land Cruiser',
  'Sedan',
  'Minivan',
  'Coaster or group bus',
  'Conference transportation',
  'Meeting and event support',
  'Corporate hospitality',
  'Complete COP32 package',
] as const;

export const BUDGET_OPTIONS = [
  'Premium',
  'Mid-range',
  'Budget-conscious',
  'Flexible — recommend options',
] as const;

export interface VipConciergeItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export const VIP_CONCIERGE_SERVICES: VipConciergeItem[] = [
  {
    index: '01',
    title: 'Bole Airport Meet & Greet',
    subtitle: 'Arrival Reception',
    description:
      'Coordinated terminal greeting, name-board reception, luggage handling assistance, and direct escort from Bole International Airport arrivals to waiting executive transport.',
  },
  {
    index: '02',
    title: 'High-Level Protocol Assistance',
    subtitle: 'Dignitary & Mission Support',
    description:
      'Structured arrival sequencing, embassy and delegation office liaison, vehicle staging coordination, and formal welcome logistics tailored to visiting principals.',
  },
  {
    index: '03',
    title: 'Dedicated Executive Liaison',
    subtitle: 'Single Local Point of Contact',
    description:
      'An experienced bilingual local coordinator assigned to manage daily schedule updates, timing alignment across venues, and discreet real-time communication.',
  },
  {
    index: '04',
    title: 'Private Diplomatic Movements',
    subtitle: 'Scheduled Executive Mobility',
    description:
      'Coordinated routing for Toyota Land Cruisers and executive sedans between hotels, embassies, government ministries, residences, and conference venues.',
  },
  {
    index: '05',
    title: 'Private Dining & Hospitality',
    subtitle: 'Hosted Guest Arrangements',
    description:
      'Curated table reservations and private dining room coordination at established Addis Ababa venues for bilateral lunches, briefings, and executive dinners.',
  },
  {
    index: '06',
    title: '24/7 Executive Concierge Desk',
    subtitle: 'Round-the-Clock Assistance',
    description:
      'Ongoing on-ground support for flight timing adjustments, itinerary revisions, wellness or medical referrals, and urgent guest requests during the confirmed stay.',
  },
];
