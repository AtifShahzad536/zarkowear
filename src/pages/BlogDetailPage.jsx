import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBlogBySlug, imageUrl } from '../services/api';
import SeoHead from '../components/ui/SeoHead';

const FALLBACK_ARTICLES = {
  'basketball-uniform-cost-for-local-teams': {
    title: 'Basketball Uniform Cost for Local Teams: Per-Player Pricing Breakdown',
    seoTitle: 'Basketball Uniform Cost for Local Teams | ZARKO',
    metaDescription:
      'Transparent factory pricing for local basketball teams: custom jerseys from $36.99 & full game uniform sets from $59.99 with 10-set MOQ & DDP USA shipping.',
    slug: 'basketball-uniform-cost-for-local-teams',
    author: 'Zarko Sportswear Editorial',
    image: '/images/hero/zarko-hero-basketball-jersey.webp',
    coverImageAlt: 'Pro reversible basketball jersey manufactured by Zarko Sportswear',
    datePublished: '2026-12-06',
    dateModified: '2026-12-06',
    excerpt:
      'Detailed factory-direct pricing breakdown for local recreation leagues, AAU squads, and men’s basketball teams.',
    content: `
      <h2>How Much Do Custom Basketball Uniforms Cost for a Local Team?</h2>
      <p>For local men’s leagues, rec clubs, AAU programs, and school squads ordering directly from our Sialkot factory, custom basketball uniform pricing depends on three practical choices: single-layer vs. reversible construction, 4K dye-sublimation vs. stitched tackle twill, and total roster quantity.</p>
      <h2>Direct Factory Tiered Rates (DDP USA Shipping Included)</h2>
      <ul>
        <li><strong>Pro Game Jersey (Single / Top Only):</strong> $44.99 per jersey at 10–24 units, scaling down to $36.99 at 101+ units.</li>
        <li><strong>Complete Game Uniform Set (Jersey + Pro Shorts):</strong> $69.99 per set at 10–24 sets, $64.99 at 25–50 sets, and $59.99 at 101+ bulk orders.</li>
        <li><strong>Dual-Layer Reversible Home &amp; Away Set:</strong> $99.99 per set at 10–24 sets, scaling down to $89.99 at bulk club volumes.</li>
      </ul>
      <h2>What Is Included Without Hidden Art or Setup Fees</h2>
      <p>Every 10-set custom basketball kit order includes unlimited Pantone team colours, crest placement, individual player names and front/back numbers, Youth YXS–YXL and Men’s XS–4XL size mixing, and a 12-hour digital proof before laser cutting begins. Explore full specs on our <a href="/custom-basketball-uniforms">Custom Basketball Uniforms</a> page or customize a kit live in our <a href="/builder">3D Uniform Builder</a>.</p>
    `,
  },
  'custom-team-uniform-cost-guide-2026': {
    title: 'Custom Team Uniform Cost Guide 2026',
    seoTitle: 'Custom Team Uniform Cost Guide 2026 | ZARKO',
    metaDescription:
      'Transparent breakdown of custom team uniform pricing from Sialkot direct to the USA, covering sublimation, tackle twill, MOQs, and DDP shipping.',
    slug: 'custom-team-uniform-cost-guide-2026',
    author: 'Zarko Sportswear Editorial',
    image: '/images/hero/zarko-hero-football-jersey.webp',
    coverImageAlt: 'Custom sublimated football jersey manufactured by Zarko Sportswear',
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
    excerpt: 'Transparent breakdown of factory-direct uniform manufacturing costs with DDP air shipping included.',
    content: `
      <h2>How Much Do Custom Team Uniforms Cost?</h2>
      <p>When teams order directly from our factory in Sialkot with Delivered Duty Paid (DDP) terms, distributor markups and surprise import brokerage fees are removed. Dye-sublimation quotes include full colour artwork, player numbers, and roster names with zero screen setup charges.</p>
      <h2>Standard Minimums &amp; Lead Times</h2>
      <p>Factory minimum is 10 sets per custom design, digital mockups are completed within 12 hours, and bulk production finishes in 10–12 business days before air courier dispatch.</p>
    `,
  },
};

function formatSeoTitle(rawTitle) {
  const clean = (rawTitle || 'Custom Sportswear Guide').trim();
  if (clean.length <= 59) return `${clean} | ZARKO`;
  return `${clean.slice(0, 56).trim()}... | ZARKO`;
}

function formatMetaDescription(rawDesc) {
  const clean = (rawDesc || '').trim();
  if (!clean) return 'Read practical sportswear manufacturing, fabric GSM, and custom team uniform guides from Zarko Sportswear in Sialkot.';
  if (clean.length <= 160) return clean;
  return `${clean.slice(0, 157).trim()}...`;
}

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(FALLBACK_ARTICLES[slug] || null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setNotFound(false);
    getBlogBySlug(slug)
      .then((data) => {
        if (data && data.title) {
          setBlog(data);
          setNotFound(false);
        } else if (FALLBACK_ARTICLES[slug]) {
          setBlog(FALLBACK_ARTICLES[slug]);
        } else {
          setNotFound(true);
        }
      })
      .catch(() => {
        if (FALLBACK_ARTICLES[slug]) {
          setBlog(FALLBACK_ARTICLES[slug]);
        } else {
          setNotFound(true);
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (!loading && (notFound || !blog)) {
    return (
      <main className="min-h-[70vh] bg-white text-black flex items-center justify-center border-b border-black px-4 py-20">
        <SeoHead
          title="Article Not Found | ZARKO Sportswear"
          description="The requested sportswear guide could not be found. Browse all manufacturing and fabric guides on Zarko Sportswear."
          robots="noindex, nofollow"
        />
        <section className="max-w-xl w-full border border-black rounded-[6px] bg-[#FAFAFA] p-8 sm:p-12 text-center space-y-6">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-black">
            Article Not Found
          </h1>
          <p className="text-sm text-[#525252]">
            This guide is unavailable or moved. Browse all buying guides or return to our custom uniform catalog.
          </p>
          <Link
            to="/blogs"
            className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
          >
            Back to Guides
          </Link>
        </section>
      </main>
    );
  }

  const currentBlog = blog || FALLBACK_ARTICLES['custom-team-uniform-cost-guide-2026'];
  const canonicalUrl = currentBlog.canonicalUrl || `https://www.zarkosportswear.com/blogs/${slug}`;
  const pageTitle = currentBlog.seoTitle ? currentBlog.seoTitle.slice(0, 67) : formatSeoTitle(currentBlog.title);
  const pageDescription = formatMetaDescription(currentBlog.metaDescription || currentBlog.excerpt);
  const coverSrc = imageUrl(currentBlog.ogImage || currentBlog.coverImage || currentBlog.image || '/images/hero/zarko-hero-football-jersey.webp');
  const publishedIso = currentBlog.datePublished || currentBlog.createdAt || '2026-11-29';
  const modifiedIso = currentBlog.dateModified || currentBlog.updatedAt || publishedIso;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: currentBlog.title,
        description: pageDescription,
        image: coverSrc,
        datePublished: publishedIso,
        dateModified: modifiedIso,
        author: {
          '@type': 'Organization',
          name: currentBlog.author || 'Zarko Sportswear',
        },
        publisher: {
          '@id': 'https://www.zarkosportswear.com/#organization',
        },
        mainEntityOfPage: canonicalUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.zarkosportswear.com/' },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://www.zarkosportswear.com/blogs' },
          { '@type': 'ListItem', position: 3, name: currentBlog.title, item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <main className="bg-white min-h-screen text-black border-b border-black py-12 sm:py-16">
      <SeoHead
        title={pageTitle}
        description={pageDescription}
        canonical={canonicalUrl}
        robots={currentBlog.robots || 'index, follow'}
        keywords={currentBlog.primaryKeyword ? [currentBlog.primaryKeyword, currentBlog.secondaryKeywords].filter(Boolean).join(', ') : undefined}
        image={coverSrc}
        openGraph={{
          'og:type': 'article',
          'og:title': currentBlog.ogTitle || pageTitle,
          'og:description': currentBlog.ogDescription || pageDescription,
          'og:image': coverSrc,
          'og:url': canonicalUrl,
        }}
        jsonLd={articleJsonLd}
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-8 space-y-8">
        <div className="border-b border-black pb-6 space-y-3">
          <Link to="/blogs" className="font-sans text-xs uppercase underline text-[#525252] hover:text-black">
            &larr; Back to Guides
          </Link>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-black leading-tight">
            {currentBlog.title}
          </h1>
          <div className="font-sans text-xs text-[#525252]">
            {currentBlog.author || 'Zarko Sportswear'} {loading ? '' : '• Sialkot Manufacturing Desk'}
          </div>
        </div>

        {(currentBlog.coverImage || currentBlog.image) && (
          <div className="border border-black rounded-[6px] overflow-hidden bg-[#FAFAFA]">
            <img
              src={imageUrl(currentBlog.coverImage || currentBlog.image)}
              alt={currentBlog.coverImageAlt || currentBlog.title}
              width={960}
              height={540}
              className="w-full max-h-96 object-cover"
            />
          </div>
        )}

        <div
          className="prose prose-neutral max-w-none text-sm sm:text-base leading-relaxed text-[#262626] space-y-4"
          dangerouslySetInnerHTML={{ __html: currentBlog.content }}
        />

        <div className="border border-black rounded-[6px] bg-[#F5F5F5] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="font-sans text-xs text-black">
            Need pricing for your squad? Explore{' '}
            <Link to="/sportswear-fabrics" className="underline">fabric specs</Link> or request a free 12-hour mockup.
          </div>
          <Link
            to="/custom"
            className="h-10 px-5 bg-black text-white font-sans text-xs uppercase tracking-widest inline-flex items-center justify-center rounded-[6px] shrink-0"
          >
            Start Custom Order
          </Link>
        </div>
      </article>
    </main>
  );
}
