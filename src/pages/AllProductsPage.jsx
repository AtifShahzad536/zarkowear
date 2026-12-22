import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';
import ResponsiveMedia from '../components/ui/ResponsiveMedia';
import { fetchPublicProducts } from '../services/cmsApi';
import { useSiteConfig } from '../context/SiteConfigContext';
import { getProductUrl } from '../utils/seo-urls';
import { getExactProductPricing } from '../utils/catalogPricing';

const UNIFORM_SPECS = [
  { label: 'Performance Fabrics', val: '150–320 GSM Moisture-Wicking Interlock, Air Mesh & 4-Way Stretch Lycra' },
  { label: 'Printing & Decoration', val: 'All-Inclusive Names, Numbers, Logos & Private Labelling (Zero Design/Setup Fees)' },
  { label: 'Turnaround Time', val: 'free mockup within 12 hours (Unlimited Revisions) • 10d Sample • 15–25d Bulk' },
  { label: 'Minimum Order & Sizing', val: 'MOQ 10 sets (Order 10 sets, Reorders 0 Min) • Youth YXS–YXL & Adult XS–4XL' },
  { label: 'Express Shipping & Terms', val: 'Free Express Shipping 4–7 Days (DHL/FedEx/UPS, 50+ Countries, Duty Paid) • 50/50 Pay (<$500 Upfront)' },
];

const UNIFORM_FAQS = [
  {
    q: 'What is your minimum order quantity for custom uniforms?',
    a: 'Minimum order quantity is 10 sets or pieces. Volume discounts span six tiers from 10–20 up to 501–1000 pieces.',
  },
  {
    q: 'How fast does ZARKO ship custom uniforms and what is included?',
    a: 'Free digital mockups arrive within 12 hours with unlimited revisions and no design/setup fees. Samples (at the 10–20 tier price, credited in full against bulk) finish in 10 days, bulk production in 15–25 days, and free duty-paid express shipping takes 4–7 days via DHL, FedEx, or UPS across 50+ countries.',
  },
  {
    q: 'Are freight, import duties, private labelling, and decoration included?',
    a: 'Yes. All listed USD prices are all-inclusive covering fabric, cut & sew, names, numbers, logos, private labelling, packaging, free express shipping, and import duty—no surprise bill on delivery.',
  },
  {
    q: 'What are your payment and quote validity terms?',
    a: 'Standard terms are 50% deposit and 50% before dispatch; orders under $500 are paid in full upfront. Every custom quote remains valid for 30 days.',
  },
];

export default function AllProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { categories } = useSiteConfig();
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({ page: 1, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);

  const activeCategory = searchParams.get('category') || '';
  const query = searchParams.get('q') || '';
  const page = Number(searchParams.get('page')) || 1;

  useEffect(() => {
    let active = true;
    setLoading(true);
    const params = { page, limit: 24 };
    if (activeCategory) params.category = activeCategory;
    if (query) params.q = query;
    fetchPublicProducts(params)
      .then((res) => {
        if (!active) return;
        setProducts(res?.data?.items || []);
        setMeta(res?.meta || { page: 1, total: 0, totalPages: 1 });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeCategory, query, page]);

  const setFilter = (patch) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(patch).forEach(([k, v]) => {
      if (v) next.set(k, String(v));
      else next.delete(k);
    });
    if (!patch.page) next.set('page', '1');
    setSearchParams(next);
  };

  const uniformsJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.zarkosportswear.com/products#collection',
        name: 'Custom Uniforms & Sublimated Teamwear',
        description:
          'Shop factory-direct custom uniforms & sublimated teamwear from Sialkot with MOQ 10 sets or pieces, all-inclusive pricing, free mockup within 12 hours & free express delivery.',
        url: 'https://www.zarkosportswear.com/products',
        isPartOf: { '@id': 'https://www.zarkosportswear.com/#website' },
      },
      {
        '@type': 'Service',
        serviceType: 'Custom Team Uniform Manufacturing',
        provider: { '@id': 'https://www.zarkosportswear.com/#organization' },
        areaServed: ['US', 'GB', 'CA', 'AU'],
        description:
          'Factory-direct Sialkot OEM sublimation, tackle twill, and embroidered custom uniforms with MOQ 10 sets or pieces and free 4–7 day express duty-paid shipping.',
      },
      {
        '@type': 'FAQPage',
        mainEntity: UNIFORM_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.zarkosportswear.com/' },
          { '@type': 'ListItem', position: 2, name: 'Custom Uniforms', item: 'https://www.zarkosportswear.com/products' },
        ],
      },
    ],
  };

  return (
    <main className="bg-white min-h-screen text-black py-12 px-4 sm:px-8">
      <SeoHead
        title="Custom Sportswear Products USA | MOQ 10, Free Mockup | Zarko"
        description="Browse custom uniforms and teamwear for USA teams in every sport. MOQ 10 sets, free mockup in 12 hours, factory direct pricing, duty paid delivery."
        canonical="https://www.zarkosportswear.com/products"
        keywords="custom sportswear products, custom uniforms, team custom uniforms, sublimated teamwear, factory direct uniform manufacturer"
        jsonLd={uniformsJsonLd}
      />
      <div className="max-w-[1280px] mx-auto space-y-8">
        <div className="border-b border-black pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-sans uppercase tracking-widest text-[#525252]">Factory Direct Catalog ({meta.total}) • MOQ 10 Sets</p>
            <h1 className="text-4xl sm:text-5xl font-bold uppercase tracking-tight mt-1">Custom Sportswear Products for USA Teams</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <input
              defaultValue={query}
              onKeyDown={(e) => e.key === 'Enter' && setFilter({ q: e.target.value })}
              placeholder="Search kits, styles..."
              className="px-3.5 py-2 text-sm border border-[#E5E5E5] focus:border-black focus:outline-none rounded-[6px]"
            />
            <select
              value={activeCategory}
              onChange={(e) => setFilter({ category: e.target.value })}
              className="px-3.5 py-2 text-sm border border-[#E5E5E5] bg-white focus:border-black focus:outline-none rounded-[6px]"
            >
              <option value="">All Sports Categories</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-72 bg-[#F5F5F5] animate-pulse rounded-[6px]" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="py-16 text-center space-y-4">
            <p className="text-base text-[#525252]">No uniforms matched that filter.</p>
            <button type="button" onClick={() => setSearchParams({})} className="px-5 py-2.5 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-[6px]">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((p) => {
              const cardPricing = getExactProductPricing(p.name, p.categorySlug);
              return (
                <Link
                  key={p._id}
                  to={getProductUrl({ id: p.legacyId || p.slug, name: p.name, categorySlug: p.categorySlug }, p.categorySlug)}
                  className="group border border-[#E5E5E5] hover:border-black rounded-[6px] overflow-hidden bg-white flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#FAFAFA] overflow-hidden">
                      <ResponsiveMedia
                        src={p.primaryImage || '/images/hero/zarko-hero-football-jersey.webp'}
                        alt={`Custom sublimated ${p.name} — ${p.categorySlug || 'teamwear'} for clubs and schools`}
                        width={400}
                        height={300}
                        className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <p className="text-[11px] uppercase tracking-wider text-[#525252]">{p.categorySlug}</p>
                      <h2 className="text-lg font-bold uppercase leading-tight">{p.name}</h2>
                      {p.shortDescription && <p className="text-xs text-[#525252] line-clamp-2">{p.shortDescription}</p>}
                    </div>
                  </div>
                  <div className="px-4 py-3 border-t border-[#E5E5E5] flex items-center justify-between text-xs font-semibold uppercase tracking-wider">
                    <span>{cardPricing.label} • MOQ 10</span>
                    <span>View Specs &rarr;</span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {meta.totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 pt-4">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setFilter({ page: page - 1 })}
              className="px-4 py-2 border border-black text-xs font-semibold uppercase rounded-[6px] disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-xs font-medium text-[#525252]">Page {page} of {meta.totalPages}</span>
            <button
              type="button"
              disabled={page >= meta.totalPages}
              onClick={() => setFilter({ page: page + 1 })}
              className="px-4 py-2 border border-black text-xs font-semibold uppercase rounded-[6px] disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
        {/* B2B Buyer Specs & Sublimated Teamwear Standards */}
        <section className="pt-10 border-t border-black space-y-6">
          <div className="border-b border-[#E5E5E5] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h2 className="font-display text-3xl font-extrabold uppercase text-black">
              Team Uniforms by Sport
            </h2>
            <span className="font-sans text-xs uppercase text-[#525252]">Sialkot Factory Standards • Duty Paid USA Delivery</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pb-4">
            <div className="border border-black bg-[#FAFAFA] p-5 rounded-[6px] space-y-1.5">
              <h2 className="font-display text-xl font-bold uppercase text-black">Custom Jerseys and Sets</h2>
              <p className="text-xs text-[#525252] leading-relaxed">Sublimated and tackle-twill match jerseys, shorts, pants, and wrestling singlets built from Pantone-matched dye lots with MOQ 10 sets or pieces.</p>
            </div>
            <div className="border border-black bg-[#FAFAFA] p-5 rounded-[6px] space-y-1.5">
              <h2 className="font-display text-xl font-bold uppercase text-black">Training and Gym Wear</h2>
              <p className="text-xs text-[#525252] leading-relaxed">Practice pinnies, shooting shirts, hoodies, compression tops, and team gym wear shipped together with your game-day uniforms.</p>
            </div>
            <div className="border border-black bg-[#FAFAFA] p-5 rounded-[6px] space-y-1.5">
              <h2 className="font-display text-xl font-bold uppercase text-black">How to Order</h2>
              <p className="text-xs text-[#525252] leading-relaxed">Pick any style, send colors and logos for a free mockup within 12 hours, approve your roster sizes, and receive duty paid USA delivery.</p>
            </div>
          </div>

          <div className="border border-black rounded-[6px] overflow-x-auto">
            <table className="w-full text-left text-xs font-sans border-collapse">
              <tbody className="divide-y divide-[#E5E5E5]">
                {UNIFORM_SPECS.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="py-3 px-4 font-bold text-black bg-[#F5F5F5] border-r border-[#E5E5E5] w-56 uppercase">
                      {row.label}
                    </th>
                    <td className="py-3 px-4 text-[#525252]">{row.val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap gap-3 pt-1 font-sans text-xs">
            <Link to="/custom-basketball-uniforms" className="px-3.5 py-2 border border-black rounded-[6px] hover:bg-black hover:text-white transition-colors">
              Custom Basketball Jerseys &rarr;
            </Link>
            <Link to="/custom-ice-hockey-uniforms" className="px-3.5 py-2 border border-[#E5E5E5] hover:border-black rounded-[6px] transition-colors">
              Ice Hockey Uniforms &rarr;
            </Link>
            <Link to="/custom-football-uniforms" className="px-3.5 py-2 border border-[#E5E5E5] hover:border-black rounded-[6px] transition-colors">
              Custom Football Uniforms &rarr;
            </Link>
            <Link to="/custom-soccer-uniforms" className="px-3.5 py-2 border border-[#E5E5E5] hover:border-black rounded-[6px] transition-colors">
              Custom Soccer Uniforms &rarr;
            </Link>
            <Link to="/custom" className="px-3.5 py-2 bg-black text-white border border-black rounded-[6px] hover:bg-white hover:text-black transition-colors">
              Request 12-hour mockup &rarr;
            </Link>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="pt-8 border-t border-[#E5E5E5] space-y-4">
          <h2 className="font-display text-3xl font-extrabold uppercase text-black">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
            {UNIFORM_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between text-left gap-4 cursor-pointer"
                  >
                    <h3 className="font-semibold text-sm text-black">{faq.q}</h3>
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
      </div>
    </main>
  );
}
