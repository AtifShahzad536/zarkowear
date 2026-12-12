import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';

const US_STATES = {
  california: {
    name: 'California',
    code: 'CA',
    desc: 'Direct DDP air shipments to schools, travel soccer clubs, and wrestling rooms across Los Angeles, San Diego, San Francisco, and Sacramento.',
    transit: '4–5 business days DHL/FedEx DDP to California',
  },
  texas: {
    name: 'Texas',
    code: 'TX',
    desc: 'Heavy 260 GSM football cowls, baseball double-knit sets, and 160 GSM soccer kits shipped duty-paid to Houston, Dallas, Austin, and San Antonio.',
    transit: '4–5 business days DHL/FedEx DDP to Texas',
  },
  'new-york': {
    name: 'New York',
    code: 'NY',
    desc: '160–180 GSM basketball uniforms, flag football kits, and track apparel delivered straight from our Sialkot factory to NYC, Buffalo, and Albany programs.',
    transit: '4–5 business days DHL/FedEx DDP to New York',
  },
  florida: {
    name: 'Florida',
    code: 'FL',
    desc: 'Breathable open-mesh 160 GSM knit uniforms built for humid turf seasons in Miami, Orlando, Tampa, and Jacksonville.',
    transit: '4–7 days free express DHL/FedEx/UPS to Florida (duty paid)',
  },
};

const REGIONAL_SPECS = [
  { label: 'Minimum Order', val: 'No minimum (1+ piece)', note: 'Order 1 piece if needed; reorders also zero minimum.' },
  { label: 'Digital Proof', val: '24–48 hours free', note: 'Unlimited revisions until approved; zero design/setup fees.' },
  { label: 'Sample / Bulk', val: '10d sample / 15–25d bulk', note: 'Sample at 1–20 price credited in full against bulk order.' },
  { label: 'Express Shipping', val: 'Free express (duty paid)', note: '4–7 days via DHL, FedEx or UPS across 50+ countries.' },
];

export default function LocalLandingPage() {
  const { state } = useParams();
  const slug = (state || 'california').toLowerCase();
  const stateData = US_STATES[slug] || {
    name: state ? state.charAt(0).toUpperCase() + state.slice(1) : 'USA',
    code: 'US',
    desc: `Custom team uniforms, soccer kits, football jerseys, and wrestling singlets manufactured in Sialkot and delivered door-to-door across ${state || 'the United States'} with duties pre-paid.`,
    transit: `4–7 days free express duty-paid courier to ${state || 'USA'}`,
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const pageTitle = `Custom Team Sports Uniforms in ${stateData.name} | Zarko Sportswear`;
  const pageDesc = `Order custom team uniforms directly from our factory in Sialkot to ${stateData.name}. No minimum order (1+ pc), 24–48h free digital mockup, and free express duty-paid shipping.`;
  const canonicalUrl = `https://www.zarkosportswear.com/custom-sportswear-${slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: `Zarko Sportswear — ${stateData.name} Supply`,
    url: canonicalUrl,
    telephone: '+92 303 9200750',
    email: 'zarkosportswear@gmail.com',
    areaServed: {
      '@type': 'AdministrativeArea',
      name: stateData.name,
    },
    description: pageDesc,
  };

  return (
    <main className="bg-white min-h-screen text-black border-b border-black">
      <SeoHead
        title={pageTitle}
        description={pageDesc}
        canonical={canonicalUrl}
        keywords={`custom sportswear ${stateData.name}, team uniforms ${stateData.name}, DDP jersey manufacturer ${stateData.name}`}
        jsonLd={jsonLd}
      />

      {/* Editorial Hero */}
      <section className="bg-[#FAFAFA] border-b border-black py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-6">
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] text-black">
            CUSTOM TEAM UNIFORMS DELIVERED TO {stateData.name.toUpperCase()}
          </h1>
          <p className="text-sm sm:text-base text-[#525252] max-w-2xl leading-relaxed">
            {stateData.desc} {stateData.transit}.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/custom"
              className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black text-xs font-semibold uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
            >
              Start Custom Order
            </Link>
            <Link
              to="/contact"
              className="h-11 px-6 bg-white text-black border border-black hover:bg-[#F5F5F5] text-xs font-semibold uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Regional Manufacturing Metrics Ledger */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-20 space-y-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-black rounded-[6px] overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-black">
          {REGIONAL_SPECS.map((item) => (
            <div key={item.label} className="p-6 bg-white space-y-1.5">
              <div className="text-[11px] uppercase tracking-wider text-[#525252] font-semibold">
                {item.label}
              </div>
              <div className="font-display text-2xl font-extrabold uppercase text-black">
                {item.val}
              </div>
              <p className="text-xs text-[#525252] leading-relaxed">{item.note}</p>
            </div>
          ))}
        </div>

        {/* Core Team Collections */}
        <div className="space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-black pb-4 border-b border-black">
            Uniform Lines Ordered in {stateData.name}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'Football Uniforms', to: '/custom-football-uniforms', spec: '260 GSM Dazzle & 7-Pad Pants' },
              { name: 'Soccer Kits', to: '/custom-soccer-uniforms', spec: '160 GSM Moisture-Wicking Interlock' },
              { name: 'Wrestling Singlets', to: '/custom-wrestling-singlets', spec: '280 GSM 92/8 Poly-Spandex & Silicone Grip' },
              { name: 'Basketball Sets', to: '/custom-basketball-uniforms', spec: 'Dual-Layer Pro Air Mesh (NFHS Legal)' },
            ].map((sport) => (
              <Link
                key={sport.name}
                to={sport.to}
                className="border border-black bg-[#FAFAFA] hover:bg-white p-6 flex flex-col justify-between gap-4 rounded-[6px] transition-colors"
              >
                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl font-bold uppercase text-black">{sport.name}</h3>
                  <p className="text-xs text-[#525252]">{sport.spec}</p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-black">
                  Inspect Line &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Direct Desk Footer Box */}
        <div className="border border-black rounded-[6px] bg-[#F5F5F5] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-black">
              Message Our Sales Desk Directly
            </h2>
            <p className="text-xs sm:text-sm text-[#525252]">
              WhatsApp +92 303 9200750 or email zarkosportswear@gmail.com for roster templates and DDP freight quotes to {stateData.name}.
            </p>
          </div>
          <a
            href="https://wa.me/923039200750"
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black text-xs font-semibold uppercase tracking-widest inline-flex items-center justify-center rounded-[6px] transition-colors shrink-0"
          >
            WhatsApp +92 303 9200750
          </a>
        </div>
      </section>
    </main>
  );
}
