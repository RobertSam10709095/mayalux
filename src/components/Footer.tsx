import { useState } from 'react';
import { X } from 'lucide-react';
import { AppView, Language } from '../types/booking';

interface FooterProps {
  lang: Language;
  onNavigate: (view: AppView) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | 'legal' | null>(null);

  const legalContent = {
    privacy: {
      title: { es: 'Política de Privacidad', en: 'Privacy Policy' },
      body: {
        es: 'Maya Lux Experiences protege sus datos personales y detalles de itinerario bajo protocolos estrictos de confidencialidad y encriptación SSL de 256 bits. Nunca compartimos información de huéspedes con terceros.',
        en: 'Maya Lux Experiences safeguards your personal details and private itinerary under strict confidentiality protocols and 256-bit SSL encryption. We never disclose guest records to third parties.',
      },
    },
    terms: {
      title: { es: 'Términos y Flexibilidad', en: 'Terms & Flexibility' },
      body: {
        es: 'Todas las experiencias privadas cuentan con cancelación o reprogramación sin cargo hasta 48 horas antes de la salida programada. Traslados aéreos sujetos a condiciones meteorológicas.',
        en: 'All private experiences include fee-free cancellation or rescheduling up to 48 hours prior to scheduled departure. Helicopter charters are subject to aviation weather clearance.',
      },
    },
    legal: {
      title: { es: 'Aviso Legal', en: 'Legal Notice' },
      body: {
        es: 'Operado por Maya Lux Experiences Riviera Maya S.A. de C.V., Boulevard Kukulkán Km. 12.5, Cancún & Mayakoba, Quintana Roo, México. Permisos federales SCT y guías certificados INAH.',
        en: 'Operated by Maya Lux Experiences Riviera Maya S.A. de C.V., Boulevard Kukulkán Km. 12.5, Cancún & Mayakoba, Quintana Roo, Mexico. Licensed federal SCT transport & INAH-certified guides.',
      },
    },
  };

  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/20 py-12 pb-24 md:pb-12 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <span className="font-serif text-xl text-pure-white block mb-2">
              Maya Lux Experiences
            </span>
            <p className="text-sm text-on-surface-variant max-w-sm">
              {lang === 'es'
                ? 'Exclusividad y refinamiento en el corazón de la Riviera Maya.'
                : 'Exclusivity and refinement in the heart of the Riviera Maya.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-on-surface-variant">
            <button
              type="button"
              onClick={() => {
                onNavigate('packages');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-champagne-gold transition-colors whitespace-nowrap"
            >
              {lang === 'es' ? 'Paquetes' : 'Packages'}
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('reservations');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-champagne-gold transition-colors whitespace-nowrap"
            >
              {lang === 'es' ? 'Reservaciones' : 'Reservations'}
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-champagne-gold transition-colors whitespace-nowrap"
            >
              {lang === 'es' ? 'Privacidad' : 'Privacy'}
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-champagne-gold transition-colors whitespace-nowrap"
            >
              {lang === 'es' ? 'Términos' : 'Terms'}
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('legal')}
              className="hover:text-champagne-gold transition-colors whitespace-nowrap"
            >
              {lang === 'es' ? 'Legal' : 'Legal'}
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-outline-variant/20 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-outline">
          <span>
            {lang === 'es'
              ? '© 2024 Maya Lux Experiences. Todos los derechos reservados.'
              : '© 2024 Maya Lux Experiences. All rights reserved.'}
          </span>
          <span>Riviera Maya · Cancún · Mayakoba · Tulum</span>
        </div>
      </div>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-surface-container border border-champagne-gold/30 rounded-xl max-w-md w-full p-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              aria-label="Close"
              className="absolute top-4 right-4 text-on-surface-variant hover:text-pure-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-serif text-xl text-pure-white mb-3">
              {legalContent[legalModal].title[lang]}
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {legalContent[legalModal].body[lang]}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
