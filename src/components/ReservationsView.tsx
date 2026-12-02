import {
  CalendarCheck,
  Car,
  ChevronLeft,
  ChevronRight,
  Headset,
  Lock,
  Shield,
  Sparkles,
  Truck,
} from 'lucide-react';
import { useState } from 'react';
import {
  BOOKING_ADDONS,
  ORIGIN_HOTELS,
  TOUR_PACKAGES,
  TRANSFER_VEHICLES,
} from '../data/experiences';
import { AppView, BookingDraft, Language } from '../types/booking';
import {
  calculateReservationPricing,
  formatDisplayDate,
  formatUsd,
} from '../utils/pricing';
import { ResilientImage } from './ResilientImage';

interface ReservationsViewProps {
  lang: Language;
  draft: BookingDraft;
  onUpdateDraft: (partial: Partial<BookingDraft>) => void;
  onNavigate: (view: AppView) => void;
  onOpenConcierge: (subject?: string) => void;
}

const MONTHS = [
  { year: 2024, month: 10, es: 'Octubre 2024', en: 'October 2024', days: 31, offset: 1 },
  { year: 2024, month: 11, es: 'Noviembre 2024', en: 'November 2024', days: 30, offset: 4 },
  { year: 2024, month: 12, es: 'Diciembre 2024', en: 'December 2024', days: 31, offset: 6 },
];

export function ReservationsView({
  lang,
  draft,
  onUpdateDraft,
  onNavigate,
  onOpenConcierge,
}: ReservationsViewProps) {
  const [monthIdx, setMonthIdx] = useState(0);
  const [promoInput, setPromoInput] = useState(draft.promoCode);

  const selectedPackage =
    TOUR_PACKAGES.find((p) => p.id === draft.packageId) || TOUR_PACKAGES[0];
  const selectedVehicle =
    TRANSFER_VEHICLES.find((v) => v.id === draft.vehicleId) || TRANSFER_VEHICLES[0];
  const pricing = calculateReservationPricing(draft);

  const activeMonth = MONTHS[monthIdx];
  const parsedDay = parseInt(draft.selectedDate.split('-')[2] || '11', 10);

  const toggleAddon = (id: string) => {
    if (id === 'chauffeur') return; // included by default
    const exists = draft.addonIds.includes(id);
    const next = exists
      ? draft.addonIds.filter((item) => item !== id)
      : [...draft.addonIds, id];
    onUpdateDraft({ addonIds: next });
  };

  const handleSelectDay = (day: number) => {
    const iso = `${activeMonth.year}-${String(activeMonth.month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    onUpdateDraft({ selectedDate: iso });
  };

  const applyPromo = () => {
    onUpdateDraft({ promoCode: promoInput.trim().toUpperCase() });
  };

  const timeLabel =
    draft.timeSlot === 'sunrise'
      ? lang === 'es'
        ? '07:30 AM (Amanecer VIP)'
        : '07:30 AM (VIP Sunrise)'
      : lang === 'es'
        ? '09:00 AM (Estándar Exclusivo)'
        : '09:00 AM (Exclusive Standard)';

  const dayHeaders =
    lang === 'es'
      ? ['L', 'M', 'M', 'J', 'V', 'S', 'D']
      : ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <div className="flex flex-col w-full text-on-surface bg-surface">
      {/* Hero Section */}
      <section className="relative w-full py-16 px-4 sm:px-8 lg:px-12 bg-surface-container-lowest border-b border-outline-variant/15">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
          <span className="text-xs uppercase text-secondary tracking-[0.2em] mb-3 font-semibold">
            Maya Lux Concierge
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-pure-white mb-4">
            {lang === 'es'
              ? 'Centro de Reservaciones Exclusivas'
              : 'Exclusive Reservation Center'}
          </h1>
          <p className="text-base md:text-lg text-on-surface-variant max-w-2xl font-light leading-relaxed">
            {lang === 'es'
              ? 'Planifique su travesía por la Riviera Maya con absoluta precisión. Cada itinerario es diseñado a la medida para garantizar una experiencia de refinamiento y privacidad inigualables.'
              : 'Plan your journey through the Riviera Maya with absolute precision. Each itinerary is custom-designed to ensure an unparalleled experience of refinement and privacy.'}
          </p>
        </div>
      </section>

      {/* Main Booking Configurator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (8 cols): 3-Step Configuration */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Step 01: Experience Selector */}
            <div className="bg-surface-container-low rounded-2xl p-6 sm:p-8 border border-outline-variant/25 shadow-lg">
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="font-serif text-2xl text-pure-white flex items-center gap-3">
                  <span className="font-mono text-secondary text-xl tabular-nums">
                    01.
                  </span>
                  <span>
                    {lang === 'es'
                      ? 'Seleccione su Experiencia'
                      : 'Select Your Experience'}
                  </span>
                </h2>
                <span className="text-xs text-outline uppercase tracking-wider whitespace-nowrap">
                  {lang === 'es' ? 'Privado & VIP' : 'Private & VIP'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {TOUR_PACKAGES.map((pkg) => {
                  const selected = pkg.id === draft.packageId;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => onUpdateDraft({ packageId: pkg.id })}
                      className={`text-left bg-surface-container p-4 rounded-xl border transition-all flex gap-4 items-center ${
                        selected
                          ? 'border-champagne-gold ring-1 ring-champagne-gold'
                          : 'border-outline-variant/25 hover:border-champagne-gold/50'
                      }`}
                    >
                      <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                        <ResilientImage
                          src={pkg.image}
                          alt={pkg.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[11px] text-secondary uppercase tracking-wider font-semibold">
                          {pkg.categoryLabel[lang]}
                        </span>
                        <h3 className="font-serif text-lg text-pure-white truncate">
                          {pkg.shortTitle[lang]}
                        </h3>
                        <span className="text-sm text-on-surface-variant font-mono tabular-nums">
                          {formatUsd(pkg.reservationBaseUsd)} USD /{' '}
                          {lang === 'es' ? 'grupo' : 'group'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 02: Date, Time, Origin Hotel & Transfer Vehicle */}
            <div className="bg-surface-container-low rounded-2xl p-6 sm:p-8 border border-outline-variant/25 shadow-lg">
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="font-serif text-2xl text-pure-white flex items-center gap-3">
                  <span className="font-mono text-secondary text-xl tabular-nums">
                    02.
                  </span>
                  <span>
                    {lang === 'es'
                      ? 'Fecha & Horario de Salida'
                      : 'Date & Departure Time'}
                  </span>
                </h2>
                <span className="text-xs text-outline uppercase tracking-wider whitespace-nowrap">
                  {lang === 'es' ? 'Disponibilidad en Vivo' : 'Live Availability'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                {/* Interactive Calendar */}
                <div className="bg-surface-container p-5 rounded-xl border border-outline-variant/20">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-serif text-lg text-pure-white">
                      {activeMonth[lang]}
                    </span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        aria-label={lang === 'es' ? 'Mes anterior' : 'Previous month'}
                        onClick={() => setMonthIdx((p) => Math.max(0, p - 1))}
                        disabled={monthIdx === 0}
                        className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center hover:bg-emerald-teal disabled:opacity-40 transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={lang === 'es' ? 'Mes siguiente' : 'Next month'}
                        onClick={() =>
                          setMonthIdx((p) => Math.min(MONTHS.length - 1, p + 1))
                        }
                        disabled={monthIdx === MONTHS.length - 1}
                        className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center hover:bg-emerald-teal disabled:opacity-40 transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-xs text-outline mb-2 font-semibold">
                    {dayHeaders.map((d, i) => (
                      <span key={i}>{d}</span>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-sm tabular-nums">
                    {Array.from({ length: activeMonth.offset }).map((_, i) => (
                      <span key={`pad-${i}`} className="p-2 text-outline/30">
                        {26 + i}
                      </span>
                    ))}
                    {Array.from({ length: activeMonth.days }).map((_, i) => {
                      const day = i + 1;
                      const currentMonthMatch =
                        draft.selectedDate.startsWith(
                          `${activeMonth.year}-${String(activeMonth.month).padStart(2, '0')}`
                        ) && parsedDay === day;
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => handleSelectDay(day)}
                          className={`p-2 rounded-lg transition-colors ${
                            currentMonthMatch
                              ? 'bg-champagne-gold text-jungle-obsidian font-semibold'
                              : 'hover:bg-emerald-teal text-on-surface'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots, Hotel & Vehicle Selector */}
                <div className="flex flex-col gap-5">
                  <div>
                    <span className="text-xs text-on-surface-variant uppercase tracking-wider block mb-2">
                      {lang === 'es' ? 'Horarios Preferidos' : 'Preferred Times'}
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => onUpdateDraft({ timeSlot: 'sunrise' })}
                        className={`p-3 rounded-xl text-left border transition-all ${
                          draft.timeSlot === 'sunrise'
                            ? 'bg-emerald-teal/40 border-champagne-gold text-pure-white'
                            : 'bg-surface-container border-outline-variant/30 text-on-surface-variant hover:border-champagne-gold/50'
                        }`}
                      >
                        <span className="block font-mono text-sm font-semibold">
                          07:30 AM
                        </span>
                        <span className="text-xs text-secondary">
                          {lang === 'es' ? 'Amanecer VIP' : 'VIP Sunrise'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateDraft({ timeSlot: 'standard' })}
                        className={`p-3 rounded-xl text-left border transition-all ${
                          draft.timeSlot === 'standard'
                            ? 'bg-emerald-teal/40 border-champagne-gold text-pure-white'
                            : 'bg-surface-container border-outline-variant/30 text-on-surface-variant hover:border-champagne-gold/50'
                        }`}
                      >
                        <span className="block font-mono text-sm font-semibold">
                          09:00 AM
                        </span>
                        <span className="text-xs text-outline">
                          {lang === 'es' ? 'Recomendado' : 'Recommended'}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-on-surface-variant uppercase tracking-wider block mb-2">
                      {lang === 'es'
                        ? 'Hotel o Acomodación de Origen'
                        : 'Origin Hotel or Villa'}
                    </label>
                    <select
                      value={draft.originHotel}
                      onChange={(e) =>
                        onUpdateDraft({ originHotel: e.target.value })
                      }
                      className="w-full bg-surface-container text-pure-white p-3 rounded-xl border border-outline-variant/35 focus:outline-none focus:border-champagne-gold text-sm"
                    >
                      {ORIGIN_HOTELS.map((hotel) => (
                        <option key={hotel} value={hotel}>
                          {hotel}
                        </option>
                      ))}
                      <option value="Private Residence Riviera Maya">
                        {lang === 'es'
                          ? 'Otra Propiedad / Residencia Privada'
                          : 'Other Property / Private Residence'}
                      </option>
                    </select>
                  </div>

                  {/* Exclusive Transfer Vehicle Selector */}
                  <div className="pt-4 border-t border-outline-variant/20">
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-xs text-on-surface-variant uppercase tracking-wider">
                        {lang === 'es'
                          ? 'Vehículo de Traslado Exclusivo'
                          : 'Exclusive Transfer Vehicle'}
                      </span>
                      <span className="text-[11px] text-secondary uppercase font-semibold">
                        {lang === 'es' ? 'Flota Privada' : 'Private Fleet'}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {TRANSFER_VEHICLES.map((veh) => {
                        const selected = veh.id === draft.vehicleId;
                        return (
                          <button
                            key={veh.id}
                            type="button"
                            onClick={() => onUpdateDraft({ vehicleId: veh.id })}
                            className={`w-full text-left bg-surface-container p-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                              selected
                                ? 'border-champagne-gold ring-1 ring-champagne-gold'
                                : 'border-outline-variant/25 hover:border-champagne-gold/50'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              {veh.icon === 'car' && (
                                <Car className="w-5 h-5 text-champagne-gold shrink-0" />
                              )}
                              {veh.icon === 'shuttle' && (
                                <Truck className="w-5 h-5 text-primary shrink-0" />
                              )}
                              {veh.icon === 'stars' && (
                                <Sparkles className="w-5 h-5 text-champagne-gold shrink-0" />
                              )}
                              <div className="min-w-0">
                                <span className="block text-sm font-semibold text-pure-white truncate">
                                  {veh.name}
                                </span>
                                <span className="block text-xs text-outline truncate">
                                  {veh.capacity[lang]}
                                </span>
                              </div>
                            </div>
                            <span
                              className={`text-xs font-mono font-semibold whitespace-nowrap shrink-0 tabular-nums ${
                                veh.extraUsd === 0
                                  ? 'text-secondary'
                                  : 'text-on-surface'
                              }`}
                            >
                              {veh.extraUsd === 0
                                ? lang === 'es'
                                  ? 'Incluido'
                                  : 'Included'
                                : `+${formatUsd(veh.extraUsd)} USD`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 03: Passengers & Add-ons */}
            <div className="bg-surface-container-low rounded-2xl p-6 sm:p-8 border border-outline-variant/25 shadow-lg">
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="font-serif text-2xl text-pure-white flex items-center gap-3">
                  <span className="font-mono text-secondary text-xl tabular-nums">
                    03.
                  </span>
                  <span>
                    {lang === 'es'
                      ? 'Pasajeros & Servicios Adicionales'
                      : 'Passengers & Additional Services'}
                  </span>
                </h2>
                <span className="text-xs text-outline uppercase tracking-wider whitespace-nowrap">
                  {lang === 'es' ? 'Personalización' : 'Customization'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Guest Counters + Promo Code */}
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center bg-surface-container p-4 rounded-xl border border-outline-variant/20">
                    <div>
                      <span className="block font-semibold text-sm text-pure-white">
                        {lang === 'es' ? 'Adultos' : 'Adults'}
                      </span>
                      <span className="text-xs text-outline">
                        {lang === 'es' ? 'Edad 13+ años' : 'Age 13+ years'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Decrease adults"
                        onClick={() =>
                          onUpdateDraft({
                            adults: Math.max(1, draft.adults - 1),
                          })
                        }
                        className="w-8 h-8 rounded-lg bg-surface hover:bg-emerald-teal text-pure-white flex items-center justify-center transition-colors"
                      >
                        -
                      </button>
                      <span className="font-serif text-xl text-pure-white w-7 text-center tabular-nums">
                        {draft.adults}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase adults"
                        onClick={() =>
                          onUpdateDraft({
                            adults: Math.min(14, draft.adults + 1),
                          })
                        }
                        className="w-8 h-8 rounded-lg bg-surface hover:bg-emerald-teal text-pure-white flex items-center justify-center transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-between items-center bg-surface-container p-4 rounded-xl border border-outline-variant/20">
                    <div>
                      <span className="block font-semibold text-sm text-pure-white">
                        {lang === 'es' ? 'Niños VIP' : 'VIP Children'}
                      </span>
                      <span className="text-xs text-outline">
                        {lang === 'es'
                          ? 'Menores de 12 años'
                          : 'Under 12 years old'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Decrease children"
                        onClick={() =>
                          onUpdateDraft({
                            children: Math.max(0, draft.children - 1),
                          })
                        }
                        className="w-8 h-8 rounded-lg bg-surface hover:bg-emerald-teal text-pure-white flex items-center justify-center transition-colors"
                      >
                        -
                      </button>
                      <span className="font-serif text-xl text-pure-white w-7 text-center tabular-nums">
                        {draft.children}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase children"
                        onClick={() =>
                          onUpdateDraft({
                            children: Math.min(10, draft.children + 1),
                          })
                        }
                        className="w-8 h-8 rounded-lg bg-surface hover:bg-emerald-teal text-pure-white flex items-center justify-center transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Optional Promo Code */}
                  <div className="bg-surface-container p-4 rounded-xl border border-outline-variant/20">
                    <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                      {lang === 'es' ? 'Código Preferencial' : 'Privilege Code'}
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="EQUINOCCIO20"
                        className="flex-1 bg-source-cyan border border-outline-variant/35 rounded-lg px-3 py-2 text-sm text-pure-white font-mono uppercase focus:outline-none focus:border-champagne-gold"
                      />
                      <button
                        type="button"
                        onClick={applyPromo}
                        className="px-4 py-2 rounded-lg bg-emerald-teal hover:bg-champagne-gold text-pure-white hover:text-jungle-obsidian text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        {lang === 'es' ? 'Aplicar' : 'Apply'}
                      </button>
                    </div>
                    {pricing.promoApplied && (
                      <span className="text-xs text-champagne-gold mt-1.5 block">
                        {lang === 'es'
                          ? '20% de descuento estacional aplicado'
                          : '20% seasonal discount applied'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Add-ons */}
                <div className="flex flex-col gap-3">
                  <span className="text-xs text-on-surface-variant uppercase tracking-wider">
                    {lang === 'es'
                      ? 'Atenciones Especiales'
                      : 'Special Attentions'}
                  </span>
                  {BOOKING_ADDONS.map((addon) => {
                    const checked =
                      addon.included || draft.addonIds.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex items-start gap-3 bg-surface-container p-4 rounded-xl cursor-pointer border transition-all ${
                          checked
                            ? 'border-champagne-gold/50'
                            : 'border-outline-variant/20 hover:border-champagne-gold/30'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          disabled={addon.included}
                          onChange={() => toggleAddon(addon.id)}
                          className="accent-champagne-gold w-4 h-4 mt-0.5 rounded"
                        />
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold text-pure-white">
                            {addon.title[lang]}
                          </span>
                          <span className="text-xs text-outline mt-0.5">
                            {addon.subtitle[lang]}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (4 cols): Sticky Real-Time Summary Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="bg-surface-container-low rounded-2xl p-6 shadow-2xl border border-champagne-gold/25 flex flex-col gap-5">
              <div className="border-b border-outline-variant/25 pb-4">
                <span className="text-xs text-secondary uppercase tracking-[0.16em] font-semibold">
                  {lang === 'es' ? 'Resumen de Reserva' : 'Booking Summary'}
                </span>
                <h3 className="font-serif text-2xl text-pure-white mt-1">
                  {selectedPackage.shortTitle[lang]}
                </h3>
                <span className="text-xs text-on-surface-variant block mt-1">
                  {formatDisplayDate(draft.selectedDate, lang)} · {timeLabel}
                </span>
                <span className="text-xs text-primary block mt-0.5">
                  {draft.originHotel}
                </span>
              </div>

              <div className="flex flex-col gap-3 text-sm">
                <div className="flex justify-between gap-2">
                  <span className="text-on-surface-variant">
                    {lang === 'es'
                      ? `Experiencia Base (${draft.adults}A${draft.children > 0 ? `, ${draft.children}N` : ''})`
                      : `Base Experience (${draft.adults}A${draft.children > 0 ? `, ${draft.children}C` : ''})`}
                  </span>
                  <span className="font-mono font-semibold text-pure-white tabular-nums">
                    {formatUsd(pricing.baseUsd)} USD
                  </span>
                </div>

                <div className="flex justify-between gap-2">
                  <span className="text-on-surface-variant">
                    {lang === 'es' ? 'Vehículo Asignado' : 'Assigned Vehicle'}
                  </span>
                  <span className="text-secondary font-medium text-right">
                    {selectedVehicle.name}
                    {pricing.vehicleExtraUsd > 0 &&
                      ` (+${formatUsd(pricing.vehicleExtraUsd)})`}
                  </span>
                </div>

                {pricing.addonsUsd > 0 && (
                  <div className="flex justify-between gap-2">
                    <span className="text-on-surface-variant">
                      {lang === 'es'
                        ? 'Atenciones Especiales'
                        : 'Special Attentions'}
                    </span>
                    <span className="font-mono font-semibold text-pure-white tabular-nums">
                      +{formatUsd(pricing.addonsUsd)} USD
                    </span>
                  </div>
                )}

                {pricing.promoApplied && (
                  <div className="flex justify-between gap-2 text-champagne-gold">
                    <span>
                      {lang === 'es'
                        ? 'Descuento EQUINOCCIO20'
                        : 'Discount EQUINOCCIO20'}
                    </span>
                    <span className="font-mono font-semibold tabular-nums">
                      -{formatUsd(pricing.discountUsd)} USD
                    </span>
                  </div>
                )}

                <div className="flex justify-between gap-2">
                  <span className="text-on-surface-variant">
                    {lang === 'es'
                      ? 'Impuestos Estatales & Federales (16%)'
                      : 'State & Federal Taxes (16%)'}
                  </span>
                  <span className="font-mono font-semibold text-pure-white tabular-nums">
                    {formatUsd(pricing.taxUsd)} USD
                  </span>
                </div>
              </div>

              <div className="border-t border-outline-variant/25 pt-4 flex items-center justify-between">
                <span className="font-serif text-lg text-pure-white">
                  {lang === 'es' ? 'Total USD' : 'Total USD'}
                </span>
                <span className="font-mono text-2xl font-semibold text-champagne-gold tabular-nums">
                  {formatUsd(pricing.totalUsd)} USD
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('checkout');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full bg-champagne-gold hover:bg-secondary text-jungle-obsidian py-3.5 rounded-xl font-semibold text-sm tracking-wide transition-colors shadow-lg"
                >
                  {lang === 'es'
                    ? 'Confirmar y Pagar Seguro'
                    : 'Confirm and Pay Securely'}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenConcierge(
                      `${selectedPackage.title[lang]} — ${formatDisplayDate(draft.selectedDate, lang)}`
                    )
                  }
                  className="w-full bg-emerald-teal hover:bg-emerald-teal/85 text-pure-white py-3 rounded-xl font-medium text-sm transition-colors border border-champagne-gold/25"
                >
                  {lang === 'es'
                    ? 'Consultar con Concierge 24/7'
                    : 'Consult 24/7 Concierge'}
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-xs text-outline pt-1">
                <Lock className="w-3.5 h-3.5 text-champagne-gold" />
                <span>
                  {lang === 'es'
                    ? 'Cancelación flexible hasta 48h antes'
                    : 'Flexible cancellation up to 48h prior'}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Guarantee & Support Strip */}
      <section className="bg-surface-container-low py-14 border-t border-outline-variant/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center p-4">
            <Shield className="w-8 h-8 text-champagne-gold mb-3" />
            <h4 className="font-serif text-xl text-pure-white mb-2">
              {lang === 'es' ? 'Máxima Privacidad' : 'Maximum Privacy'}
            </h4>
            <p className="text-sm text-on-surface-variant max-w-xs">
              {lang === 'es'
                ? 'Protocolos estrictos de seguridad y discreción para personalidades y familias exclusivas.'
                : 'Strict security and discretion protocols for discerning guests and private families.'}
            </p>
          </div>
          <div className="flex flex-col items-center p-4">
            <Headset className="w-8 h-8 text-champagne-gold mb-3" />
            <h4 className="font-serif text-xl text-pure-white mb-2">
              {lang === 'es' ? 'Concierge Dedicado' : 'Dedicated Concierge'}
            </h4>
            <p className="text-sm text-on-surface-variant max-w-xs">
              {lang === 'es'
                ? 'Asistente personal asignado desde el momento de su reserva hasta su retorno al resort.'
                : 'Personal assistant assigned from the moment of booking until your return to the resort.'}
            </p>
          </div>
          <div className="flex flex-col items-center p-4">
            <CalendarCheck className="w-8 h-8 text-champagne-gold mb-3" />
            <h4 className="font-serif text-xl text-pure-white mb-2">
              {lang === 'es' ? 'Flexibilidad Total' : 'Total Flexibility'}
            </h4>
            <p className="text-sm text-on-surface-variant max-w-xs">
              {lang === 'es'
                ? 'Reprogramación sin costo adicional con 48 horas de anticipación ante cualquier imprevisto.'
                : 'Rescheduling at no additional cost with 48 hours notice for any unforeseen event.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
