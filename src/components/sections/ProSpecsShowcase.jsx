import React from 'react';

const SPEC_IMAGES = [
  {
    src: '/images/factory/zarko-spec-moisture-wicking.jpg',
    alt: 'Breathable moisture-wicking polyester air-mesh knit with fused dye-sublimation print',
    caption: '160 GSM Breathable Moisture-Wicking Knit',
  },
  {
    src: '/images/factory/zarko-spec-flatlock-seam.jpg',
    alt: 'Triple-needle flatlock underarm and shoulder stress seam construction on athletic jersey',
    caption: 'Reinforced Flatlock & Bar-Tack Stress Seams',
  },
  {
    src: '/images/factory/zarko-spec-sizing-tape.jpg',
    alt: 'Match jersey chest measurement verification on natural sports turf',
    caption: 'Calibrated XS–4XL & Custom Team Patterning',
  },
];

const SPEC_CARDS = [
  {
    tag: 'SPORT-SPECIFIC FABRICS',
    title: 'The Right Weight for the Right Game',
    body: 'Match soccer and basketball kits run 160 GSM moisture-wicking polyester knit matched from the same dye batch. Football cowls and softball pants jump to 220–260 GSM double knit, while wrestling singlets use 92/8 poly-spandex stretch. We match the textile weight directly to the sport.',
    highlighted: false,
    chips: [
      { label: 'Air-Mesh Polyester', dark: false },
      { label: 'Performance Polyester', dark: false },
      { label: 'Poly-Spandex 92/8', dark: false },
    ],
  },
  {
    tag: '4-METHOD DECORATION',
    title: 'Sublimation, Twill, Embroidery, Screen',
    body: 'Sublimation bonds team colours, crests, names, and numbers straight into the yarn so graphics never crack or peel. Sublimated artwork carries zero setup charge. Add stitched tackle twill lettering, embroidery, or screen printing where a roster wants raised lettering.',
    highlighted: true,
    chips: [
      { label: 'Sublimation', dark: true },
      { label: 'Tackle Twill', dark: true },
      { label: 'Embroidery', dark: true },
    ],
  },
  {
    tag: 'FULL-RANGE SIZING',
    title: "Men's, Women's, Youth. XS to 4XL.",
    body: "Adult cuts run XS through 4XL alongside Women's athletic silhouettes and Youth YXS through YXL. Free digital mockups arrive within 12 hours with unlimited edits, and cutting starts only after written approval. Custom player measurements carry no extra grading fee.",
    highlighted: false,
    chips: [
      { label: "Men's Cut", dark: false },
      { label: "Women's Cut", dark: false },
      { label: 'Youth YXS to YXL', dark: false },
    ],
  },
];

export default function ProSpecsShowcase() {
  return (
    <section
      id="pro-specs"
      aria-labelledby="pro-specs-heading"
      className="bg-white text-black border-b border-black py-16 sm:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-12">
        {/* Centered Bold Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2
            id="pro-specs-heading"
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] text-black"
          >
            BUILT ON THE SAME SPECS PRO PROGRAMS DEMAND
          </h2>
          <p className="text-sm sm:text-base text-[#525252] max-w-2xl mx-auto leading-relaxed">
            Game-day jerseys need to breathe. Collision shells need to hold through four quarters, so every uniform uses sport-specific GSM weights, bonded thread seams, and matched ink lots.
          </p>
        </div>

        {/* 3-Column Borderless Macro Photo Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SPEC_IMAGES.map((item) => (
            <div key={item.src} className="space-y-2.5">
              <div className="aspect-[16/11] rounded-[6px] overflow-hidden bg-[#F5F5F5]">
                <img
                  src={item.src}
                  alt={item.alt}
                  width={480}
                  height={330}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#525252] text-center">
                {item.caption}
              </div>
            </div>
          ))}
        </div>

        {/* 3-Column Fabrication, Decoration & Sizing Blocks (Left-Accent Borders Only) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {SPEC_CARDS.map((card) => (
            <article
              key={card.tag}
              className={`border-0 border-l-4 border-black rounded-none rounded-r-[6px] pl-6 pr-4 py-6 flex flex-col justify-between text-left ${
                card.highlighted ? 'bg-[#F5F5F5]' : 'bg-[#FAFAFA]'
              }`}
            >
              <div className="space-y-4 flex flex-col items-start">
                <span className="inline-block bg-black text-white px-4 py-1.5 rounded-[6px] text-[11px] font-bold uppercase tracking-widest">
                  {card.tag}
                </span>

                <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight leading-tight text-black">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
                  {card.body}
                </p>
              </div>

              <div className="pt-6 flex flex-wrap items-center justify-start gap-2">
                {card.chips.map((chip) => (
                  <span
                    key={chip.label}
                    className={`px-3 py-1.5 rounded-[6px] text-xs font-semibold border ${
                      chip.dark
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-black border-[#E5E5E5]'
                    }`}
                  >
                    {chip.label}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
