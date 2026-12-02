export type Language = 'es' | 'en';

export type AppView =
  | 'home'
  | 'packages'
  | 'reservations'
  | 'checkout'
  | 'confirmation'
  | 'itinerary';

export type TourCategory =
  | 'todos'
  | 'cenotes'
  | 'arqueologia'
  | 'yate'
  | 'ecolujo'
  | 'aventura';

export type GalleryCategory = 'all' | 'cenotes' | 'ruins' | 'yachts';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface TourPackage {
  id: string;
  category: Exclude<TourCategory, 'todos'>;
  title: LocalizedText;
  shortTitle: LocalizedText;
  categoryLabel: LocalizedText;
  tierLabel: LocalizedText;
  duration: LocalizedText;
  priceUsd: number;
  reservationBaseUsd: number;
  description: LocalizedText;
  includesSummary: LocalizedText;
  features: LocalizedText[];
  image: string;
  imageAlt: string;
  featuredOnHome?: boolean;
}

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  kicker: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  priceUsd: number;
  image: string;
  imageAlt: string;
}

export interface TransferVehicle {
  id: string;
  name: string;
  capacity: LocalizedText;
  extraUsd: number;
  badge?: LocalizedText;
  icon: 'car' | 'shuttle' | 'stars';
}

export interface BookingAddon {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  priceUsd: number;
  included?: boolean;
}

export interface MapDestination {
  id: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  coordinates: string;
  transferTime: LocalizedText;
  helipadAvailable: boolean;
  description: LocalizedText;
  highlights: LocalizedText[];
  svgX: number;
  svgY: number;
  recommendedPackageId: string;
}

export interface BookingDraft {
  packageId: string;
  selectedDate: string; // YYYY-MM-DD
  timeSlot: 'sunrise' | 'standard';
  originHotel: string;
  vehicleId: string;
  adults: number;
  children: number;
  addonIds: string[];
  promoCode: string;
  transferRoute?: string;
  transferQuoteUsd?: number;
}

export interface ConfirmedReservation {
  folio: string;
  issuedAt: string;
  draft: BookingDraft;
  holderName: string;
  holderEmail: string;
  holderPhone: string;
  billingAddress: string;
  country: string;
  postalCode: string;
  paymentMethod: 'card' | 'wire' | 'crypto';
  cardLast4: string;
  baseUsd: number;
  vehicleExtraUsd: number;
  addonsUsd: number;
  discountUsd: number;
  taxUsd: number;
  totalUsd: number;
  conciergeName: string;
}
