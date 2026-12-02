import {
  Calendar,
  Compass,
  CreditCard,
  FileText,
  Headset,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { CheckoutView } from './components/CheckoutView';
import { ConciergeModal } from './components/ConciergeModal';
import { ConfirmationView } from './components/ConfirmationView';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { ItineraryView } from './components/ItineraryView';
import { Navbar } from './components/Navbar';
import { PackagesView } from './components/PackagesView';
import { ReservationsView } from './components/ReservationsView';
import { ORIGIN_HOTELS } from './data/experiences';
import {
  AppView,
  BookingDraft,
  ConfirmedReservation,
  Language,
} from './types/booking';

const INITIAL_DRAFT: BookingDraft = {
  packageId: 'chichen-vip',
  selectedDate: '2024-10-11',
  timeSlot: 'sunrise',
  originHotel: ORIGIN_HOTELS[0],
  vehicleId: 'suburban-vip',
  adults: 2,
  children: 0,
  addonIds: ['chauffeur'],
  promoCode: '',
};

const DEFAULT_CONFIRMED_RESERVATION: ConfirmedReservation = {
  folio: '#MLX-88429',
  issuedAt: '2024-10-24',
  draft: INITIAL_DRAFT,
  holderName: 'Alejandro Sterling',
  holderEmail: 'a.sterling@lux-domain.com',
  holderPhone: '+1 (305) 492-8102',
  billingAddress: '742 Ocean Boulevard, Suite 400',
  country: 'United States',
  postalCode: '33139',
  paymentMethod: 'card',
  cardLast4: '9204',
  baseUsd: 1250,
  vehicleExtraUsd: 0,
  addonsUsd: 0,
  discountUsd: 0,
  taxUsd: 200,
  totalUsd: 1450,
  conciergeName: 'Rodrigo M.',
};

export default function App() {
  const [lang, setLang] = useState<Language>('es');
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [draft, setDraft] = useState<BookingDraft>(INITIAL_DRAFT);
  const [confirmedReservation, setConfirmedReservation] =
    useState<ConfirmedReservation>(DEFAULT_CONFIRMED_RESERVATION);
  const [hasCustomConfirmation, setHasCustomConfirmation] = useState(false);

  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [conciergeSubject, setConciergeSubject] = useState<string | undefined>(
    undefined
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3400);
  };

  const handleToggleLanguage = (nextLang: Language) => {
    setLang(nextLang);
    document.documentElement.lang = nextLang;
  };

  const handleUpdateDraft = (partial: Partial<BookingDraft>) => {
    setDraft((prev) => ({ ...prev, ...partial }));
  };

  const handleBookPackage = (packageId: string) => {
    setDraft((prev) => ({ ...prev, packageId }));
    setCurrentView('reservations');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenConcierge = (subject?: string) => {
    setConciergeSubject(subject);
    setConciergeOpen(true);
  };

  const handleCompletePayment = (reservation: ConfirmedReservation) => {
    setConfirmedReservation(reservation);
    setHasCustomConfirmation(true);
    setCurrentView('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(
      lang === 'es'
        ? `Reserva ${reservation.folio} confirmada con éxito.`
        : `Reservation ${reservation.folio} confirmed successfully.`
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar
        currentView={currentView}
        onNavigate={setCurrentView}
        lang={lang}
        onToggleLanguage={handleToggleLanguage}
        onOpenConcierge={() => handleOpenConcierge()}
        hasConfirmedReservation={hasCustomConfirmation}
      />

      <main className="flex-1 w-full pt-16 md:pt-20">
        {currentView === 'home' && (
          <HomeView
            lang={lang}
            draft={draft}
            onUpdateDraft={handleUpdateDraft}
            onNavigate={setCurrentView}
            onBookPackage={handleBookPackage}
            onNotify={showToast}
          />
        )}

        {currentView === 'packages' && (
          <PackagesView
            lang={lang}
            onBookPackage={handleBookPackage}
            onOpenConcierge={handleOpenConcierge}
          />
        )}

        {currentView === 'reservations' && (
          <ReservationsView
            lang={lang}
            draft={draft}
            onUpdateDraft={handleUpdateDraft}
            onNavigate={setCurrentView}
            onOpenConcierge={handleOpenConcierge}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutView
            lang={lang}
            draft={draft}
            onCompletePayment={handleCompletePayment}
            onBackToReservations={() => {
              setCurrentView('reservations');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentView === 'confirmation' && (
          <ConfirmationView
            lang={lang}
            reservation={confirmedReservation}
            onNavigate={setCurrentView}
            onOpenConcierge={handleOpenConcierge}
          />
        )}

        {currentView === 'itinerary' && (
          <ItineraryView
            lang={lang}
            reservation={confirmedReservation}
            onNotify={showToast}
          />
        )}
      </main>

      <Footer lang={lang} onNavigate={setCurrentView} />

      {/* Floating Concierge Button (Desktop) */}
      <button
        type="button"
        onClick={() => handleOpenConcierge()}
        aria-label={lang === 'es' ? 'Abrir Concierge 24/7' : 'Open 24/7 Concierge'}
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2 bg-emerald-teal hover:bg-champagne-gold text-pure-white hover:text-jungle-obsidian border border-champagne-gold/40 px-4 py-3 rounded-full shadow-2xl transition-colors no-print"
      >
        <Headset className="w-5 h-5" />
        <span className="text-xs font-semibold whitespace-nowrap">
          {lang === 'es' ? 'Concierge' : 'Concierge'}
        </span>
      </button>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label={lang === 'es' ? 'Navegación móvil' : 'Mobile navigation'}
        className="mobile-bottom-nav md:hidden fixed bottom-0 inset-x-0 z-40 h-12 bg-surface/95 backdrop-blur-xl border-t border-outline-variant/25 flex items-center justify-around px-2 no-print"
      >
        {(
          [
            {
              view: 'home' as AppView,
              icon: Compass,
              label: { es: 'Inicio', en: 'Home' },
            },
            {
              view: 'packages' as AppView,
              icon: Sparkles,
              label: { es: 'Paquetes', en: 'Tours' },
            },
            {
              view: 'reservations' as AppView,
              icon: Calendar,
              label: { es: 'Reservar', en: 'Book' },
            },
            {
              view: 'checkout' as AppView,
              icon: CreditCard,
              label: { es: 'Pago', en: 'Pay' },
            },
            {
              view: 'itinerary' as AppView,
              icon: FileText,
              label: { es: 'Itinerario', en: 'Itinerary' },
            },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = currentView === item.view;
          return (
            <button
              key={item.view}
              type="button"
              onClick={() => {
                setCurrentView(item.view);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-lg text-[10px] font-medium transition-colors ${
                active ? 'text-champagne-gold' : 'text-on-surface-variant'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label[lang]}</span>
            </button>
          );
        })}
      </nav>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed top-24 right-4 sm:right-8 z-50 bg-surface-container-high border border-champagne-gold/50 text-pure-white px-5 py-3 rounded-xl shadow-2xl text-sm max-w-sm no-print"
        >
          {toastMessage}
        </div>
      )}

      {/* Bespoke Concierge Modal */}
      <ConciergeModal
        isOpen={conciergeOpen}
        onClose={() => setConciergeOpen(false)}
        lang={lang}
        initialSubject={conciergeSubject}
      />
    </div>
  );
}
