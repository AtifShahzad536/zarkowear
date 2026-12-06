import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';
import ResponsiveMedia from '../components/ui/ResponsiveMedia';
import { fetchPublicProducts } from '../services/cmsApi';
import { useSiteConfig } from '../context/SiteConfigContext';
import { getProductUrl } from '../utils/seo-urls';

export default function AllProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { categories } = useSiteConfig();
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({ page: 1, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);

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

  return (
    <main className="bg-white min-h-screen text-black py-12 px-4 sm:px-8">
      <SeoHead
        title="All Custom Sportswear Products | ZARKO Catalog"
        description="Browse factory-direct custom uniforms, jerseys, singlets, and teamwear manufactured in Sialkot with 10-unit MOQs."
      />
      <div className="max-w-[1280px] mx-auto space-y-8">
        <div className="border-b border-black pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-sans uppercase tracking-widest text-[#525252]">Factory Direct Catalog ({meta.total})</p>
            <h1 className="text-4xl sm:text-5xl font-bold uppercase tracking-tight mt-1">All Custom Team Uniforms</h1>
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
            {products.map((p) => (
              <Link
                key={p._id}
                to={getProductUrl({ id: p.legacyId || p.slug, name: p.name, categorySlug: p.categorySlug }, p.categorySlug)}
                className="group border border-[#E5E5E5] hover:border-black rounded-[6px] overflow-hidden bg-white flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="aspect-[4/3] bg-[#FAFAFA] overflow-hidden">
                    <ResponsiveMedia
                      src={p.primaryImage || '/images/hero/zarko-hero-football-jersey.webp'}
                      alt={p.name}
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
                  <span>MOQ {p.moq || 10}</span>
                  <span>View Specs &rarr;</span>
                </div>
              </Link>
            ))}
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
      </div>
    </main>
  );
}
