import React from 'react';
import { Link } from 'react-router-dom';

export default function FabricSpecTable() {
  return (
    <section
      id="built-for-contact"
      aria-labelledby="built-for-contact-heading"
      className="bg-[#FAFAFA] border-b border-black py-16 sm:py-24 scroll-mt-24"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-6">
        <h2
          id="built-for-contact-heading"
          className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] text-black"
        >
          BUILT FOR CONTACT
        </h2>

        <p className="text-sm sm:text-base text-[#525252] font-normal leading-relaxed max-w-3xl mx-auto">
          We cut and sew team uniforms in Sialkot from 160 GSM moisture-wicking polyester knit alongside 280–320 GSM rugby collision shells. Every uniform in an order is dyed from the same batch so colours match side by side. Using full dye-sublimation, your team colours, crest, player names, and numbers soak directly into the fibers. Nothing peels or cracks after wash day. Stitched tackle twill lettering, embroidery, and screen printing are also run in-house whenever a roster wants raised crests. Send your brief and receive a free digital mockup within 24–48 hours with unlimited revisions and no design or setup fees. Nothing enters production until you approve the proof.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/sportswear-fabrics"
            className="h-10 px-5 bg-white text-black border border-black hover:bg-black hover:text-white font-sans text-[11px] font-semibold uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
          >
            Compare Fabric GSM Specs
          </Link>
          <Link
            to="/sublimation-sportswear"
            className="h-10 px-5 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-[11px] font-semibold uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
          >
            Sublimation Printing Process
          </Link>
        </div>
      </div>
    </section>
  );
}
