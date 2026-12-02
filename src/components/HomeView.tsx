import {
  ArrowRight,
  Calendar,
  Car,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  GALLERY_ITEMS,
  IMAGES,
  ORIGIN_HOTELS,
  TOUR_PACKAGES,
  TRANSFER_ROUTES,
  TRANSFER_TIERS,
} from '../data/experiences';
import {
  AppView,
  BookingDraft,
  GalleryCategory,
  Language,
} from '../types/booking';
import { formatDisplayDate, formatUsd } from '../utils/pricing';
import { ResilientImage } from './ResilientImage';
import { RivieraMayaMap } from './RivieraMayaMap';

interface HomeViewProps {
  lang: Language;
  draft: BookingDraft;
  onUpdateDraft: (partial: Partial<BookingDraft>) => void;
  onNavigate: (view: AppView) => void;
  onBookPackage: (packageId: string) => void;
  onNotify: (message: string) => void;
}

const CALENDAR_MONTHS = [
  { year: 2024, monthIndex: 9, es: 'Octubre 2024', en: 'October 2024', days: 31, startOffset: 1 },
  { year: 2024, monthIndex: 10, es: 'Noviembre 2024', en: 'November 2024', days: 30, startOffset: 4 },
  { year: 2024, monthIndex: 11, es: 'Diciembre 2024', en: 'December 2024', days: 31, startOffset: 6 },
];

export function HomeView({
  lang,
  draft,
  onUpdateDraft,
  onNavigate,
  onBookPackage,
  onNotify,
}: HomeViewProps) {
  // Transfer quote state
  const [routeId, setRouteId] = useState(TRANSFER_ROUTES[0].id);
  const [transferDate, setTransferDate] = useState('2024-10-12');
  const [tierId, setTierId] = useState(TRANSFER_TIERS[0].id);
  const [destHotel, setDestHotel] = useState('Rosewood Mayakoba');
  const [quoteCalculated, setQuoteCalculated] = useState(false);

  // Gallery filter state
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>('all');

  // Home interactive calendar state
  const [calIdx, setCalIdx] = useState(0);
  const [startDay, setStartDay] = useState(12);
  const [endDay, setEndDay] = useState(15);

  const selectedRoute =
    TRANSFER_ROUTES.find((r) => r.id === routeId) || TRANSFER_ROUTES[0];
  const selectedTier =
    TRANSFER_TIERS.find((t) => t.id === tierId) || TRANSFER_TIERS[0];
  const calculatedTransferUsd = Math.round(
    selectedRoute.baseUsd * selectedTier.multiplier
  );

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === galleryFilter);
  }, [galleryFilter]);

  const featuredPackages = useMemo(
    () => TOUR_PACKAGES.filter((p) => p.featuredOnHome),
    []
  );

  const currentMonth = CALENDAR_MONTHS[calIdx];
  const dayNames =
    lang === 'es'
      ? ['LU', 'MA', 'MI', 'JU', 'VI', 'SÁ', 'DO']
      : ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];

  const handleDayClick = (day: number) => {
    if (day < startDay || startDay !== endDay) {
      setStartDay(day);
      setEndDay(day);
      const iso = `${currentMonth.year}-${String(currentMonth.monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      onUpdateDraft({ selectedDate: iso });
    } else {
      setEndDay(day);
    }
  };

  const handleTransferBook = () => {
    setQuoteCalculated(true);
    onUpdateDraft({
      selectedDate: transferDate,
      originHotel: destHotel || ORIGIN_HOTELS[0],
      vehicleId: selectedTier.vehicleId,
      transferRoute: selectedRoute.label[lang],
      transferQuoteUsd: calculatedTransferUsd,
    });
    onNotify(
      lang === 'es'
        ? `Cotización aplicada (${formatUsd(calculatedTransferUsd)} USD). Configurando su traslado...`
        : `Quote applied (${formatUsd(calculatedTransferUsd)} USD). Opening reservation builder...`
    );
    onNavigate('reservations');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClaimPromo = () => {
    onUpdateDraft({ promoCode: 'EQUINOCCIO20' });
    onNotify(
      lang === 'es'
        ? 'Código EQUINOCCIO20 (20% descuento) aplicado a su reserva.'
        : 'Promo code EQUINOCCIO20 (20% off) applied to your booking.'
    );
    onNavigate('reservations');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedPackage =
    TOUR_PACKAGES.find((p) => p.id === draft.packageId) || TOUR_PACKAGES[0];

  const startIso = `${currentMonth.year}-${String(currentMonth.monthIndex + 1).padStart(2, '0')}-${String(startDay).padStart(2, '0')}`;
  const endIso = `${currentMonth.year}-${String(currentMonth.monthIndex + 1).padStart(2, '0')}-${String(endDay).padStart(2, '0')}`;

  return (
    <div className="flex flex-col w-full bg-surface text-on-surface">
      {/* 1. Immersive Hero Section */}
      <section className="relative w-full min-h-[84vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={IMAGES.heroCoastline}
            alt={
              lang === 'es'
                ? 'Costa de la Riviera Maya al atardecer con yate de lujo y ruinas mayas'
                : 'Riviera Maya coastline at golden hour with private yacht and Mayan cliffside ruins'
            }
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/55 to-surface/25" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 py-24 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 text-xs text-champagne-gold uppercase tracking-[0.2em] font-semibold mb-5">
            <Sparkles className="w-4 h-4" />
            <span>
              {lang === 'es'
                ? 'Exclusividad y Refinamiento Ancestral'
                : 'Exclusivity & Ancestral Refinement'}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-pure-white leading-tight tracking-tight max-w-4xl mb-6">
            {lang === 'es'
              ? 'Descubre la Magia Ancestral con Lujo Exclusivo'
              : 'Discover Ancestral Magic with Exclusive Luxury'}
          </h1>

          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl mb-10 leading-relaxed font-light">
            {lang === 'es'
              ? 'Sumérjase en experiencias privadas inigualables a través de la Riviera Maya, diseñadas a la medida de los viajeros más exigentes.'
              : 'Immerse yourself in unparalleled private experiences through the Riviera Maya, tailored to the most discerning travelers.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => {
                onNavigate('reservations');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-4 bg-champagne-gold hover:bg-secondary text-jungle-obsidian font-semibold rounded-xl text-sm tracking-wide transition-colors shadow-xl inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>
                {lang === 'es' ? 'Reservar Experiencia' : 'Book Experience'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('packages');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-4 bg-emerald-teal/75 hover:bg-emerald-teal text-pure-white border border-champagne-gold/35 backdrop-blur-md font-medium rounded-xl text-sm tracking-wide transition-colors inline-flex items-center justify-center whitespace-nowrap"
            >
              {lang === 'es' ? 'Ver Paquetes' : 'View Packages'}
            </button>
          </div>
        </div>
      </section>

      {/* 2. Airport & Hotel Transportation */}
      <section className="py-20 bg-surface-container-low w-full border-t border-outline-variant/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            <div className="flex flex-col justify-center">
              <span className="text-xs text-champagne-gold uppercase tracking-[0.18em] font-semibold block mb-2">
                {lang === 'es' ? 'Movilidad Exclusiva' : 'Exclusive Mobility'}
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-pure-white mb-4">
                {lang === 'es'
                  ? 'Transportación Aeropuerto & Hotel'
                  : 'Airport & Hotel Transportation'}
              </h2>
              <p className="text-base text-on-surface-variant mb-8 leading-relaxed">
                {lang === 'es'
                  ? 'Nuestra flota de vehículos de alta gama y choferes bilingües garantizan traslados seguros, puntuales y confortables desde el Aeropuerto Internacional de Cancún hacia cualquier destino de la Riviera Maya.'
                  : 'Our fleet of high-end vehicles and bilingual chauffeurs guarantee safe, punctual, and comfortable transfers from Cancún International Airport to any destination in the Riviera Maya.'}
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-surface-container border border-outline-variant/20">
                  <Car className="w-6 h-6 text-champagne-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-lg text-pure-white">
                      {lang === 'es'
                        ? 'SUV de Lujo (Suburban / Escalade)'
                        : 'Luxury SUV (Suburban / Escalade)'}
                    </h4>
                    <p className="text-sm text-on-surface-variant mt-0.5">
                      {lang === 'es'
                        ? 'Ideal para parejas o familias de hasta 5 pasajeros con equipaje completo.'
                        : 'Ideal for couples or families of up to 5 passengers with full luggage.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-surface-container border border-outline-variant/20">
                  <Truck className="w-6 h-6 text-champagne-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-lg text-pure-white">
                      {lang === 'es' ? 'Van Sprinter VIP' : 'VIP Sprinter Van'}
                    </h4>
                    <p className="text-sm text-on-surface-variant mt-0.5">
                      {lang === 'es'
                        ? 'Confort superior y espacio amplio para grupos de hasta 12 pasajeros.'
                        : 'Superior comfort and ample cabin space for groups of up to 12 passengers.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-surface-container border border-outline-variant/20">
                  <ShieldCheck className="w-6 h-6 text-champagne-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-lg text-pure-white">
                      {lang === 'es'
                        ? 'Chófer Bilingüe y Concierge'
                        : 'Bilingual Chauffeur & Concierge'}
                    </h4>
                    <p className="text-sm text-on-surface-variant mt-0.5">
                      {lang === 'es'
                        ? 'Servicio personalizado, amenidades a bordo y atención 24/7 en ruta.'
                        : 'Personalized service, chilled onboard amenities, and 24/7 en-route assistance.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Transfer Quote Form */}
            <div className="bg-surface-container p-6 sm:p-8 rounded-2xl border border-champagne-gold/25 shadow-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <h3 className="font-serif text-2xl text-pure-white">
                    {lang === 'es'
                      ? 'Cotizar Traslado Privado'
                      : 'Quote Private Transfer'}
                  </h3>
                  <span className="font-mono text-lg font-semibold text-champagne-gold tabular-nums">
                    {formatUsd(calculatedTransferUsd)} USD
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                      {lang === 'es' ? 'Trayecto' : 'Journey'}
                    </label>
                    <select
                      value={routeId}
                      onChange={(e) => {
                        setRouteId(e.target.value);
                        setQuoteCalculated(true);
                      }}
                      className="w-full bg-source-cyan border border-outline-variant/40 rounded-xl px-4 py-3 text-sm text-pure-white focus:outline-none focus:border-champagne-gold"
                    >
                      {TRANSFER_ROUTES.map((route) => (
                        <option key={route.id} value={route.id}>
                          {route.label[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                        {lang === 'es' ? 'Fecha' : 'Date'}
                      </label>
                      <input
                        type="date"
                        value={transferDate}
                        onChange={(e) => {
                          setTransferDate(e.target.value);
                          setQuoteCalculated(true);
                        }}
                        className="w-full bg-source-cyan border border-outline-variant/40 rounded-xl px-4 py-3 text-sm text-pure-white focus:outline-none focus:border-champagne-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                        {lang === 'es' ? 'Pasajeros' : 'Passengers'}
                      </label>
                      <select
                        value={tierId}
                        onChange={(e) => {
                          setTierId(e.target.value);
                          setQuoteCalculated(true);
                        }}
                        className="w-full bg-source-cyan border border-outline-variant/40 rounded-xl px-4 py-3 text-sm text-pure-white focus:outline-none focus:border-champagne-gold"
                      >
                        {TRANSFER_TIERS.map((tier) => (
                          <option key={tier.id} value={tier.id}>
                            {tier.label[lang]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                      {lang === 'es' ? 'Hotel de Destino' : 'Destination Hotel'}
                    </label>
                    <input
                      type="text"
                      value={destHotel}
                      onChange={(e) => setDestHotel(e.target.value)}
                      placeholder={
                        lang === 'es'
                          ? 'Ej. Rosewood Mayakoba, Tulum'
                          : 'e.g. Rosewood Mayakoba, Tulum'
                      }
                      className="w-full bg-source-cyan border border-outline-variant/40 rounded-xl px-4 py-3 text-sm text-pure-white placeholder:text-outline focus:outline-none focus:border-champagne-gold"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-outline-variant/25 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-on-surface-variant">
                    {quoteCalculated
                      ? lang === 'es'
                        ? 'Tarifa estimada privada'
                        : 'Estimated private fare'
                      : lang === 'es'
                        ? 'Incluye amenidades y seguimiento de vuelo'
                        : 'Includes onboard refreshments & flight tracking'}
                  </span>
                  <span className="font-mono font-semibold text-pure-white tabular-nums">
                    {formatUsd(calculatedTransferUsd)} USD
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleTransferBook}
                  className="w-full py-3.5 bg-champagne-gold hover:bg-secondary text-jungle-obsidian rounded-xl font-semibold text-sm transition-colors shadow-lg"
                >
                  {lang === 'es'
                    ? 'Calcular y Reservar Traslado'
                    : 'Calculate & Book Transfer'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Visual Immersion Gallery */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <span className="text-xs text-champagne-gold uppercase tracking-[0.18em] font-semibold block mb-2">
              {lang === 'es' ? 'Inmersión Visual' : 'Visual Immersion'}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-pure-white">
              {lang === 'es' ? 'Santuarios y Horizontes' : 'Sanctuaries and Horizons'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'es' ? 'Categorías de galería' : 'Gallery categories'}
            className="flex items-center gap-1.5 bg-surface-container p-1 rounded-xl border border-outline-variant/25"
          >
            {(
              [
                { id: 'all', es: 'Todos', en: 'All' },
                { id: 'cenotes', es: 'Cenotes', en: 'Cenotes' },
                { id: 'ruins', es: 'Ruinas', en: 'Ruins' },
                { id: 'yachts', es: 'Yates', en: 'Yachts' },
              ] as const
            ).map((tab) => {
              const active = galleryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setGalleryFilter(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-emerald-teal text-pure-white'
                      : 'text-on-surface-variant hover:text-pure-white'
                  }`}
                >
                  {tab[lang]}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            filteredGallery.length === 1 ? 'md:grid-cols-1 max-w-2xl' : 'md:grid-cols-3'
          }`}
        >
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                onNavigate('packages');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group relative h-[400px] rounded-2xl overflow-hidden shadow-2xl bg-surface-container border border-outline-variant/20 cursor-pointer"
            >
              <ResilientImage
                src={item.image}
                alt={item.imageAlt}
                fallbackTitle={item.title[lang]}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/30 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6">
                <span className="text-xs text-champagne-gold uppercase tracking-[0.14em] font-semibold">
                  {item.kicker[lang]}
                </span>
                <h3 className="font-serif text-2xl text-pure-white mt-1">
                  {item.title[lang]}
                </h3>
                <div className="flex items-center justify-between gap-4 mt-2 text-xs text-on-surface-variant">
                  <span>{item.subtitle[lang]}</span>
                  <span className="font-mono text-champagne-gold font-semibold tabular-nums">
                    {formatUsd(item.priceUsd)} USD
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Exclusive Tour Packages (Featured 4) */}
      <section
        id="paquetes"
        className="py-20 bg-surface-container-low w-full border-t border-outline-variant/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <span className="text-xs text-champagne-gold uppercase tracking-[0.18em] font-semibold block mb-2">
                {lang === 'es' ? 'Colección Privada' : 'Private Collection'}
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-pure-white mb-3">
                {lang === 'es'
                  ? 'Paquetes de Tours Exclusivos'
                  : 'Exclusive Tour Packages'}
              </h2>
              <p className="text-base text-on-surface-variant">
                {lang === 'es'
                  ? 'Itinerarios diseñados con precisión milimétrica para brindar acceso exclusivo, confort absoluto y guías expertos.'
                  : 'Itineraries designed with millimeter precision to provide exclusive access, absolute comfort, and expert guides.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                onNavigate('packages');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-champagne-gold hover:text-secondary transition-colors whitespace-nowrap shrink-0"
            >
              <span>
                {lang === 'es' ? 'Explorar los 6 paquetes' : 'Explore all 6 packages'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredPackages.map((pkg) => (
              <article
                key={pkg.id}
                className="bg-surface-container rounded-2xl overflow-hidden shadow-xl border border-champagne-gold/15 flex flex-col justify-between"
              >
                <div className="relative h-64 overflow-hidden">
                  <ResilientImage
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    fallbackTitle={pkg.title[lang]}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-black/30" />
                  <div className="absolute top-4 right-4 bg-surface/85 backdrop-blur-md px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold text-pure-white border border-champagne-gold/30 tabular-nums">
                    {formatUsd(pkg.priceUsd)} USD
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-champagne-gold font-medium mb-2">
                      <span>{pkg.duration[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pkg.categoryLabel[lang]}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-pure-white mb-2">
                      {pkg.title[lang]}
                    </h3>
                    <p className="text-sm text-on-surface-variant mb-5 leading-relaxed">
                      {pkg.description[lang]}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-outline-variant/25 flex items-center justify-between gap-4">
                    <span className="text-xs text-on-surface">
                      {pkg.includesSummary[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() => onBookPackage(pkg.id)}
                      className="px-5 py-2.5 bg-champagne-gold hover:bg-secondary text-jungle-obsidian font-semibold rounded-xl text-xs whitespace-nowrap shrink-0 transition-colors"
                    >
                      {lang === 'es' ? 'Reservar' : 'Book'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Seasonal Offer Banner */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 w-full">
        <div className="relative rounded-3xl overflow-hidden bg-emerald-teal p-8 md:p-14 border border-champagne-gold/35 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <ResilientImage
              src={IMAGES.resortSuite}
              alt="Luxury lagoon-front suite at sunset"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="relative z-10 max-w-xl">
            <span className="text-xs text-champagne-gold uppercase tracking-[0.18em] font-semibold block mb-3">
              {lang === 'es'
                ? 'Oferta de Temporada · Código EQUINOCCIO20'
                : 'Seasonal Offer · Code EQUINOCCIO20'}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-pure-white mb-4">
              {lang === 'es'
                ? 'Escapada Romántica Riviera Maya'
                : 'Riviera Maya Romantic Getaway'}
            </h2>
            <p className="text-base text-primary-fixed/90 mb-6 leading-relaxed">
              {lang === 'es'
                ? 'Disfrute de un 20% de descuento en paquetes de 3 días que incluyen hospedaje en villa privada, traslados en SUV y cena romántica a la luz de las velas.'
                : 'Enjoy a 20% discount on 3-day packages including private villa lodging, SUV transfers, and a candlelit romantic dinner.'}
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm text-pure-white">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-champagne-gold" />
                <span>{lang === 'es' ? 'Villa Privada' : 'Private Villa'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-champagne-gold" />
                <span>{lang === 'es' ? '20% Descuento' : '20% Discount'}</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-col items-start md:items-end gap-4 shrink-0">
            <div className="md:text-right">
              <span className="text-xs text-primary-fixed/80 uppercase tracking-wider block">
                {lang === 'es' ? 'Precio Especial' : 'Special Price'}
              </span>
              <span className="font-serif text-3xl text-champagne-gold font-semibold tabular-nums">
                {lang === 'es' ? 'Desde $4,500 USD' : 'From $4,500 USD'}
              </span>
            </div>
            <button
              type="button"
              onClick={handleClaimPromo}
              className="px-7 py-3.5 bg-champagne-gold hover:bg-secondary text-jungle-obsidian rounded-xl font-semibold text-sm transition-colors shadow-xl whitespace-nowrap"
            >
              {lang === 'es' ? 'Aprovechar Promoción' : 'Claim Promotion'}
            </button>
          </div>
        </div>
      </section>

      {/* 6. Interactive Reservation Calendar */}
      <section
        id="reservas"
        className="pb-20 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 w-full"
      >
        <div className="bg-surface-container rounded-3xl p-6 sm:p-10 lg:p-12 border border-champagne-gold/25 shadow-2xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs text-champagne-gold uppercase tracking-[0.18em] font-semibold block mb-2">
              {lang === 'es' ? 'Concierge Digital' : 'Digital Concierge'}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-pure-white mb-2">
              {lang === 'es'
                ? 'Calendario de Reservaciones'
                : 'Reservation Calendar'}
            </h2>
            <p className="text-base text-on-surface-variant">
              {lang === 'es'
                ? 'Seleccione las fechas de su estancia y configure su itinerario de lujo con atención personalizada.'
                : 'Select your stay dates and configure your luxury itinerary with personalized attention.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Calendar Grid */}
            <div className="lg:col-span-2 bg-source-cyan p-6 rounded-2xl border border-outline-variant/25">
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-serif text-xl text-pure-white">
                  {currentMonth[lang]}
                </h4>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label={lang === 'es' ? 'Mes anterior' : 'Previous month'}
                    onClick={() =>
                      setCalIdx((prev) => Math.max(0, prev - 1))
                    }
                    disabled={calIdx === 0}
                    className="p-2 rounded-lg bg-surface-container text-on-surface hover:text-pure-white disabled:opacity-40 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={lang === 'es' ? 'Mes siguiente' : 'Next month'}
                    onClick={() =>
                      setCalIdx((prev) =>
                        Math.min(CALENDAR_MONTHS.length - 1, prev + 1)
                      )
                    }
                    disabled={calIdx === CALENDAR_MONTHS.length - 1}
                    className="p-2 rounded-lg bg-surface-container text-on-surface hover:text-pure-white disabled:opacity-40 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2 text-center text-xs text-outline mb-3 font-semibold">
                {dayNames.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-2 text-center text-sm tabular-nums">
                {Array.from({ length: currentMonth.startOffset }).map((_, i) => (
                  <span key={`empty-${i}`} className="p-2.5 text-outline/30">
                    {26 + i}
                  </span>
                ))}
                {Array.from({ length: currentMonth.days }).map((_, idx) => {
                  const day = idx + 1;
                  const isEdge = day === startDay || day === endDay;
                  const isBetween = day > startDay && day < endDay;
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => handleDayClick(day)}
                      className={`p-2.5 rounded-lg transition-colors font-medium ${
                        isEdge
                          ? 'bg-champagne-gold text-jungle-obsidian font-bold'
                          : isBetween
                            ? 'bg-emerald-teal text-pure-white'
                            : 'text-on-surface hover:bg-emerald-teal/50'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-on-surface-variant pt-4 border-t border-outline-variant/20">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-sm bg-champagne-gold" />
                    <span>{lang === 'es' ? 'Inicio / Fin' : 'Start / End'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-sm bg-emerald-teal" />
                    <span>
                      {lang === 'es' ? 'Días Reservados' : 'Selected Stay'}
                    </span>
                  </div>
                </div>
                <span className="text-outline">
                  {lang === 'es'
                    ? 'Haga clic en fechas para ajustar su estancia'
                    : 'Click dates to adjust your stay'}
                </span>
              </div>
            </div>

            {/* Quick Summary Sidebar */}
            <div className="bg-source-cyan p-6 rounded-2xl border border-outline-variant/25 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-xl text-pure-white">
                    {lang === 'es' ? 'Resumen de Reserva' : 'Reservation Summary'}
                  </h4>
                  <Calendar className="w-4 h-4 text-champagne-gold" />
                </div>

                <div>
                  <label className="text-xs text-on-surface-variant uppercase tracking-wider block mb-1.5">
                    {lang === 'es' ? 'Tipo de Experiencia' : 'Experience Type'}
                  </label>
                  <select
                    value={draft.packageId}
                    onChange={(e) => onUpdateDraft({ packageId: e.target.value })}
                    className="w-full bg-surface-container border border-outline-variant/40 rounded-lg px-3 py-2 text-sm text-pure-white focus:outline-none focus:border-champagne-gold"
                  >
                    {TOUR_PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {pkg.title[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="text-xs text-on-surface-variant uppercase tracking-wider block mb-1">
                    {lang === 'es' ? 'Fechas Seleccionadas' : 'Selected Dates'}
                  </span>
                  <span className="text-sm text-pure-white font-medium">
                    {startDay === endDay
                      ? formatDisplayDate(startIso, lang)
                      : `${formatDisplayDate(startIso, lang)} — ${formatDisplayDate(endIso, lang)}`}
                  </span>
                </div>

                <div>
                  <span className="text-xs text-on-surface-variant uppercase tracking-wider block mb-1.5">
                    {lang === 'es' ? 'Pasajeros' : 'Passengers'}
                  </span>
                  <div className="flex items-center justify-between bg-surface-container rounded-lg px-3 py-2 border border-outline-variant/25">
                    <span className="text-sm text-pure-white tabular-nums">
                      {draft.adults}{' '}
                      {lang === 'es'
                        ? draft.adults === 1
                          ? 'Adulto (Servicio Privado)'
                          : 'Adultos (Servicio Privado)'
                        : draft.adults === 1
                          ? 'Adult (Private Service)'
                          : 'Adults (Private Service)'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateDraft({ adults: Math.max(1, draft.adults - 1) })
                        }
                        className="w-7 h-7 rounded bg-source-cyan hover:bg-emerald-teal text-pure-white text-sm"
                      >
                        -
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateDraft({ adults: Math.min(12, draft.adults + 1) })
                        }
                        className="w-7 h-7 rounded bg-source-cyan hover:bg-emerald-teal text-pure-white text-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onBookPackage(selectedPackage.id)}
                className="w-full mt-6 py-3.5 bg-champagne-gold hover:bg-secondary text-jungle-obsidian rounded-xl font-semibold text-sm transition-colors shadow-xl"
              >
                {lang === 'es'
                  ? 'Confirmar Reserva VIP'
                  : 'Confirm VIP Reservation'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Interactive Riviera Maya Map */}
      <RivieraMayaMap
        lang={lang}
        onSelectDestinationPackage={(pkgId) => onBookPackage(pkgId)}
      />
    </div>
  );
}
