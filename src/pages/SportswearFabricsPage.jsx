import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';

const FABRIC_ROWS = [
  {
    name: 'Air-Mesh Polyester',
    gsm: '150–160 GSM',
    composition: '100% High-Filament Polyester',
    bestFor: 'Soccer jerseys, basketball singlets, esports, summer track kits',
    notes: 'Open-cell knit for fast sweat evaporation and crisp full-dye sublimation colour.',
    linkLabel: 'Custom Soccer Uniforms',
    linkTo: '/custom-soccer-uniforms',
  },
  {
    name: 'Performance Interlock Knit',
    gsm: '180–220 GSM',
    composition: '100% Double-Knit Polyester',
    bestFor: 'Field hockey, lacrosse, volleyball tops, youth & varsity uniforms',
    notes: 'Smooth matte face resists snags while holding shape across full-season washing.',
    linkLabel: 'Custom Volleyball Uniforms',
    linkTo: '/custom-volleyball-uniforms',
  },
  {
    name: 'Gridiron Dazzle & Pro Interlock',
    gsm: '220–260 GSM',
    composition: 'Heavyweight Polyester + Spandex Side Panels',
    bestFor: 'American football cowls, ice hockey sweaters, baseball double-knit',
    notes: 'Built for pad abrasion and bar-tacked tackle twill numbers.',
    linkLabel: 'Custom Football Uniforms',
    linkTo: '/custom-football-uniforms',
  },
  {
    name: '4-Way Compression Lycra',
    gsm: '260–280 GSM',
    composition: '92% Polyester / 8% Elastane (or Poly-Spandex)',
    bestFor: 'Wrestling singlets, compression base layers, football slotted pants',
    notes: 'High-recovery stretch supports flatlock stitching and zero-sag mat movement.',
    linkLabel: 'Custom Wrestling Singlets',
    linkTo: '/custom-wrestling-singlets',
  },
  {
    name: 'Heavy Collision Blend',
    gsm: '280–320 GSM',
    composition: 'Reinforced Poly-Elastane Shell',
    bestFor: 'Rugby match jerseys, scrum shorts, high-contact training shells',
    notes: 'Paired with triple-needle bar-tacked stress zones and reinforced neck loops.',
    linkLabel: 'Custom Rugby Uniforms',
    linkTo: '/custom-rugby-uniforms',
  },
];

const SEAM_STANDARDS = [
  {
    title: 'Triple-Needle Bar-Tacking',
    desc: 'Applied at shoulder yokes, collar gussets, and pocket corners where tackles and pulls concentrate stress.',
  },
  {
    title: '6-Thread Flatlock Stitching',
    desc: 'Lies flat against the skin on wrestling singlets, compression tights, and cycling/running seams to prevent mat burn and chafing.',
  },
  {
    title: 'Same-Lot Dye Matching',
    desc: 'Every jersey, short, and replacement piece in a team order is pulled from the same dye batch so whites and team tones match side by side.',
  },
];

export default function SportswearFabricsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        url: 'https://www.zarkosportswear.com/sportswear-fabrics',
        name: 'Sportswear Fabrics & GSM Specs | ZARKO Sportswear',
        description:
          'Explore athletic fabric weights from 150 GSM micro-mesh to 320 GSM poly-elastane used in Zarko Sportswear uniforms, with seam and stretch specs.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.zarkosportswear.com/' },
          { '@type': 'ListItem', position: 2, name: 'Sportswear Fabrics', item: 'https://www.zarkosportswear.com/sportswear-fabrics' },
        ],
      },
    ],
  };

  return (
    <main className="bg-white min-h-screen text-black border-b border-black">
      <SeoHead
        title="Sportswear Fabrics & GSM Specs | ZARKO Sportswear"
        description="Explore athletic fabric weights from 150 GSM micro-mesh to 320 GSM poly-elastane used in Zarko Sportswear uniforms, with seam and stretch specs."
        canonical="https://www.zarkosportswear.com/sportswear-fabrics"
        keywords="sportswear fabric, athletic jersey GSM, moisture-wicking polyester, 280 GSM rugby fabric, basketball jersey material"
        jsonLd={jsonLd}
      />

      <section className="bg-[#FAFAFA] border-b border-black py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <nav aria-label="Breadcrumb" className="font-sans text-[11px] uppercase tracking-wider text-[#525252] flex items-center gap-2">
              <Link to="/" className="hover:text-black">Home</Link>
              <span>/</span>
              <span className="text-black font-semibold">Sportswear Fabrics</span>
            </nav>

            <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] text-black">
              Sportswear Fabrics, GSM Weights &amp; Seam Specs
            </h1>

            <p className="text-sm sm:text-base text-[#525252] max-w-2xl leading-relaxed">
              Different sports fail on different fabrics. A lightweight 160 GSM air-mesh cut built for summer soccer will tear in a rugby scrum, while a 300 GSM collision shell holds unnecessary heat on an indoor basketball court. Here is how our Sialkot factory matches textile GSM and seam construction to each sport.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/custom"
                className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
              >
                Request Fabric Quote
              </Link>
              <Link
                to="/sublimation-sportswear"
                className="h-11 px-6 bg-white text-black border border-black hover:bg-[#F5F5F5] font-sans text-xs uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
              >
                Sublimation Printing Specs
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 border border-black rounded-[6px] overflow-hidden bg-white">
            <img
              src="/images/factory/zarko-factory-gsm-verification.jpg"
              alt="GSM circular cutter, digital fabric scale, and technical sportswear mesh rolls at Zarko Sportswear"
              width={640}
              height={420}
              className="w-full h-72 sm:h-80 object-cover"
            />
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-20 space-y-14">
        <div className="space-y-6">
          <div className="border-b border-black pb-4">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-black">
              Fabric Weight Reference by Sport (150–320 GSM)
            </h2>
          </div>

          <div className="border border-black rounded-[6px] overflow-x-auto">
            <table className="w-full text-left text-xs font-sans border-collapse">
              <thead>
                <tr className="bg-black text-white uppercase tracking-wider text-[11px]">
                  <th className="py-3.5 px-4">Fabric Type</th>
                  <th className="py-3.5 px-4">Weight (GSM)</th>
                  <th className="py-3.5 px-4">Composition</th>
                  <th className="py-3.5 px-4">Recommended Sports</th>
                  <th className="py-3.5 px-4">Performance Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5]">
                {FABRIC_ROWS.map((row) => (
                  <tr key={row.name} className="hover:bg-[#FAFAFA]">
                    <th scope="row" className="py-4 px-4 font-bold text-black bg-[#F5F5F5] border-r border-[#E5E5E5]">
                      {row.name}
                    </th>
                    <td className="py-4 px-4 font-semibold text-black whitespace-nowrap">{row.gsm}</td>
                    <td className="py-4 px-4 text-[#525252]">{row.composition}</td>
                    <td className="py-4 px-4 text-black">
                      <div>{row.bestFor}</div>
                      <Link to={row.linkTo} className="inline-block mt-1 underline text-[#525252] hover:text-black">
                        {row.linkLabel} &rarr;
                      </Link>
                    </td>
                    <td className="py-4 px-4 text-[#525252]">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="border-b border-black pb-4">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-black">
              Seam Construction &amp; Durability Standards
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SEAM_STANDARDS.map((item) => (
              <div key={item.title} className="border border-black rounded-[6px] bg-[#FAFAFA] p-6 space-y-2">
                <h3 className="font-display text-2xl font-bold uppercase text-black">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
