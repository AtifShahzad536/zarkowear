import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';

const SPORT_OPTIONS = [
  'Football',
  'Soccer',
  'Basketball',
  'Baseball',
  'Wrestling',
  'Rugby',
  'Cricket',
  'Volleyball',
  'Softball',
  'Ice Hockey',
  'Lacrosse',
  'Flag Football',
  'Field Hockey',
  'Esports',
  'Goalkeeper',
  'Gym & Fitness',
];

const SPORT_LINKS = [
  { name: 'Custom Soccer Uniforms', to: '/custom-soccer-uniforms', spec: '150–160 GSM interlock & breathable mesh sets' },
  { name: 'Custom American Football Uniforms', to: '/custom-football-uniforms', spec: '220–260 GSM double-ply yokes & game pants' },
  { name: 'Custom Basketball Uniforms', to: '/custom-basketball-uniforms', spec: 'Reversible & single-layer AAU mesh sets' },
  { name: 'Custom Rugby Jerseys', to: '/custom-rugby-uniforms', spec: '280–320 GSM reinforced shoulders & flatlock seams' },
  { name: 'Custom Wrestling Singlets', to: '/custom-wrestling-singlets', spec: '280 GSM 4-way stretch lycra with leg grippers' },
  { name: 'Custom Cricket Uniforms', to: '/custom-cricket-uniforms', spec: 'T20 colored kits & breathable match whites' },
  { name: 'Custom Baseball Uniforms', to: '/custom-baseball-uniforms', spec: 'Button-up & pullover jerseys, pants & caps' },
  { name: 'Custom Fastpitch Softball Uniforms', to: '/custom-softball-uniforms', spec: 'Girls & women sizing, racerbacks & sliding pants' },
  { name: 'Custom Volleyball Uniforms', to: '/custom-volleyball-uniforms', spec: 'Libero & team jerseys with stretch court shorts' },
  { name: 'Custom Lacrosse Uniforms', to: '/custom-lacrosse-uniforms', spec: 'Reversible pinnies, shorts & women skorts' },
  { name: 'Custom Ice Hockey Uniforms', to: '/custom-ice-hockey-uniforms', spec: '260 GSM pro-knit sweaters & goalie cuts' },
  { name: 'Custom Flag Football Uniforms', to: '/custom-flag-football-uniforms', spec: 'Lightweight 7v7 tournament compression kits' },
  { name: 'Custom Field Hockey Uniforms', to: '/custom-field-hockey-uniforms', spec: 'Moisture-wicking tops & 2-in-1 skorts' },
  { name: 'Custom Esports Jerseys', to: '/custom-esports-uniforms', spec: 'Sublimated gamertags, sleeves & zip hoodies' },
  { name: 'Custom Goalkeeper Kits', to: '/custom-goalkeeper-uniforms', spec: 'Padded jerseys, shorts & matching gloves' },
  { name: 'Custom Gym & Fitness Wear', to: '/custom-gym-fitness-wear', spec: 'Private label activewear & team training gear' },
];

const CUSTOM_FAQS = [
  {
    q: 'What is the minimum order quantity for custom team uniforms?',
    a: 'Our minimum order quantity is 10 sets or pieces per design. You can mix Youth (YXS–YXL), Women’s, and Adult (XS–4XL) sizes within the same 10-set order.',
  },
  {
    q: 'How fast do I receive a free digital mockup?',
    a: 'Our Sialkot design desk sends your free 2D digital mockup within 12 hours of receiving your colors, logo, or rough sketch, with unlimited complimentary revisions before approval.',
  },
  {
    q: 'Are USA import duties included in the delivered price?',
    a: 'Yes. Every order ships Delivered Duty Paid (DDP) via DHL Express, FedEx, or UPS directly from our factory in Motra, Sialkot, Punjab 51310, Pakistan to your USA door with no surprise customs bills.',
  },
  {
    q: 'What decoration methods are included in custom uniforms?',
    a: 'Full 4K dye-sublimation bonds team colors, player names, numbers, and crests directly into the yarn so graphics never crack or peel. Stitched tackle twill and embroidery are also available on request.',
  },
  {
    q: 'How do I start if I do not have finished vector artwork?',
    a: 'Send a screenshot, rough sketch, or team logo with your order request, or preview layouts in our online 3D Uniform Builder. Our art desk turns it into a print-ready proof within 12 hours.',
  },
];

function normalizeSportOption(raw = '') {
  if (!raw) return 'Football';
  const clean = String(raw).trim().toLowerCase();
  const exact = SPORT_OPTIONS.find((opt) => opt.toLowerCase() === clean);
  if (exact) return exact;
  if (clean.includes('flag')) return 'Flag Football';
  if (clean.includes('field') && clean.includes('hockey')) return 'Field Hockey';
  if (clean.includes('ice') || clean === 'hockey') return 'Ice Hockey';
  if (clean.includes('wrest')) return 'Wrestling';
  if (clean.includes('soft')) return 'Softball';
  if (clean.includes('base')) return 'Baseball';
  if (clean.includes('basket')) return 'Basketball';
  if (clean.includes('volley')) return 'Volleyball';
  if (clean.includes('rugby')) return 'Rugby';
  if (clean.includes('cricket')) return 'Cricket';
  if (clean.includes('soccer')) return 'Soccer';
  if (clean.includes('lacrosse')) return 'Lacrosse';
  if (clean.includes('esport')) return 'Esports';
  if (clean.includes('goal')) return 'Goalkeeper';
  if (clean.includes('gym') || clean.includes('fit')) return 'Gym & Fitness';
  return 'Football';
}

export default function CustomOrderPage({ isEmbedded = false, preselectedSport = '' }) {
  const [selectedSport, setSelectedSport] = useState(() => normalizeSportOption(preselectedSport));
  const [quantity, setQuantity] = useState(10);
  const [fileName, setFileName] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedSport) {
      setSelectedSport(normalizeSportOption(preselectedSport));
    }
  }, [preselectedSport]);

  useEffect(() => {
    if (!isEmbedded) {
      window.scrollTo(0, 0);
    }
  }, [isEmbedded]);

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('');
    setError('');
    const qtyNum = Number(quantity);
    if (!Number.isFinite(qtyNum) || qtyNum < 10) {
      setError('Minimum order is 10 sets or pieces.');
      return;
    }
    setSubmitting(true);
    const formEl = e.currentTarget;
    const apiBase = (import.meta.env.VITE_API_BASE || '').trim();
    const endpoint = apiBase ? `${apiBase}/api/inquiry/custom` : '/api/inquiry/custom';
    const fd = new FormData(formEl);
    fd.set('sport', selectedSport);
    fd.set('quantity', String(qtyNum));
    try {
      const res = await fetch(endpoint, { method: 'POST', body: fd });
      const contentType = res.headers.get('content-type') || '';
      const isJson = contentType.includes('application/json');
      let payload = null;
      try {
        payload = isJson ? await res.json() : await res.text();
      } catch {
        payload = null;
      }

      if (!res.ok) {
        const message = isJson ? payload?.error : payload || 'Submit failed';
        throw new Error(message || 'Submit failed');
      }

      setStatus(
        (isJson && payload?.message) ||
          'Your request has been logged. Your free digital mockup will arrive within 12 hours.'
      );
      formEl.reset();
      setQuantity(10);
      setFileName('');
    } catch (err) {
      setError(
        err.message ||
          'Unable to submit online. Please message +92 303 9200750 on WhatsApp for your free mockup within 12 hours.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  const formCard = (
    <div className="border border-black bg-[#FAFAFA] p-6 sm:p-8 rounded-[6px]">
      <form onSubmit={onSubmit} className="space-y-4" data-preselected-sport={selectedSport}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="custom-name" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
              Full Name *
            </label>
            <input
              id="custom-name"
              name="name"
              type="text"
              required
              placeholder="Coach / Buyer Name"
              className="w-full h-11 px-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
            />
          </div>
          <div>
            <label htmlFor="custom-email" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
              Email *
            </label>
            <input
              id="custom-email"
              name="email"
              type="email"
              required
              placeholder="name@school.org"
              className="w-full h-11 px-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="custom-sport" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
              Sport *
            </label>
            <select
              id="custom-sport"
              name="sport"
              value={selectedSport}
              onChange={(e) => setSelectedSport(e.target.value)}
              className="w-full h-11 px-3 bg-white border border-black text-sm text-black focus:outline-none rounded-[6px]"
            >
              {SPORT_OPTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="custom-qty" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
              Quantity (MOQ 10 Sets or Pieces) *
            </label>
            <input
              id="custom-qty"
              name="quantity"
              type="number"
              min={10}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
              className="w-full h-11 px-3 bg-white border border-black font-sans text-sm text-black focus:outline-none rounded-[6px]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="custom-details" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
            Specifications &amp; Roster Notes
          </label>
          <textarea
            id="custom-details"
            name="details"
            rows={4}
            placeholder="Share team colors, sizes (Youth/Women's/Adult), sublimation vs tackle twill, USA city/state, and deadline..."
            className="w-full p-3 bg-white border border-black text-sm text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
          />
        </div>

        <div>
          <span className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
            Upload Logo or Tech Pack (Optional)
          </span>
          <label className="flex items-center justify-between gap-3 p-3 bg-white border border-black cursor-pointer hover:bg-[#F5F5F5] transition-colors rounded-[6px]">
            <span className="font-sans text-xs text-[#525252] truncate">
              {fileName || 'Select AI, PDF, PNG, JPG or ZIP file...'}
            </span>
            <span className="px-3 py-1 bg-black text-white font-sans text-[10px] uppercase tracking-wider shrink-0">
              Browse
            </span>
            <input
              type="file"
              name="file"
              accept=".png,.jpg,.jpeg,.pdf,.ai,.eps,.zip"
              className="hidden"
              onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
            />
          </label>
        </div>

        {status && (
          <div className="p-3 border border-black bg-black text-white font-sans text-xs rounded-[6px]">
            {status}
          </div>
        )}
        {error && (
          <div className="p-3 border border-black bg-white text-black font-sans text-xs rounded-[6px]">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full h-12 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs font-semibold uppercase tracking-widest transition-colors rounded-[6px] cursor-pointer disabled:opacity-50"
        >
          {submitting ? 'Submitting Order...' : 'Get Free Mockup Within 12 Hours'}
        </button>
      </form>
    </div>
  );

  if (isEmbedded) {
    return <div className="w-full">{formCard}</div>;
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.zarkosportswear.com/' },
          { '@type': 'ListItem', position: 2, name: 'Custom Team Uniforms', item: 'https://www.zarkosportswear.com/custom' },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: CUSTOM_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <main className="bg-white min-h-screen text-black border-b border-black">
      <SeoHead
        title="Custom Team Uniforms USA | MOQ 10 Sets, Free Mockup | Zarko"
        description="Order custom team uniforms made for USA schools and clubs. MOQ 10 sets, free mockup in 12 hours, factory direct pricing and duty paid USA delivery."
        canonical="https://www.zarkosportswear.com/custom"
        jsonLd={jsonLd}
      />

      {/* Hero */}
      <section className="border-b border-black bg-[#FAFAFA] py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-black">
            Custom Team Uniforms Made for USA Schools and Clubs
          </h1>
          <p className="text-sm sm:text-base text-[#525252] mt-3 max-w-3xl leading-relaxed">
            Order factory-direct custom sportswear from Motra, Sialkot, Punjab 51310, Pakistan. Minimum order is 10 sets or pieces, with a free digital mockup within 12 hours and duty paid USA delivery directly to your school, club, or organization.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href="#order-form" className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs font-semibold uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors">
              Get Free Mockup
            </a>
            <Link to="/builder" className="h-11 px-6 bg-white text-black border border-black hover:bg-black hover:text-white font-sans text-xs font-semibold uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors">
              Design in 3D Builder
            </Link>
            <a href="https://wa.me/923039200750" target="_blank" rel="noopener noreferrer" className="h-11 px-6 bg-white text-black border border-black hover:bg-[#F5F5F5] font-sans text-xs font-semibold uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors">
              WhatsApp +92 303 9200750
            </a>
          </div>
        </div>
      </section>

      {/* Quote Form + Key Terms */}
      <section id="order-form" className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 border-b border-black">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-3xl font-bold uppercase text-black">
              Custom Uniforms for Every Sport
            </h2>
            <p className="text-sm text-[#525252] leading-relaxed">
              Zarko Sportswear manufactures game-day uniforms, reversible practice jerseys, wrestling singlets, outerwear, and team accessories for USA high schools, youth leagues, colleges, and athletic brands. Choose your sport from the complete catalog below to view specs and pricing tiers.
            </p>
            <div className="border-t border-black divide-y divide-[#E5E5E5] font-sans text-xs">
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-[#525252] uppercase">Minimum Order</span>
                <span className="font-bold text-black">MOQ 10 sets or pieces</span>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-[#525252] uppercase">Free Mockup</span>
                <span className="font-bold text-black">Within 12 hours (unlimited edits)</span>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-[#525252] uppercase">USA Delivery</span>
                <span className="font-bold text-black">Duty paid express courier (4–7 days)</span>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-[#525252] uppercase">Factory Origin</span>
                <span className="font-bold text-black">Motra, Sialkot, Punjab 51310, Pakistan</span>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-[#525252] uppercase">Direct WhatsApp</span>
                <a href="https://wa.me/923039200750" target="_blank" rel="noopener noreferrer" className="font-bold text-black underline">
                  +92 303 9200750
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">{formCard}</div>
        </div>
      </section>

      {/* Sport Directory Grid */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 border-b border-black">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SPORT_LINKS.map((sport) => (
            <Link
              key={sport.to}
              to={sport.to}
              className="border border-black p-5 rounded-[6px] hover:bg-black hover:text-white transition-colors group"
            >
              <span className="font-display text-xl font-bold uppercase block">{sport.name}</span>
              <span className="text-xs text-[#525252] group-hover:text-[#D4D4D4] mt-1.5 block leading-relaxed">{sport.spec}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Styles & Fabrics */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 border-b border-black space-y-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-black">
          Styles and Fabrics
        </h2>
        <p className="text-sm sm:text-base text-[#525252] max-w-3xl leading-relaxed">
          Every uniform is cut and sewn in-house using sport-specific athletic textiles matched to the demands of the field, court, or mat. Soccer and basketball kits use breathable 150–180 GSM micro-interlock and pin-dot mesh for heat release. American football jerseys upgrade to 220–260 GSM double-ply cowls and warp-knit mesh, rugby jerseys use 280–320 GSM poly-elastane with reinforced shoulders, and wrestling singlets use 280 GSM four-way stretch lycra.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div className="border border-black p-5 rounded-[6px]">
            <h3 className="font-display text-xl font-bold uppercase mb-2">4K Dye Sublimation</h3>
            <p className="text-[#525252] leading-relaxed">Colors, crests, gradients, names, and numbers bond directly into the fabric fibers with zero cracking, peeling, or heavy ink weight.</p>
          </div>
          <div className="border border-black p-5 rounded-[6px]">
            <h3 className="font-display text-xl font-bold uppercase mb-2">Tackle Twill &amp; Embroidery</h3>
            <p className="text-[#525252] leading-relaxed">Multi-layer stitched twill lettering and raised crest embroidery for varsity football, baseball, softball, and ice hockey programs.</p>
          </div>
          <div className="border border-black p-5 rounded-[6px]">
            <h3 className="font-display text-xl font-bold uppercase mb-2">Full Team Sizing</h3>
            <p className="text-[#525252] leading-relaxed">Mix Youth (YXS–YXL), Women’s athletic cuts, and Adult (XS–4XL) in one order with individual player names and numbers included.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-wider">
          <Link to="/sportswear-fabrics" className="underline underline-offset-4 hover:text-[#525252]">Explore Fabrics &amp; GSM Guide &rarr;</Link>
          <Link to="/sublimation-sportswear" className="underline underline-offset-4 hover:text-[#525252]">4K Sublimation Process &rarr;</Link>
          <Link to="/manufacturing" className="underline underline-offset-4 hover:text-[#525252]">See Sialkot Factory &rarr;</Link>
        </div>
      </section>

      {/* 4-Step Ordering */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 border-b border-black space-y-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-black">
          How to Order in 4 Steps
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          {[
            { step: '01', title: 'Send Brief & Logo', text: 'Share your sport, quantity (minimum 10 sets), colors, logo, or a screenshot from our 3D Uniform Builder.' },
            { step: '02', title: 'Free Mockup in 12 Hours', text: 'Our art desk sends front and back digital proofs within 12 hours with unlimited free edits until you approve.' },
            { step: '03', title: 'Approve Roster & Produce', text: 'Confirm player names, numbers, and Youth/Adult sizes. Sublimation printing, stitching, and QC run in Sialkot.' },
            { step: '04', title: 'Duty Paid USA Delivery', text: 'Packed individually by size and number and shipped via express air courier directly to your USA address with duties paid.' },
          ].map((item) => (
            <div key={item.step} className="border-t-2 border-black pt-4">
              <span className="font-mono text-xs text-[#525252]">{item.step}</span>
              <h3 className="font-display text-xl font-bold uppercase mt-1 mb-2">{item.title}</h3>
              <p className="text-[#525252] leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing & MOQ */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 border-b border-black space-y-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-black">
          Pricing and Minimum Order
        </h2>
        <p className="text-sm sm:text-base text-[#525252] max-w-3xl leading-relaxed">
          All orders start at a minimum of 10 sets or pieces per design. Because you order directly from our manufacturing floor in Sialkot with no middleman broker markups, pricing scales automatically with volume across team, varsity, club, and bulk tournament tiers. Player names, roster numbers, team logos, and duty paid USA air delivery are clearly itemized in your written quote before production begins.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/products" className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs font-semibold uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors">
            Browse All Products
          </Link>
          <Link to="/shipping" className="h-11 px-6 bg-white text-black border border-black hover:bg-[#F5F5F5] font-sans text-xs font-semibold uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors">
            Duty Paid USA Shipping Details
          </Link>
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-black">
          Frequently Asked Questions
        </h2>
        <div className="border-t border-black divide-y divide-[#E5E5E5] max-w-4xl">
          {CUSTOM_FAQS.map((item) => (
            <div key={item.q} className="py-5">
              <h3 className="font-display text-xl font-bold uppercase text-black">{item.q}</h3>
              <p className="text-sm text-[#525252] mt-2 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
