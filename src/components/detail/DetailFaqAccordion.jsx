import React, { useState } from 'react';

const SPORT_NOTES = {
  football: 'Graded over varsity and youth shoulder pads with optional tackle twill or sublimated numbers.',
  soccer: 'Produced from 150–160 GSM breathable interlock with matching goalkeeper options in the same dye batch.',
  basketball: 'Available in single-layer court mesh or dual-layer reversible scrimmage cuts meeting NFHS Rule 3-4.',
  rugby: 'Cut from 280–320 GSM poly-elastane collision fabric with bar-tacked seams and reinforced neck loops.',
  wrestling: 'Constructed in 280 GSM 4-way stretch lycra with flatlock seams and non-slip silicone leg grippers.',
  baseball: 'Available in full-button, two-button, and crew cuts with braided piping and tackle twill or sublimation.',
  softball: 'Offered in fastpitch racerback, two-button, and reinforced double-knee sliding pant layouts.',
};

export default function DetailFaqAccordion({ productName = 'Custom Team Uniform', sportSlug = '' }) {
  const [openIdx, setOpenIdx] = useState(0);
  const sportNote =
    SPORT_NOTES[(sportSlug || '').toLowerCase()] ||
    'Engineered with sport-specific GSM weights, bar-tacked stress seams, and 4K dye sublimation.';

  const faqs = [
    {
      q: `How is ${productName} constructed for match play?`,
      a: sportNote,
    },
    {
      q: `What is the minimum order quantity (MOQ) for ${productName}?`,
      a: 'MOQ 10 sets or pieces—order even 10 sets or pieces if needed. Reorders also carry zero minimum with full Youth and Adult size mixing.',
    },
    {
      q: 'How do samples, digital mockups, and production timelines work?',
      a: 'Free digital mockups arrive within 12 hours with unlimited revisions and no design/setup fees. Samples (at the 1–20 piece rate) finish in 10 days and are credited in full against your bulk order (15–25 days).',
    },
    {
      q: 'What are your shipping and payment terms?',
      a: 'Free express shipping via DHL, FedEx, or UPS (4–7 days across 50+ countries) with import duty paid—zero surprise bill on delivery. Payment is 50% deposit, 50% before dispatch (orders under $500 paid in full upfront).',
    },
  ];

  return (
    <section className="py-10 border-t border-[#E5E5E5] space-y-5">
      <div className="border-b border-black pb-4">
        <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-black">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="divide-y divide-[#E5E5E5]">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={faq.q} className="py-4">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full flex items-center justify-between text-left gap-4 cursor-pointer"
              >
                <span className="text-sm font-semibold text-black">{faq.q}</span>
                <span className="font-sans text-sm text-black">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && (
                <p className="mt-2 text-xs sm:text-sm text-[#525252] leading-relaxed">{faq.a}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
