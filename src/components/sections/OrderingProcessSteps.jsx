import React from 'react';
import { Link } from 'react-router-dom';

const PROCESS_STEPS = [
  {
    num: '01',
    title: '1. Send your idea',
    summary: 'Sport, colours, logo and quantity',
    detail:
      'Share your sport, Pantone team colours, rough sketch or existing kit photo, and estimated count (starting at 10 sets). Our art desk cleans vector logos, sets up collar trims, and matches player fonts at zero setup charge.',
    timeline: 'Free digital brief review • Same day',
  },
  {
    num: '02',
    title: '2. Approve the mockup',
    summary: 'Check names, numbers and sizes',
    detail:
      'Within 12 hours you receive front, back, and side digital proofs along with your complete roster breakdown (Youth YXS–YXL and Adult XS–4XL). Nothing is laser-cut until you verify every player name, number contrast, and seam line.',
    timeline: 'Free 12-hour turnaround proof',
  },
  {
    num: '03',
    title: '3. Receive your kit',
    summary: 'We make it and ship it to your door',
    detail:
      'Once approved, your fabrics go straight to 4K dye-sublimation, triple-needle bar-tacked stitching, and four-stage QC in Sialkot. Packed sets ship door-to-door by DHL or FedEx DDP air express with all US customs duties pre-paid.',
    timeline: '10–12 days production + DDP air delivery',
  },
];

export default function OrderingProcessSteps({ onStartOrder }) {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-white text-black border-b border-black py-16 sm:py-24 scroll-mt-28"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Summary + Factory Action Visual */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <h2
                id="how-it-works-heading"
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] text-black"
              >
                HOW IT WORKS
              </h2>
              <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                From your first crest file to team delivery on the sidelines, every stage runs in-house at our Sialkot factory with direct account support and zero distributor markups.
              </p>
            </div>

            <div className="border border-black rounded-[6px] overflow-hidden bg-[#FAFAFA]">
              <img
                src="/images/factory/zarko-factory-laser-cutting.jpg"
                alt="Automated panel cutting at Zarko Sportswear factory"
                loading="lazy"
                width={520}
                height={320}
                className="w-full h-56 sm:h-64 object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {onStartOrder ? (
                <button
                  type="button"
                  onClick={onStartOrder}
                  className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black text-xs font-semibold uppercase tracking-widest transition-colors rounded-[6px] cursor-pointer"
                >
                  Start your order
                </button>
              ) : (
                <Link
                  to="/custom"
                  className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black text-xs font-semibold uppercase tracking-widest inline-flex items-center transition-colors rounded-[6px]"
                >
                  Start your order
                </Link>
              )}
              <a
                href="https://wa.me/923039200750"
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-6 bg-white text-black border border-black hover:bg-[#F5F5F5] text-xs font-semibold uppercase tracking-widest inline-flex items-center transition-colors rounded-[6px]"
              >
                WhatsApp Factory Desk
              </a>
            </div>
          </div>

          {/* Right Detailed Horizontal Ledger Steps (Non-Card Architecture) */}
          <div className="lg:col-span-7 border-t border-black divide-y divide-[#E5E5E5]">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="py-7 sm:py-8 first:pt-6 last:border-b last:border-black grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start"
              >
                <div className="sm:col-span-2">
                  <span className="font-display text-5xl sm:text-6xl font-extrabold leading-none text-black">
                    {step.num}
                  </span>
                </div>

                <div className="sm:col-span-10 space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-black">
                      {step.title}
                    </h3>
                    <span className="text-xs font-semibold text-black border-b border-black pb-0.5">
                      {step.timeline}
                    </span>
                  </div>

                  <div className="text-sm font-semibold text-black">
                    {step.summary}
                  </div>

                  <p className="text-sm text-[#525252] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
