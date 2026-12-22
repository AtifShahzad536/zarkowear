import React from 'react';
import { Link } from 'react-router-dom';

const PROCESS_STEPS = [
  {
    num: '01',
    title: '1. Send your idea',
    summary: 'Sport, colours, logo and quantity',
    detail:
      'Share your sport, Pantone team colours, rough sketch or existing kit photo, and quantity (MOQ 10 sets—order even 10 sets if that is all you need). Our art desk cleans logos and digitises crests at zero design or setup fees.',
    timeline: 'MOQ 10 sets or pieces • Free brief review',
  },
  {
    num: '02',
    title: '2. Approve the mockup',
    summary: 'Check names, numbers and sizes',
    detail:
      'Within 12 hours you receive digital proofs with unlimited revisions until approved, along with your roster sizes (Youth YXS–YXL and Adult XS–4XL). Need a test unit first? One sample takes 10 days at the 10–20 tier price and is credited in full against your bulk order.',
    timeline: 'free mockup within 12 hours • Unlimited edits',
  },
  {
    num: '03',
    title: '3. Receive your kit',
    summary: 'We make it and ship free express',
    detail:
      'Once approved and deposited (50% deposit, 50% before dispatch; under $500 upfront), bulk production completes in 15–25 days. Every order ships free express (4–7 days via DHL, FedEx, or UPS across 50+ countries) with import duty paid and zero surprise bills.',
    timeline: '15–25 days bulk + 4–7 days free express',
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
                How Ordering Works
              </h2>
              <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                From your first crest file to delivery across 50+ countries, all-inclusive pricing covers fabric, cut &amp; sew, names/numbers/logos, private labelling, packaging, free express shipping, and import duty.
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
