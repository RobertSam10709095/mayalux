import {
  CheckCircle2,
  CreditCard,
  Landmark,
  Lock,
  ShieldCheck,
  UserCheck,
  Wallet,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { TOUR_PACKAGES, TRANSFER_VEHICLES } from '../data/experiences';
import {
  BookingDraft,
  ConfirmedReservation,
  Language,
} from '../types/booking';
import {
  calculateReservationPricing,
  formatDisplayDate,
  formatUsd,
} from '../utils/pricing';
import { ResilientImage } from './ResilientImage';

interface CheckoutViewProps {
  lang: Language;
  draft: BookingDraft;
  onCompletePayment: (reservation: ConfirmedReservation) => void;
  onBackToReservations: () => void;
}

export function CheckoutView({
  lang,
  draft,
  onCompletePayment,
  onBackToReservations,
}: CheckoutViewProps) {
  const [holderName, setHolderName] = useState('Alejandro Sterling');
  const [holderEmail, setHolderEmail] = useState('a.sterling@luxuryliving.com');
  const [holderPhone, setHolderPhone] = useState('+1 (305) 492-8102');
  const [billingAddress, setBillingAddress] = useState(
    '742 Ocean Boulevard, Suite 400'
  );
  const [country, setCountry] = useState('United States');
  const [postalCode, setPostalCode] = useState('33139');

  const [paymentTab, setPaymentTab] = useState<'card' | 'wire' | 'crypto'>(
    'card'
  );
  const [cardNumber, setCardNumber] = useState('4532 8920 1184 9204');
  const [cardExpiry, setCardExpiry] = useState('08/27');
  const [cardCvv, setCardCvv] = useState('884');
  const [processing, setProcessing] = useState(false);

  const selectedPackage =
    TOUR_PACKAGES.find((p) => p.id === draft.packageId) || TOUR_PACKAGES[0];
  const selectedVehicle =
    TRANSFER_VEHICLES.find((v) => v.id === draft.vehicleId) || TRANSFER_VEHICLES[0];
  const pricing = calculateReservationPricing(draft);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    setTimeout(() => {
      const cleanDigits = cardNumber.replace(/\D/g, '');
      const cardLast4 = cleanDigits.slice(-4) || '9204';
      const folioNumber = `#MLX-${Math.floor(80000 + Math.random() * 19999)}`;

      const confirmed: ConfirmedReservation = {
        folio: folioNumber,
        issuedAt: new Date().toISOString().split('T')[0],
        draft: { ...draft },
        holderName: holderName.trim() || 'Alejandro Sterling',
        holderEmail: holderEmail.trim() || 'a.sterling@luxuryliving.com',
        holderPhone: holderPhone.trim() || '+1 (305) 492-8102',
        billingAddress: billingAddress.trim(),
        country,
        postalCode,
        paymentMethod: paymentTab,
        cardLast4,
        baseUsd: pricing.baseUsd,
        vehicleExtraUsd: pricing.vehicleExtraUsd,
        addonsUsd: pricing.addonsUsd,
        discountUsd: pricing.discountUsd,
        taxUsd: pricing.taxUsd,
        totalUsd: pricing.totalUsd,
        conciergeName: 'Rodrigo M.',
      };

      setProcessing(false);
      onCompletePayment(confirmed);
    }, 550);
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-surface text-on-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16 w-full">
        {/* Top Editorial Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xs text-secondary tracking-[0.18em] uppercase font-semibold">
              {lang === 'es'
                ? 'Checkout Seguro de Concierge'
                : 'Secure Concierge Checkout'}
            </span>
            <div className="h-[1px] w-12 bg-secondary/40" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl text-pure-white">
            {lang === 'es'
              ? 'Finalizar Experiencia Exclusiva'
              : 'Finalize Exclusive Experience'}
          </h1>
          <p className="text-base text-on-surface-variant mt-2 max-w-2xl">
            {lang === 'es'
              ? 'Complete sus datos para asegurar su reserva privada con Maya Lux Experiences. Transacción encriptada bajo estándares bancarios internacionales.'
              : 'Complete your details to secure your private reservation with Maya Lux Experiences. Transaction encrypted under international banking standards.'}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Column: Holder Form & Payment Tabs */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Reservation Holder Details */}
            <div className="bg-surface-container-low p-6 sm:p-8 rounded-2xl border border-outline-variant/25 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-2xl text-pure-white">
                  {lang === 'es'
                    ? 'Titular de la Reserva'
                    : 'Reservation Holder'}
                </h2>
                <UserCheck className="w-5 h-5 text-secondary" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                    {lang === 'es' ? 'Nombre Completo' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={holderName}
                    onChange={(e) => setHolderName(e.target.value)}
                    className="w-full bg-source-cyan border border-outline-variant/40 rounded-lg px-4 py-3 text-sm text-pure-white focus:outline-none focus:border-secondary"
                  />
                </div>

                <div>
                  <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                    {lang === 'es' ? 'Correo Electrónico VIP' : 'VIP Email'}
                  </label>
                  <input
                    type="email"
                    required
                    value={holderEmail}
                    onChange={(e) => setHolderEmail(e.target.value)}
                    className="w-full bg-source-cyan border border-outline-variant/40 rounded-lg px-4 py-3 text-sm text-pure-white focus:outline-none focus:border-secondary"
                  />
                </div>

                <div>
                  <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                    {lang === 'es' ? 'Teléfono de Contacto' : 'Contact Phone'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={holderPhone}
                    onChange={(e) => setHolderPhone(e.target.value)}
                    className="w-full bg-source-cyan border border-outline-variant/40 rounded-lg px-4 py-3 text-sm text-pure-white focus:outline-none focus:border-secondary"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                    {lang === 'es'
                      ? 'Dirección de Facturación'
                      : 'Billing Address'}
                  </label>
                  <input
                    type="text"
                    required
                    value={billingAddress}
                    onChange={(e) => setBillingAddress(e.target.value)}
                    className="w-full bg-source-cyan border border-outline-variant/40 rounded-lg px-4 py-3 text-sm text-pure-white focus:outline-none focus:border-secondary"
                  />
                </div>

                <div>
                  <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                    {lang === 'es'
                      ? 'País de Residencia'
                      : 'Country of Residence'}
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-source-cyan border border-outline-variant/40 rounded-lg px-4 py-3 text-sm text-pure-white focus:outline-none focus:border-secondary"
                  >
                    <option value="United States">
                      {lang === 'es' ? 'Estados Unidos' : 'United States'}
                    </option>
                    <option value="Mexico">
                      {lang === 'es' ? 'México' : 'Mexico'}
                    </option>
                    <option value="Canada">
                      {lang === 'es' ? 'Canadá' : 'Canada'}
                    </option>
                    <option value="United Kingdom">
                      {lang === 'es' ? 'Reino Unido' : 'United Kingdom'}
                    </option>
                    <option value="United Arab Emirates">
                      {lang === 'es'
                        ? 'Emiratos Árabes Unidos'
                        : 'United Arab Emirates'}
                    </option>
                    <option value="Switzerland">
                      {lang === 'es' ? 'Suiza' : 'Switzerland'}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                    {lang === 'es' ? 'Código Postal' : 'Postal Code'}
                  </label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full bg-source-cyan border border-outline-variant/40 rounded-lg px-4 py-3 text-sm text-pure-white focus:outline-none focus:border-secondary"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Tabs */}
            <div className="bg-surface-container-low p-6 sm:p-8 rounded-2xl border border-outline-variant/25 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-2xl text-pure-white">
                  {lang === 'es' ? 'Método de Pago' : 'Payment Method'}
                </h2>
                <div className="flex items-center gap-1.5 text-secondary text-xs font-mono">
                  <Lock className="w-3.5 h-3.5" />
                  <span>256-bit SSL</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 bg-source-cyan p-1 rounded-xl mb-6 border border-outline-variant/25">
                <button
                  type="button"
                  onClick={() => setPaymentTab('card')}
                  className={`py-3 px-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-2 whitespace-nowrap ${
                    paymentTab === 'card'
                      ? 'bg-emerald-teal text-pure-white shadow-sm'
                      : 'text-on-surface-variant hover:text-pure-white'
                  }`}
                >
                  <CreditCard className="w-4 h-4 shrink-0" />
                  <span>{lang === 'es' ? 'Tarjeta' : 'Card'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentTab('wire')}
                  className={`py-3 px-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-2 whitespace-nowrap ${
                    paymentTab === 'wire'
                      ? 'bg-emerald-teal text-pure-white shadow-sm'
                      : 'text-on-surface-variant hover:text-pure-white'
                  }`}
                >
                  <Landmark className="w-4 h-4 shrink-0" />
                  <span>{lang === 'es' ? 'Transferencia' : 'Wire'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentTab('crypto')}
                  className={`py-3 px-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-2 whitespace-nowrap ${
                    paymentTab === 'crypto'
                      ? 'bg-emerald-teal text-pure-white shadow-sm'
                      : 'text-on-surface-variant hover:text-pure-white'
                  }`}
                >
                  <Wallet className="w-4 h-4 shrink-0" />
                  <span>{lang === 'es' ? 'Cripto / Lux' : 'Crypto / Lux'}</span>
                </button>
              </div>

              {paymentTab === 'card' && (
                <div className="space-y-4">
                  <p className="text-xs text-outline">
                    {lang === 'es'
                      ? 'Aceptamos: Visa, Mastercard, American Express, Apple Pay'
                      : 'We accept: Visa, Mastercard, American Express, Apple Pay'}
                  </p>
                  <div>
                    <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                      {lang === 'es' ? 'Número de Tarjeta' : 'Card Number'}
                    </label>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-source-cyan border border-outline-variant/40 rounded-lg px-4 py-3 text-sm text-pure-white font-mono focus:outline-none focus:border-secondary"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                        {lang === 'es' ? 'Expiración' : 'Expiration'}
                      </label>
                      <input
                        type="text"
                        required
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-source-cyan border border-outline-variant/40 rounded-lg px-4 py-3 text-sm text-pure-white font-mono focus:outline-none focus:border-secondary"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1.5">
                        CVV / CVC
                      </label>
                      <input
                        type="password"
                        required
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-source-cyan border border-outline-variant/40 rounded-lg px-4 py-3 text-sm text-pure-white font-mono focus:outline-none focus:border-secondary"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentTab === 'wire' && (
                <div className="p-5 bg-source-cyan rounded-xl border border-secondary/25 space-y-3">
                  <p className="text-sm text-on-surface leading-relaxed">
                    {lang === 'es'
                      ? 'Las transferencias bancarias internacionales requieren validación de nuestro departamento financiero. Recibirá instrucciones SWIFT inmediatas en su correo VIP.'
                      : 'International wire transfers require validation by our financial department. You will receive immediate SWIFT instructions in your VIP email.'}
                  </p>
                  <div className="flex justify-between items-center text-sm text-secondary pt-2 border-t border-outline-variant/20">
                    <span>
                      {lang === 'es' ? 'Banco Asignado:' : 'Assigned Bank:'}
                    </span>
                    <span className="font-semibold">
                      JPMorgan Chase Private Banking
                    </span>
                  </div>
                </div>
              )}

              {paymentTab === 'crypto' && (
                <div className="p-5 bg-source-cyan rounded-xl border border-secondary/25 space-y-3">
                  <p className="text-sm text-on-surface leading-relaxed">
                    {lang === 'es'
                      ? 'Pagos instantáneos aceptados mediante Stablecoins (USDC / USDT sobre Ethereum / Arbitrum) con tasa de cambio preferencial sin comisiones ocultas.'
                      : 'Instant payments accepted via Stablecoins (USDC / USDT on Ethereum / Arbitrum) with preferential exchange rate and zero hidden fees.'}
                  </p>
                  <div className="flex items-center gap-4 text-xs font-mono text-primary pt-1">
                    <span>USDC (ERC-20)</span>
                    <span aria-hidden="true">·</span>
                    <span>USDT (Arbitrum)</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Sticky Order Summary & Guarantee */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-28">
            <div className="bg-surface-container-low p-6 sm:p-8 rounded-2xl shadow-xl border border-secondary/25">
              <div className="w-full h-48 rounded-xl overflow-hidden mb-5 relative">
                <ResilientImage
                  src={selectedPackage.image}
                  alt={selectedPackage.imageAlt}
                  fallbackTitle={selectedPackage.title[lang]}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent" />
              </div>

              <span className="text-xs text-champagne-gold uppercase tracking-[0.14em] font-semibold block mb-1">
                {selectedPackage.tierLabel[lang]}
              </span>
              <h2 className="font-serif text-2xl text-pure-white mb-2">
                {selectedPackage.title[lang]}
              </h2>
              <p className="text-sm text-on-surface-variant mb-5">
                {selectedPackage.description[lang]}
              </p>

              <div className="flex flex-col gap-2.5 border-t border-outline-variant/25 pt-4 mb-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">
                    {lang === 'es' ? 'Participantes:' : 'Participants:'}
                  </span>
                  <span className="text-pure-white font-semibold tabular-nums">
                    {draft.adults}{' '}
                    {lang === 'es' ? 'Adultos' : 'Adults'}
                    {draft.children > 0
                      ? `, ${draft.children} ${lang === 'es' ? 'Niños' : 'Children'}`
                      : ''}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">
                    {lang === 'es' ? 'Transportación:' : 'Transportation:'}
                  </span>
                  <span className="text-pure-white font-semibold">
                    {selectedVehicle.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">
                    {lang === 'es' ? 'Fecha Reservada:' : 'Reserved Date:'}
                  </span>
                  <span className="text-secondary font-semibold">
                    {formatDisplayDate(draft.selectedDate, lang)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">
                    {lang === 'es' ? 'Concierge Asignado:' : 'Assigned Concierge:'}
                  </span>
                  <span className="text-pure-white font-semibold">Rodrigo M.</span>
                </div>
              </div>

              <div className="border-t border-outline-variant/25 pt-4 flex justify-between items-center mb-6">
                <span className="font-serif text-xl text-pure-white">
                  {lang === 'es' ? 'Total Final:' : 'Final Total:'}
                </span>
                <span className="font-mono text-2xl font-semibold text-secondary tabular-nums">
                  {formatUsd(pricing.totalUsd)}{' '}
                  <span className="text-xs text-on-surface-variant">USD</span>
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={processing}
                  className="w-full bg-secondary hover:bg-champagne-gold text-jungle-obsidian font-semibold py-4 rounded-xl text-sm transition-colors shadow-lg disabled:opacity-60"
                >
                  {processing
                    ? lang === 'es'
                      ? 'Procesando Reserva VIP...'
                      : 'Processing VIP Reservation...'
                    : lang === 'es'
                      ? 'Confirmar y Completar Pago'
                      : 'Confirm Payment & Complete Reservation'}
                </button>

                <button
                  type="button"
                  onClick={onBackToReservations}
                  className="w-full py-2.5 text-xs text-on-surface-variant hover:text-pure-white transition-colors"
                >
                  {lang === 'es'
                    ? 'Modificar detalles de reserva'
                    : 'Modify reservation details'}
                </button>
              </div>
            </div>

            {/* Maya Lux Guarantee Card */}
            <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/25 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-teal/30 flex items-center justify-center text-secondary">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-pure-white">
                    {lang === 'es' ? 'Garantía Maya Lux' : 'Maya Lux Guarantee'}
                  </h4>
                  <p className="text-xs text-on-surface-variant">
                    {lang === 'es'
                      ? 'Máxima protección y flexibilidad'
                      : 'Maximum protection and flexibility'}
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                  <span>
                    {lang === 'es'
                      ? 'Certificación SSL bancaria de 256 bits'
                      : '256-bit banking SSL certification'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                  <span>
                    {lang === 'es'
                      ? 'Monitoreo antifraude en tiempo real'
                      : 'Real-time anti-fraud monitoring'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                  <span>
                    {lang === 'es'
                      ? 'Cancelación flexible sin cargos hasta 48 hrs antes'
                      : 'Flexible cancellation without fees up to 48 hrs before'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
