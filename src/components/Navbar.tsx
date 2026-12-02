import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AppView, Language } from '../types/booking';

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  lang: Language;
  onToggleLanguage: (lang: Language) => void;
  onOpenConcierge: () => void;
  hasConfirmedReservation: boolean;
}

export function Navbar({
  currentView,
  onNavigate,
  lang,
  onToggleLanguage,
  onOpenConcierge,
  hasConfirmedReservation,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { view: AppView; label: { es: string; en: string } }[] = [
    { view: 'home', label: { es: 'Inicio', en: 'Home' } },
    { view: 'packages', label: { es: 'Paquetes', en: 'Packages' } },
    { view: 'reservations', label: { es: 'Reservas', en: 'Bookings' } },
    { view: 'checkout', label: { es: 'Checkout', en: 'Checkout' } },
    {
      view: hasConfirmedReservation && currentView === 'confirmation' ? 'confirmation' : 'itinerary',
      label: { es: 'Itinerario', en: 'Itinerary' },
    },
  ];

  const handleNavClick = (view: AppView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-surface/85 backdrop-blur-xl border-b border-outline-variant/25 no-print">
      <div className="h-16 md:h-20 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold rounded-lg py-1"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-champagne-gold"
          >
            <polygon
              points="16,2 30,16 16,30 2,16"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="rgba(15,76,92,0.45)"
            />
            <polygon
              points="16,8 24,16 16,24 8,16"
              stroke="currentColor"
              strokeWidth="1.25"
            />
            <circle cx="16" cy="16" r="2.2" fill="currentColor" />
          </svg>
          <span className="font-serif text-xl tracking-[0.18em] uppercase text-pure-white font-semibold whitespace-nowrap shrink-0">
            Maya Lux
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={lang === 'es' ? 'Navegación principal' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-6"
        >
          {navItems.map((item) => {
            const isActive =
              currentView === item.view ||
              (item.view === 'itinerary' && currentView === 'confirmation');
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleNavClick(item.view)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold ${
                  isActive
                    ? 'bg-primary-container text-pure-white font-semibold'
                    : 'text-on-surface-variant hover:text-pure-white'
                }`}
              >
                {item.label[lang]}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & Language Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={lang === 'es' ? 'Idioma' : 'Language'}
            className="flex items-center bg-surface-container border border-outline-variant/40 rounded-lg p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => onToggleLanguage('es')}
              className={`px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                lang === 'es'
                  ? 'bg-champagne-gold text-jungle-obsidian'
                  : 'text-on-surface-variant hover:text-pure-white'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onToggleLanguage('en')}
              className={`px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-champagne-gold text-jungle-obsidian'
                  : 'text-on-surface-variant hover:text-pure-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenConcierge}
            className="hidden sm:inline-flex items-center justify-center bg-emerald-teal hover:bg-emerald-teal/85 text-pure-white border border-champagne-gold/30 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
          >
            {lang === 'es' ? 'Concierge 24/7' : '24/7 Concierge'}
          </button>

          <button
            type="button"
            aria-label={lang === 'es' ? 'Abrir menú' : 'Open menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-on-surface hover:bg-surface-container transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-low border-t border-outline-variant/25 px-6 py-4 flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = currentView === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleNavClick(item.view)}
                className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-container text-pure-white font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container hover:text-pure-white'
                }`}
              >
                {item.label[lang]}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenConcierge();
            }}
            className="mt-2 px-4 py-3 rounded-lg bg-champagne-gold text-jungle-obsidian font-semibold text-sm text-center"
          >
            {lang === 'es' ? 'Contactar Concierge' : 'Contact Concierge'}
          </button>
        </div>
      )}
    </header>
  );
}
