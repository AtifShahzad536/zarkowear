import React, { useEffect } from 'react';
import SeoHead from '../components/ui/SeoHead';

export default function TermsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-white min-h-screen text-black py-14 sm:py-20 border-b border-black">
      <SeoHead
        title="Terms of Service | ZARKO Sportswear"
        description="Review Zarko Sportswear order terms covering 10-set minimums, digital proof approval, production timelines, DDP delivery, and remake policies."
        canonical="https://www.zarkosportswear.com/terms"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-8">
        <div className="border-b border-black pb-6">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-black">
            Terms of Service
          </h1>
          <p className="font-sans text-xs text-[#525252] mt-2">Zarko Sportswear — Direct OEM Exporter</p>
        </div>

        <section className="space-y-3 text-sm text-[#525252] leading-relaxed">
          <h2 className="font-display text-2xl font-bold uppercase text-black">1. Custom Orders &amp; MOQ</h2>
          <p>
            Standard minimum order quantity is 10 sets per design. Manufacturing begins only after written sign-off on your digital 12-hour mockup, names, numbers, and roster sizes.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#525252] leading-relaxed">
          <h2 className="font-display text-2xl font-bold uppercase text-black">2. Production &amp; DDP Delivery</h2>
          <p>
            Production completes in 10–12 business days after mockup approval. Door-to-door air express delivery operates on Delivered Duty Paid (DDP) terms so US customers receive zero import duty bills upon arrival.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#525252] leading-relaxed">
          <h2 className="font-display text-2xl font-bold uppercase text-black">3. Remake Guarantee</h2>
          <p>
            Any garment arriving with stitching defects or printing deviations from your approved digital mockup is remade and air-shipped immediately at zero cost.
          </p>
        </section>
      </div>
    </main>
  );
}
