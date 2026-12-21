import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';

const TIMELINE = [
  { step: '01', title: 'Pattern Cutting & Prep', desc: 'CAD patterns graded for Youth (YXS–YXL), Women’s, and Adult (XS–4XL) cuts at our facility in Motra, Sialkot, Punjab 51310, Pakistan.' },
  { step: '02', title: '4K Dye Sublimation', desc: 'In-house sublimation printing fuses team colors, crests, player names, and numbers directly into moisture-wicking athletic fabric.' },
  { step: '03', title: 'Cut, Stitch & QC', desc: 'Dedicated flatlock, double-needle, and bar-tack stitching lines followed by seam, print, and size inspection before packing.' },
  { step: '04', title: 'Duty Paid USA Delivery', desc: 'Orders packed individually by size and number and shipped via express air courier directly to USA schools, clubs, and teams with duties paid.' },
];

const CAPABILITIES = [
  { title: 'MOQ 10 Sets or Pieces', desc: 'Minimum order is 10 sets or pieces per design. Mix Youth, Women’s, and Adult sizes freely in a single order.' },
  { title: 'Free Mockup Within 12 Hours', desc: 'Send your colors, logo, or rough sketch and receive a front/back digital proof within 12 hours with unlimited revisions.' },
  { title: 'Factory Direct Pricing', desc: 'Ordering straight from Motra, Sialkot eliminates middleman broker markups and keeps uniform budgets transparent.' },
  { title: 'Duty Paid USA Delivery', desc: 'Door-to-door express delivery across the USA with customs duties pre-paid—no surprise import invoices.' },
];

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-white min-h-screen text-black border-b border-black">
      <SeoHead
        title="About Zarko Sportswear — Sialkot Teamwear Factory"
        description="Learn how Zarko Sportswear manufactures custom team uniforms in Motra, Sialkot, Punjab 51310, Pakistan with MOQ 10 sets, free mockup in 12 hours, and duty paid USA delivery."
        canonical="https://www.zarkosportswear.com/about"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'AboutPage',
              url: 'https://www.zarkosportswear.com/about',
              name: 'About Zarko Sportswear — Sialkot Teamwear Factory',
              mainEntity: { '@id': 'https://www.zarkosportswear.com/#organization' },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.zarkosportswear.com/' },
                { '@type': 'ListItem', position: 2, name: 'About Us', item: 'https://www.zarkosportswear.com/about' },
              ],
            },
          ],
        }}
      />

      <section className="border-b border-black bg-[#FAFAFA] py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight text-black leading-[0.95]">
              About Zarko Sportswear — Made in Sialkot
            </h1>
            <p className="text-sm sm:text-base text-[#525252] max-w-2xl leading-relaxed">
              Zarko Sportswear is a sportswear manufacturer located in <strong>Motra, Sialkot, Punjab 51310, Pakistan</strong>. We build custom team uniforms, jerseys, singlets, and training wear directly for USA schools, athletic clubs, and brands—with a 10-set minimum order, free digital mockups within 12 hours, and duty paid USA delivery.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/custom"
                className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
              >
                Start Custom Order
              </Link>
              <Link
                to="/manufacturing"
                className="h-11 px-6 bg-white text-black border border-black hover:bg-[#F5F5F5] font-sans text-xs uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
              >
                Manufacturing Process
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
              alt="Custom team uniform stitching line inside Zarko Sportswear factory in Motra, Sialkot, Pakistan"
              width={640}
              height={420}
              className="w-full h-72 sm:h-80 object-cover"
            />
            <div className="border-t border-black px-4 py-3 font-sans text-[11px] uppercase flex justify-between gap-2">
              <span>Cut &amp; Sew Floor</span>
              <span className="text-[#525252]">Motra, Sialkot 51310, PK</span>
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

        <div className="border border-black bg-[#FAFAFA] p-6 sm:p-8 rounded-[6px] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold uppercase text-black">Direct Factory Contact</h2>
            <p className="text-xs sm:text-sm text-[#525252]">
              Motra, Sialkot, Punjab 51310, Pakistan · WhatsApp +92 303 9200750 · zarkosportswear@gmail.com
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/builder" className="h-10 px-5 bg-white text-black border border-black hover:bg-black hover:text-white text-xs font-semibold uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors">
              3D Builder
            </Link>
            <Link to="/custom" className="h-10 px-5 bg-black text-white border border-black hover:bg-white hover:text-black text-xs font-semibold uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors">
              Get Free Mockup
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
