import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBlogs, imageUrl } from '../services/api';
import SeoHead from '../components/ui/SeoHead';

const FALLBACK_POSTS = [
  {
    slug: 'basketball-uniform-cost-for-local-teams',
    title: 'Average Cost of Basketball Uniforms for Local Teams (Youth, High School & Pro)',
    excerpt: 'Compare 6-tier basketball uniform pricing (practice tees from $9.21, uniform sets from $20.19, reversible sets from $26.49) with no minimum order and free express shipping.',
    category: 'Basketball Pricing Guide',
    date: '2026-12-08',
    image: '/images/hero/zarko-hero-basketball-jersey.webp',
  },
  {
    slug: 'custom-team-uniform-cost-guide-2026',
    title: 'Custom Team Uniform Cost Guide 2026: Factory-Direct 6-Tier Pricing',
    excerpt: 'Transparent 6-tier factory pricing (1–20 up to 501–1000 pieces) with no minimum order, free express duty-paid shipping, and zero setup fees.',
    category: 'Pricing Guide',
    date: '2026-11-29',
    image: '/images/hero/zarko-hero-football-jersey.webp',
  },
];

export default function BlogsPage() {
  const [blogs, setBlogs] = useState(FALLBACK_POSTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    getBlogs()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const fallbackMap = new Map(FALLBACK_POSTS.map((p) => [p.slug, p]));
          setBlogs(data.map((post) => (fallbackMap.has(post.slug) ? { ...post, ...fallbackMap.get(post.slug) } : post)));
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="bg-white min-h-screen text-black border-b border-black">
      <SeoHead
        title="Custom Sportswear Guides & Resources | ZARKO"
        description="Practical guides on athletic sportswear fabrics, dye-sublimation printing, NFHS uniform compliance rules, sizing charts, and teamwear pricing."
        canonical="https://www.zarkosportswear.com/blogs"
      />

      <section className="border-b border-black bg-[#FAFAFA] py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <h1 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight text-black">
            Custom Sportswear Buying &amp; Spec Guides
          </h1>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
        {loading && blogs.length === 0 ? (
          <div className="font-sans text-xs uppercase text-[#525252]">Loading articles...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogs.map((post) => (
              <article key={post.slug} className="border border-black rounded-[6px] overflow-hidden bg-white flex flex-col justify-between">
                <div>
                  <div className="aspect-video bg-[#FAFAFA] border-b border-[#E5E5E5] overflow-hidden">
                    <img
                      src={imageUrl(post.coverImage || post.image || '/images/hero/zarko-hero-football-jersey.webp')}
                      alt={post.coverImageAlt || post.title}
                      width={640}
                      height={360}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-[#525252] block">
                      {post.category || 'Factory Guide'}
                    </span>
                    <h2 className="font-display text-2xl font-bold uppercase text-black leading-tight">
                      <Link to={`/blogs/${post.slug}`} className="hover:underline">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-xs text-[#525252] line-clamp-3">{post.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-[#E5E5E5]">
                  <Link to={`/blogs/${post.slug}`} className="font-sans text-xs uppercase underline text-black">
                    Read Article &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
