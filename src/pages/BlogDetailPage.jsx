import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBlogBySlug, imageUrl } from '../services/api';
import SeoHead from '../components/ui/SeoHead';

const FALLBACK_ARTICLES = {
  'basketball-uniform-cost-for-local-teams': {
    title: 'Average Cost of Basketball Uniforms for Local Teams',
    seoTitle: 'Average Cost of Basketball Uniforms for Teams | ZARKO',
    metaDescription:
      'Compare average cost of basketball uniforms for youth, high school & local teams ($36.99-$99.99). Bulk tiers, 10-set MOQ & factory-direct US quotes.',
    slug: 'basketball-uniform-cost-for-local-teams',
    author: 'Zarko Sportswear Editorial',
    image: '/images/hero/zarko-hero-basketball-jersey.webp',
    coverImageAlt: 'Custom sublimated basketball jersey for high school and AAU local teams',
    datePublished: '2026-12-06',
    dateModified: '2026-12-08',
    excerpt:
      'Compare the average cost of basketball uniforms for youth rec leagues, high school varsity, and local AAU clubs with factory-direct bulk tiers.',
    content: `
      <h2>What Is the Average Cost of Basketball Uniforms for a Local Team?</h2>
      <p>The average cost of basketball uniforms for a US local team ranges from <strong>$36.99 to $44.99</strong> for a standalone sublimated jersey and <strong>$59.99 to $69.99</strong> per player for a matched jersey-and-shorts game set, scaling to <strong>$89.99–$99.99</strong> for dual-layer reversible AAU tournament uniforms.</p>
      <p>Ordering <a href="/custom-basketball-uniforms" class="underline font-semibold text-black">custom basketball jerseys</a> and <a href="/products" class="underline font-semibold text-black">custom uniforms</a> directly from our Sialkot factory eliminates domestic distributor markups and includes unlimited team crests, player names, and numbers with zero screen setup charges.</p>
      <h2>What Drives Basketball Uniform Cost per Player?</h2>
      <ul>
        <li><strong>Single-Layer vs. Reversible Mesh:</strong> 180 GSM single-layer jerseys keep youth &amp; rec budgets low, while dual-layer 150 GSM reversible sets give AAU teams two full colourways in one kit.</li>
        <li><strong>Sublimation vs. Stitched Tackle Twill:</strong> 4K full-dye sublimation bonds artwork permanently at base price; stitched multi-layer tackle twill adds heavy pro texture for varsity rosters (+$6.50/unit).</li>
        <li><strong>Roster Quantity &amp; DDP Air Freight:</strong> Orders start at a 10-set MOQ (mixing Youth YXS–YXL and Adult XS–4XL freely) and unlock steeper bulk discounts at 25, 51, and 101+ sets with all US import duties pre-paid.</li>
      </ul>
      <p>Compare styles across our <a href="/products" class="underline font-semibold text-black">team custom uniforms</a> catalog or configure colours live on our <a href="/custom-basketball-uniforms" class="underline font-semibold text-black">basketball jersey supplier</a> page.</p>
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

const BASKETBALL_COST_TIERS = [
  {
    program: 'Youth / Local Rec Jersey Only',
    spec: '160–180 GSM Open-Cell Mesh • Sublimated Names & Numbers',
    t1: '$44.99',
    t2: '$42.99',
    t3: '$39.99',
    t4: '$36.99',
  },
  {
    program: 'High School / Men’s Game Set',
    spec: 'Single-Layer Pro Mesh Top + 2-Inch Drawstring Shorts',
    t1: '$69.99',
    t2: '$64.99',
    t3: '$62.99',
    t4: '$59.99',
  },
  {
    program: 'Pro / AAU Dual-Layer Reversible Set',
    spec: 'Home & Away Two-Side Sublimated 150 GSM Air Mesh',
    t1: '$99.99',
    t2: '$94.99',
    t3: '$92.99',
    t4: '$89.99',
  },
];

const BASKETBALL_COST_FAQS = [
  {
    q: 'What is the average cost to outfit a 12-player local basketball team?',
    a: 'At ZARKO’s factory-direct rate of $69.99 per complete uniform set (10–24 tier), outfitting a 12-player local squad costs ~$839.88 total, or $539.88 if ordering game jerseys only ($44.99/player) with zero art setup fees.',
  },
  {
    q: 'Why do reversible AAU basketball uniforms cost more than single-layer sets?',
    a: 'Reversible basketball sets use two full layers of lightweight breathable mesh sewn cleanly together and printed twice via 4K dye-sublimation—eliminating the need to buy separate Home and Away jerseys.',
  },
  {
    q: 'Are there extra charges for player names, numbers, or Youth/Adult size mixing?',
    a: 'No. Individual player names, front and back NFHS-compliant numbers, custom team crests, and mixing Youth YXS–YXL with Adult XS–4XL inside a 10-set order are included in the base rate.',
  },
];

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

  const isBasketballCostGuide = slug === 'basketball-uniform-cost-for-local-teams' || currentBlog.slug === 'basketball-uniform-cost-for-local-teams';
  const blogFaqs = Array.isArray(currentBlog.faqs) && currentBlog.faqs.length > 0
    ? currentBlog.faqs
    : isBasketballCostGuide
      ? BASKETBALL_COST_FAQS
      : [
          {
            q: 'What is ZARKO’s minimum order quantity for custom teamwear?',
            a: 'Custom team uniform orders start at 10 sets per design with mixed Youth YXS–YXL and Adult XS–4XL sizing and free 12-hour digital mockups.',
          },
          {
            q: 'How long does production and US DDP air shipping take?',
            a: 'Manufacturing takes 10–12 business days in Sialkot after proof sign-off, followed by 4–6 business days DDP air courier delivery.',
          },
        ];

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
        '@type': 'FAQPage',
        mainEntity: blogFaqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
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

        {isBasketballCostGuide && (
          <section className="pt-6 border-t border-[#E5E5E5] space-y-6">
            <div className="space-y-1">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-black">
                Basketball Uniform Cost Breakdown: Youth vs. High School vs. Pro Tiers
              </h2>
              <p className="text-xs sm:text-sm text-[#525252]">
                Factory-direct USD rates with 10-set MOQ, 4K dye-sublimation, and DDP air shipping to US clubs.
              </p>
            </div>

            <div className="border border-black rounded-[6px] overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="bg-black text-white uppercase tracking-wider">
                    <th className="py-3 px-4">Program / Uniform Tier</th>
                    <th className="py-3 px-4 text-center">10–24 Sets (MOQ)</th>
                    <th className="py-3 px-4 text-center">25–50 Sets</th>
                    <th className="py-3 px-4 text-center">51–100 Sets</th>
                    <th className="py-3 px-4 text-center">101+ Bulk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5E5]">
                  {BASKETBALL_COST_TIERS.map((row) => (
                    <tr key={row.program} className="hover:bg-[#FAFAFA]">
                      <th scope="row" className="py-3.5 px-4 text-left align-top">
                        <span className="block font-bold text-black">{row.program}</span>
                        <span className="block font-normal text-[#525252] mt-0.5">{row.spec}</span>
                      </th>
                      <td className="py-3.5 px-4 text-center font-semibold text-black">{row.t1}</td>
                      <td className="py-3.5 px-4 text-center font-semibold text-black">{row.t2}</td>
                      <td className="py-3.5 px-4 text-center font-semibold text-black">{row.t3}</td>
                      <td className="py-3.5 px-4 text-center font-bold text-black bg-[#F5F5F5]">{row.t4}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-3 pt-2">
              <h2 className="font-display text-2xl font-extrabold uppercase text-black">
                Basketball Uniform Cost FAQ
              </h2>
              <div className="divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
                {blogFaqs.map((faq) => (
                  <div key={faq.q} className="py-4 space-y-1.5">
                    <h3 className="font-semibold text-sm text-black">{faq.q}</h3>
                    <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <div className="border border-black rounded-[6px] bg-[#F5F5F5] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="font-sans text-xs text-black space-y-1">
            <p className="font-bold uppercase tracking-wider">Ready to Order Factory-Direct Teamwear?</p>
            <p className="text-[#525252]">
              Explore{' '}
              <Link to="/custom-basketball-uniforms" className="underline text-black font-semibold">
                custom basketball jerseys
              </Link>
              , browse all{' '}
              <Link to="/products" className="underline text-black font-semibold">
                custom uniforms
              </Link>
              , or request a free 12-hour digital mockup.
            </p>
          </div>
          <Link
            to={isBasketballCostGuide ? '/custom-basketball-uniforms' : '/custom'}
            className="h-10 px-5 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs uppercase tracking-widest inline-flex items-center justify-center rounded-[6px] shrink-0 transition-colors"
          >
            {isBasketballCostGuide ? 'Shop Basketball Kits' : 'Start Custom Order'}
          </Link>
        </div>
      </article>
    </main>
  );
}
