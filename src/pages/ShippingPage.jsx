import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';
import { fetchPageBySlug } from '../services/cmsApi';

export default function ShippingPage() {
  const [cmsPage, setCmsPage] = useState(null);
  const [sections, setSections] = useState([]);

  useEffect(() => {
    fetchPageBySlug('shipping')
      .then((res) => {
        setCmsPage(res?.data?.page || null);
        setSections(res?.data?.sections || []);
      })
      .catch(() => {});
  }, []);

  const hero = sections.find((s) => s.sectionKey === 'hero') || {};

  return (
    <main className="bg-white min-h-screen text-black py-14 px-4 sm:px-8">
      <SeoHead
        title={cmsPage?.seo?.metaTitle || 'Free Express Shipping, Sample & Payment Terms | ZARKO'}
        description={cmsPage?.seo?.metaDescription || 'Free express duty-paid shipping in 4–7 days via DHL, FedEx or UPS to 50+ countries. MOQ 10 sets or pieces, 10-day sample, 15–25 days bulk & 50/50 payment.'}
      />
      <div className="max-w-[1000px] mx-auto space-y-10">
        <div className="border-b border-black pb-6 space-y-3">
          <p className="text-xs uppercase tracking-widest text-[#525252]">{hero.badge || 'FREE EXPRESS SHIPPING • DUTY PAID'}</p>
          <h1 className="text-4xl sm:text-5xl font-bold uppercase">
            {hero.title || 'FREE EXPRESS DUTY-PAID DELIVERY ON EVERY ORDER'}
          </h1>
          <p className="text-base text-[#525252] max-w-2xl">
            {hero.subtitle || 'Free express shipping on every order with MOQ 10 sets via DHL, FedEx, or UPS across 50+ countries. Duty is paid upfront—zero surprise bill on delivery.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border-l-4 border-black pl-4 space-y-1.5">
            <h2 className="text-xl font-bold uppercase">Sample Orders (10 Days)</h2>
            <p className="text-sm text-[#525252]">Order 1 sample at the 1–20 piece price. Produced in 10 days and credited in full against your bulk order. Free digital mockup within 12 hours with unlimited revisions and no design or setup fees.</p>
          </div>
          <div className="border-l-4 border-black pl-4 space-y-1.5">
            <h2 className="text-xl font-bold uppercase">Bulk Production (15–25 Days)</h2>
            <p className="text-sm text-[#525252]">Bulk orders complete in 15–25 days after mockup approval, followed by 4–7 day tracked express air transit via DHL, FedEx, or UPS to 50+ countries.</p>
          </div>
          <div className="border-l-4 border-black pl-4 space-y-1.5">
            <h2 className="text-xl font-bold uppercase">Payment &amp; Zero Surprise Bills</h2>
            <p className="text-sm text-[#525252]">50% deposit and 50% before dispatch (orders under $500 paid in full upfront). Quotes valid 30 days. Import duties paid before courier dispatch—no surprise bill on delivery.</p>
          </div>
        </div>

        <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-[6px] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold uppercase">Need Rush Tournament Delivery?</h3>
            <p className="text-sm text-[#525252]">Share your kick-off date and roster count for priority factory slot confirmation.</p>
          </div>
          <Link to="/contact" className="px-6 py-3 bg-black text-white text-xs font-semibold uppercase tracking-widest rounded-[6px] shrink-0">
            Request Landed Quote
          </Link>
        </div>
      </div>
    </main>
  );
}
