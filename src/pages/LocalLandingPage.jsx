import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';

const US_STATES = {
  california: {
    name: 'California',
    code: 'CA',
    desc: 'Direct free express duty-paid shipments to schools, travel soccer clubs, fastpitch squads, and wrestling rooms across Los Angeles, San Diego, San Francisco, San Jose, and Sacramento.',
    transit: 'Free 4–7 day express shipping via DHL, FedEx, or UPS (duty paid)',
    cities: 'Los Angeles, San Diego, San Francisco, San Jose, Sacramento, Fresno, and Orange County',
    programHeading: 'Built for California Year-Round Outdoor & Club Programs',
    programCopy: 'California schools and travel clubs run outdoor seasons nearly twelve months a year—from SoCal club soccer and fastpitch softball tournaments to Central Valley baseball and Bay Area volleyball. Lightweight 150–160 GSM breathable air-mesh jerseys prevent overheating during afternoon doubleheaders while 4K full-dye sublimation protects bold club colors against intense sun and weekly washing.',
    topSports: [
      { name: 'Soccer Kits', to: '/custom-soccer-uniforms', spec: '150–160 GSM Breathable Match Sets' },
      { name: 'Softball Uniforms', to: '/custom-softball-uniforms', spec: 'Fastpitch Sets • Girls & Women Sizing' },
      { name: 'Baseball Uniforms', to: '/custom-baseball-uniforms', spec: 'Button-Up, Pullover, Pants & Caps' },
      { name: 'Volleyball Uniforms', to: '/custom-volleyball-uniforms', spec: 'Team Sets & Contrasting Libero Jerseys' },
      { name: 'Basketball Sets', to: '/custom-basketball-uniforms', spec: 'Reversible & Mesh Sets • MOQ 10' },
      { name: 'Wrestling Singlets', to: '/custom-wrestling-singlets', spec: '280 GSM Stretch Lycra • MOQ 10 Pieces' },
      { name: 'Football Uniforms', to: '/custom-football-uniforms', spec: 'American Football Game & Practice Sets' },
      { name: 'Rugby Jerseys', to: '/custom-rugby-uniforms', spec: 'Reinforced Shoulders • 280–320 GSM' },
    ],
    faqs: [
      {
        q: 'Do California clubs pay US customs duty on Zarko uniform orders?',
        a: 'No. Every Zarko Sportswear quote for California addresses is shipped DDP (duty paid) via DHL, FedEx, or UPS express air courier in 4–7 days. There are no surprise brokerage or import invoices at delivery.',
      },
      {
        q: 'What is the minimum order for California travel teams and schools?',
        a: 'Minimum order is 10 sets or pieces per design. Youth YXS–YXL, Women’s, and Adult XS–4XL sizes can be mixed freely inside the same order, with free digital mockups delivered within 12 hours.',
      },
    ],
  },
  texas: {
    name: 'Texas',
    code: 'TX',
    desc: 'Heavy 260 GSM American football cowls, baseball double-knit sets, and breathable 160 GSM soccer kits delivered duty-paid to Houston, Dallas, Fort Worth, Austin, and San Antonio.',
    transit: 'Free 4–7 day express shipping via DHL, FedEx, or UPS (duty paid)',
    cities: 'Houston, Dallas, Fort Worth, Austin, San Antonio, El Paso, and Arlington',
    programHeading: 'Heat-Ready Construction for Texas Gridiron & Diamond Teams',
    programCopy: 'Texas athletic directors need uniforms that survive Friday-night football intensity and blistering spring baseball/softball heat. Our American football jerseys pair reinforced shoulder cowls with ventilated mesh body panels so players stay cooler over pads, while Texas baseball, track, and soccer squads rely on sweat-wicking interlock fabrics with zero heavy peeling vinyl.',
    topSports: [
      { name: 'Football Uniforms', to: '/custom-football-uniforms', spec: 'American Football Game & Practice Sets' },
      { name: 'Baseball Uniforms', to: '/custom-baseball-uniforms', spec: 'Button-Up, Pullover, Pants & Caps' },
      { name: 'Softball Uniforms', to: '/custom-softball-uniforms', spec: 'Fastpitch Sets • Girls & Women Sizing' },
      { name: 'Basketball Sets', to: '/custom-basketball-uniforms', spec: 'Reversible & Mesh Sets • MOQ 10' },
      { name: 'Soccer Kits', to: '/custom-soccer-uniforms', spec: '150–160 GSM Interlock & Shorts Sets' },
      { name: 'Flag Football', to: '/custom-flag-football-uniforms', spec: '7v7 & Pocketless Short Sets' },
      { name: 'Wrestling Singlets', to: '/custom-wrestling-singlets', spec: '280 GSM Stretch Lycra • MOQ 10 Pieces' },
      { name: 'Volleyball Uniforms', to: '/custom-volleyball-uniforms', spec: 'Team Sets & Contrasting Libero Jerseys' },
    ],
    faqs: [
      {
        q: 'Can Texas schools order mixed youth, JV, and varsity sizes in one batch?',
        a: 'Yes. You can mix Youth YXS–YXL and Adult S–5XL (including lineman-friendly American football cuts) starting from MOQ 10 sets or pieces, with every piece individually bagged by player number.',
      },
      {
        q: 'How fast do Texas teams receive mockups and finished uniforms?',
        a: 'Free digital mockups arrive within 12 hours with unlimited revisions. Bulk production runs 15–25 days after mockup approval, followed by 4–7 day duty-paid express courier delivery to Texas.',
      },
    ],
  },
  'new-york': {
    name: 'New York & Manhattan NY',
    code: 'NY',
    desc: 'Custom softball uniforms in Manhattan NY, 180 GSM basketball jerseys, lacrosse kits, and wrestling singlets delivered straight from our Sialkot factory to NYC, Brooklyn, Queens, Buffalo, Albany, and Syracuse.',
    transit: 'Free 4–7 day express shipping via DHL, FedEx, or UPS (duty paid)',
    cities: 'Manhattan, Brooklyn, Queens, the Bronx, Staten Island, Buffalo, Albany, and Syracuse',
    programHeading: 'Multi-Season Uniform Supply Across NYC & Upstate New York',
    programCopy: 'From Manhattan rec leagues and AAU basketball courts in Brooklyn to Upstate high school wrestling, lacrosse, and ice hockey programs, New York buyers balance tight seasonal calendars with varied fabric weights. Zarko produces 160 GSM breathable indoor basketball kits alongside 260–320 GSM contact hockey and rugby gear from the same Pantone dye lot so every squad stays color-matched.',
    topSports: [
      { name: 'Basketball Sets', to: '/custom-basketball-uniforms', spec: 'Reversible & Mesh Sets • MOQ 10' },
      { name: 'Softball Uniforms', to: '/custom-softball-uniforms', spec: 'Fastpitch Sets • Girls & Women Sizing' },
      { name: 'Lacrosse Uniforms', to: '/custom-lacrosse-uniforms', spec: 'Pinhole Mesh & Reversible Pinnies' },
      { name: 'Ice Hockey Jerseys', to: '/custom-ice-hockey-uniforms', spec: '220–260 GSM Pro-Knit • Goalie Cuts' },
      { name: 'Wrestling Singlets', to: '/custom-wrestling-singlets', spec: '280 GSM Stretch Lycra • MOQ 10 Pieces' },
      { name: 'Soccer Kits', to: '/custom-soccer-uniforms', spec: '150–160 GSM Interlock & Shorts Sets' },
      { name: 'Football Uniforms', to: '/custom-football-uniforms', spec: 'American Football Game & Practice Sets' },
      { name: 'Baseball Uniforms', to: '/custom-baseball-uniforms', spec: 'Button-Up, Pullover, Pants & Caps' },
    ],
    faqs: [
      {
        q: 'Do you ship directly to Manhattan schools, rec leagues, and Upstate clubs?',
        a: 'Yes. We ship door-to-door across all five NYC boroughs and Upstate New York via DHL, FedEx, or UPS express courier in 4–7 days with US import duty already paid.',
      },
      {
        q: 'What is the minimum order for New York sports teams?',
        a: 'Minimum order is 10 sets or pieces per design. Send your team logo and roster list for a free digital mockup within 12 hours before production begins.',
      },
    ],
  },
  florida: {
    name: 'Florida',
    code: 'FL',
    desc: 'Breathable open-mesh 150–160 GSM moisture-wicking uniforms built for humid turf seasons in Miami, Orlando, Tampa, Jacksonville, and Fort Lauderdale.',
    transit: 'Free 4–7 day express shipping via DHL, FedEx, or UPS (duty paid)',
    cities: 'Miami, Orlando, Tampa, Jacksonville, Fort Lauderdale, Tallahassee, and St. Petersburg',
    programHeading: 'Humidity-Engineered Fabrics for Florida Turf & Court Sports',
    programCopy: 'High humidity and intense UV exposure break down heavy screen-printed jerseys fast. Florida flag football leagues, travel baseball squads, fastpitch teams, and soccer academies order our open-cell 150–180 GSM polyester weaves infused with 4K dye-sublimation so moisture evaporates rapidly, graphics never crack or stick to skin, and neon team colorways stay bright all season.',
    topSports: [
      { name: 'Flag Football', to: '/custom-flag-football-uniforms', spec: '7v7 Zero-Snag & Pocketless Shorts' },
      { name: 'Soccer Kits', to: '/custom-soccer-uniforms', spec: '150–160 GSM Cooling Mesh Sets' },
      { name: 'Baseball Uniforms', to: '/custom-baseball-uniforms', spec: 'Button-Up, Pullover, Pants & Caps' },
      { name: 'Softball Uniforms', to: '/custom-softball-uniforms', spec: 'Fastpitch Sets • Girls & Women Sizing' },
      { name: 'Basketball Sets', to: '/custom-basketball-uniforms', spec: 'Reversible & Mesh Sets • MOQ 10' },
      { name: 'Volleyball Uniforms', to: '/custom-volleyball-uniforms', spec: 'Team Sets & Contrasting Libero Jerseys' },
      { name: 'Football Uniforms', to: '/custom-football-uniforms', spec: 'American Football Game & Practice Sets' },
      { name: 'Cricket Uniforms', to: '/custom-cricket-uniforms', spec: 'Colored T20 & Traditional White Kits' },
    ],
    faqs: [
      {
        q: 'Which fabric weight works best for Florida summer tournaments?',
        a: 'Most Florida soccer, flag football, and basketball teams choose 150–160 GSM moisture-wicking air mesh with full-dye sublimation, which keeps zero plastic print weight on the jersey so sweat evaporates quickly.',
      },
      {
        q: 'Can Florida leagues order matching jerseys with MOQ 10?',
        a: 'Yes. Minimum order is 10 sets or pieces per design, with free mockup within 12 hours and free 4–7 day duty-paid express shipping straight to your Florida address.',
      },
    ],
  },
  illinois: {
    name: 'Illinois & Chicago',
    code: 'IL',
    desc: 'Sublimated basketball sets, heavyweight ice hockey sweaters, padded football uniforms, and wrestling singlets shipped duty-paid to Chicago, Naperville, Evanston, Aurora, and Peoria.',
    transit: 'Free 4–7 day express shipping via DHL, FedEx, or UPS (duty paid)',
    cities: 'Chicago, Naperville, Evanston, Aurora, Peoria, Rockford, and Schaumburg',
    programHeading: 'All-Weather Durability for Illinois Indoor & Outdoor Programs',
    programCopy: 'Illinois schools and club directors gear up across extreme seasonal shifts—heavyweight 220–260 GSM ice hockey sweaters, 280 GSM wrestling singlets, and indoor basketball kits for winter, followed by padded American football, rugby, and soccer sets for spring and fall. Zarko manufactures every line in Sialkot with triple-needle stress stitching and consistent Pantone color matching.',
    topSports: [
      { name: 'Basketball Sets', to: '/custom-basketball-uniforms', spec: 'Reversible & Mesh Sets • MOQ 10' },
      { name: 'Ice Hockey Jerseys', to: '/custom-ice-hockey-uniforms', spec: '220–260 GSM Pro-Knit • Goalie Cuts' },
      { name: 'Football Uniforms', to: '/custom-football-uniforms', spec: 'American Football Game & Practice Sets' },
      { name: 'Wrestling Singlets', to: '/custom-wrestling-singlets', spec: '280 GSM Stretch Lycra • MOQ 10 Pieces' },
      { name: 'Soccer Kits', to: '/custom-soccer-uniforms', spec: '150–160 GSM Interlock & Shorts Sets' },
      { name: 'Rugby Jerseys', to: '/custom-rugby-uniforms', spec: 'Reinforced Shoulders • 280–320 GSM' },
      { name: 'Baseball Uniforms', to: '/custom-baseball-uniforms', spec: 'Button-Up, Pullover, Pants & Caps' },
      { name: 'Volleyball Uniforms', to: '/custom-volleyball-uniforms', spec: 'Team Sets & Contrasting Libero Jerseys' },
    ],
    faqs: [
      {
        q: 'Do you offer tackle twill lettering for Illinois ice hockey and football teams?',
        a: 'Yes. Varsity squads can choose classic zig-zag stitched tackle twill crests and numbers or lightweight 4K full-dye sublimation, starting at MOQ 10 sets or pieces.',
      },
      {
        q: 'Are there any hidden freight or import fees shipping to Chicago?',
        a: 'No. Every Illinois order ships duty paid via DHL, FedEx, or UPS express air courier in 4–7 days, with freight and US import duties included in your quote.',
      },
    ],
  },
};

const DEFAULT_STATE_SPORTS = [
  { name: 'Softball Uniforms', to: '/custom-softball-uniforms', spec: 'Fastpitch Sets • Girls & Women Sizing' },
  { name: 'Basketball Sets', to: '/custom-basketball-uniforms', spec: 'Reversible & Mesh Sets • MOQ 10' },
  { name: 'Football Uniforms', to: '/custom-football-uniforms', spec: 'American Football Game & Practice Sets' },
  { name: 'Soccer Kits', to: '/custom-soccer-uniforms', spec: '150–160 GSM Interlock & Shorts Sets' },
  { name: 'Wrestling Singlets', to: '/custom-wrestling-singlets', spec: '280 GSM Stretch Lycra • MOQ 10 Pieces' },
  { name: 'Rugby Jerseys', to: '/custom-rugby-uniforms', spec: 'Reinforced Shoulders • 280–320 GSM' },
  { name: 'Baseball Uniforms', to: '/custom-baseball-uniforms', spec: 'Button-Up, Pullover, Pants & Caps' },
  { name: 'Volleyball Uniforms', to: '/custom-volleyball-uniforms', spec: 'Team Sets & Contrasting Libero Jerseys' },
];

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

  const pageTitle = `Custom Uniforms ${stateData.name} | MOQ 10 | Zarko`;
  const pageDesc = `Order custom team uniforms in ${stateData.name} from our Sialkot factory. MOQ 10 sets or pieces, free mockup within 12 hours, and free 4–7d express duty-paid shipping.`;
  const canonicalUrl = `https://www.zarkosportswear.com/custom-sportswear-${slug}`;
  const stateSports = stateData.topSports || DEFAULT_STATE_SPORTS;
  const stateFaqs = stateData.faqs || [
    {
      q: `What is the minimum order for custom uniforms shipped to ${stateData.name}?`,
      a: 'Minimum order is 10 sets or pieces per design. Free digital mockups arrive within 12 hours with unlimited revisions before production starts.',
    },
    {
      q: `Are US import duties included on deliveries to ${stateData.name}?`,
      a: 'Yes. Every order ships duty paid via DHL, FedEx, or UPS express air courier in 4–7 days directly to your address.',
    },
  ];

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
        '@type': 'FAQPage',
        mainEntity: stateFaqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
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
            {stateSports.map((sport) => (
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
            {stateData.programHeading || `All-Inclusive USA Doorstep Supply in ${stateData.name}`}
          </h2>
          <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
            {stateData.programCopy || `ZARKO Sportswear supplies schools, youth clubs, and travel rosters across ${stateData.name} with factory direct pricing from Motra, Sialkot, Punjab 51310, Pakistan—eliminating customs brokerage confusion and domestic distributor markups.`}
          </p>
          {stateData.cities && (
            <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
              <strong className="text-black">Delivery coverage in {stateData.name}:</strong> {stateData.cities}, plus surrounding school districts and athletic facilities via DHL, FedEx, or UPS (duty paid).
            </p>
          )}
          <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
            Every quoted USD rate includes breathable 150–320 GSM performance textiles, cut-and-sew tailoring, sublimated crests, player names and numbers, private neck labelling, polybag packaging, free express shipping (4–7 days), and full US import duty coverage. Minimum order is 10 sets or pieces per design. Start your quote on our <Link to="/custom" className="underline text-black">Custom Orders page</Link>, compare fabrics on our <Link to="/sportswear-fabrics" className="underline text-black">Sportswear Fabrics guide</Link>, or preview colors online inside our <Link to="/builder" className="underline text-black">3D Uniform Builder</Link>.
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

        {/* State-Specific FAQ */}
        <div className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-black pb-3 border-b border-black">
            Frequently Asked Questions — {stateData.name}
          </h2>
          <div className="divide-y divide-[#E5E5E5] border border-[#E5E5E5] rounded-[6px] bg-white">
            {stateFaqs.map((faq) => (
              <div key={faq.q} className="p-5 sm:p-6 space-y-1.5">
                <h3 className="font-semibold text-sm text-black">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">{faq.a}</p>
              </div>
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
