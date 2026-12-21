import React from 'react';

const EXPORT_MARKETS = [
  { code: 'US', flag: '/images/flags/us.svg', name: 'United States', note: 'DDP Air Express' },
  { code: 'UK', flag: '/images/flags/gb.svg', name: 'United Kingdom', note: '4–7 Days Free Express' },
  { code: 'DE', flag: '/images/flags/de.svg', name: 'Germany', note: 'Club & League Direct' },
  { code: 'FR', flag: '/images/flags/fr.svg', name: 'France', note: 'Private Label OEM' },
  { code: 'NL', flag: '/images/flags/nl.svg', name: 'Netherlands', note: 'Teamwear Wholesale' },
  { code: 'AE', flag: '/images/flags/ae.svg', name: 'UAE', note: 'Regional Air Freight' },
  { code: 'CA', flag: '/images/flags/ca.svg', name: 'Canada', note: 'Customs Cleared DDP' },
  { code: 'AU', flag: '/images/flags/au.svg', name: 'Australia', note: 'Rugby & League Supply' },
];

export default function GlobalExportMarketsBand() {
  return (
    <section
      aria-labelledby="global-markets-heading"
      className="relative w-full border-b border-black bg-black text-white overflow-hidden"
    >
      {/* Full-Width Natural Color Background Photograph */}
      <img
        src="/images/factory/zarko-factory-ddp-cargo.jpg"
        alt="Zarko Sportswear global export warehouse and DDP air cargo staging in Sialkot"
        width={1440}
        height={760}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = '/images/fullwidth/hero_stadium.jpg';
        }}
      />

      {/* Light Readability Scrim Only (Preserves Natural Photograph Colors) */}
      <div className="absolute inset-0 bg-black/45" aria-hidden="true" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8 py-16 sm:py-24 space-y-10">
        <div className="max-w-3xl space-y-4">
          <h2
            id="global-markets-heading"
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] text-white"
          >
            Why USA Teams Order from Zarko
          </h2>
          <p className="text-sm sm:text-base text-white/95 leading-relaxed max-w-2xl">
            Zarko Sportswear is a sportswear manufacturer in Motra, Sialkot, Punjab 51310, Pakistan shipping custom team uniforms directly to USA schools, clubs, and brands with MOQ 10 sets, free mockups within 12 hours, and duty paid delivery.
          </p>
        </div>

        {/* 4x2 Export Destinations Grid with SVG Flags */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {EXPORT_MARKETS.map((market) => (
            <div
              key={market.code}
              className="border border-white/30 bg-black/70 hover:border-white transition-colors px-4 py-4 sm:px-5 sm:py-5 flex items-center gap-3.5 rounded-[6px]"
            >
              <img
                src={market.flag}
                alt={`${market.name} flag`}
                width={32}
                height={22}
                loading="lazy"
                className="w-8 h-[22px] object-cover border border-white/25 rounded-[6px] shrink-0"
              />
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-semibold text-white truncate">
                  {market.name}
                </div>
                <div className="text-[11px] text-[#D4D4D4] truncate">
                  {market.note}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
