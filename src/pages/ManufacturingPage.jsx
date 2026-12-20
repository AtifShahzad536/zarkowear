import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';
import { fetchPageBySlug } from '../services/cmsApi';

const DEFAULT_STAGES = [
  { step: '01', title: 'Mill Knitting & Yarn Testing', body: 'Every batch starts with 150–380 GSM moisture-wicking interlock, birdseye mesh, pro dazzle, poly-elastane, or fleece checked for pilling resistance, GSM accuracy, and stretch recovery.' },
  { step: '02', title: 'Mimaki Sublimation & CAD Laser Cutting', body: 'Team proofs are calibrated to Pantone dye formulas, printed with Mimaki industrial sublimation plotters onto Japanese transfer paper, and heat-pressed at 400°F into laser-cut fabric panels.' },
  { step: '03', title: 'Flatlock, Bar-Tack & Tackle Twill Stitching', body: 'Dedicated 6-thread anti-chafe flatlock lines, 4-thread overlock machines, bar-tack seam reinforcers, and multi-head tackle twill & 3D embroidery heads assemble each kit for game-day longevity.' },
  { step: '04', title: 'AQL 2.5 Compliance QC & Free Express Dispatch', body: 'Every uniform clears Pantone shade matching, stitch tension audits, and player roster verification before polybag packing, woven private labelling, and free 4–7 day express duty-paid shipping across 50+ countries.' },
];

const FACTORY_MACHINERY = [
  { name: 'Mimaki TS-Series Dye Sublimation Plotters', role: '4K high-density molecular ink transfer across micro-mesh, interlock, and 4-way stretch lycra' },
  { name: 'Automated CAD Nesting & Laser Cutting Tables', role: 'Sub-millimeter garment panel accuracy across Youth YXS–YXL and Adult XS–5XL patterns' },
  { name: '6-Thread Flatlock & 4-Thread Overlock Lines', role: 'Zero-chafe mat-safe wrestling singlets, compression tops, and contoured athletic hems' },
  { name: 'Industrial Bar-Tack & Zig-Zag Twill Stations', role: 'Reinforced rugby neck loops, football yoke gussets, and stitched varsity tackle twill numbers' },
  { name: 'Multi-Head 3D Puff & Crest Embroidery Units', role: 'Raised satin patches, team caps, coach polos, French terry hoodies, and travel jackets' },
];

const GSM_FABRIC_LIBRARY = [
  { fabric: 'Birdseye & Pin-Dot Air Mesh', gsm: '150–160 GSM', blend: '100% Moisture-Wicking Polyester', bestFor: 'Soccer, Basketball Jerseys, Flag Football, Esports' },
  { fabric: 'Pro Performance Interlock Knit', gsm: '180–220 GSM', blend: '100% High-Filament Dry-Fit Poly', bestFor: 'Softball, Volleyball, Lacrosse, Cricket Kits' },
  { fabric: 'Heavyweight Pro-Dazzle & Air-Knit', gsm: '220–260 GSM', blend: 'Double-Knit Poly / Spandex Gussets', bestFor: 'American Football Shells, Baseball Pants, Ice Hockey' },
  { fabric: '4-Way Stretch Compression Lycra', gsm: '260–280 GSM', blend: '92% Polyester / 8% Elastane', bestFor: 'NFHS Wrestling Singlets & Compression Base Layers' },
  { fabric: 'Collision Rugby Poly-Elastane', gsm: '280–320 GSM', blend: 'High-Tensile Tack-Proof Knit', bestFor: 'Match Rugby Jerseys, Scrimmage Gear' },
  { fabric: 'Combed French Terry & Tech Fleece', gsm: '300–380 GSM', blend: '65/35 Cotton-Poly & Brushed Poly', bestFor: 'Team Hoodies, Quarter-Zips, Sideline Tracksuits' },
];

const COMPLIANCE_STANDARDS = [
  { title: 'NFHS, NCAA & USA Wrestling Cut Calibration', desc: 'Pattern specs checked for number contrast borders, undershirt depth, pocketless flag rules, and high-visibility keeper kits.' },
  { title: 'Pantone Dye-Lot Repeatability', desc: 'Digital spectrophotometer verification keeps zero-minimum seasonal replacement jerseys matched identically to original team batches.' },
  { title: '4-Gate AQL Inspection & Private Labelling', desc: 'Custom woven neck labels, size tags, and individual polybag barcodes verified before dispatch.' },
];

export default function ManufacturingPage() {
  const [sections, setSections] = useState([]);

  useEffect(() => {
    fetchPageBySlug('manufacturing')
      .then((res) => {
        setSections(res?.data?.sections || []);
      })
      .catch(() => {});
  }, []);

  const hero = sections.find((s) => s.sectionKey === 'hero') || {};
  const stats = sections.find((s) => s.sectionKey === 'stats_bar')?.items || [
    { label: 'Minimum Order', value: 'MOQ 10 Sets or Pieces' },
    { label: 'Digital Mockup', value: '12 hours Free' },
    { label: 'Sample / Bulk', value: '10d / 15–25 Days' },
    { label: 'Express Shipping', value: 'Free (4–7d • Duty Paid)' },
  ];

  return (
    <main className="bg-white min-h-screen text-black">
      <SeoHead
        title="Sportswear Manufacturing for USA Teams | Zarko Sportswear"
        description="See how Zarko manufactures custom sportswear in Sialkot for USA teams. MOQ 10 sets, free mockup in 12 hours, quality checks, duty paid USA delivery."
        keywords="custom sportswear manufacturer, sportswear manufacturing process, sportswear manufacturer in sialkot, custom team uniforms factory"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: 'Custom Sportswear & Team Uniform Manufacturing',
          provider: { '@id': 'https://www.zarkosportswear.com/#organization' },
          areaServed: ['US', 'GB', 'CA', 'AU'],
          description: 'Vertical Sialkot cut-and-sew sportswear manufacturing with MOQ 10 sets or pieces, free mockup within 12 hours, quality checks, and duty paid USA delivery.',
        }}
      />
      <section className="bg-black text-white py-16 px-4 sm:px-8 border-b border-black">
        <div className="max-w-[1280px] mx-auto space-y-5">
          <p className="text-xs uppercase tracking-widest text-neutral-400">{hero.badge || 'MOTRA, SIALKOT, PUNJAB 51310, PAKISTAN'}</p>
          <h1 className="text-4xl sm:text-6xl font-bold uppercase tracking-tight max-w-4xl">
            {hero.title || 'Custom Sportswear Manufacturing in Sialkot, Pakistan'}
          </h1>
          <p className="text-base text-neutral-300 max-w-2xl">
            {hero.subtitle || 'From mill knitting and Mimaki sublimation transfer to flatlock assembly and AQL packing, our sports garments Sialkot facility operates under one roof producing custom team clothing with MOQ 10 sets or pieces, all-inclusive pricing, and free express duty-paid shipping.'}
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link to={hero.ctaUrl || '/contact'} className="px-6 py-3 bg-white text-black font-semibold text-xs uppercase tracking-widest rounded-[6px] hover:bg-neutral-200">
              {hero.ctaLabel || 'Book Factory Sample'}
            </Link>
            <Link to="/builder" className="px-6 py-3 border border-white text-white font-semibold text-xs uppercase tracking-widest rounded-[6px] hover:bg-white hover:text-black">
              Open 3D Builder
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E5E5E5] bg-[#FAFAFA] py-10 px-4 sm:px-8">
        <div className="max-w-[1280px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((st, idx) => (
            <div key={idx} className="border-l-4 border-black pl-4">
              <p className="text-xs uppercase tracking-widest text-[#525252]">{st.label}</p>
              <p className="text-2xl sm:text-3xl font-bold mt-1">{st.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto py-16 px-4 sm:px-8 space-y-16">
        <div className="space-y-8">
          <h2 className="text-3xl font-bold uppercase">Our Manufacturing Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DEFAULT_STAGES.map((stage) => (
              <div key={stage.step} className="border-l-4 border-black pl-5 py-2 space-y-2">
                <p className="text-xs font-mono uppercase tracking-widest text-[#525252]">Stage {stage.step}</p>
                <h3 className="text-2xl font-bold uppercase">{stage.title}</h3>
                <p className="text-sm text-[#525252] leading-relaxed">{stage.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Factory Machinery Floor */}
        <div className="space-y-6 pt-8 border-t border-[#E5E5E5]">
          <div className="space-y-1">
            <h2 className="text-3xl font-bold uppercase">Sublimation and Stitching</h2>
            <p className="text-sm text-[#525252]">In-house print, cut, stitch, and embroidery lines built for MOQ 10 flexibility and high-volume repeatability.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FACTORY_MACHINERY.map((mach) => (
              <div key={mach.name} className="border border-black bg-[#FAFAFA] p-5 rounded-[6px] space-y-2">
                <h3 className="font-display text-lg font-bold uppercase text-black">{mach.name}</h3>
                <p className="text-xs text-[#525252] leading-relaxed">{mach.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* GSM Fabric Library Table */}
        <div className="space-y-6 pt-8 border-t border-[#E5E5E5]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h2 className="text-3xl font-bold uppercase">Quality Checks</h2>
            <Link to="/sportswear-fabrics" className="text-xs font-semibold uppercase underline text-black">
              Full Fabric Matrix &rarr;
            </Link>
          </div>
          <div className="border border-black rounded-[6px] overflow-x-auto">
            <table className="w-full text-left text-xs font-sans border-collapse">
              <thead>
                <tr className="bg-black text-white uppercase tracking-wider">
                  <th className="py-3 px-4">Fabric Family</th>
                  <th className="py-3 px-4">Weight (GSM)</th>
                  <th className="py-3 px-4">Composition</th>
                  <th className="py-3 px-4">Recommended Categories</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5]">
                {GSM_FABRIC_LIBRARY.map((row) => (
                  <tr key={row.fabric}>
                    <th scope="row" className="py-3 px-4 font-bold text-black bg-[#F5F5F5]">{row.fabric}</th>
                    <td className="py-3 px-4 font-semibold text-black">{row.gsm}</td>
                    <td className="py-3 px-4 text-[#525252]">{row.blend}</td>
                    <td className="py-3 px-4 text-[#525252]">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Compliance & Quality Control */}
        <div className="space-y-6 pt-8 border-t border-[#E5E5E5]">
          <h2 className="text-3xl font-bold uppercase">Minimum Order and Mockup</h2>
          <p className="text-sm text-[#525252] leading-relaxed max-w-3xl">
            Minimum order is 10 sets or pieces per design, with Youth (YXS–YXL), Women&apos;s, and Adult (XS–4XL) sizes mixed freely. Every inquiry receives a free digital mockup within 12 hours before production begins.
          </p>
          <h2 className="text-3xl font-bold uppercase pt-4">Duty Paid Delivery to the USA</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {COMPLIANCE_STANDARDS.map((item) => (
              <div key={item.title} className="border border-[#E5E5E5] p-5 rounded-[6px] space-y-2 bg-white">
                <h3 className="font-display text-lg font-bold uppercase text-black">{item.title}</h3>
                <p className="text-xs text-[#525252] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="border border-black bg-[#FAFAFA] p-6 rounded-[6px] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#525252] max-w-2xl">
              <strong className="text-black uppercase">Commercial Terms:</strong> MOQ 10 sets or pieces (10 sets; reorders 0 min). Free mockup within 12 hours. 10d sample credited against bulk (15–25d bulk). 50% deposit / 50% dispatch (&lt;$500 upfront); quote valid 30 days. Free express duty-paid delivery across 50+ countries.
            </p>
            <Link to="/products" className="px-5 py-3 bg-black text-white font-sans text-xs font-semibold uppercase tracking-widest rounded-[6px] shrink-0">
              Browse 6-Tier Catalog &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
