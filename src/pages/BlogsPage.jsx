import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBlogs, imageUrl } from '../services/api';
import SeoHead from '../components/ui/SeoHead';

const FALLBACK_POSTS = [
  {
    slug: 'custom-baseball-uniforms-youth-league-guide',
    title: 'Custom Baseball Uniforms Guide: Button-Up vs Pullover & Youth Leagues',
    excerpt: 'Button-up vs pullover jerseys, reinforced sliding pants, matching caps, and Youth YXS–Adult 4XL sizing with MOQ 10 sets.',
    category: 'Baseball Gear Guide',
    date: '2026-12-30',
    image: '/images/sports/baseball.webp',
  },
  {
    slug: 'custom-soccer-uniforms-clubs-schools-guide',
    title: 'Custom Soccer Uniforms for Clubs & Schools: Kits, Fabrics & Dye Lots',
    excerpt: 'Matched home, away, and keeper strips in breathable 150–160 GSM interlock with Pantone repeatability and MOQ 10 sets.',
    category: 'Soccer Gear Guide',
    date: '2026-12-30',
    image: '/images/sports/soccer.webp',
  },
  {
    slug: 'custom-volleyball-uniforms-libero-rules-guide',
    title: 'Custom Volleyball Uniforms & Contrasting Libero Jersey Guide',
    excerpt: 'Short-sleeve, cap-sleeve, and sleeveless cuts plus contrasting libero jersey planning for USA schools and clubs.',
    category: 'Volleyball Gear Guide',
    date: '2026-12-30',
    image: '/images/sports/volleyball.webp',
  },
  {
    slug: 'custom-cricket-uniforms-colored-white-kits-guide',
    title: 'Custom Cricket Uniforms: T20 Colored vs Traditional White Kits Guide',
    excerpt: 'Breathable 160–180 GSM cricket shirts and trousers with unlimited sponsor logos, MOQ 10 sets, and duty-paid USA delivery.',
    category: 'Cricket Gear Guide',
    date: '2026-12-30',
    image: '/images/sports/cricket.webp',
  },
  {
    slug: 'reversible-basketball-jerseys-bulk-guide',
    title: 'Reversible Basketball Jerseys in Bulk: Dual-Layer Fabric & Ordering Guide',
    excerpt: 'How dual-layer opaque mesh prevents bleed-through, saves budget on Home/Away kits, and ships duty paid to USA teams at MOQ 10 sets.',
    category: 'Basketball Gear Guide',
    date: '2026-12-28',
    image: '/images/hero/zarko-hero-basketball-jersey.webp',
  },
  {
    slug: 'custom-american-football-uniforms-buyer-guide',
    title: 'Custom American Football Uniforms: Padded Jerseys, Pants & Sizing Guide',
    excerpt: 'Shoulder pad clearance, 240–260 GSM cowls, 7-pad game pants, and tackle twill vs sublimation for USA gridiron teams.',
    category: 'Football Gear Guide',
    date: '2026-12-28',
    image: '/images/hero/zarko-hero-football-jersey.webp',
  },
  {
    slug: 'custom-fastpitch-softball-uniforms-girls-women-guide',
    title: 'Custom Fastpitch Softball Uniforms: Girls & Women Sizing & Style Guide',
    excerpt: 'Tailored girls’ and women’s fastpitch cuts, sliding pant durability, and tournament team orders with MOQ 10 sets and 12h free mockups.',
    category: 'Softball Gear Guide',
    date: '2026-12-28',
    image: '/images/sports/softball.webp',
  },
  {
    slug: 'rugby-jerseys-reinforced-shoulders-guide',
    title: 'Rugby Jerseys with Reinforced Shoulders: Fabric & Stitching Guide',
    excerpt: 'Why USA rugby clubs choose 280–320 GSM anti-rip poly-elastane jerseys with double-layer reinforced shoulders and triple-needle seams.',
    category: 'Rugby Gear Guide',
    date: '2026-12-26',
    image: '/images/sports/zarko-sport-rugby.jpg',
  },
  {
    slug: 'custom-wrestling-singlets-usa-teams-guide',
    title: 'Custom Wrestling Singlets for USA Teams: Fabric, Fit & Sizing Guide',
    excerpt: 'High-cut vs low-cut styles, 280 GSM four-way stretch lycra, 6-thread flatlock seams, and silicone leg grippers with MOQ 10 pieces.',
    category: 'Wrestling Gear Guide',
    date: '2026-12-26',
    image: '/images/hero/zarko-hero-wrestling-singlet.webp',
  },
  {
    slug: 'custom-uniform-moq-10-delivery-time-usa',
    title: 'MOQ 10 Custom Uniforms: Mockup, Production & USA Delivery Timeline',
    excerpt: 'Complete timeline from artwork submission and free 12-hour mockup to 15–25 day production and 4–7 day duty-paid USA delivery.',
    category: 'Ordering & Delivery',
    date: '2026-12-26',
    image: '/images/factory/zarko-factory-ddp-cargo.jpg',
  },
  {
    slug: 'basketball-uniform-cost-for-local-teams',
    title: 'Average Cost of Basketball Uniforms for Local Teams (Youth, High School & Pro)',
    excerpt: 'Compare 6-tier basketball uniform pricing (practice tees from $9.21, uniform sets from $20.19, reversible sets from $26.49) with MOQ 10 sets or pieces and free express shipping.',
    category: 'Basketball Pricing Guide',
    date: '2026-12-08',
    image: '/images/hero/zarko-hero-basketball-jersey.webp',
  },
  {
    slug: 'custom-team-uniform-cost-guide-2026',
    title: 'Custom Team Uniform Cost Guide 2026: Factory-Direct 6-Tier Pricing',
    excerpt: 'Transparent 6-tier factory pricing (10–20 up to 501–1000 pieces) with MOQ 10 sets or pieces, free express duty-paid shipping, and zero setup fees.',
    category: 'Pricing Guide',
    date: '2026-11-29',
    image: '/images/hero/zarko-hero-football-jersey.webp',
  },
  {
    slug: 'custom-sportswear-fabrics-gsm-weights-guide',
    title: 'Complete Guide to Custom Sportswear Fabrics & GSM Weights',
    excerpt: 'Compare 150 GSM pin-dot air mesh, 180–220 GSM interlock, 260 GSM tackle football dazzle, and 280–320 GSM rugby poly-elastane.',
    category: 'Fabric & GSM Guide',
    date: '2026-12-12',
    image: '/images/sports/zarko-sport-rugby.jpg',
  },
  {
    slug: 'order-custom-team-uniforms-sialkot-to-usa',
    title: 'How to Order Custom Team Uniforms from Sialkot to USA (Shipping, Sizing & Lead Time)',
    excerpt: 'Step-by-step guide covering 12-hour mockups, 10d samples, 15–25d bulk production, Youth–4XL sizing, and free 4–7d express duty-paid courier shipping.',
    category: 'USA Supply & Logistics',
    date: '2026-12-12',
    image: '/images/factory/zarko-factory-ddp-cargo.jpg',
  },
  {
    slug: 'sublimation-vs-tackle-twill-vs-screen-printing',
    title: 'Sublimation vs. Tackle Twill vs. Screen Printing: Which Is Best for Team Jerseys?',
    excerpt: 'Side-by-side comparison of durability, hand-feel, breathable wash performance, and zero-setup decoration for basketball, football, and ice hockey.',
    category: 'Decoration Specs',
    date: '2026-12-12',
    image: '/images/sports/zarko-sport-ice-hockey.jpg',
  },
  {
    slug: 'youth-club-uniform-sizing-chart-roster-guide',
    title: '2026 Youth & Club Uniform Sizing Chart & Roster Submission Guide for Coaches',
    excerpt: 'How coaches collect Youth YXS–YXL and Adult XS–5XL measurements cleanly and mix sizes in a single MOQ 10 order.',
    category: 'Coach Roster Guide',
    date: '2026-12-12',
    image: '/images/sports/zarko-sport-basketball.jpg',
  },
  {
    slug: 'launch-private-label-activewear-no-minimum',
    title: 'How Clothing Startups Launch Private Label Activewear with MOQ 10 sets or pieces',
    excerpt: 'Build OEM gym wear, compression lines, and custom woven labels starting from MOQ 10 sets or pieces without heavy inventory risk.',
    category: 'Private Label OEM',
    date: '2026-12-12',
    image: '/images/hero/zarko-hero-gym-hoodie.webp',
  },
  {
    slug: 'why-custom-sportswear-is-essential-for-modern-teams-1',
    title: 'Why Custom Sportswear Matters for Modern Teams',
    excerpt: 'How moisture-wicking fabrics, Pantone color consistency, and durable reinforced seams support school and club team performance.',
    category: 'Teamwear Guide',
    date: '2026-11-20',
    image: '/images/sports/zarko-sport-soccer.jpg',
  },
  {
    slug: 'how-to-choose-the-best-custom-wrestling-gear-for-your-team',
    title: 'How to Choose the Best Custom Wrestling Gear for Your Team',
    excerpt: 'Checklist comparing 280 GSM stretch lycra singlets, two-piece compression sets, 6-thread flatlock seams, and silicone leg grippers.',
    category: 'Wrestling Gear Guide',
    date: '2026-11-22',
    image: '/images/sports/zarko-sport-wrestling.jpg',
  },
  {
    slug: 'how-zarko-sportswear-delivers-factory',
    title: 'How Zarko Sportswear Delivers Factory Direct',
    excerpt: 'Inside our Sialkot cut-and-sew workflow: free mockup within 12 hours, MOQ 10 sets or pieces, and duty-paid express USA delivery.',
    category: 'Factory Direct',
    date: '2026-11-25',
    image: '/images/factory/zarko-factory-ddp-cargo.jpg',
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
          const merged = data.map((post) => (fallbackMap.has(post.slug) ? { ...post, ...fallbackMap.get(post.slug) } : post));
          const seen = new Set(merged.map((p) => p.slug));
          FALLBACK_POSTS.forEach((fp) => {
            if (!seen.has(fp.slug)) merged.push(fp);
          });
          setBlogs(merged);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const blogsJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        url: 'https://www.zarkosportswear.com/blogs',
        name: 'Custom Sportswear Guides & Resources | ZARKO',
        description: 'Practical guides on athletic sportswear fabrics, dye-sublimation printing, MOQ 10 pricing, sizing charts, and duty paid USA delivery.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.zarkosportswear.com/' },
          { '@type': 'ListItem', position: 2, name: 'Blogs', item: 'https://www.zarkosportswear.com/blogs' },
        ],
      },
    ],
  };

  return (
    <main className="bg-white min-h-screen text-black border-b border-black">
      <SeoHead
        title="Custom Sportswear Guides & Resources | ZARKO"
        description="Practical guides on athletic sportswear fabrics, dye-sublimation printing, MOQ 10 pricing, sizing charts, and duty paid USA delivery."
        canonical="https://www.zarkosportswear.com/blogs"
        jsonLd={blogsJsonLd}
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
