import { Check, Plane, ShieldCheck, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { IMAGES, TOUR_PACKAGES } from '../data/experiences';
import { Language, TourCategory } from '../types/booking';
import { formatUsd } from '../utils/pricing';
import { ResilientImage } from './ResilientImage';

interface PackagesViewProps {
  lang: Language;
  onBookPackage: (packageId: string) => void;
  onOpenConcierge: (subject?: string) => void;
}

const FILTER_TABS: { id: TourCategory; es: string; en: string }[] = [
  { id: 'todos', es: 'Todos', en: 'All' },
  { id: 'cenotes', es: 'Cenotes Ocultos', en: 'Hidden Cenotes' },
  { id: 'arqueologia', es: 'Arqueología Maya', en: 'Mayan Archaeology' },
  { id: 'yate', es: 'Expediciones en Yate', en: 'Yacht Expeditions' },
  { id: 'ecolujo', es: 'Eco-Lujo', en: 'Eco-Luxury' },
  { id: 'aventura', es: 'Aventura', en: 'Adventure' },
];

export function PackagesView({
  lang,
  onBookPackage,
  onOpenConcierge,
}: PackagesViewProps) {
  const [activeCategory, setActiveCategory] = useState<TourCategory>('todos');

  const filteredPackages = useMemo(() => {
    if (activeCategory === 'todos') return TOUR_PACKAGES;
    return TOUR_PACKAGES.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="flex flex-col w-full bg-surface text-on-surface">
      {/* Editorial Header */}
      <section className="relative w-full pt-16 pb-12 overflow-hidden bg-gradient-to-b from-surface-container-lowest to-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10 text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-champagne-gold font-semibold mb-3 block">
            {lang === 'es'
              ? 'Exclusividad & Refinamiento'
              : 'Exclusivity & Refinement'}
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-pure-white mb-5">
            <span>
              {lang === 'es' ? 'Colección Privada:' : 'Private Collection:'}
            </span>{' '}
            <span className="text-champagne-gold italic font-normal">
              {lang === 'es'
                ? 'Paquetes de Tours Exclusivos'
                : 'Exclusive Tour Packages'}
            </span>
          </h1>
          <p className="text-base md:text-lg text-on-surface-variant max-w-3xl mx-auto font-light leading-relaxed">
            {lang === 'es'
              ? 'Itinerarios diseñados con precisión milimétrica para sumergirte en los secretos más recónditos de la Riviera Maya, fusionando la opulencia contemporánea con la herencia ancestral maya.'
              : 'Itineraries designed with millimeter precision to immerse you in the most hidden secrets of the Riviera Maya, fusing contemporary opulence with ancient Mayan heritage.'}
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="w-full pb-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div
          role="tablist"
          aria-label={lang === 'es' ? 'Filtros de experiencias' : 'Experience filters'}
          className="flex flex-wrap items-center justify-center gap-2.5"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-champagne-gold text-jungle-obsidian font-semibold shadow-md'
                    : 'bg-surface-container-high text-on-surface-variant hover:text-pure-white hover:bg-emerald-teal/40'
                }`}
              >
                {tab[lang]}
              </button>
            );
          })}
        </div>
      </section>

      {/* 6-Card Packages Grid */}
      <section className="w-full pb-20 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="flex flex-col justify-between bg-surface-container rounded-2xl overflow-hidden shadow-xl border border-champagne-gold/15 transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <ResilientImage
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  fallbackTitle={pkg.title[lang]}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/35 to-transparent" />
                <div className="absolute bottom-4 inset-x-4 flex justify-between items-end gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-primary font-medium mb-1">
                      <span>{pkg.tierLabel[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pkg.duration[lang].split('·')[0].trim()}</span>
                    </div>
                    <h3 className="font-serif text-xl text-pure-white leading-snug">
                      {pkg.title[lang]}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-xl font-semibold text-champagne-gold tabular-nums">
                      {formatUsd(pkg.priceUsd)}
                    </span>
                    <span className="block text-[11px] text-on-surface-variant">
                      USD
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow justify-between">
                <ul className="space-y-2.5 mb-6 text-sm text-on-surface-variant">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-champagne-gold shrink-0" />
                      <span>{feat[lang]}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onBookPackage(pkg.id)}
                  className="w-full bg-emerald-teal hover:bg-champagne-gold text-pure-white hover:text-jungle-obsidian py-3 rounded-xl font-semibold text-sm transition-colors shadow-md"
                >
                  {lang === 'es' ? 'Reservar Experiencia' : 'Book Experience'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Tailored Itinerary Section */}
      <section className="w-full py-20 bg-surface-container-low border-t border-outline-variant/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          <div className="flex flex-col justify-center">
            <span className="text-xs uppercase tracking-[0.18em] text-champagne-gold font-semibold mb-2 block">
              {lang === 'es' ? 'A la Medida' : 'Tailored'}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-pure-white mb-5">
              {lang === 'es'
                ? 'Personalización de Itinerarios a Medida'
                : 'Custom Itinerary Personalization'}
            </h2>
            <p className="text-base text-on-surface-variant mb-6 leading-relaxed">
              {lang === 'es'
                ? 'Cada alma viajera busca una sinfonía diferente. Nuestro equipo de concierge privado está a su completa disposición para diseñar experiencias totalmente a la carta: desde traslados en helicóptero y acceso privado fuera de horario a zonas arqueológicas, hasta retiros chamánicos personalizados.'
                : "Every traveler's soul seeks a different symphony. Our private concierge team is at your complete disposal to design entirely bespoke experiences: from helicopter transfers and after-hours private access to archaeological zones, to personalized shamanic retreats."}
            </p>
            <ul className="space-y-3 mb-8 text-sm text-on-surface">
              <li className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-champagne-gold shrink-0" />
                <span>
                  {lang === 'es'
                    ? 'Concierge personal 24/7 disponible'
                    : '24/7 personal concierge available'}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Plane className="w-4 h-4 text-champagne-gold shrink-0" />
                <span>
                  {lang === 'es'
                    ? 'Logística aérea y terrestre de alta gama'
                    : 'High-end air and land logistics'}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-champagne-gold shrink-0" />
                <span>
                  {lang === 'es'
                    ? 'Acceso exclusivo y reservas privadas aseguradas'
                    : 'Exclusive access and secured private reservations'}
                </span>
              </li>
            </ul>
            <div>
              <button
                type="button"
                onClick={() =>
                  onOpenConcierge(
                    lang === 'es'
                      ? 'Solicitud de itinerario privado a la carta'
                      : 'Bespoke private itinerary design request'
                  )
                }
                className="bg-champagne-gold hover:bg-secondary text-jungle-obsidian px-8 py-3.5 rounded-xl font-semibold text-sm transition-colors shadow-lg"
              >
                {lang === 'es'
                  ? 'Solicitar Concierge Privado'
                  : 'Request Private Concierge'}
              </button>
            </div>
          </div>

          <div className="relative min-h-[360px] w-full rounded-2xl overflow-hidden shadow-2xl border border-champagne-gold/25">
            <ResilientImage
              src={IMAGES.resortSuite}
              alt={
                lang === 'es'
                  ? 'Suite privada frente a la laguna en Mayakoba'
                  : 'Private lagoon-front concierge lounge in Mayakoba'
              }
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
