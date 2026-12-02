import { ArrowRight, Check, MapPin, Navigation } from 'lucide-react';
import { useState } from 'react';
import { MAP_DESTINATIONS } from '../data/experiences';
import { Language } from '../types/booking';

interface RivieraMayaMapProps {
  lang: Language;
  onSelectDestinationPackage: (packageId: string) => void;
}

export function RivieraMayaMap({
  lang,
  onSelectDestinationPackage,
}: RivieraMayaMapProps) {
  const [activeId, setActiveId] = useState<string>(MAP_DESTINATIONS[0].id);

  const activeDestination =
    MAP_DESTINATIONS.find((d) => d.id === activeId) || MAP_DESTINATIONS[0];

  return (
    <section className="py-20 bg-surface-container-low w-full border-t border-outline-variant/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs text-champagne-gold tracking-[0.16em] uppercase block mb-2 font-semibold">
            {lang === 'es' ? 'Destinos Exclusivos' : 'Exclusive Destinations'}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-pure-white mb-3">
            {lang === 'es'
              ? 'Mapa Interactivo de la Riviera Maya'
              : 'Interactive Riviera Maya Map'}
          </h2>
          <p className="text-base text-on-surface-variant">
            {lang === 'es'
              ? 'Explore las locaciones principales donde operamos con nuestros servicios terrestres, náuticos y aéreos.'
              : 'Explore the signature enclaves where we operate with private ground, nautical, and aviation logistics.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left selector list */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {MAP_DESTINATIONS.map((dest) => {
              const isSelected = dest.id === activeId;
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => setActiveId(dest.id)}
                  className={`text-left p-4 rounded-xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold ${
                    isSelected
                      ? 'bg-surface-container border-champagne-gold/60 shadow-lg'
                      : 'bg-surface-container/60 border-outline-variant/20 hover:border-champagne-gold/30 hover:bg-surface-container'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-serif text-lg text-pure-white">
                      {dest.name[lang]}
                    </h4>
                    <span className="font-mono text-[11px] text-champagne-gold tabular-nums">
                      {dest.coordinates.split(',')[0]}
                    </span>
                  </div>
                  <p className="text-sm text-on-surface-variant mt-1">
                    {dest.subtitle[lang]}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right interactive coastal map + detail panel */}
          <div className="lg:col-span-8 bg-source-cyan rounded-2xl border border-champagne-gold/25 overflow-hidden shadow-2xl flex flex-col justify-between">
            <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-gradient-to-br from-[#021924] via-[#042430] to-[#083847]">
              {/* Topographic Coordinate Grid SVG */}
              <svg
                viewBox="0 0 520 380"
                className="w-full h-full object-cover select-none"
                role="img"
                aria-label={
                  lang === 'es'
                    ? 'Mapa costero interactivo de la Península de Yucatán y Riviera Maya'
                    : 'Interactive coastal map of the Yucatan Peninsula and Riviera Maya'
                }
              >
                <defs>
                  <linearGradient id="landGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0d1b1e" />
                    <stop offset="100%" stopColor="#142b30" />
                  </linearGradient>
                  <linearGradient id="reefGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#9acee1" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#0f4c5c" stopOpacity="0.04" />
                  </linearGradient>
                </defs>

                {/* Subtle grid lines */}
                {[60, 120, 180, 240, 300, 360, 420, 480].map((x) => (
                  <line
                    key={`vx-${x}`}
                    x1={x}
                    y1={0}
                    x2={x}
                    y2={380}
                    stroke="#8a9295"
                    strokeOpacity="0.08"
                    strokeWidth="1"
                  />
                ))}
                {[60, 120, 180, 240, 300].map((y) => (
                  <line
                    key={`hy-${y}`}
                    x1={0}
                    y1={y}
                    x2={520}
                    y2={y}
                    stroke="#8a9295"
                    strokeOpacity="0.08"
                    strokeWidth="1"
                  />
                ))}

                {/* Yucatan Peninsula Coastline */}
                <path
                  d="M0,0 L425,0 L418,32 L400,56 L388,78 L372,102 L348,134 L322,165 L292,205 L264,250 L242,292 L222,334 L205,380 L0,380 Z"
                  fill="url(#landGrad)"
                  stroke="#d4af37"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />

                {/* Barrier Reef / Caribbean contour */}
                <path
                  d="M445,0 C425,60 390,120 345,178 C302,235 268,300 245,380"
                  fill="none"
                  stroke="#9acee1"
                  strokeOpacity="0.25"
                  strokeDasharray="4 6"
                  strokeWidth="1.5"
                />

                {/* Isla Mujeres & Cozumel silhouettes */}
                <path
                  d="M422,55 L432,48 L434,62 L424,68 Z"
                  fill="#142b30"
                  stroke="#d4af37"
                  strokeOpacity="0.4"
                />
                <path
                  d="M352,188 L376,174 L384,205 L362,226 L346,214 Z"
                  fill="#142b30"
                  stroke="#d4af37"
                  strokeOpacity="0.4"
                />

                {/* Air & Ground Corridors */}
                <path
                  d="M375,75 L318,162 L256,252 L215,332"
                  fill="none"
                  stroke="#d4af37"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                <path
                  d="M375,75 Q240,95 112,168"
                  fill="none"
                  stroke="#9acee1"
                  strokeOpacity="0.4"
                  strokeDasharray="5 4"
                  strokeWidth="1.5"
                />
                <path
                  d="M256,252 Q180,220 112,168"
                  fill="none"
                  stroke="#9acee1"
                  strokeOpacity="0.3"
                  strokeDasharray="4 4"
                  strokeWidth="1.2"
                />

                {/* Interactive Destination Pins */}
                {MAP_DESTINATIONS.map((dest) => {
                  const active = dest.id === activeId;
                  return (
                    <g
                      key={dest.id}
                      onClick={() => setActiveId(dest.id)}
                      className="cursor-pointer"
                    >
                      {active && (
                        <circle
                          cx={dest.svgX}
                          cy={dest.svgY}
                          r={20}
                          fill="#d4af37"
                          fillOpacity="0.16"
                          stroke="#d4af37"
                          strokeOpacity="0.45"
                        />
                      )}
                      <circle
                        cx={dest.svgX}
                        cy={dest.svgY}
                        r={active ? 8 : 5.5}
                        fill={active ? '#d4af37' : '#0f4c5c'}
                        stroke="#ffffff"
                        strokeWidth={active ? 2 : 1.2}
                      />
                      <text
                        x={dest.svgX + 12}
                        y={dest.svgY + 4}
                        fill={active ? '#ffffff' : '#c0c8cb'}
                        fontSize={active ? '12' : '11'}
                        fontWeight={active ? '600' : '400'}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {dest.name[lang]}
                      </text>
                    </g>
                  );
                })}

                {/* Compass watermark label */}
                <text
                  x="442"
                  y="355"
                  fill="#9acee1"
                  fillOpacity="0.55"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  CARIBBEAN SEA
                </text>
              </svg>

              {/* Coordinate Overlay */}
              <div className="absolute top-4 left-4 bg-surface/85 backdrop-blur-md border border-outline-variant/30 rounded-lg px-3 py-1.5 flex items-center gap-2 text-xs text-primary">
                <Navigation className="w-3.5 h-3.5 text-champagne-gold" />
                <span className="font-mono tabular-nums">
                  {activeDestination.coordinates}
                </span>
              </div>
            </div>

            {/* Selected Destination Info Panel */}
            <div className="p-6 bg-surface-container border-t border-outline-variant/25 flex flex-col md:flex-row justify-between gap-6 items-start md:items-center">
              <div className="space-y-2 max-w-xl">
                <div className="flex flex-wrap items-center gap-2 text-xs text-champagne-gold font-medium">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{activeDestination.name[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeDestination.transferTime[lang]}</span>
                  {activeDestination.helipadAvailable && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        {lang === 'es' ? 'Helipuerto VIP' : 'VIP Helipad'}
                      </span>
                    </>
                  )}
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {activeDestination.description[lang]}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-1 pt-1">
                  {activeDestination.highlights.map((item, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 text-xs text-on-surface"
                    >
                      <Check className="w-3.5 h-3.5 text-champagne-gold" />
                      {item[lang]}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSelectDestinationPackage(activeDestination.recommendedPackageId)
                }
                className="shrink-0 inline-flex items-center gap-2 bg-champagne-gold hover:bg-secondary text-jungle-obsidian font-semibold px-5 py-3 rounded-xl text-sm whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
              >
                <span>
                  {lang === 'es' ? 'Reservar en Zona' : 'Book This Region'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
