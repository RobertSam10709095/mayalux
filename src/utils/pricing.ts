import { BOOKING_ADDONS, TOUR_PACKAGES, TRANSFER_VEHICLES } from '../data/experiences';
import { BookingDraft, Language } from '../types/booking';

export interface PriceBreakdown {
  baseUsd: number;
  vehicleExtraUsd: number;
  addonsUsd: number;
  discountUsd: number;
  subtotalUsd: number;
  taxUsd: number;
  totalUsd: number;
  promoApplied: boolean;
}

export function calculateReservationPricing(draft: BookingDraft): PriceBreakdown {
  const pkg = TOUR_PACKAGES.find((p) => p.id === draft.packageId) || TOUR_PACKAGES[0];
  const vehicle =
    TRANSFER_VEHICLES.find((v) => v.id === draft.vehicleId) || TRANSFER_VEHICLES[0];

  // Base price scales smoothly from 2-adult standard group rate
  const effectiveGuests = draft.adults + draft.children * 0.5;
  const baseUsd = Math.round(pkg.reservationBaseUsd * Math.max(0.5, effectiveGuests / 2));
  const vehicleExtraUsd = vehicle.extraUsd;

  const addonsUsd = draft.addonIds.reduce((sum, id) => {
    const addon = BOOKING_ADDONS.find((a) => a.id === id);
    return sum + (addon ? addon.priceUsd : 0);
  }, 0);

  const preDiscount = baseUsd + vehicleExtraUsd + addonsUsd;
  const promoApplied = draft.promoCode.trim().toUpperCase() === 'EQUINOCCIO20';
  const discountUsd = promoApplied ? Math.round(preDiscount * 0.2) : 0;
  const subtotalUsd = Math.max(0, preDiscount - discountUsd);
  const taxUsd = Math.round(subtotalUsd * 0.16);
  const totalUsd = subtotalUsd + taxUsd;

  return {
    baseUsd,
    vehicleExtraUsd,
    addonsUsd,
    discountUsd,
    subtotalUsd,
    taxUsd,
    totalUsd,
    promoApplied,
  };
}

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

export function formatDisplayDate(dateStr: string, lang: Language): string {
  const parsed = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return lang === 'es' ? '11 de Octubre, 2024' : 'October 11, 2024';
  }
  return parsed.toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function subtractMinutes(timeStr: string, mins: number): string {
  // Expects "07:30 AM" or "09:00 AM"
  const match = timeStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return '07:15 AM';
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const period = match[3].toUpperCase();
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  const totalMins = hours * 60 + minutes - mins;
  const adjHours24 = Math.floor(((totalMins + 1440) % 1440) / 60);
  const adjMins = ((totalMins + 1440) % 1440) % 60;
  const adjPeriod = adjHours24 >= 12 ? 'PM' : 'AM';
  const adjHours12 = adjHours24 % 12 === 0 ? 12 : adjHours24 % 12;
  return `${String(adjHours12).padStart(2, '0')}:${String(adjMins).padStart(2, '0')} ${adjPeriod}`;
}
