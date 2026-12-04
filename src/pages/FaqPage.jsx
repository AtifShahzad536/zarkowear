import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';
import { fetchPageBySlug } from '../services/cmsApi';

const FALLBACK_FAQS = [
  { question: 'What is your minimum order quantity?', answer: 'First-time team runs start at 15 units. Mid-season add-on reorders carry no minimum and match your original Pantone batch.' },
  { question: 'How fast do I get a digital mockup?', answer: 'Within 12 hours of submitting your team logo, colors, or rough sketch — completely free with unlimited edits.' },
  { question: 'Are US import duties included in the quote?', answer: 'Yes. All US deliveries run Delivered Duty Paid (DDP) via DHL Express or FedEx Priority directly to your door.' },
  { question: 'What sizing options do you support?', answer: "Youth YXS–YXL, Adult XS–4XL, and Women's athletic cuts across all 12+ sports." },
];

export default function FaqPage() {
  const [cmsPage, setCmsPage] = useState(null);
  const [sections, setSections] = useState([]);
  const [openIdx, setOpenIdx] = useState(0);

  useEffect(() => {
    fetchPageBySlug('faq')
      .then((res) => {
        setCmsPage(res?.data?.page || null);
        setSections(res?.data?.sections || []);
      })
      .catch(() => {});
  }, []);

  const hero = sections.find((s) => s.sectionKey === 'hero') || {};
  const faqItems = sections.find((s) => s.sectionType === 'faq_accordion')?.items || FALLBACK_FAQS;

  return (
    <main className="bg-white min-h-screen text-black py-14 px-4 sm:px-8">
      <SeoHead
        title={cmsPage?.seo?.metaTitle || 'FAQ | Custom Sportswear MOQ, Sizing & DDP Shipping | ZARKO'}
        description={cmsPage?.seo?.metaDescription || 'Answers about minimums, sizing charts, Pantone dye lots, and DDP air shipping.'}
      />
      <div className="max-w-[920px] mx-auto space-y-8">
        <div className="border-b border-black pb-6 space-y-2">
          <p className="text-xs uppercase tracking-widest text-[#525252]">{hero.badge || 'PROCUREMENT FAQ'}</p>
          <h1 className="text-4xl sm:text-5xl font-bold uppercase">{hero.title || 'FREQUENTLY ASKED QUESTIONS'}</h1>
          <p className="text-sm text-[#525252]">{hero.subtitle || 'Clear factory answers for athletic directors, coaches, and store buyers.'}</p>
        </div>

        <div className="divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
          {faqItems.map((item, idx) => (
            <div key={idx} className="py-4">
              <button
                type="button"
                onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
                className="w-full text-left flex items-center justify-between gap-4 font-bold text-lg uppercase"
              >
                <span>{item.question}</span>
                <span className="text-xl font-mono">{openIdx === idx ? '−' : '+'}</span>
              </button>
              {openIdx === idx && <p className="mt-2 text-sm text-[#525252] leading-relaxed">{item.answer}</p>}
            </div>
          ))}
        </div>

        <div className="pt-4">
          <Link to="/contact" className="inline-flex px-6 py-3 bg-black text-white text-xs font-semibold uppercase tracking-widest rounded-[6px]">
            Still Have Questions? Message Factory Desk
          </Link>
        </div>
      </div>
    </main>
  );
}
