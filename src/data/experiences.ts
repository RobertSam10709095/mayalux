import {
  BookingAddon,
  GalleryItem,
  MapDestination,
  TourPackage,
  TransferVehicle,
} from '../types/booking';

export const IMAGES = {
  heroCoastline: '/src/assets/images/hero_maya_coastline_1796175227531.jpg',
  cenoteSanctuary: '/src/assets/images/cenote_sacred_sanctuary_1796175227499.jpg',
  chichenSunrise: '/src/assets/images/chichen_itza_sunrise_1796175228814.jpg',
  tulumCatamaran: '/src/assets/images/tulum_private_catamaran_1796175228096.jpg',
  sianKaan: '/src/assets/images/sian_kaan_mangroves_1796175229888.jpg',
  resortSuite: '/src/assets/images/riviera_maya_resort_suite_1796175229590.jpg',
};

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'chichen-vip',
    category: 'arqueologia',
    title: {
      es: 'Chichén Itzá VIP Privado',
      en: 'Private VIP Chichén Itzá',
    },
    shortTitle: {
      es: 'Chichén Itzá VIP',
      en: 'Chichén Itzá VIP',
    },
    categoryLabel: {
      es: 'Tour Arqueológico',
      en: 'Archaeological Tour',
    },
    tierLabel: {
      es: 'VIP Privado',
      en: 'Private VIP',
    },
    duration: {
      es: '12 Horas · Acceso VIP',
      en: '12 Hours · VIP Access',
    },
    priceUsd: 2450,
    reservationBaseUsd: 1250,
    description: {
      es: 'Acceso anticipado exclusivo antes de la apertura al público, guía arqueólogo privado y almuerzo gourmet en hacienda colonial.',
      en: 'Exclusive early access before public opening, private Ph.D. archaeologist guide, and gourmet lunch in a colonial hacienda.',
    },
    includesSummary: {
      es: 'Incluye transporte en SUV y champagne',
      en: 'Includes SUV transport & champagne',
    },
    features: [
      { es: 'Acceso anticipado exclusivo', en: 'Exclusive early sunrise access' },
      { es: 'Guía arqueólogo doctorado', en: 'Ph.D. archaeologist guide' },
      { es: 'Almuerzo gourmet y champagne', en: 'Gourmet lunch & champagne' },
    ],
    image: IMAGES.chichenSunrise,
    imageAlt: 'El Castillo pyramid at Chichén Itzá bathed in early morning golden light',
    featuredOnHome: true,
  },
  {
    id: 'cenotes-snorkel',
    category: 'cenotes',
    title: {
      es: 'Expedición Cenotes Sagrados & Snorkel',
      en: 'Sacred Cenotes & Snorkel Expedition',
    },
    shortTitle: {
      es: 'Cenotes Sagrados',
      en: 'Sacred Cenotes',
    },
    categoryLabel: {
      es: 'Ecoturismo de Lujo',
      en: 'Luxury Ecotourism',
    },
    tierLabel: {
      es: 'Eco-Lujo',
      en: 'Eco-Luxury',
    },
    duration: {
      es: '6 Horas · Privado',
      en: '6 Hours · Private',
    },
    priceUsd: 1200,
    reservationBaseUsd: 980,
    description: {
      es: 'Visita a tres cenotes exclusivos cerrados al turismo masivo. Equipo de snorkel de alta gama, fotógrafo profesional submarino y picnic orgánico.',
      en: 'Visit three private cenotes closed to mass tourism. High-end snorkeling gear, professional underwater photographer, and organic picnic.',
    },
    includesSummary: {
      es: 'Incluye equipo y fotógrafo',
      en: 'Includes gear & photographer',
    },
    features: [
      { es: 'Cenotes cerrados exclusivos', en: 'Exclusive private cenotes' },
      { es: 'Equipo de alta gama incluido', en: 'High-end snorkeling gear included' },
      { es: 'Fotógrafo submarino profesional', en: 'Professional underwater photographer' },
    ],
    image: IMAGES.cenoteSanctuary,
    imageAlt: 'Crystal clear underground cenote illuminated by sunbeams in the Riviera Maya',
    featuredOnHome: true,
  },
  {
    id: 'tulum-catamaran',
    category: 'yate',
    title: {
      es: 'Tulum & Catamarán Privado',
      en: 'Tulum & Private Catamaran',
    },
    shortTitle: {
      es: 'Tulum Catamarán',
      en: 'Tulum Catamaran',
    },
    categoryLabel: {
      es: 'Náutico Exclusivo',
      en: 'Exclusive Nautical',
    },
    tierLabel: {
      es: 'Privado / Yate',
      en: 'Private / Yacht',
    },
    duration: {
      es: '8 Horas · Exclusivo',
      en: '8 Hours · Exclusive',
    },
    priceUsd: 3100,
    reservationBaseUsd: 1450,
    description: {
      es: 'Tour privado por la zona arqueológica de Tulum con historiador, seguido de navegación en catamarán de lujo con chef a bordo y barra libre premium.',
      en: 'Private tour of the Tulum archaeological site with a historian, followed by luxury catamaran sailing with an onboard chef and premium open bar.',
    },
    includesSummary: {
      es: 'Incluye chef privado y barra libre',
      en: 'Includes private chef & open bar',
    },
    features: [
      { es: 'Tour arqueológico con historiador', en: 'Archaeological tour with historian' },
      { es: 'Catamarán de lujo privado', en: 'Private luxury catamaran' },
      { es: 'Chef a bordo & barra libre premium', en: 'Onboard chef & premium open bar' },
    ],
    image: IMAGES.tulumCatamaran,
    imageAlt: 'Sleek white luxury catamaran sailing off the Tulum cliffside ruins',
    featuredOnHome: true,
  },
  {
    id: 'sian-kaan',
    category: 'ecolujo',
    title: {
      es: "Sian Ka'an Reserva de la Biosfera",
      en: "Sian Ka'an Biosphere Reserve",
    },
    shortTitle: {
      es: "Sian Ka'an Safari",
      en: "Sian Ka'an Safari",
    },
    categoryLabel: {
      es: 'Reserva de la Biósfera',
      en: 'Biosphere Reserve',
    },
    tierLabel: {
      es: 'Eco-Lujo',
      en: 'Eco-Luxury',
    },
    duration: {
      es: '7 Horas · Eco-Lujo',
      en: '7 Hours · Eco-Luxury',
    },
    priceUsd: 1850,
    reservationBaseUsd: 1600,
    description: {
      es: 'Travesía en lancha privada por canales de agua cristalina, manglares ancestrales, avistamiento de delfines y almuerzo maridaje en Punta Allen.',
      en: 'Private boat expedition through crystal-clear water channels, ancient mangroves, dolphin watching, and pairing lunch in Punta Allen.',
    },
    includesSummary: {
      es: 'Incluye lancha privada y maridaje',
      en: 'Includes private boat & pairing',
    },
    features: [
      { es: 'Navegación en lancha privada', en: 'Private boat navigation' },
      { es: 'Avistamiento de fauna silvestre', en: 'Wildlife & dolphin observation' },
      { es: 'Almuerzo maridaje en la reserva', en: 'Curated pairing lunch in reserve' },
    ],
    image: IMAGES.sianKaan,
    imageAlt: 'Emerald mangrove waterways and turquoise lagoons in Sian Kaan Biosphere Reserve',
    featuredOnHome: true,
  },
  {
    id: 'coba-ancestral',
    category: 'aventura',
    title: {
      es: 'Cobá Ancestral & Cenote Sotén',
      en: 'Ancestral Cobá & Sotén Cenote',
    },
    shortTitle: {
      es: 'Cobá Ancestral',
      en: 'Ancestral Cobá',
    },
    categoryLabel: {
      es: 'Aventura VIP',
      en: 'VIP Adventure',
    },
    tierLabel: {
      es: 'Aventura VIP',
      en: 'VIP Adventure',
    },
    duration: {
      es: '8 Horas · Aventura',
      en: '8 Hours · Adventure',
    },
    priceUsd: 1950,
    reservationBaseUsd: 1350,
    description: {
      es: 'Recorrido privado entre selva virgen en Cobá, descenso en rapel a cenote subterráneo exclusivo y cena maya privada bajo las estrellas.',
      en: 'Private jungle trail expedition through Cobá, rappelling into an exclusive subterranean cenote, and a private Mayan dinner under the stars.',
    },
    includesSummary: {
      es: 'Incluye rapel y cena bajo las estrellas',
      en: 'Includes rappelling & starlit dinner',
    },
    features: [
      { es: 'Bicicletas privadas & guía experto', en: 'Private bicycles & expert guide' },
      { es: 'Rapel en cenote subterráneo', en: 'Underground cenote rappelling' },
      { es: 'Cena maya privada bajo las estrellas', en: 'Private Mayan dinner under the stars' },
    ],
    image: IMAGES.cenoteSanctuary,
    imageAlt: 'Hidden jungle cenote and ancient stone paths near Coba',
    featuredOnHome: false,
  },
  {
    id: 'holbox-yacht',
    category: 'yate',
    title: {
      es: 'Holbox Eco-Yacht Sunset',
      en: 'Holbox Eco-Yacht Sunset',
    },
    shortTitle: {
      es: 'Holbox Eco-Yacht',
      en: 'Holbox Eco-Yacht',
    },
    categoryLabel: {
      es: 'Ultra Lujo Náutico',
      en: 'Ultra-Luxury Nautical',
    },
    tierLabel: {
      es: 'Ultra Lujo',
      en: 'Ultra Luxury',
    },
    duration: {
      es: '10 Horas · Ultra Lujo',
      en: '10 Hours · Ultra Luxury',
    },
    priceUsd: 3800,
    reservationBaseUsd: 2100,
    description: {
      es: 'Travesía privada hacia la isla de Holbox en yate de lujo con chef de autor, degustación de vinos y avistamiento privado de bioluminiscencia.',
      en: 'Private luxury yacht voyage to Holbox Island with a signature chef, curated wine pairing, and exclusive bioluminescent waters viewing.',
    },
    includesSummary: {
      es: 'Incluye yate privado y chef de autor',
      en: 'Includes private yacht & signature chef',
    },
    features: [
      { es: 'Navegación en yate privado de lujo', en: 'Private luxury yacht navigation' },
      { es: 'Atardecer bioluminiscente exclusivo', en: 'Exclusive bioluminescent sunset' },
      { es: 'Maridaje de autor con chef privado', en: 'Signature pairing with private chef' },
    ],
    image: IMAGES.heroCoastline,
    imageAlt: 'Luxury white yacht anchored along golden Caribbean waters at sunset',
    featuredOnHome: false,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-cenote',
    category: 'cenotes',
    kicker: { es: 'Cenotes Ocultos', en: 'Hidden Cenotes' },
    title: { es: 'Santuario Subterráneo Privado', en: 'Private Underground Sanctuary' },
    subtitle: { es: 'Acceso cerrado · Iluminación natural', en: 'Private access · Natural sunbeams' },
    priceUsd: 1200,
    image: IMAGES.cenoteSanctuary,
    imageAlt: 'Crystal clear underground cenote sanctuary',
  },
  {
    id: 'gal-ruins',
    category: 'ruins',
    kicker: { es: 'Arqueología', en: 'Archaeology' },
    title: { es: 'Ruinas Mayas al Atardecer', en: 'Mayan Ruins at Sunset' },
    subtitle: { es: 'Chichén Itzá & Tulum · Historiador VIP', en: 'Chichén Itzá & Tulum · VIP Historian' },
    priceUsd: 2450,
    image: IMAGES.chichenSunrise,
    imageAlt: 'Ancient Mayan pyramid at sunrise with golden sunlight',
  },
  {
    id: 'gal-yachts',
    category: 'yachts',
    kicker: { es: 'Navegación', en: 'Navigation' },
    title: { es: 'Expedición en Yate de Lujo', en: 'Luxury Yacht Expedition' },
    subtitle: { es: 'Catamarán privado · Chef a bordo', en: 'Private catamaran · Onboard chef' },
    priceUsd: 3100,
    image: IMAGES.tulumCatamaran,
    imageAlt: 'Luxury catamaran cruising turquoise waters near Tulum',
  },
];

export const TRANSFER_VEHICLES: TransferVehicle[] = [
  {
    id: 'suburban-vip',
    name: 'SUV Suburban VIP',
    capacity: {
      es: 'Capacidad 1-5 pasajeros · Servicio Chófer',
      en: 'Capacity 1-5 guests · Chauffeur Service',
    },
    extraUsd: 0,
    badge: { es: 'Incluido', en: 'Included' },
    icon: 'car',
  },
  {
    id: 'sprinter-exec',
    name: 'Mercedes-Benz Sprinter Executive',
    capacity: {
      es: 'Capacidad 6-14 pasajeros · Interior Ejecutivo',
      en: 'Capacity 6-14 guests · Executive Interior',
    },
    extraUsd: 180,
    icon: 'shuttle',
  },
  {
    id: 'maybach-s',
    name: 'Mercedes Maybach S-Class',
    capacity: {
      es: 'Capacidad 1-3 pasajeros · Ultra-Lujo & Bar VIP',
      en: 'Capacity 1-3 guests · Ultra-Luxury & VIP Bar',
    },
    extraUsd: 320,
    icon: 'stars',
  },
];

export const BOOKING_ADDONS: BookingAddon[] = [
  {
    id: 'chauffeur',
    title: {
      es: 'Chófer Privado Mercedes-Benz',
      en: 'Private Mercedes-Benz Chauffeur',
    },
    subtitle: {
      es: 'Transporte redondo desde su resort (Incluido)',
      en: 'Round-trip transportation from your resort (Included)',
    },
    priceUsd: 0,
    included: true,
  },
  {
    id: 'sommelier',
    title: {
      es: 'Sommelier Privado & Champagne Moët',
      en: 'Private Sommelier & Moët Champagne',
    },
    subtitle: { es: '+$350 USD', en: '+$350 USD' },
    priceUsd: 350,
  },
  {
    id: 'photographer',
    title: {
      es: 'Fotógrafo Profesional Acompañante',
      en: 'Professional Accompanying Photographer',
    },
    subtitle: { es: '+$450 USD', en: '+$450 USD' },
    priceUsd: 450,
  },
];

export const ORIGIN_HOTELS = [
  'Rosewood Mayakoba',
  'NIZUC Resort & Spa',
  'Banyan Tree Mayakoba',
  'Viceroy Riviera Maya',
  'Belmond Maroma Resort & Spa',
  'Esencia Estate Tulum',
];

export const MAP_DESTINATIONS: MapDestination[] = [
  {
    id: 'cancun',
    name: { es: 'Cancún', en: 'Cancún' },
    subtitle: {
      es: 'Zona Hotelera & Aeropuerto Internacional',
      en: 'Hotel Zone & International Airport',
    },
    coordinates: '21.1619° N, 86.8515° W',
    transferTime: { es: '15–25 min desde FBO / CUN', en: '15–25 min from FBO / CUN' },
    helipadAvailable: true,
    description: {
      es: 'Recepción directa en terminal privada FBO y traslados ejecutivos hacia NIZUC, Zona Hotelera y puertos privados hacia Isla Mujeres.',
      en: 'Direct FBO private terminal greeting and chauffeured transfers to NIZUC, Hotel Zone, and private Isla Mujeres marinas.',
    },
    highlights: [
      { es: 'Sala VIP en Terminal FBO', en: 'Private FBO Terminal Meet & Greet' },
      { es: 'Zarpe privado a Isla Mujeres y Holbox', en: 'Private Yacht Charter to Isla Mujeres & Holbox' },
    ],
    svgX: 375,
    svgY: 75,
    recommendedPackageId: 'holbox-yacht',
  },
  {
    id: 'playa',
    name: { es: 'Playa del Carmen', en: 'Playa del Carmen' },
    subtitle: { es: 'Mayakoba & Puertos Privados', en: 'Mayakoba & Private Ports' },
    coordinates: '20.6296° N, 87.0739° W',
    transferTime: { es: '40 min desde Aeropuerto Cancún', en: '40 min from Cancún Airport' },
    helipadAvailable: true,
    description: {
      es: 'Corazón de la hotelería ultra-lujo en Mayakoba (Rosewood, Banyan Tree, Fairmont) y acceso inmediato a cenotes privados en selva.',
      en: 'Heart of ultra-luxury Mayakoba enclaves (Rosewood, Banyan Tree, Fairmont) with immediate access to private jungle cenotes.',
    },
    highlights: [
      { es: 'Check-in preferencial en Mayakoba', en: 'Preferential Mayakoba Lagoon Suite Arrival' },
      { es: 'Acceso a 3 cenotes subterráneos cerrados', en: 'Access to 3 Exclusive Closed Cenotes' },
    ],
    svgX: 318,
    svgY: 162,
    recommendedPackageId: 'cenotes-snorkel',
  },
  {
    id: 'tulum',
    name: { es: 'Tulum', en: 'Tulum' },
    subtitle: {
      es: 'Zona Arqueológica & Hoteles Boutique',
      en: 'Archaeological Zone & Boutique Hotels',
    },
    coordinates: '20.2114° N, 87.4654° W',
    transferTime: { es: '90 min desde Cancún · 40 min desde TQO', en: '90 min from Cancún · 40 min from TQO' },
    helipadAvailable: true,
    description: {
      es: 'Acantilados frente al Caribe con acceso privado temprano, navegación en catamarán de lujo y retiros de bienestar a la medida.',
      en: 'Caribbean cliffside ruins with early private entry, luxury catamaran sailing, and bespoke wellness retreats.',
    },
    highlights: [
      { es: 'Historiador privado al amanecer', en: 'Sunrise Private Historian Access' },
      { es: 'Fondeo exclusivo frente a El Castillo', en: 'Exclusive Offshore Catamaran Mooring' },
    ],
    svgX: 256,
    svgY: 252,
    recommendedPackageId: 'tulum-catamaran',
  },
  {
    id: 'chichen-coba',
    name: { es: 'Chichén Itzá & Cobá', en: 'Chichén Itzá & Cobá' },
    subtitle: { es: 'Zonas Arqueológicas Ancestrales', en: 'Ancestral Archaeological Zones' },
    coordinates: '20.6843° N, 88.5678° W',
    transferTime: { es: '35 min en helicóptero · 2h en Maybach', en: '35 min by Helicopter · 2h by Maybach' },
    helipadAvailable: true,
    description: {
      es: 'Vuelos panorámicos en helicóptero hacia Chichén Itzá antes de la apertura pública y almuerzo de alta cocina yucateca en hacienda del siglo XVIII.',
      en: 'Scenic private helicopter flights to Chichén Itzá prior to public admission and haute Yucatecan dining at an 18th-century hacienda.',
    },
    highlights: [
      { es: 'Arqueólogo especialista INAH', en: 'Dedicated INAH Specialist Archaeologist' },
      { es: 'Hacienda colonial reservada en exclusiva', en: 'Privately Reserved Colonial Hacienda' },
    ],
    svgX: 112,
    svgY: 168,
    recommendedPackageId: 'chichen-vip',
  },
  {
    id: 'sian-kaan',
    name: { es: "Sian Ka'an", en: "Sian Ka'an" },
    subtitle: { es: 'Reserva de la Biosfera UNESCO', en: 'UNESCO Biosphere Reserve' },
    coordinates: '19.7769° N, 87.6190° W',
    transferTime: { es: '35 min al sur de Tulum', en: '35 min south of Tulum' },
    helipadAvailable: false,
    description: {
      es: 'Navegación privada por canales de manglar cristalinos, avistamiento de fauna silvestre y maridaje gastronómico frente al mar en Punta Allen.',
      en: 'Private boat expedition across pristine mangrove estuaries, wild dolphin spotting, and seaside pairing in Punta Allen.',
    },
    highlights: [
      { es: 'Lancha privada con capitán naturalista', en: 'Private Boat with Naturalist Captain' },
      { es: 'Almuerzo maridaje en Punta Allen', en: 'Curated Punta Allen Seaside Pairing' },
    ],
    svgX: 215,
    svgY: 332,
    recommendedPackageId: 'sian-kaan',
  },
];

export const TRANSFER_ROUTES = [
  {
    id: 'cun-hotel',
    label: {
      es: 'Aeropuerto de Cancún -> Hotel Riviera Maya',
      en: 'Cancún Airport -> Riviera Maya Hotel',
    },
    baseUsd: 260,
  },
  {
    id: 'hotel-cun',
    label: {
      es: 'Hotel Riviera Maya -> Aeropuerto de Cancún',
      en: 'Riviera Maya Hotel -> Cancún Airport',
    },
    baseUsd: 260,
  },
  {
    id: 'round-vip',
    label: {
      es: 'Traslado Redondo VIP',
      en: 'VIP Round Trip Transfer',
    },
    baseUsd: 480,
  },
];

export const TRANSFER_TIERS = [
  {
    id: 'suv-small',
    label: { es: '1-3 Pasajeros (SUV)', en: '1-3 Passengers (SUV)' },
    multiplier: 1,
    vehicleId: 'suburban-vip',
  },
  {
    id: 'suv-large',
    label: { es: '4-6 Pasajeros (SUV Grande)', en: '4-6 Passengers (Large SUV)' },
    multiplier: 1.25,
    vehicleId: 'suburban-vip',
  },
  {
    id: 'sprinter',
    label: { es: '7-12 Pasajeros (Sprinter VIP)', en: '7-12 Passengers (VIP Sprinter)' },
    multiplier: 1.65,
    vehicleId: 'sprinter-exec',
  },
];
