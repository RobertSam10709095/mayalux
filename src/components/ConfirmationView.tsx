import {
  BadgeCheck,
  Calendar,
  Car,
  CreditCard,
  Download,
  FileText,
  Home,
  Lock,
  MessageSquare,
  Users,
} from 'lucide-react';
import { TOUR_PACKAGES, TRANSFER_VEHICLES } from '../data/experiences';
import {
  AppView,
  ConfirmedReservation,
  Language,
} from '../types/booking';
import {
  formatDisplayDate,
  formatUsd,
  subtractMinutes,
} from '../utils/pricing';
import { ResilientImage } from './ResilientImage';

interface ConfirmationViewProps {
  lang: Language;
  reservation: ConfirmedReservation;
  onNavigate: (view: AppView) => void;
  onOpenConcierge: (subject?: string) => void;
}

export function ConfirmationView({
  lang,
  reservation,
  onNavigate,
  onOpenConcierge,
}: ConfirmationViewProps) {
  const pkg =
    TOUR_PACKAGES.find((p) => p.id === reservation.draft.packageId) ||
    TOUR_PACKAGES[0];
  const vehicle =
    TRANSFER_VEHICLES.find((v) => v.id === reservation.draft.vehicleId) ||
    TRANSFER_VEHICLES[0];

  const departureTime =
    reservation.draft.timeSlot === 'sunrise' ? '07:30 AM' : '09:00 AM';
  const citationTime = subtractMinutes(departureTime, 15);
  const serviceFeesUsd =
    reservation.vehicleExtraUsd + reservation.addonsUsd + reservation.taxUsd;

  const paymentLabel =
    reservation.paymentMethod === 'card'
      ? `Visa •••• ${reservation.cardLast4}`
      : reservation.paymentMethod === 'wire'
        ? 'JPMorgan SWIFT Wire'
        : 'USDC (ERC-20)';

  return (
    <div className="flex flex-col w-full min-h-screen bg-surface text-on-surface relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 py-14 w-full relative z-10 flex flex-col gap-8">
        {/* 1. Success Banner */}
        <div className="flex flex-col items-center text-center py-10 px-6 bg-surface-container-low rounded-2xl border border-champagne-gold/25 shadow-xl relative overflow-hidden">
          <div className="w-20 h-20 rounded-full bg-emerald-teal flex items-center justify-center mb-5 shadow-lg border border-champagne-gold/40">
            <BadgeCheck className="w-10 h-10 text-champagne-gold" />
          </div>

          <span className="font-mono text-xs text-champagne-gold uppercase tracking-[0.2em] mb-2 font-semibold tabular-nums">
            {lang === 'es'
              ? `Folio Oficial ${reservation.folio}`
              : `Official Folio ${reservation.folio}`}
          </span>

          <h1 className="font-serif text-3xl sm:text-5xl text-pure-white mb-3">
            {lang === 'es'
              ? '¡Reserva Confirmada con Éxito!'
              : 'Reservation Successfully Confirmed!'}
          </h1>

          <p className="text-base sm:text-lg text-on-surface-variant max-w-xl">
            {lang === 'es'
              ? 'Su viaje hacia la máxima exclusividad en la Riviera Maya ha sido registrado y asegurado en nuestro sistema.'
              : 'Your journey toward ultimate exclusivity in the Riviera Maya has been registered and secured in our system.'}
          </p>
        </div>

        {/* 2. Details & Financials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Experience Details (8 cols) */}
          <div className="lg:col-span-8 flex flex-col bg-surface-container rounded-2xl p-6 sm:p-8 border border-outline-variant/25 shadow-md justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-outline-variant/25">
                <h2 className="font-serif text-2xl text-pure-white">
                  {lang === 'es'
                    ? 'Detalle de la Experiencia'
                    : 'Experience Details'}
                </h2>
                <span className="text-xs text-champagne-gold font-semibold uppercase tracking-wider">
                  {lang === 'es' ? 'VIP Exclusivo' : 'Exclusive VIP'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mb-6">
                <div className="w-full h-48 rounded-xl overflow-hidden border border-outline-variant/25">
                  <ResilientImage
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    fallbackTitle={pkg.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="font-serif text-2xl text-pure-white">
                    {pkg.title[lang]}
                  </h3>
                  <div className="flex items-center gap-2.5 text-sm text-on-surface-variant">
                    <Calendar className="w-4 h-4 text-champagne-gold shrink-0" />
                    <span>
                      {formatDisplayDate(reservation.draft.selectedDate, lang)} —{' '}
                      {departureTime}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-on-surface-variant">
                    <Users className="w-4 h-4 text-champagne-gold shrink-0" />
                    <span>
                      {reservation.draft.adults}{' '}
                      {lang === 'es'
                        ? 'Adultos (Acceso Preferencial Privado)'
                        : 'Adults (Private Preferential Access)'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-on-surface-variant">
                    <Car className="w-4 h-4 text-champagne-gold shrink-0" />
                    <span>{vehicle.name}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/20 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface border border-champagne-gold/30 flex items-center justify-center text-champagne-gold font-serif font-semibold">
                  RM
                </div>
                <div>
                  <p className="text-[11px] text-outline uppercase tracking-wider">
                    {lang === 'es'
                      ? 'Concierge Asignado'
                      : 'Assigned Concierge'}
                  </p>
                  <p className="text-sm text-pure-white font-semibold">
                    {reservation.conciergeName}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenConcierge(
                    `${reservation.folio} — ${pkg.title[lang]}`
                  )
                }
                className="inline-flex items-center gap-2 bg-emerald-teal hover:bg-emerald-teal/85 text-pure-white px-4 py-2 rounded-xl text-sm font-medium transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{lang === 'es' ? 'Contactar' : 'Contact'}</span>
              </button>
            </div>
          </div>

          {/* Financial Summary (4 cols) */}
          <div className="lg:col-span-4 flex flex-col bg-surface-container rounded-2xl p-6 sm:p-8 border border-outline-variant/25 shadow-md justify-between">
            <div>
              <div className="mb-6 pb-4 border-b border-outline-variant/25">
                <h2 className="font-serif text-2xl text-pure-white">
                  {lang === 'es' ? 'Resumen Financiero' : 'Financial Summary'}
                </h2>
              </div>

              <div className="flex flex-col gap-3 mb-6 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-on-surface-variant">
                    {lang === 'es' ? 'Experiencia Base' : 'Base Experience'}
                  </span>
                  <span className="font-mono text-pure-white tabular-nums">
                    {formatUsd(reservation.baseUsd)} USD
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-on-surface-variant">
                    {lang === 'es'
                      ? 'Concierge, Flota & Impuestos'
                      : 'Concierge, Fleet & Taxes'}
                  </span>
                  <span className="font-mono text-pure-white tabular-nums">
                    {formatUsd(serviceFeesUsd)} USD
                  </span>
                </div>
                {reservation.discountUsd > 0 && (
                  <div className="flex justify-between items-center text-champagne-gold">
                    <span>
                      {lang === 'es' ? 'Descuento VIP' : 'VIP Discount'}
                    </span>
                    <span className="font-mono tabular-nums">
                      -{formatUsd(reservation.discountUsd)} USD
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center pt-3 border-t border-outline-variant/25 font-semibold">
                  <span className="text-pure-white">
                    {lang === 'es' ? 'Total Pagado' : 'Total Paid'}
                  </span>
                  <span className="font-mono text-xl text-champagne-gold tabular-nums">
                    {formatUsd(reservation.totalUsd)} USD
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/20 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-primary" />
                  <span className="text-xs font-mono text-pure-white">
                    {paymentLabel}
                  </span>
                </div>
                <span className="text-xs font-semibold text-primary">
                  {lang === 'es' ? 'Aprobado' : 'Approved'}
                </span>
              </div>
              <p className="text-[11px] text-outline flex items-center gap-1.5">
                <Lock className="w-3 h-3" />
                <span>
                  {lang === 'es'
                    ? 'Transacción Segura 256-bit SSL'
                    : '256-bit SSL Secure Transaction'}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* 3. Boarding Instructions */}
        <div className="bg-surface-container rounded-2xl p-6 sm:p-8 border border-champagne-gold/25 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs text-champagne-gold uppercase tracking-[0.16em] font-semibold block">
              {lang === 'es'
                ? 'Instrucciones de Abordaje'
                : 'Boarding Instructions'}
            </span>
            <h3 className="font-serif text-2xl text-pure-white">
              {lang === 'es'
                ? 'Su chofer privado lo espera'
                : 'Your private driver awaits you'}
            </h3>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {lang === 'es' ? (
                <>
                  Su unidad <strong className="text-pure-white">{vehicle.name}</strong> estará lista y su chófer privado lo aguardará puntualmente en el lobby principal de{' '}
                  <strong className="text-pure-white">
                    {reservation.draft.originHotel}
                  </strong>{' '}
                  a la hora indicada.
                </>
              ) : (
                <>
                  Your <strong className="text-pure-white">{vehicle.name}</strong> will be ready and your private chauffeur will wait promptly in the main lobby of{' '}
                  <strong className="text-pure-white">
                    {reservation.draft.originHotel}
                  </strong>{' '}
                  at the scheduled time.
                </>
              )}
            </p>
          </div>

          <div className="shrink-0 px-6 py-4 bg-surface-container-low rounded-xl text-center border border-champagne-gold/30">
            <span className="text-xs text-outline uppercase tracking-wider block mb-1">
              {lang === 'es' ? 'Hora de Citación' : 'Pick-Up Time'}
            </span>
            <span className="font-mono text-2xl font-semibold text-champagne-gold tabular-nums">
              {citationTime}
            </span>
          </div>
        </div>

        {/* 4. Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 no-print">
          <button
            type="button"
            onClick={() => {
              onNavigate('itinerary');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto bg-champagne-gold hover:bg-secondary text-jungle-obsidian font-semibold px-7 py-3.5 rounded-xl text-sm transition-colors inline-flex items-center justify-center gap-2 shadow-lg whitespace-nowrap"
          >
            <FileText className="w-4 h-4" />
            <span>
              {lang === 'es'
                ? 'Ver Itinerario Oficial'
                : 'View Official Itinerary'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="w-full sm:w-auto bg-emerald-teal hover:bg-emerald-teal/85 text-pure-white font-semibold px-7 py-3.5 rounded-xl text-sm transition-colors inline-flex items-center justify-center gap-2 shadow-lg whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>
              {lang === 'es'
                ? 'Imprimir / Guardar PDF'
                : 'Print / Save PDF'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onNavigate('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto bg-surface-container hover:bg-surface-container-high text-pure-white font-medium px-7 py-3.5 rounded-xl text-sm transition-colors inline-flex items-center justify-center gap-2 border border-outline-variant/35 whitespace-nowrap"
          >
            <Home className="w-4 h-4" />
            <span>{lang === 'es' ? 'Volver al Inicio' : 'Back to Home'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
