import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';

const US_STATES = {
  california: {
    name: 'California',
    code: 'CA',
    desc: 'Direct free express duty-paid shipments to schools, travel soccer clubs, fastpitch squads, and wrestling rooms across Los Angeles, San Diego, San Francisco, and Sacramento.',
    transit: 'Free 4–7 day express shipping via DHL, FedEx, or UPS (duty paid)',
  },
  texas: {
    name: 'Texas',
    code: 'TX',
    desc: 'Heavy 260 GSM football cowls, baseball double-knit sets, and 160 GSM soccer kits delivered duty-paid to Houston, Dallas, Austin, and San Antonio.',
    transit: 'Free 4–7 day express shipping via DHL, FedEx, or UPS (duty paid)',
  },
  'new-york': {
    name: 'New York & Manhattan NY',
    code: 'NY',
    desc: 'Custom softball uniforms in Manhattan NY, 180 GSM basketball jerseys, flag football kits, and track apparel delivered straight from our Sialkot factory to NYC, Brooklyn, Queens, Buffalo, and Albany.',
    transit: 'Free 4–7 day express shipping via DHL, FedEx, or UPS (duty paid)',
  },
  florida: {
    name: 'Florida',
    code: 'FL',
    desc: 'Breathable open-mesh 160 GSM knit uniforms built for humid turf seasons in Miami, Orlando, Tampa, and Jacksonville.',
    transit: 'Free 4–7 day express shipping via DHL, FedEx, or UPS (duty paid)',
  },
  illinois: {
    name: 'Illinois & Chicago',
    code: 'IL',
    desc: 'Sublimated basketball sets, padded football uniforms, and heavyweight hockey jerseys shipped duty-paid to Chicago, Naperville, Evanston, and Peoria athletic programs.',
    transit: 'Free 4–7 day express shipping via DHL, FedEx, or UPS (duty paid)',
  },
};

const REGIONAL_SPECS = [
  { label: 'Minimum Order', val: 'MOQ 10 sets or pieces', note: 'Mix Youth, Women’s & Adult sizes freely in one order.' },
  { label: 'Digital Proof', val: 'Free in 12 hours', note: 'Unlimited revisions until approved before production.' },
  { label: 'Factory Origin', val: 'Sialkot, Pakistan', note: 'Motra, Sialkot, Punjab 51310 — direct factory pricing.' },
  { label: 'USA Delivery', val: 'Duty paid express', note: 'Door-to-door air courier via DHL, FedEx, or UPS.' },
];

export default function LocalLandingPage({ stateSlug }) {
  const { state } = useParams();
  const slug = (stateSlug || state || 'new-york').toLowerCase();
  const stateData = US_STATES[slug] || {
    name: state ? state.charAt(0).toUpperCase() + state.slice(1) : 'USA',
    code: 'US',
    desc: `Custom team uniforms, soccer kits, softball uniforms, football jerseys, and wrestling singlets manufactured in Sialkot with MOQ 10 sets or pieces and free express duty-paid shipping across ${state || 'the United States'}.`,
    transit: `Free 4–7 day express duty-paid courier to ${state || 'USA'}`,
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const pageTitle = `Custom Uniforms ${stateData.name} | MOQ 10 sets | ZARKO`;
  const pageDesc = `Order custom team uniforms in ${stateData.name} from our Sialkot factory. MOQ 10 sets or pieces, free mockup within 12 hours, and free 4–7d express duty-paid shipping.`;
  const canonicalUrl = `https://www.zarkosportswear.com/custom-sportswear-${slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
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
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.zarkosportswear.com/' },
          { '@type': 'ListItem', position: 2, name: `Custom Uniforms ${stateData.name}`, item: canonicalUrl },
        ],
      },
    ],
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
              { name: 'Softball Uniforms', to: '/custom-softball-uniforms', spec: 'Fastpitch Sets • Girls & Women Sizing' },
              { name: 'Basketball Sets', to: '/custom-basketball-uniforms', spec: 'Reversible & Mesh Sets • MOQ 10' },
              { name: 'Football Uniforms', to: '/custom-football-uniforms', spec: 'American Football Game & Practice Sets' },
              { name: 'Soccer Kits', to: '/custom-soccer-uniforms', spec: '150–160 GSM Interlock & Shorts Sets' },
              { name: 'Wrestling Singlets', to: '/custom-wrestling-singlets', spec: '280 GSM Stretch Lycra • MOQ 10 Pieces' },
              { name: 'Rugby Jerseys', to: '/custom-rugby-uniforms', spec: 'Reinforced Shoulders • 280–320 GSM' },
              { name: 'Baseball Uniforms', to: '/custom-baseball-uniforms', spec: 'Button-Up, Pullover, Pants & Caps' },
              { name: 'Volleyball Uniforms', to: '/custom-volleyball-uniforms', spec: 'Team Sets & Contrasting Libero Jerseys' },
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

        {/* Regional Logistics & All-Inclusive Purchasing Info */}
        <div className="border border-[#E5E5E5] bg-[#FAFAFA] rounded-[6px] p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-2xl font-extrabold uppercase text-black">
            All-Inclusive USA Doorstep Supply in {stateData.name}
          </h2>
          <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
            Whether your program is outfitting a city rec softball league in {stateData.name}, a high school varsity basketball roster, or a collegiate travel squad, ZARKO Sportswear eliminates customs brokerage confusion and domestic distributor markups. Every quoted USD rate includes breathable 150–320 GSM performance textiles, cut-and-sew tailoring, sublimated crests, player names and numbers, private neck labelling, polybag packaging, free express shipping (4–7 days via DHL, FedEx, or UPS), and full US import duty coverage.
          </p>
          <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
            Minimum order is 10 sets or pieces per design. Send your team colors, logo, and roster sizes to receive a free digital mockup within 12 hours with unlimited edits. Start your quote on our <Link to="/custom" className="underline text-black">Custom Orders page</Link> or preview colors online inside our <Link to="/builder" className="underline text-black">3D Uniform Builder</Link>.
          </p>
          <nav aria-label="USA State Uniform Hubs" className="pt-2 flex flex-wrap gap-2 font-sans text-xs">
            {[
              { slug: 'new-york', label: 'New York / Manhattan NY' },
              { slug: 'texas', label: 'Texas' },
              { slug: 'california', label: 'California' },
              { slug: 'florida', label: 'Florida' },
              { slug: 'illinois', label: 'Illinois / Chicago' },
            ].map((region) => (
              <Link
                key={region.slug}
                to={`/custom-sportswear-${region.slug}`}
                className={`px-3 py-1.5 border rounded-[6px] transition-colors ${
                  slug === region.slug
                    ? 'bg-black text-white border-black font-semibold'
                    : 'bg-white text-black border-[#E5E5E5] hover:border-black'
                }`}
              >
                {region.label}
              </Link>
            ))}
          </nav>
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
