import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const HOME_FAQS = [
  {
    q: 'What is the minimum order quantity for USA team uniforms?',
    a: 'Minimum order is 10 sets or pieces per design. Schools, clubs, and leagues can mix Youth (YXS–YXL), Women’s, and Adult (XS–4XL) sizes in the same order.',
  },
  {
    q: 'How quickly will we receive a free uniform mockup?',
    a: 'Our design team sends a free front and back digital mockup within 12 hours with unlimited revisions before cutting or printing starts.',
  },
  {
    q: 'Are USA import duties included in the delivery price?',
    a: 'Yes. Every order ships duty paid directly from our factory in Motra, Sialkot, Punjab 51310, Pakistan to your USA door via express courier.',
  },
  {
    q: 'Which sports uniforms do you manufacture?',
    a: 'We manufacture custom soccer, American football, basketball, rugby (with reinforced shoulders), wrestling singlets, cricket, baseball, fastpitch softball, volleyball, lacrosse, ice hockey, flag football, esports, goalkeeper, field hockey, and gym wear.',
  },
];

export default function HomeFaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="bg-[#FAFAFA] border-t border-black py-14 sm:py-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-black pb-5">
          <div>
            <h2
              id="home-faq-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-black"
            >
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#525252] mt-2 max-w-xl">
              Clear answers on MOQ 10 sets, free mockups within 12 hours, and duty paid USA delivery.
            </p>
          </div>
          <Link
            to="/custom"
            className="text-xs font-semibold uppercase tracking-widest underline underline-offset-4 hover:text-[#525252] shrink-0"
          >
            Start Custom Order &rarr;
          </Link>
        </div>

        <div className="divide-y divide-[#E5E5E5] border-t border-b border-black">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between text-left gap-4 cursor-pointer"
                >
                  <h3 className="font-semibold text-sm sm:text-base text-black">{item.q}</h3>
                  <span className="font-sans text-base text-black">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <p className="mt-2 text-xs sm:text-sm text-[#525252] leading-relaxed max-w-3xl">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
