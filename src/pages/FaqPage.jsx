import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';
import { fetchPageBySlug } from '../services/cmsApi';

const FALLBACK_FAQS = [
  { question: 'Is there a minimum order quantity?', answer: 'Minimum order is 10 sets or pieces. Mid-season add-on reorders also have MOQ 10 sets.' },
  { question: 'How do mockups and samples work?', answer: 'Free digital mockups arrive within 12 hours with unlimited revisions and no design or setup fees. You can order one sample at the 10–20 piece price (made in 10 days), and the sample fee is credited in full against your bulk order.' },
  { question: 'What is included in your quoted price and shipping?', answer: 'All prices are all-inclusive: fabric, cut & sew, names/numbers/logos, private labelling, packaging, free express shipping (4–7 days via DHL, FedEx or UPS to 50+ countries), and import duty paid—zero surprise bills on delivery.' },
  { question: 'What are your production lead times and payment terms?', answer: 'Sample production takes 10 days; bulk runs complete in 15–25 days after mockup approval. Payment is 50% deposit and 50% before dispatch (orders under $500 paid in full upfront). Quotes remain valid for 30 days.' },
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

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        mainEntity: faqItems.map((it) => ({
          '@type': 'Question',
          name: it.question,
          acceptedAnswer: { '@type': 'Answer', text: it.answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.zarkosportswear.com/' },
          { '@type': 'ListItem', position: 2, name: 'FAQ', item: 'https://www.zarkosportswear.com/faq' },
        ],
      },
    ],
  };

  return (
    <main className="bg-white min-h-screen text-black py-14 px-4 sm:px-8">
      <SeoHead
        title={cmsPage?.seo?.metaTitle || 'FAQ | MOQ 10, Free 12h Mockup & Duty Paid USA Delivery | Zarko'}
        description={cmsPage?.seo?.metaDescription || 'Answers about MOQ 10 sets or pieces, free digital mockups within 12 hours, sizing charts, and duty paid USA delivery.'}
        canonical="https://www.zarkosportswear.com/faq"
        jsonLd={jsonLd}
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

        <div className="pt-4 flex flex-wrap gap-3 items-center">
          <Link to="/custom" className="inline-flex px-6 py-3 bg-black text-white text-xs font-semibold uppercase tracking-widest rounded-[6px]">
            Start Custom Order (MOQ 10)
          </Link>
          <Link to="/builder" className="inline-flex px-6 py-3 border border-black bg-white text-black text-xs font-semibold uppercase tracking-widest rounded-[6px]">
            3D Uniform Builder
          </Link>
          <Link to="/contact" className="inline-flex px-6 py-3 border border-[#E5E5E5] hover:border-black bg-white text-black text-xs font-semibold uppercase tracking-widest rounded-[6px]">
            Contact Factory Desk
          </Link>
        </div>
      </div>
    </main>
  );
}
