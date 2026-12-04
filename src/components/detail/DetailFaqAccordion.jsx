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
      a: 'Factory minimum is 15 pieces per custom design layout, with full mixing across youth and adult sizes.',
    },
    {
      q: 'How fast is manufacturing and DDP air shipping?',
      a: 'Digital mockups arrive within 12 hours, production finishes in 10–12 business days, and DDP air transit takes 4–6 days.',
    },
    {
      q: 'Can we reorder single replacement pieces later in the season?',
      a: 'Yes. Team artwork and Pantone colour profiles stay archived so fill-in replacements match your original batch.',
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
