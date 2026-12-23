import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SeoHead from '../components/ui/SeoHead';
import { searchPublicCatalog } from '../services/cmsApi';
import { getCategoryUrl, getProductUrl } from '../utils/seo-urls';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const [input, setInput] = useState(initialQ);
  const [results, setResults] = useState({ products: [], categories: [], blogs: [], pages: [] });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!initialQ.trim()) return;
    setLoading(true);
    searchPublicCatalog(initialQ)
      .then((res) => setResults(res?.data || { products: [], categories: [], blogs: [], pages: [] }))
      .finally(() => setLoading(false));
  }, [initialQ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchParams(input.trim() ? { q: input.trim() } : {});
  };

  return (
    <main className="bg-white min-h-screen text-black py-14 px-4 sm:px-8">
      <SeoHead title={`Search${initialQ ? `: ${initialQ}` : ''} | ZARKO Sportswear`} description="Search custom uniforms, fabric guides, and factory articles." robots="noindex, follow" />
      <div className="max-w-[1100px] mx-auto space-y-8">
        <form onSubmit={handleSubmit} className="flex gap-3 border-b border-black pb-6">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search football jersey, 260 GSM, soccer kit, wrestling..."
            className="flex-1 px-4 py-3 text-sm border border-black rounded-[6px] focus:outline-none"
          />
          <button type="submit" className="px-6 py-3 bg-black text-white text-xs font-semibold uppercase tracking-widest rounded-[6px]">
            Search
          </button>
        </form>

        {loading ? (
          <p className="text-sm text-[#525252]">Searching catalog...</p>
        ) : (
          <div className="space-y-8">
            {results.categories?.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-xs uppercase tracking-widest font-semibold text-[#525252]">Sports Categories ({results.categories.length})</h2>
                <div className="flex flex-wrap gap-2">
                  {results.categories.map((c) => (
                    <Link key={c.slug} to={getCategoryUrl(c.slug)} className="px-4 py-2 border border-black text-xs font-semibold uppercase rounded-[6px] hover:bg-black hover:text-white">
                      {c.name}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {results.products?.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-xs uppercase tracking-widest font-semibold text-[#525252]">Products ({results.products.length})</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {results.products.map((p) => (
                    <Link key={p._id} to={getProductUrl({ id: p.legacyId || p.slug, name: p.name, categorySlug: p.categorySlug }, p.categorySlug)} className="border border-[#E5E5E5] hover:border-black p-4 rounded-[6px] space-y-1">
                      <p className="text-[11px] uppercase text-[#525252]">{p.categorySlug}</p>
                      <h3 className="font-bold uppercase">{p.name}</h3>
                      <p className="text-xs text-[#525252] line-clamp-2">{p.shortDescription || p.description}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {results.blogs?.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-xs uppercase tracking-widest font-semibold text-[#525252]">Articles ({results.blogs.length})</h2>
                <div className="space-y-2">
                  {results.blogs.map((b) => (
                    <Link key={b.slug} to={`/blogs/${b.slug}`} className="block border border-[#E5E5E5] hover:border-black p-4 rounded-[6px]">
                      <h3 className="font-bold">{b.title}</h3>
                      <p className="text-xs text-[#525252] mt-1">{b.excerpt}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
