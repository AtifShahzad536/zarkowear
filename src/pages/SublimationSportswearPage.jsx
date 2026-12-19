import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';

const METHODS = [
  {
    name: 'Full-Dye Sublimation',
    bestFor: 'All-over patterns, gradients, unlimited team logos, names & numbers',
    feel: 'Zero hand-feel — ink fuses directly into polyester yarn',
    durability: 'Will not peel, crack, or flake across season washes',
    moq: 'MOQ 10 sets (10 sets; zero design or setup fees)',
  },
  {
    name: 'Stitched Tackle Twill',
    bestFor: 'Classic varsity football, baseball, and ice hockey lettering',
    feel: 'Raised stitched twill layers on heavy 240–280 GSM shells',
    durability: 'Zig-zag stitched borders engineered for tackle abrasion',
    moq: 'MOQ 10 sets (10 sets; zero-minimum reorders)',
  },
  {
    name: '3D Embroidery & Patches',
    bestFor: 'Team crests, caps, coach polos, fleece hoodies, and tracksuits',
    feel: 'Textured raised thread or woven crest patch',
    durability: 'High-density backing prevents puckering on cotton or poly blends',
    moq: 'MOQ 10 sets (10 sets; zero-minimum reorders)',
  },
  {
    name: 'Screen Printing',
    bestFor: 'Cotton/poly practice tees, event shirts, and simple 1–2 colour prints',
    feel: 'Soft-hand or plastisol surface print',
    durability: 'Cured for athletic wash cycles',
    moq: 'MOQ 10 sets (10 sets; zero-minimum reorders)',
  },
];

const WORKFLOW = [
  { step: '01', title: 'Artwork & Pantone Check', desc: 'Send your crest (AI, PDF, EPS, or PNG) and team colours. Receive a free digital mockup within 12 hours with unlimited revisions and no design or setup fees.' },
  { step: '02', title: 'High-Res Transfer Print', desc: 'Approved panels are printed onto transfer paper using high-density sublimation inks.' },
  { step: '03', title: '400°F Heat Infusion', desc: 'Heat-press rollers convert ink into gas so colour bonds permanently inside the polyester fibers.' },
  { step: '04', title: 'Cut, Sew & Roster QC', desc: 'Laser-cut panels are stitched, checked against your player list, and packed for DDP air dispatch.' },
];

export default function SublimationSportswearPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        url: 'https://www.zarkosportswear.com/sublimation-sportswear',
        name: 'Full-Dye Sublimation Sportswear | ZARKO Sportswear',
        description:
          "Learn how Zarko's 4K full-dye sublimation infuses team colours, crests, and numbers directly into athletic fabrics without cracking or peeling.",
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.zarkosportswear.com/' },
          { '@type': 'ListItem', position: 2, name: 'Sublimation Sportswear', item: 'https://www.zarkosportswear.com/sublimation-sportswear' },
        ],
      },
    ],
  };

  return (
    <main className="bg-white min-h-screen text-black border-b border-black">
      <SeoHead
        title="Full-Dye Sublimation Sportswear | ZARKO Sportswear"
        description="Learn how Zarko's 4K full-dye sublimation infuses team colours, crests, and numbers directly into athletic fabrics without cracking or peeling."
        canonical="https://www.zarkosportswear.com/sublimation-sportswear"
        keywords="sublimated custom uniforms, full dye sublimation, sublimation vs tackle twill, custom sublimated jerseys"
        jsonLd={jsonLd}
      />

      <section className="bg-[#FAFAFA] border-b border-black py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <nav aria-label="Breadcrumb" className="font-sans text-[11px] uppercase tracking-wider text-[#525252] flex items-center gap-2">
              <Link to="/" className="hover:text-black">Home</Link>
              <span>/</span>
              <span className="text-black font-semibold">Sublimation Printing</span>
            </nav>

            <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] text-black">
              4K Full-Dye Sublimation Sportswear Printing
            </h1>

            <p className="text-sm sm:text-base text-[#525252] max-w-2xl leading-relaxed">
              Unlike surface vinyl or plastisol transfers that block airflow and crack over time, full-dye sublimation bonds ink directly into synthetic fibers. Every team logo, gradient, sponsor mark, player name, and number stays breathable and permanent from game one through season playoffs.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/builder"
                className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
              >
                Design in 3D Builder
              </Link>
              <Link
                to="/sportswear-fabrics"
                className="h-11 px-6 bg-white text-black border border-black hover:bg-[#F5F5F5] font-sans text-xs uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
              >
                Compare Fabric GSM
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 border border-black rounded-[6px] overflow-hidden bg-white">
            <img
              src="/images/factory/zarko-spec-moisture-wicking.jpg"
              alt="Close-up of breathable moisture-wicking jersey fabric with fused dye-sublimation print"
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
              Sublimation vs. Tackle Twill vs. Embroidery vs. Screen Print
            </h2>
          </div>

          <div className="border border-black rounded-[6px] overflow-x-auto">
            <table className="w-full text-left text-xs font-sans border-collapse">
              <thead>
                <tr className="bg-black text-white uppercase tracking-wider text-[11px]">
                  <th className="py-3.5 px-4">Decoration Method</th>
                  <th className="py-3.5 px-4">Best Used For</th>
                  <th className="py-3.5 px-4">Garment Feel</th>
                  <th className="py-3.5 px-4">Wash Durability</th>
                  <th className="py-3.5 px-4">Minimums</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5]">
                {METHODS.map((m) => (
                  <tr key={m.name} className="hover:bg-[#FAFAFA]">
                    <th scope="row" className="py-4 px-4 font-bold text-black bg-[#F5F5F5] border-r border-[#E5E5E5]">
                      {m.name}
                    </th>
                    <td className="py-4 px-4 text-black">{m.bestFor}</td>
                    <td className="py-4 px-4 text-[#525252]">{m.feel}</td>
                    <td className="py-4 px-4 text-[#525252]">{m.durability}</td>
                    <td className="py-4 px-4 font-semibold text-black">{m.moq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="border-b border-black pb-4">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-black">
              4-Step In-House Sublimation Workflow
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {WORKFLOW.map((item) => (
              <div key={item.step} className="border border-black rounded-[6px] bg-[#FAFAFA] p-6 space-y-2">
                <span className="font-sans text-sm font-bold text-black block">{item.step}</span>
                <h3 className="font-display text-2xl font-bold uppercase text-black">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-black rounded-[6px] bg-[#FAFAFA] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-black">
              Ready to Preview Your Team Colours?
            </h2>
            <p className="text-xs sm:text-sm text-[#525252]">
              Explore <Link to="/custom-soccer-uniforms" className="underline text-black">custom soccer uniforms</Link>,{' '}
              <Link to="/custom-basketball-uniforms" className="underline text-black">basketball sets</Link>, or{' '}
              <Link to="/custom-football-uniforms" className="underline text-black">football uniforms</Link>, or send your crest for a Free mockup within 12 hours.
            </p>
          </div>
          <Link
            to="/custom"
            className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs font-semibold uppercase tracking-widest inline-flex items-center justify-center rounded-[6px] shrink-0 transition-colors"
          >
            Request Free Mockup
          </Link>
        </div>
      </section>
    </main>
  );
}
