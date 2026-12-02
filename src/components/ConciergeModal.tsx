import { CheckCircle2, PhoneCall, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Language } from '../types/booking';

interface ConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  initialSubject?: string;
}

export function ConciergeModal({
  isOpen,
  onClose,
  lang,
  initialSubject,
}: ConciergeModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('2024-10-18');
  const [notes, setNotes] = useState(initialSubject || '');
  const [submittedFolio, setSubmittedFolio] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(10000 + Math.random() * 89999);
    setSubmittedFolio(`#CON-${randomCode}`);
  };

  const handleResetAndClose = () => {
    setSubmittedFolio(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleResetAndClose}
    >
      <div
        className="bg-surface-container border border-champagne-gold/30 rounded-2xl p-6 sm:p-8 max-w-md w-full relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label={lang === 'es' ? 'Cerrar' : 'Close'}
          className="absolute top-4 right-4 text-on-surface-variant hover:text-pure-white p-1 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submittedFolio ? (
          <div className="text-center py-4">
            <div className="w-14 h-14 rounded-full bg-emerald-teal/40 border border-champagne-gold/40 flex items-center justify-center mx-auto mb-4 text-champagne-gold">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <span className="font-mono text-xs text-champagne-gold tracking-widest uppercase block mb-2">
              {submittedFolio}
            </span>
            <h3 className="font-serif text-2xl text-pure-white mb-2">
              {lang === 'es'
                ? 'Solicitud VIP Recibida'
                : 'VIP Request Received'}
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
              {lang === 'es'
                ? 'Su concierge asignado Rodrigo M. se pondrá en contacto en menos de 30 minutos para confirmar su logística privada.'
                : 'Your assigned concierge Rodrigo M. will contact you within 30 minutes to finalize your private logistics.'}
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full py-3 rounded-xl bg-champagne-gold text-jungle-obsidian font-semibold text-sm hover:bg-secondary transition-colors"
            >
              {lang === 'es' ? 'Entendido' : 'Done'}
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 text-xs text-champagne-gold uppercase tracking-widest font-semibold mb-1">
              <PhoneCall className="w-3.5 h-3.5" />
              <span>
                {lang === 'es' ? 'Concierge Privado 24/7' : '24/7 Private Concierge'}
              </span>
            </div>
            <h3 className="font-serif text-2xl text-pure-white mb-1">
              {lang === 'es'
                ? 'Diseño de Itinerario a Medida'
                : 'Bespoke Itinerary Request'}
            </h3>
            <p className="text-sm text-on-surface-variant mb-6">
              {lang === 'es'
                ? 'Helicóptero, yates privados, acceso fuera de horario o traslados blindados.'
                : 'Helicopter charters, private yachts, after-hours ruin access, or executive transfers.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                  {lang === 'es' ? 'Nombre Completo' : 'Full Name'}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'es' ? 'Ej. Alejandro Sterling' : 'e.g. Alejandro Sterling'}
                  className="w-full bg-source-cyan border border-outline-variant/40 rounded-xl px-4 py-2.5 text-sm text-pure-white placeholder:text-outline focus:border-champagne-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                  {lang === 'es' ? 'Correo Electrónico' : 'Email Address'}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="concierge@mayalux.com"
                  className="w-full bg-source-cyan border border-outline-variant/40 rounded-xl px-4 py-2.5 text-sm text-pure-white placeholder:text-outline focus:border-champagne-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                  {lang === 'es' ? 'Fecha Preferida' : 'Preferred Date'}
                </label>
                <input
                  type="date"
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full bg-source-cyan border border-outline-variant/40 rounded-xl px-4 py-2.5 text-sm text-pure-white focus:border-champagne-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                  {lang === 'es' ? 'Preferencias o Solicitud' : 'Preferences or Request'}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    lang === 'es'
                      ? 'Ej. Vuelo en helicóptero a Chichén Itzá para 4 invitados'
                      : 'e.g. Private helicopter to Chichén Itzá for 4 guests'
                  }
                  className="w-full bg-source-cyan border border-outline-variant/40 rounded-xl px-4 py-2.5 text-sm text-pure-white placeholder:text-outline focus:border-champagne-gold focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-champagne-gold text-jungle-obsidian font-semibold text-sm hover:bg-secondary transition-colors shadow-lg"
              >
                {lang === 'es' ? 'Confirmar Solicitud VIP' : 'Confirm VIP Request'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
