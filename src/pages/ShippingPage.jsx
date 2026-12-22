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

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        url: 'https://www.zarkosportswear.com/shipping',
        name: 'Duty Paid USA Express Shipping | Zarko Sportswear',
        description: 'Duty paid express air delivery from Motra, Sialkot, Punjab 51310, Pakistan to USA schools, clubs, and teams. MOQ 10 sets and free mockup within 12 hours.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.zarkosportswear.com/' },
          { '@type': 'ListItem', position: 2, name: 'Shipping', item: 'https://www.zarkosportswear.com/shipping' },
        ],
      },
    ],
  };

  return (
    <main className="bg-white min-h-screen text-black py-14 px-4 sm:px-8">
      <SeoHead
        title={cmsPage?.seo?.metaTitle || 'Duty Paid USA Shipping & Delivery | MOQ 10 | Zarko Sportswear'}
        description={cmsPage?.seo?.metaDescription || 'Free express duty-paid shipping from Sialkot to USA teams. MOQ 10 sets or pieces, free mockup within 12 hours, 15–25 days bulk & tracked air delivery.'}
        canonical="https://www.zarkosportswear.com/shipping"
        jsonLd={jsonLd}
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
            <p className="text-sm text-[#525252]">Minimum order 10 sets or pieces at the 10–20 tier rate. Produced in 10 days and credited in full against your bulk order. Free digital mockup within 12 hours with unlimited revisions and no design or setup fees.</p>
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
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link to="/custom" className="px-6 py-3 bg-black text-white text-xs font-semibold uppercase tracking-widest rounded-[6px]">
              Start Custom Order
            </Link>
            <Link to="/builder" className="px-6 py-3 border border-black bg-white text-black text-xs font-semibold uppercase tracking-widest rounded-[6px]">
              3D Builder
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
