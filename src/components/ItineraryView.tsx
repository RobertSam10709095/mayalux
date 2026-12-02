import { Download, Gem, Printer, Share2 } from 'lucide-react';
import { IMAGES, TOUR_PACKAGES } from '../data/experiences';
import { ConfirmedReservation, Language } from '../types/booking';
import { formatDisplayDate, formatUsd } from '../utils/pricing';
import { ResilientImage } from './ResilientImage';

interface ItineraryViewProps {
  lang: Language;
  reservation: ConfirmedReservation;
  onNotify: (message: string) => void;
}

export function ItineraryView({
  lang,
  reservation,
  onNotify,
}: ItineraryViewProps) {
  const pkg =
    TOUR_PACKAGES.find((p) => p.id === reservation.draft.packageId) ||
    TOUR_PACKAGES[0];

  const handleDownloadDocument = () => {
    const htmlDoc = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8" />
<title>Maya Lux Experiences - ${reservation.folio}</title>
<style>
  body { font-family: Georgia, serif; background: #071518; color: #d6e5e9; padding: 48px; line-height: 1.6; }
  .frame { max-width: 780px; margin: 0 auto; border: 1px solid #d4af37; padding: 40px; background: #031013; }
  h1, h2, h3 { color: #ffffff; margin: 0 0 8px; }
  .gold { color: #d4af37; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; }
  .row { display: flex; justify-content: space-between; border-bottom: 1px solid #29373a; padding: 14px 0; }
  .box { background: #101e21; padding: 18px; margin-top: 20px; border: 1px solid #29373a; }
</style>
</head>
<body>
  <div class="frame">
    <div class="row">
      <div>
        <h1>MAYA LUX EXPERIENCES</h1>
        <div class="gold">${lang === 'es' ? 'Itinerario Oficial & Concierge Privado' : 'Official Itinerary & Private Concierge'}</div>
      </div>
      <div style="text-align:right">
        <h2>${reservation.folio}</h2>
        <div>${formatDisplayDate(reservation.issuedAt, lang)}</div>
      </div>
    </div>
    <div class="box">
      <div class="gold">${lang === 'es' ? 'Titular de la Reserva' : 'Primary Guest'}</div>
      <h3>${reservation.holderName}</h3>
      <div>${reservation.holderEmail} · ${reservation.draft.originHotel}</div>
    </div>
    <div class="box">
      <div class="gold">${lang === 'es' ? 'Experiencia Confirmada' : 'Confirmed Experience'}</div>
      <h3>${pkg.title[lang]}</h3>
      <div>${formatDisplayDate(reservation.draft.selectedDate, lang)} · ${reservation.draft.adults} ${lang === 'es' ? 'Adultos' : 'Adults'}</div>
    </div>
    <div class="box">
      <div class="gold">${lang === 'es' ? 'Total Garantizado' : 'Total Guaranteed'}</div>
      <h2>${formatUsd(reservation.totalUsd)} USD — ${lang === 'es' ? 'Pagado en Totalidad' : 'Paid in Full'}</h2>
    </div>
    <p style="margin-top:32px; color:#d4af37; font-style:italic;">Rodrigo Morales M. — ${lang === 'es' ? 'Firma Autorizada Concierge' : 'Authorized Concierge Signature'}</p>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MayaLux-Itinerary-${reservation.folio.replace('#', '')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    onNotify(
      lang === 'es'
        ? `Itinerario oficial ${reservation.folio} descargado.`
        : `Official itinerary ${reservation.folio} downloaded.`
    );
  };

  const handleShare = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
      }
      onNotify(
        lang === 'es'
          ? 'Enlace del itinerario copiado al portapapeles.'
          : 'Itinerary link copied to clipboard.'
      );
    } catch {
      onNotify(
        lang === 'es'
          ? 'Enlace listo para compartir.'
          : 'Share link ready.'
      );
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-surface text-on-surface pb-20">
      {/* Top Action Bar */}
      <div className="max-w-4xl mx-auto w-full px-4 sm:px-8 pt-8 pb-5 flex flex-wrap items-center justify-between gap-4 no-print">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-mono text-xs text-champagne-gold uppercase font-semibold tabular-nums">
            FOLIO {reservation.folio}
          </span>
          <span className="text-outline" aria-hidden="true">
            ·
          </span>
          <span className="text-on-surface-variant">
            {lang === 'es'
              ? 'Documento Oficial de Itinerario'
              : 'Official Itinerary Document'}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-surface-container-high hover:bg-surface-bright text-pure-white px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border border-outline-variant/30 transition-colors whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            <span>{lang === 'es' ? 'Imprimir' : 'Print'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadDocument}
            className="inline-flex items-center gap-2 bg-champagne-gold hover:bg-secondary text-jungle-obsidian px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors shadow-md whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>{lang === 'es' ? 'Descargar PDF' : 'Download PDF'}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 bg-surface-container-high hover:bg-surface-bright text-pure-white px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border border-outline-variant/30 transition-colors whitespace-nowrap"
          >
            <Share2 className="w-4 h-4" />
            <span>{lang === 'es' ? 'Compartir' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* Official Document Sheet */}
      <div className="max-w-4xl mx-auto w-full px-4 sm:px-8">
        <article className="relative bg-surface-container-lowest shadow-2xl rounded-2xl overflow-hidden p-6 sm:p-10 md:p-14 border border-champagne-gold/30">
          {/* Inner hairline gold frame */}
          <div className="absolute inset-3 border border-champagne-gold/15 rounded-xl pointer-events-none" />

          {/* Document Header */}
          <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center pb-8 border-b border-outline-variant/25 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary-container flex items-center justify-center border border-champagne-gold/40 shrink-0">
                <Gem className="w-7 h-7 text-champagne-gold" />
              </div>
              <div>
                <h1 className="font-serif text-2xl sm:text-3xl text-pure-white tracking-wide">
                  MAYA LUX EXPERIENCES
                </h1>
                <p className="text-xs text-champagne-gold uppercase tracking-[0.18em] mt-0.5 font-semibold">
                  {lang === 'es'
                    ? 'Itinerario Exclusivo & Concierge Privado'
                    : 'Exclusive Itinerary & Private Concierge'}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start md:items-end">
              <span className="font-mono text-2xl text-pure-white font-semibold tracking-wider tabular-nums">
                {reservation.folio}
              </span>
              <span className="text-sm text-on-surface-variant mt-0.5">
                {lang === 'es' ? 'Emitido:' : 'Issued:'}{' '}
                {formatDisplayDate(reservation.issuedAt, lang)}
              </span>
              <span className="text-xs text-primary font-semibold mt-1">
                {lang === 'es'
                  ? 'Confirmado & Garantizado'
                  : 'Confirmed & Guaranteed'}
              </span>
            </div>
          </div>

          {/* Primary Guest & Concierge Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-8 border-b border-outline-variant/25">
            <div className="bg-surface-container-low p-5 rounded-xl border border-champagne-gold/15">
              <span className="text-[11px] text-champagne-gold uppercase tracking-wider font-semibold block mb-1">
                {lang === 'es' ? 'Titular de la Reserva' : 'Primary Guest'}
              </span>
              <h3 className="font-serif text-xl text-pure-white">
                {reservation.holderName}
              </h3>
              <p className="text-sm text-on-surface-variant mt-1">
                {lang === 'es' ? 'Pasajeros:' : 'Guests:'}{' '}
                {reservation.draft.adults}{' '}
                {lang === 'es' ? 'Adultos' : 'Adults'} ·{' '}
                {reservation.draft.originHotel}
              </p>
              <p className="text-sm text-on-surface-variant">
                {lang === 'es' ? 'Contacto:' : 'Contact:'}{' '}
                {reservation.holderEmail}
              </p>
            </div>

            <div className="bg-surface-container-low p-5 rounded-xl border border-champagne-gold/15">
              <span className="text-[11px] text-champagne-gold uppercase tracking-wider font-semibold block mb-1">
                {lang === 'es'
                  ? 'Concierge Asignado (24/7)'
                  : 'Assigned Concierge (24/7)'}
              </span>
              <h3 className="font-serif text-xl text-pure-white">
                {reservation.conciergeName}
              </h3>
              <p className="text-sm text-on-surface-variant mt-1 font-mono">
                {lang === 'es'
                  ? 'Línea Directa: +52 (984) 555-LUX1'
                  : 'Direct Line: +52 (984) 555-LUX1'}
              </p>
              <p className="text-sm text-on-surface-variant">
                {lang === 'es'
                  ? 'Disponibilidad: 24/7 Asistencia Personalizada'
                  : 'Availability: 24/7 Personalized Assistance'}
              </p>
            </div>
          </div>

          {/* Chronological Day-by-Day Itinerary */}
          <div className="py-10">
            <div className="mb-8">
              <span className="text-xs text-champagne-gold uppercase tracking-[0.18em] font-semibold block mb-1">
                {lang === 'es'
                  ? 'Cronograma de Experiencias'
                  : 'Curated Experiences Timeline'}
              </span>
              <h2 className="font-serif text-3xl text-pure-white">
                {lang === 'es'
                  ? 'Itinerario Detallado Día por Día'
                  : 'Day-by-Day Detailed Itinerary'}
              </h2>
            </div>

            <div className="space-y-10">
              {/* Day 01 */}
              <div className="relative pl-6 sm:pl-8 border-l border-champagne-gold/35">
                <div className="absolute -left-[6px] top-1.5 w-3 h-3 rounded-full bg-champagne-gold" />
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-champagne-gold uppercase font-semibold tracking-wider">
                    {lang === 'es'
                      ? 'Día 01 · Llegada & Hospedaje'
                      : 'Day 01 · Arrival & Luxury Stay'}
                  </span>
                  <span className="text-outline font-mono">· 14:00 CST</span>
                </div>
                <h3 className="font-serif text-2xl text-pure-white mt-1">
                  {lang === 'es'
                    ? `Llegada y Traslado VIP — ${reservation.draft.originHotel}`
                    : `VIP Arrival & Transfer to ${reservation.draft.originHotel}`}
                </h3>
                <p className="text-sm sm:text-base text-on-surface-variant mt-2 leading-relaxed">
                  {lang === 'es'
                    ? `Recepción privada a su llegada al Aeropuerto Internacional de Cancún por nuestro equipo ejecutivo. Abordaje inmediato en unidad Premier con amenidades de bienvenida y traslado directo a ${reservation.draft.originHotel} con check-in preferencial en suite.`
                    : `Private reception upon arrival at Cancún International Airport by our executive team. Immediate boarding in a Premier unit with bespoke welcome amenities and direct transfer to ${reservation.draft.originHotel} with preferential suite check-in.`}
                </p>

                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="h-44 rounded-xl overflow-hidden border border-champagne-gold/20">
                    <ResilientImage
                      src={IMAGES.resortSuite}
                      alt="Luxury lagoon suite arrival"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center bg-surface-container p-5 rounded-xl border border-outline-variant/20">
                    <span className="text-xs text-champagne-gold uppercase tracking-wider font-semibold">
                      {lang === 'es' ? 'Destacados del Día' : 'Daily Highlights'}
                    </span>
                    <ul className="text-sm text-on-surface-variant mt-3 space-y-2">
                      <li>
                        ·{' '}
                        {lang === 'es'
                          ? 'Transporte privado blindado nivel 3'
                          : 'Armored private luxury vehicle'}
                      </li>
                      <li>
                        ·{' '}
                        {lang === 'es'
                          ? 'Coctel de bienvenida con champaña Krug'
                          : 'Welcome toast with Krug champagne'}
                      </li>
                      <li>
                        ·{' '}
                        {lang === 'es'
                          ? 'Cena privada de autor en la laguna'
                          : 'Private signature lagoon-front dinner'}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Day 02 */}
              <div className="relative pl-6 sm:pl-8 border-l border-champagne-gold/35">
                <div className="absolute -left-[6px] top-1.5 w-3 h-3 rounded-full bg-champagne-gold" />
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-champagne-gold uppercase font-semibold tracking-wider">
                    {lang === 'es'
                      ? 'Día 02 · Experiencia Principal'
                      : 'Day 02 · Signature Expedition'}
                  </span>
                  <span className="text-outline font-mono">
                    ·{' '}
                    {reservation.draft.timeSlot === 'sunrise'
                      ? '07:30 CST'
                      : '09:00 CST'}
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-pure-white mt-1">
                  {pkg.title[lang]}
                </h3>
                <p className="text-sm sm:text-base text-on-surface-variant mt-2 leading-relaxed">
                  {pkg.description[lang]}
                </p>

                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="h-44 rounded-xl overflow-hidden border border-champagne-gold/20">
                    <ResilientImage
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center bg-surface-container p-5 rounded-xl border border-outline-variant/20">
                    <span className="text-xs text-champagne-gold uppercase tracking-wider font-semibold">
                      {lang === 'es' ? 'Destacados del Día' : 'Daily Highlights'}
                    </span>
                    <ul className="text-sm text-on-surface-variant mt-3 space-y-2">
                      {pkg.features.map((feat, i) => (
                        <li key={i}>· {feat[lang]}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Day 03 */}
              <div className="relative pl-6 sm:pl-8 border-l border-champagne-gold/35">
                <div className="absolute -left-[6px] top-1.5 w-3 h-3 rounded-full bg-champagne-gold" />
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-champagne-gold uppercase font-semibold tracking-wider">
                    {lang === 'es'
                      ? 'Día 03 · Conclusión & Despedida'
                      : 'Day 03 · Conclusion & Farewell'}
                  </span>
                  <span className="text-outline font-mono">· 11:00 CST</span>
                </div>
                <h3 className="font-serif text-2xl text-pure-white mt-1">
                  {lang === 'es'
                    ? 'Despedida y Transportación al Aeropuerto'
                    : 'Farewell & Private Transfer to Airport'}
                </h3>
                <p className="text-sm sm:text-base text-on-surface-variant mt-2 leading-relaxed">
                  {lang === 'es'
                    ? 'Desayuno gourmet a la carta en la terraza de su suite. Check-out express gestionado por su concierge Rodrigo M. y traslado privado de lujo hacia el Aeropuerto de Cancún con asistencia personalizada en mostradores VIP de aerolínea.'
                    : 'Gourmet à la carte breakfast served on your private suite terrace. Seamless express check-out coordinated by your assigned concierge Rodrigo M., followed by private chauffeured transfer to Cancún Airport with expedited VIP counter assistance.'}
                </p>
              </div>
            </div>
          </div>

          {/* Policies & Boarding Instructions */}
          <div className="py-8 border-t border-outline-variant/25 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-serif text-lg text-pure-white mb-2">
                {lang === 'es'
                  ? 'Instrucciones de Abordaje'
                  : 'Boarding Instructions'}
              </h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {lang === 'es'
                  ? 'Por favor mantenga este documento digital o impreso a la mano. Su chofer privado estará esperándolo en los puntos designados portando un distintivo oficial con el logotipo de Maya Lux Experiences y su apellido.'
                  : 'Please keep this official digital credential or printed voucher accessible upon departure. Your private chauffeur will receive you at designated terminal pick-up points bearing official Maya Lux Experiences credentials.'}
              </p>
            </div>
            <div>
              <h4 className="font-serif text-lg text-pure-white mb-2">
                {lang === 'es'
                  ? 'Políticas de Exclusividad'
                  : 'Exclusivity & Privacy Policies'}
              </h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {lang === 'es'
                  ? 'Todas las experiencias están aseguradas con protocolos de máxima discreción y flexibilidad horaria. Modificaciones de última hora pueden ser solicitadas directamente a su concierge asignado.'
                  : 'All curated journeys operate under strict confidentiality protocols and tailored schedule flexibility. Route alterations or culinary preferences can be requested at any moment via your dedicated 24/7 concierge.'}
              </p>
            </div>
          </div>

          {/* Financial Summary Box */}
          <div className="mt-4 bg-surface-container-low p-6 rounded-xl border border-champagne-gold/25 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-xs text-champagne-gold uppercase tracking-wider font-semibold block">
                {lang === 'es' ? 'Resumen Financiero' : 'Financial Summary'}
              </span>
              <h4 className="font-serif text-xl text-pure-white mt-1">
                {lang === 'es'
                  ? 'Servicio Todo Incluido de Lujo — Pagado en Totalidad'
                  : 'All-Inclusive Luxury Service — Paid in Full'}
              </h4>
              <p className="text-sm text-on-surface-variant mt-0.5">
                {lang === 'es'
                  ? 'Incluye logística privada, traslados, experiencias exclusivas y asistencia 24/7.'
                  : 'Includes private ground & nautical logistics, VIP access, and 24/7 concierge assistance.'}
              </p>
            </div>

            <div className="md:text-right shrink-0">
              <span className="text-xs text-on-surface-variant block">
                {lang === 'es' ? 'Total Garantizado' : 'Total Guaranteed'}
              </span>
              <span className="font-mono text-3xl font-semibold text-champagne-gold tabular-nums">
                {formatUsd(reservation.totalUsd)} USD
              </span>
            </div>
          </div>

          {/* Official Signature Footer */}
          <div className="mt-10 pt-6 border-t border-outline-variant/25 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6">
            <div>
              <p className="text-xs text-champagne-gold uppercase font-semibold tracking-wider">
                {lang === 'es'
                  ? 'Maya Lux Experiences · Riviera Maya, México'
                  : 'Maya Lux Experiences · Riviera Maya, Mexico'}
              </p>
              <p className="text-sm text-on-surface-variant mt-0.5">
                www.mayaluxexperiences.com · Global Concierge
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="font-serif text-2xl text-champagne-gold italic tracking-wide">
                Rodrigo Morales M.
              </div>
              <span className="text-[11px] text-on-surface-variant uppercase tracking-wider border-t border-champagne-gold/40 pt-1 mt-1">
                {lang === 'es'
                  ? 'Firma Autorizada Concierge'
                  : 'Authorized Concierge Signature'}
              </span>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
