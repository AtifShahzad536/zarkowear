import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBlogBySlug, imageUrl } from '../services/api';
import SeoHead from '../components/ui/SeoHead';

const FALLBACK_ARTICLES = {
  'basketball-uniform-cost-for-local-teams': {
    title: 'Average Cost of Basketball Uniforms for Local Teams',
    seoTitle: 'Average Cost of Basketball Uniforms for Teams | ZARKO',
    metaDescription:
      'Compare 6-tier basketball uniform costs: uniform sets from $20.19, reversible sets from $26.49, no minimum order (1+ pc) & free express duty-paid shipping.',
    slug: 'basketball-uniform-cost-for-local-teams',
    author: 'Zarko Sportswear Editorial',
    image: '/images/hero/zarko-hero-basketball-jersey.webp',
    coverImageAlt: 'Custom sublimated basketball jersey for high school and AAU local teams',
    datePublished: '2026-12-06',
    dateModified: '2026-12-10',
    excerpt:
      'Compare 6-tier factory-direct basketball uniform costs for youth rec leagues, high school varsity, and local AAU clubs with no minimum order and all-inclusive shipping.',
    content: `
      <h2>What Is the Average Cost of Basketball Uniforms for a Local Team?</h2>
      <p>The factory-direct all-inclusive cost of basketball uniforms for a local team scales across six quantity tiers (from <strong>1–20 pieces</strong> up to <strong>501–1000 pieces</strong>): complete Round-Neck or V-Neck Basketball Uniform Sets range from <strong>$33.54</strong> (1–20 pcs) down to <strong>$20.19 per set</strong> (501–1000 pcs), while Dual-Layer Reversible Uniform Sets run <strong>$43.98 down to $26.49 per set</strong>.</p>
      <p>Ordering <a href="/custom-basketball-uniforms" class="underline font-semibold text-black">custom basketball jerseys</a> and <a href="/products" class="underline font-semibold text-black">custom uniforms</a> directly from our Sialkot factory carries <strong>no minimum order quantity</strong> (order even 1 piece, with zero minimum on reorders) and is 100% all-inclusive: fabric, cut and sew, names, numbers, logos, private labelling, packaging, free express shipping (4–7 days via DHL/FedEx/UPS across 50+ countries), and import duty.</p>
      <h2>What Drives Basketball Uniform Cost per Player?</h2>
      <ul>
        <li><strong>Single-Layer Uniform Sets vs. Reversible Sets:</strong> Standard Round/V-Neck Game Sets ($20.19–$33.54) serve youth &amp; school budgets cleanly, while Dual-Layer Reversible Kits ($26.49–$43.98) combine Home and Away looks in one reversible uniform.</li>
        <li><strong>Decoration &amp; Zero Setup Fees:</strong> Names, numbers, logos, private labelling, and free digital mockups (within 24–48 hours with unlimited revisions) carry zero design or setup fees.</li>
        <li><strong>Samples, Bulk Lead Time &amp; Payment Terms:</strong> Order 1 sample at the 1–20 piece price (10-day production, credited in full against your bulk order), bulk production runs 15–25 days after mockup approval, payment is 50% deposit / 50% before dispatch (orders under $500 paid in full upfront), and quotes stay valid 30 days.</li>
      </ul>
      <p>Compare styles across our <a href="/products" class="underline font-semibold text-black">team custom uniforms</a> catalog or view live 6-tier tables on our <a href="/custom-basketball-uniforms" class="underline font-semibold text-black">basketball jersey supplier</a> page.</p>
    `,
  },
  'custom-team-uniform-cost-guide-2026': {
    title: 'Custom Team Uniform Cost Guide 2026',
    seoTitle: 'Custom Team Uniform Cost Guide 2026 | ZARKO',
    metaDescription:
      'Transparent 6-tier custom team uniform pricing from Sialkot: no minimum order (1+ pc), all-inclusive fabric, decoration, free express shipping & duty paid.',
    slug: 'custom-team-uniform-cost-guide-2026',
    author: 'Zarko Sportswear Editorial',
    image: '/images/hero/zarko-hero-football-jersey.webp',
    coverImageAlt: 'Custom sublimated football jersey manufactured by Zarko Sportswear',
    datePublished: '2026-11-29',
    dateModified: '2026-12-10',
    excerpt: 'Transparent 6-tier factory-direct uniform manufacturing costs with no minimum order and all-inclusive express duty-paid shipping.',
    content: `
      <h2>How Much Do Custom Team Uniforms Cost?</h2>
      <p>All Zarko Sportswear prices are all-inclusive: fabric, cut and sew, full decoration with names, numbers and logos, private labelling, packaging, free express shipping (4–7 days via DHL, FedEx or UPS across 50+ countries), and import duty included. There are no separate freight, duty, design, or setup charges.</p>
      <h2>No Minimum Order &amp; Production Terms</h2>
      <p>There is no minimum order—order one piece if that is all you need, and reorders also carry zero minimum. Volume discounts run across six tiers (1–20, 21–50, 51–100, 101–200, 201–500, and 501–1000 pieces). Free digital mockups arrive in 24–48 hours with unlimited revisions. Samples finish in 10 days (1–20 price, credited in full against bulk), bulk production runs 15–25 days after mockup approval, and payment is 50% deposit / 50% before dispatch (orders under $500 upfront; quote valid 30 days).</p>
    `,
  },
};

const BASKETBALL_COST_TIERS = [
  {
    program: 'Basketball Practice T-Shirts',
    spec: 'Lightweight Performance Knit • Names, Numbers & Logos Included',
    t1: '$15.31',
    t2: '$13.95',
    t3: '$12.65',
    t4: '$12.02',
    t5: '$10.27',
    t6: '$9.21',
  },
  {
    program: 'Basketball Performance Shorts',
    spec: '2-Inch Waistband & Drawstring • All-Inclusive Pricing',
    t1: '$19.25',
    t2: '$17.54',
    t3: '$15.90',
    t4: '$15.11',
    t5: '$12.92',
    t6: '$11.59',
  },
  {
    program: 'Round / V-Neck Basketball Uniform Set',
    spec: 'Full Game Jersey + Shorts • Youth YXS–4XL Mix',
    t1: '$33.54',
    t2: '$30.56',
    t3: '$27.72',
    t4: '$26.33',
    t5: '$22.52',
    t6: '$20.19',
  },
  {
    program: 'Dual-Layer Reversible Uniform Set',
    spec: 'Two-Side Sublimated Home & Away Kit • No Min Order',
    t1: '$43.98',
    t2: '$40.06',
    t3: '$36.34',
    t4: '$34.53',
    t5: '$29.53',
    t6: '$26.49',
  },
];

const BASKETBALL_COST_FAQS = [
  {
    q: 'What is the average cost to outfit a 12-player local basketball team?',
    a: 'At ZARKO’s 1–20 piece all-inclusive tier ($33.54 per full Round/V-Neck set), outfitting a 12-player local squad costs $402.48 total—already covering custom names, numbers, crests, private labelling, free express shipping, and import duty with zero setup fees.',
  },
  {
    q: 'Why do reversible AAU basketball uniforms cost more than single-layer sets?',
    a: 'Reversible basketball sets ($26.49–$43.98) use two full layers of lightweight breathable mesh sewn cleanly together and printed twice via 4K dye-sublimation—eliminating the need to buy separate Home and Away uniforms.',
  },
  {
    q: 'Are there minimum order limits, setup fees, or extra shipping charges?',
    a: 'No. Order even 1 piece if needed (zero-minimum reorders), free digital mockups arrive in 24–48 hours with unlimited revisions, and freight plus import duty are included across all six quantity tiers.',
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
        if (FALLBACK_ARTICLES[slug]) {
          setBlog({ ...(data || {}), ...FALLBACK_ARTICLES[slug] });
          setNotFound(false);
        } else if (data && data.title) {
          setBlog(data);
          setNotFound(false);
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
            a: 'There is no minimum order quantity—order one piece if that is all you need, and reorders also carry zero minimum, with free 24–48h digital mockups and zero setup fees.',
          },
          {
            q: 'How long do samples, bulk production, and free express shipping take?',
            a: 'Samples finish in 10 days (credited in full against bulk), bulk production runs 15–25 days after mockup approval, and free duty-paid express shipping takes 4–7 days via DHL, FedEx, or UPS across 50+ countries.',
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
                6-Tier Basketball Uniform Cost Breakdown (All-Inclusive USD)
              </h2>
              <p className="text-xs sm:text-sm text-[#525252]">
                All prices include fabric, cut &amp; sew, names, numbers, logos, private labelling, packaging, free express shipping (4–7 days), and import duty. No minimum order.
              </p>
            </div>

            <div className="border border-black rounded-[6px] overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="bg-black text-white uppercase tracking-wider">
                    <th className="py-3 px-4">Uniform Tier / Style</th>
                    <th className="py-3 px-3 text-center">1–20 pcs</th>
                    <th className="py-3 px-3 text-center">21–50 pcs</th>
                    <th className="py-3 px-3 text-center">51–100 pcs</th>
                    <th className="py-3 px-3 text-center">101–200 pcs</th>
                    <th className="py-3 px-3 text-center">201–500 pcs</th>
                    <th className="py-3 px-3 text-center">501–1000 pcs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5E5]">
                  {BASKETBALL_COST_TIERS.map((row) => (
                    <tr key={row.program} className="hover:bg-[#FAFAFA]">
                      <th scope="row" className="py-3.5 px-4 text-left align-top">
                        <span className="block font-bold text-black">{row.program}</span>
                        <span className="block font-normal text-[#525252] mt-0.5">{row.spec}</span>
                      </th>
                      <td className="py-3.5 px-3 text-center font-semibold text-black">{row.t1}</td>
                      <td className="py-3.5 px-3 text-center font-semibold text-black">{row.t2}</td>
                      <td className="py-3.5 px-3 text-center font-semibold text-black">{row.t3}</td>
                      <td className="py-3.5 px-3 text-center font-semibold text-black">{row.t4}</td>
                      <td className="py-3.5 px-3 text-center font-semibold text-black">{row.t5}</td>
                      <td className="py-3.5 px-3 text-center font-bold text-black bg-[#F5F5F5]">{row.t6}</td>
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
              , or request a free 24–48h digital mockup with zero setup fees.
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
