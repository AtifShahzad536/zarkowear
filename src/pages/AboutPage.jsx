import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';

const TIMELINE = [
  { step: '01', title: 'Sialkot Cut & Sew Roots', desc: 'Built in Sialkot, Pakistan to manufacture custom match uniforms and teamwear directly for clubs and schools.' },
  { step: '02', title: 'In-House Sublimation', desc: 'Integrated 4K dye-sublimation printers, pattern cutting, tackle twill, and embroidery under one roof.' },
  { step: '03', title: 'Free Express Duty-Paid Delivery', desc: 'Free express shipping on every order (4–7 days via DHL, FedEx, or UPS across 50+ countries) with import duty paid.' },
  { step: '04', title: 'minimum order 10 sets or pieces', desc: 'Order one piece if that is all you need—zero minimum on initial kits and zero minimum on replacement reorders.' },
];

const CAPABILITIES = [
  { title: 'All-Inclusive Pricing', desc: 'Fabric, cut & sew, names/numbers/logos, private labelling, packaging, shipping & import duty all included.' },
  { title: '10-Day Sample Credit', desc: 'Order 1 sample at the 1–20 piece price in 10 days; full sample fee credited against your bulk order (15–25 days).' },
  { title: 'free mockup within 12 hours Proofs', desc: 'Free digital mockups within 12 hours with unlimited revisions until approved and zero design or setup fees.' },
  { title: 'Flexible Payment Terms', desc: '50% deposit, 50% before dispatch (orders under $500 paid in full upfront). Quoted pricing valid 30 days.' },
];

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-white min-h-screen text-black border-b border-black">
      <SeoHead
        title="About Zarko Sportswear — Sialkot Teamwear Factory"
        description="Learn how Zarko Sportswear manufactures custom team uniforms in Sialkot with in-house sublimation, seam QC, and direct shipping to USA clubs."
        canonical="https://www.zarkosportswear.com/about"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          url: 'https://www.zarkosportswear.com/about',
          name: 'About Zarko Sportswear — Sialkot Teamwear Factory',
          mainEntity: { '@id': 'https://www.zarkosportswear.com/#organization' },
        }}
      />

      <section className="border-b border-black bg-[#FAFAFA] py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight text-black leading-[0.95]">
              About Zarko Sportswear — Made in Sialkot
            </h1>
            <p className="text-sm sm:text-base text-[#525252] max-w-2xl leading-relaxed">
              Zarko Sportswear manufactures custom uniforms in Sialkot directly for schools, athletic clubs, and sports brands across the USA, UK, Canada, and Australia. Ordering direct from our factory removes distributor markups and surprise customs brokerage fees.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/custom"
                className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
              >
                Start Custom Order
              </Link>
              <Link
                to="/sportswear-fabrics"
                className="h-11 px-6 bg-white text-black border border-black hover:bg-[#F5F5F5] font-sans text-xs uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
              >
                Explore Fabrics
              </Link>
              <Link
                to="/contact"
                className="h-11 px-6 bg-white text-black border border-black hover:bg-[#F5F5F5] font-sans text-xs uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
              >
                Contact Factory Desk
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 border border-black rounded-[6px] overflow-hidden bg-white">
            <img
              src="/images/factory/zarko-factory-stitching-atelier.jpg"
              alt="Tailors stitching custom team uniform seams inside Zarko Sportswear Sialkot factory"
              width={640}
              height={420}
              className="w-full h-72 sm:h-80 object-cover"
            />
            <div className="border-t border-black px-4 py-3 font-sans text-[11px] uppercase flex justify-between">
              <span>Cut &amp; Sew Atelier</span>
              <span className="text-[#525252]">Sialkot, Pakistan</span>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-20 space-y-12">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-black pb-4 border-b border-black">
            Core Factory Standards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-black rounded-[6px] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-black">
            {CAPABILITIES.map((cap) => (
              <div key={cap.title} className="p-6 bg-white space-y-2">
                <h3 className="font-display text-xl font-bold uppercase text-black">{cap.title}</h3>
                <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-black pb-4 border-b border-black">
            How Our Sialkot Factory Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 border border-black rounded-[6px] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-black">
            {TIMELINE.map((t) => (
              <div key={t.step} className="p-6 bg-[#FAFAFA] space-y-2">
                <span className="font-sans text-lg font-bold text-black block">{t.step}</span>
                <h3 className="font-display text-xl font-bold uppercase text-black">{t.title}</h3>
                <p className="text-xs text-[#525252] leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
