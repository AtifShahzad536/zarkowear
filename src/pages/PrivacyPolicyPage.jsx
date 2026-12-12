import React, { useEffect } from 'react';
import SeoHead from '../components/ui/SeoHead';

export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-white min-h-screen text-black py-14 sm:py-20 border-b border-black">
      <SeoHead
        title="Privacy Policy | ZARKO Sportswear"
        description="Read how Zarko Sportswear collects, secures, and handles team artwork, player rosters, and customer contact information on quote orders."
        canonical="https://www.zarkosportswear.com/privacy-policy"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-8">
        <div className="border-b border-black pb-6">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-black">
            Privacy Policy
          </h1>
          <p className="font-sans text-xs text-[#525252] mt-2">Zarko Sportswear — Sialkot, Pakistan</p>
        </div>

        <section className="space-y-3 text-sm text-[#525252] leading-relaxed">
          <h2 className="font-display text-2xl font-bold uppercase text-black">1. Information We Collect</h2>
          <p>
            We collect information you voluntarily submit through our quote forms, 3D kit builder, or WhatsApp desk: team names, email addresses, shipping destinations, uploaded crests, and roster sizing sheets.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#525252] leading-relaxed">
          <h2 className="font-display text-2xl font-bold uppercase text-black">2. Use &amp; Confidentiality</h2>
          <p>
            Artwork and roster files are used solely to produce your free digital mockups (within 24–48 hours), manufacture uniforms, and arrange free express duty-paid courier delivery (DHL, FedEx, or UPS) to your address. We never sell client contact lists or designs.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#525252] leading-relaxed">
          <h2 className="font-display text-2xl font-bold uppercase text-black">3. Contact</h2>
          <p className="font-sans text-xs text-black">
            Email: zarkosportswear@gmail.com | WhatsApp: +92 303 9200750
          </p>
        </section>
      </div>
    </main>
  );
}
