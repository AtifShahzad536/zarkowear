import React, { useState } from 'react';

const QC_STAGES = [
  {
    step: '01',
    title: 'Material & GSM Verification',
    desc: 'Fabric GSM density, stretch recovery, collar ribbing, and Pantone ink targets are verified before a single roll enters cutting.',
    image: '/images/factory/zarko-factory-gsm-verification.jpg',
    alt: 'Technical sports mesh rolls, GSM circular sample cutter, digital scale, collar ribbing and Pantone swatch deck in Zarko factory',
  },
  {
    step: '02',
    title: 'Precision Panel Cutting',
    desc: 'Computerized pattern cutting checks chest widths, pad clearances, and grading tolerances across Youth XS through Adult 4XL.',
    image: '/images/factory/zarko-factory-laser-cutting.jpg',
    alt: 'Precision pattern cutting room inside Zarko Sportswear atelier',
  },
  {
    step: '03',
    title: 'Construction & Seam Checks',
    desc: 'Triple-needle bar-tacked stress zones, reinforced neck loops, and sublimation print alignment are inspected garment by garment.',
    image: '/images/factory/zarko-factory-stitching-atelier.jpg',
    alt: 'Tailor inspecting reinforced stitching seams at Zarko Sportswear',
  },
  {
    step: '04',
    title: 'Roster Count & DDP Packing',
    desc: 'Every player name, squad number, individual polybag label, and export carton weight is audited prior to DDP air dispatch.',
    image: '/images/factory/zarko-factory-ddp-cargo.jpg',
    alt: 'Export warehouse staging custom team uniform cartons for USA DDP delivery',
  },
];

export default function QualityControlShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentStage = QC_STAGES[activeIdx];

  return (
    <section
      aria-labelledby="quality-control-heading"
      className="bg-white text-black border-b border-black py-16 sm:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Headline + Interactive Checkpoint Switcher */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <h2
                id="quality-control-heading"
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] text-black"
              >
                Quality checked at every stage of production.
              </h2>
              <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                Select a production stage below to inspect each quality checkpoint prior to final packing and door-to-door air dispatch.
              </p>
            </div>

            <div className="space-y-3" role="tablist" aria-label="Quality control stages">
              {QC_STAGES.map((stage, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIdx(idx)}
                    className={`w-full text-left border-0 border-l-4 p-4 sm:p-5 transition-colors rounded-none rounded-r-[6px] cursor-pointer flex items-start gap-4 ${
                      isSelected
                        ? 'bg-[#FAFAFA] border-black text-black'
                        : 'bg-white border-transparent text-black hover:bg-[#FAFAFA]/70'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 flex items-center justify-center text-xs font-bold shrink-0 rounded-[6px] ${
                        isSelected
                          ? 'bg-black text-white'
                          : 'bg-[#F5F5F5] text-black'
                      }`}
                    >
                      {stage.step}
                    </span>

                    <div className="space-y-1">
                      <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight leading-none text-black">
                        {stage.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Borderless Factory Stage Photograph + Thick Left Accent Caption */}
          <div className="lg:col-span-6 lg:sticky lg:top-32 space-y-5">
            <div className="h-[340px] sm:h-[440px] w-full overflow-hidden rounded-[6px] bg-[#F5F5F5]">
              <img
                key={currentStage.step}
                src={currentStage.image}
                alt={currentStage.alt}
                width={640}
                height={440}
                loading="lazy"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/factory/zarko-factory-stitching-atelier.jpg';
                }}
              />
            </div>

            <div className="border-l-4 border-black pl-5 py-1 space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#525252]">
                Checkpoint {currentStage.step}
              </div>
              <div className="font-display text-2xl sm:text-3xl font-bold uppercase text-black">
                {currentStage.title}
              </div>
              <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
                {currentStage.desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
