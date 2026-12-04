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
        title={cmsPage?.seo?.metaTitle || 'DDP Air Shipping & US Delivery | ZARKO Sportswear'}
        description={cmsPage?.seo?.metaDescription || 'Door-to-door Delivered Duty Paid (DDP) air express from Sialkot to US schools and clubs.'}
      />
      <div className="max-w-[1000px] mx-auto space-y-10">
        <div className="border-b border-black pb-6 space-y-3">
          <p className="text-xs uppercase tracking-widest text-[#525252]">{hero.badge || 'DELIVERED DUTY PAID (DDP)'}</p>
          <h1 className="text-4xl sm:text-5xl font-bold uppercase">
            {hero.title || 'STRAIGHT TO YOUR LOCKER ROOM WITH DUTIES PAID'}
          </h1>
          <p className="text-base text-[#525252] max-w-2xl">
            {hero.subtitle || 'Every ZARKO uniform shipment travels air express with customs brokerage, duties, and last-mile delivery included upfront.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border-l-4 border-black pl-4 space-y-1.5">
            <h2 className="text-xl font-bold uppercase">Sample Orders</h2>
            <p className="text-sm text-[#525252]">5–7 working days production + 3–4 day DHL/FedEx Air Express.</p>
          </div>
          <div className="border-l-4 border-black pl-4 space-y-1.5">
            <h2 className="text-xl font-bold uppercase">Team Production</h2>
            <p className="text-sm text-[#525252]">14–21 days factory manufacture followed by 4–6 day tracked air freight.</p>
          </div>
          <div className="border-l-4 border-black pl-4 space-y-1.5">
            <h2 className="text-xl font-bold uppercase">Zero Customs Surprises</h2>
            <p className="text-sm text-[#525252]">US import tariffs and brokerage are paid by ZARKO before courier dispatch.</p>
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
