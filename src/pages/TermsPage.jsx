import React, { useEffect } from 'react';
import SeoHead from '../components/ui/SeoHead';

export default function TermsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-white min-h-screen text-black py-14 sm:py-20 border-b border-black">
      <SeoHead
        title="Terms of Service | No MOQ, Shipping & Payment | ZARKO"
        description="Review Zarko Sportswear terms: no minimum order (1+ pc), 24–48h free mockups, 10d sample credited to bulk, 15–25d bulk, free duty-paid express & 50/50 payment."
        canonical="https://www.zarkosportswear.com/terms"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-8">
        <div className="border-b border-black pb-6">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-black">
            Terms of Service
          </h1>
          <p className="font-sans text-xs text-[#525252] mt-2">Zarko Sportswear — All-Inclusive Direct Manufacturing Terms</p>
        </div>

        <section className="space-y-3 text-sm text-[#525252] leading-relaxed">
          <h2 className="font-display text-2xl font-bold uppercase text-black">1. No Minimum Order &amp; Free Digital Mockup</h2>
          <p>
            There is no minimum order quantity—order one piece if that is all you need, and reorders also carry zero minimum. All prices are all-inclusive covering fabric, cut &amp; sew, names, numbers, logos, private labelling, packaging, free express shipping, and import duty. Free digital mockups arrive within 24–48 hours with unlimited revisions until approved, with zero design or setup fees. Quotes remain valid for 30 days.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#525252] leading-relaxed">
          <h2 className="font-display text-2xl font-bold uppercase text-black">2. Samples, Bulk Production &amp; Express Shipping</h2>
          <p>
            One sample is produced at the 1–20 piece price in 10 days and the sample fee is credited in full against your bulk order. Bulk production takes 15–25 days after written mockup approval. Free express shipping applies on every order with no minimum across 50+ countries via DHL, FedEx, or UPS (4–7 days transit), duty paid with zero surprise bills on delivery.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#525252] leading-relaxed">
          <h2 className="font-display text-2xl font-bold uppercase text-black">3. Payment Terms &amp; Quality Remake</h2>
          <p>
            Standard payment terms are 50% deposit and 50% before dispatch; orders under $500 are paid in full upfront. Any garment arriving with stitching defects or printing deviations from your approved digital mockup is remade and express air-shipped at zero cost.
          </p>
        </section>
      </div>
    </main>
  );
}
