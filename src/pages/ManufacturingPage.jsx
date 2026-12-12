import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';
import { fetchPageBySlug } from '../services/cmsApi';

const DEFAULT_STAGES = [
  { step: '01', title: 'Mill Knitting & Yarn Testing', body: 'Every batch starts with 160–280 GSM moisture-wicking interlock, air-mesh, or poly-spandex knit checked for pilling resistance and stretch recovery.' },
  { step: '02', title: 'Mimaki Sublimation & Pattern Nesting', body: 'Digital team proofs are matched to Pantone references, printed on Japanese transfer paper, and heat-pressed into the yarn so colors never crack or fade.' },
  { step: '03', title: 'Flatlock, Bar-Tack & Tackle Twill Stitching', body: 'Reinforced 4-needle flatlock seams, zig-zag tackle twill lettering, and satin embroidery give collision jerseys durability across full seasons.' },
  { step: '04', title: 'AQL 2.5 Inspection & DDP Air Dispatch', body: 'Each individual player bag is checked for roster name/number accuracy, packed in double-wall export cartons, and flown DDP directly to your US door.' },
];

export default function ManufacturingPage() {
  const [cmsPage, setCmsPage] = useState(null);
  const [sections, setSections] = useState([]);

  useEffect(() => {
    fetchPageBySlug('manufacturing')
      .then((res) => {
        setCmsPage(res?.data?.page || null);
        setSections(res?.data?.sections || []);
      })
      .catch(() => {});
  }, []);

  const hero = sections.find((s) => s.sectionKey === 'hero') || {};
  const stats = sections.find((s) => s.sectionKey === 'stats_bar')?.items || [
    { label: 'Minimum Order', value: 'No Minimum (1+ Pc)' },
    { label: 'Digital Mockup', value: '24–48 Hours Free' },
    { label: 'Sample / Bulk', value: '10d / 15–25 Days' },
    { label: 'Express Shipping', value: 'Free (4–7d • Duty Paid)' },
  ];

  return (
    <main className="bg-white min-h-screen text-black">
      <SeoHead
        title={cmsPage?.seo?.metaTitle || 'Sportswear Manufacturer in Sialkot | Direct Factory | ZARKO'}
        description={cmsPage?.seo?.metaDescription || 'ZARKO Sportswear is a direct sports garments & sportswear manufacturer in Sialkot producing custom team clothing with no minimum order (1+ pc) & free express shipping.'}
        keywords="sportswear manufacturer in sialkot, sportswear manufacturer sialkot, sports wear sialkot, sports garments sialkot, custom teamwear manufacturer, custom sports clothing manufacturers"
      />
      <section className="bg-black text-white py-16 px-4 sm:px-8 border-b border-black">
        <div className="max-w-[1280px] mx-auto space-y-5">
          <p className="text-xs uppercase tracking-widest text-neutral-400">{hero.badge || 'SIALKOT EXPORT INDUSTRIAL ZONE'}</p>
          <h1 className="text-4xl sm:text-6xl font-bold uppercase tracking-tight max-w-4xl">
            {hero.title || 'DIRECT SPORTSWEAR MANUFACTURER IN SIALKOT'}
          </h1>
          <p className="text-base text-neutral-300 max-w-2xl">
            {hero.subtitle || 'From mill knitting and Mimaki sublimation transfer to flatlock assembly and AQL packing, our sports garments Sialkot facility operates under one roof producing custom team clothing with no minimum order (1+ piece), all-inclusive pricing, and free express duty-paid shipping.'}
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

      <section className="max-w-[1280px] mx-auto py-16 px-4 sm:px-8 space-y-10">
        <h2 className="text-3xl font-bold uppercase">4-Stage Production Workflow</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {DEFAULT_STAGES.map((stage) => (
            <div key={stage.step} className="border-l-4 border-black pl-5 py-2 space-y-2">
              <p className="text-xs font-mono uppercase tracking-widest text-[#525252]">Stage {stage.step}</p>
              <h3 className="text-2xl font-bold uppercase">{stage.title}</h3>
              <p className="text-sm text-[#525252] leading-relaxed">{stage.body}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
