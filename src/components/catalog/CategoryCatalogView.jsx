import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getCategory, imageUrl } from '../../services/api';
import ProductCatalogCard from './ProductCatalogCard';
import CustomOrderPage from '../../pages/CustomOrderPage';
import CategoryPricingCalculator from './CategoryPricingCalculator';
import CategoryBuyerGuide from './CategoryBuyerGuide';
import CategorySeoEditorial from './CategorySeoEditorial';
import CategorySizeChart from './CategorySizeChart';
import CategorySeasonDeadlines from './CategorySeasonDeadlines';
import CategoryCaseStudies from './CategoryCaseStudies';
import CategoryFabricSpecs from './CategoryFabricSpecs';
import { categoryConfigs } from '../../data/sports-catalog.data';
import catalogProducts from '../../data/catalog-products.data.json';
import SeoHead from '../ui/SeoHead';
import { getProductUrl, getCategoryUrl } from '../../utils/seo-urls';

const SPORT_ACTION_PHOTO = {
  football: '/images/sports/zarko-sport-football.jpg',
  'flag-football': '/images/sports/zarko-sport-football.jpg',
  soccer: '/images/sports/zarko-sport-soccer.jpg',
  goalkeeper: '/images/sports/zarko-sport-soccer.jpg',
  basketball: '/images/sports/zarko-sport-basketball.jpg',
  baseball: '/images/sports/zarko-sport-baseball.jpg',
  softball: '/images/sports/zarko-sport-baseball.jpg',
  wrestling: '/images/sports/zarko-sport-wrestling.jpg',
  rugby: '/images/sports/zarko-sport-rugby.jpg',
  cricket: '/images/sports/zarko-sport-cricket.jpg',
  volleyball: '/images/sports/zarko-sport-volleyball.jpg',
  'ice-hockey': '/images/sports/zarko-sport-ice-hockey.jpg',
  hockey: '/images/sports/zarko-sport-ice-hockey.jpg',
};

const SUBCATEGORY_MAP = {
  football: ['All', 'Jerseys', 'Pants', 'Game Jerseys', 'Practice Jerseys', '7-Pad Pants', 'Compression'],
  baseball: ['All', 'Full Button Jerseys', 'Crew Neck Jerseys', 'Cage Jackets', 'Pants', 'Socks'],
  softball: ['All', 'Two Button Jerseys', 'Crew Neck Jerseys', 'Pants', 'Shorts', 'Caps'],
  basketball: ['All', 'Reversible Uniforms', 'Jerseys', 'Shorts', 'Warm-Up Suits'],
  soccer: ['All', 'Jerseys', 'Shorts', 'Goalkeeper Kits', 'Tracksuits'],
  volleyball: ['All', 'Jerseys', 'Sleeveless Tops', 'Shorts'],
  'ice-hockey': ['All', 'Sweaters', 'Jerseys', 'Socks'],
  'field-hockey': ['All', 'Uniforms', 'Racerbacks', 'Skorts & Kilts', 'Pinnies', 'Outerwear'],
  lacrosse: ['All', 'Jerseys', 'Shorts', 'Skorts', 'Tanktops'],
  streetwear: ['All', 'Hoodies', 'Polo Shirts', 'Pullovers', 'Sweatshirts', 'Tracksuits'],
  cricket: ['All', 'T20 Jerseys', 'Test Shirts', 'Match Pants', 'Training Kits'],
  rugby: ['All', 'Rugby Jerseys', 'Rugby Shorts', 'Training Tops'],
  wrestling: ['All', 'Singlets', '2-Piece Sets', 'Compression Tops', 'Gear'],
  gym: ['All', 'Tops & Tees', 'Shorts', 'Compression Tights', 'Hoodies'],
  running: ['All', 'Running Singlets', 'Track Shorts', 'Jackets'],
  tennis: ['All', 'Polos', 'Skorts & Shorts', 'Warm-ups'],
  caps: ['All', 'Snapback Caps', 'Baseball Caps', 'Visors'],
  bags: ['All', 'Duffel Bags', 'Backpacks', 'Team Gear Bags'],
  gloves: ['All', 'Batting Gloves', 'Goalkeeper Gloves', 'Training Gloves'],
  goalkeeper: ['All', 'Padded Jerseys', 'Padded Pants', 'Padded Shorts', 'Goalkeeper Gloves'],
  shoes: ['All', 'Pro Socks', 'Athletic Footwear'],
};

const matchesSubcategory = (prod, sub) => {
  if (!sub || sub === 'All') return true;
  const s = sub.trim().toLowerCase();
  if (prod.subcategory) {
    const pSub = prod.subcategory.trim().toLowerCase();
    if (pSub === s || pSub.includes(s) || s.includes(pSub)) return true;
  }
  const target = `${prod.name || ''} ${prod.description || ''} ${prod.category || ''} ${prod.subcategory || ''}`.toLowerCase();
  const words = s.split(/\s+|&|\/|-/).filter((w) => w.length > 2 && w !== 'all' && w !== 'custom');
  if (words.length === 0) return true;
  return words.some((w) => {
    const stem = w.endsWith('s') ? w.slice(0, -1) : w;
    return target.includes(stem);
  });
};

export default function CategoryCatalogView({ slug }) {
  const fallbackConfig = useMemo(() => {
    const cfg = categoryConfigs[slug];
    const curated = catalogProducts.filter(
      (p) => p.sport?.toLowerCase() === slug?.toLowerCase()
    );
    if (!cfg && curated.length === 0) return null;
    const baseProducts = curated.length > 0 ? curated : cfg?.products || [];
    return {
      ...(cfg || {}),
      name: cfg?.name || `${slug.replace(/-/g, ' ')} Uniforms`,
      description: cfg?.heroDescription || cfg?.description,
      products: baseProducts,
    };
  }, [slug]);

  const [data, setData] = useState(fallbackConfig);
  const [loading, setLoading] = useState(!fallbackConfig);
  const [error, setError] = useState('');

  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [selectedSub, setSelectedSub] = useState(searchParams.get('sub') || 'All');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');

  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [quickViewSize, setQuickViewSize] = useState('L');
  const [quickViewVolume, setQuickViewVolume] = useState('1–20 Pcs (No Min)');
  const [activeFaq, setActiveFaq] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedSub(searchParams.get('sub') || 'All');
    setSearchTerm(searchParams.get('q') || '');
    setSortBy('featured');
  }, [slug, searchParams]);

  useEffect(() => {
    let mounted = true;
    const curatedForSport = catalogProducts.filter(
      (p) => p.sport?.toLowerCase() === slug?.toLowerCase()
    );

    if (fallbackConfig) {
      setData(fallbackConfig);
      setLoading(false);
    } else {
      setLoading(true);
    }

    getCategory(slug)
      .then((d) => {
        if (!mounted) return;
        const apiProducts = Array.isArray(d.products) && d.products.length > 0 ? d.products : [];
        const resolvedProducts = curatedForSport.length > 0 ? curatedForSport : apiProducts.length > 0 ? apiProducts : fallbackConfig?.products || [];
        setData({
          ...(fallbackConfig || {}),
          ...d,
          description: fallbackConfig?.description || d.description,
          products: resolvedProducts,
        });
        setError('');
      })
      .catch(() => {
        if (!mounted) return;
        if (fallbackConfig) {
          setData(fallbackConfig);
          setError('');
        } else {
          setError('Category not found');
        }
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, [slug, fallbackConfig]);

  const cleanSport = useMemo(() => {
    const slugMap = {
      soccer: 'Soccer',
      football: 'American Football',
      basketball: 'Basketball',
      baseball: 'Baseball',
      volleyball: 'Volleyball',
      softball: 'Softball',
      'ice-hockey': 'Ice Hockey',
      hockey: 'Field Hockey',
      cricket: 'Cricket',
      wrestling: 'Wrestling',
      rugby: 'Rugby',
      tennis: 'Tennis',
      running: 'Running',
      gym: 'Gym & Fitness',
      lacrosse: 'Lacrosse',
      streetwear: 'Streetwear',
      shoes: 'Athletic Shoes',
      gloves: 'Sports Gloves',
      goalkeeper: 'Goalkeeper',
      caps: 'Caps & Headwear',
      bags: 'Sports Bags',
      'flag-football': 'Flag Football',
      esports: 'Esports',
    };
    if (slug && slugMap[slug]) return slugMap[slug];
    return data?.name || 'Sportswear';
  }, [slug, data?.name]);

  const subcategories = useMemo(() => {
    const fromProducts = Array.isArray(data?.products)
      ? [...new Set(data.products.map((p) => p.category || p.subcategory).filter(Boolean))]
      : [];
    const base = SUBCATEGORY_MAP[slug] ? [...SUBCATEGORY_MAP[slug]] : ['All', 'Jerseys'];
    const set = new Set(base);
    fromProducts.forEach((sub) => set.add(sub));
    return Array.from(set);
  }, [slug, data?.products]);

  const filteredProducts = useMemo(() => {
    const list = data?.products || [];
    if (!Array.isArray(list)) return [];

    let result = list.filter((p) => {
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        (p.name && p.name.toLowerCase().includes(q)) ||
        (p.description && p.description.toLowerCase().includes(q));
      const matchesSub = matchesSubcategory(p, selectedSub);
      return matchesSearch && matchesSub;
    });

    if (sortBy === 'name-asc') {
      result = [...result].sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    } else if (sortBy === 'name-desc') {
      result = [...result].sort((a, b) => (b.name || '').localeCompare(a.name || ''));
    }
    return result;
  }, [data?.products, searchTerm, selectedSub, sortBy]);

  if (loading) {
    return (
      <main className="min-h-[60vh] bg-white flex items-center justify-center px-4 py-24">
        <div className="border border-black px-6 py-4 font-sans text-xs uppercase tracking-widest text-black rounded-[6px]">
          Loading {cleanSport} Catalog...
        </div>
      </main>
    );
  }

  if (error && !data) {
    return (
      <main className="max-w-[1280px] mx-auto px-4 py-24 text-center">
        <div className="inline-block border border-black bg-[#F5F5F5] px-6 py-3 font-sans text-xs uppercase rounded-[6px]">
          {error}
        </div>
      </main>
    );
  }

  const TIER1_SEO_OVERRIDES = {
    soccer: {
      title: 'Custom Soccer Uniforms Manufacturer USA | MOQ 10 | Zarko',
      description: 'Custom soccer uniforms for USA schools, clubs and academies. MOQ 10 sets, free mockup in 12 hours, factory direct pricing, duty paid USA delivery.',
      h1: 'Custom Soccer Uniforms for USA Schools and Clubs',
      lead: 'Custom soccer uniforms manufactured direct in Sialkot, Pakistan for USA schools, clubs, and academies. Minimum order 10 sets, free mockup within 12 hours, and duty paid USA delivery.',
    },
    football: {
      title: 'Custom Football Uniforms Manufacturer USA | MOQ 10 | Zarko',
      description: 'Custom American football uniforms for USA schools and clubs. MOQ 10 sets, free mockup in 12 hours, factory direct pricing and duty paid USA delivery.',
      h1: 'Custom American Football Uniforms for USA Teams',
      lead: 'Custom American football uniforms built for USA schools and clubs with double-ply yokes and game pants. Minimum order 10 sets, free mockup within 12 hours, and duty paid USA delivery.',
    },
    basketball: {
      title: 'Custom Basketball Uniforms Manufacturer USA | MOQ 10 | Zarko',
      description: 'Custom basketball uniforms and reversible jerseys for USA teams. MOQ 10 sets, free mockup in 12 hours, factory direct pricing, duty paid USA delivery.',
      h1: 'Custom Basketball Uniforms Manufacturer for USA Teams',
      lead: 'Custom basketball uniforms manufacturer serving USA schools, AAU teams, and clubs. Reversible jerseys and jersey-short sets with MOQ 10 sets, free mockup within 12 hours, and duty paid USA delivery.',
    },
    rugby: {
      title: 'Custom Rugby Jerseys Manufacturer USA | MOQ 10 | Zarko',
      description: 'Custom rugby jerseys with reinforced shoulders for USA clubs. MOQ 10 sets, free mockup in 12 hours, factory direct pricing and duty paid USA delivery.',
      h1: 'Custom Rugby Jerseys for USA Clubs and Teams',
      lead: 'Custom rugby jerseys with reinforced shoulders and heavy-duty stitching for USA clubs. Minimum order 10 sets, free mockup within 12 hours, and duty paid USA delivery.',
    },
    wrestling: {
      title: 'Custom Wrestling Singlets Manufacturer USA | MOQ 10 | Zarko',
      description: 'Custom wrestling singlets for USA schools, clubs and teams. MOQ 10 pieces, free mockup in 12 hours, factory direct pricing, duty paid USA delivery.',
      h1: 'Custom Wrestling Singlets for USA Teams',
      lead: 'Custom wrestling singlets manufacturer for USA schools, clubs, and teams. 280 GSM stretch lycra, MOQ 10 pieces, free mockup within 12 hours, and duty paid USA delivery.',
    },
    cricket: {
      title: 'Custom Cricket Uniforms Manufacturer USA | MOQ 10 | Zarko',
      description: 'Custom cricket uniforms for USA clubs, leagues and academies. MOQ 10 sets, free mockup in 12 hours, factory direct pricing, duty paid USA delivery.',
      h1: 'Custom Cricket Uniforms for USA Clubs and Leagues',
      lead: 'Custom cricket uniforms in colored T20 kits and match whites for USA clubs and academies. Minimum order 10 sets, free mockup within 12 hours, and duty paid USA delivery.',
    },
    baseball: {
      title: 'Custom Baseball Uniforms Manufacturer USA | MOQ 10 | Zarko',
      description: 'Custom baseball uniforms for USA schools, leagues and clubs. MOQ 10 sets, free mockup in 12 hours, factory direct pricing and duty paid USA delivery.',
      h1: 'Custom Baseball Uniforms for USA Schools and Leagues',
      lead: 'Custom button-up and pullover baseball uniforms, pants, and caps for USA schools and youth leagues. Minimum order 10 sets, free mockup within 12 hours, and duty paid USA delivery.',
    },
    softball: {
      title: 'Custom Softball Uniforms Manufacturer USA | MOQ 10 | Zarko',
      description: 'Custom fastpitch softball uniforms for USA teams and schools. MOQ 10 sets, free mockup in 12 hours, factory direct pricing, duty paid USA delivery.',
      h1: 'Custom Fastpitch Softball Uniforms for USA Teams',
      lead: 'Custom fastpitch softball uniforms graded for girls and women sizing with matching pants and socks. Minimum order 10 sets, free mockup within 12 hours, and duty paid USA delivery.',
    },
    volleyball: {
      title: 'Custom Volleyball Uniforms Manufacturer USA | MOQ 10 | Zarko',
      description: 'Custom volleyball uniforms for USA schools, clubs and teams. MOQ 10 sets, free mockup in 12 hours, factory direct pricing, duty paid USA delivery.',
      h1: 'Custom Volleyball Uniforms for USA Schools and Clubs',
      lead: 'Custom volleyball jersey and shorts sets plus contrasting libero jerseys for USA schools and clubs. Minimum order 10 sets, free mockup within 12 hours, and duty paid USA delivery.',
    },
  };
  const tier1Override = TIER1_SEO_OVERRIDES[(slug || '').toLowerCase()] || null;
  const pageTitle = tier1Override?.title || fallbackConfig?.seoTitle || `Custom ${cleanSport} Uniforms | ZARKO`;
  const pageDescription =
    tier1Override?.description ||
    fallbackConfig?.seoDescription ||
    `Order custom ${cleanSport.toLowerCase()} uniforms direct from Sialkot. MOQ 10 sets or pieces, all-inclusive pricing, free mockup within 12 hours & free express shipping.`;
  const canonicalCategoryUrl = `https://www.zarkosportswear.com${getCategoryUrl(slug)}`;

  const SPORT_SPECIFIC_FAQS = {
    football: [
      {
        q: 'Do custom football jerseys clear varsity shoulder pads?',
        a: 'Yes. Game cuts are graded over standard varsity and youth shoulder pads with bar-tacked double-ply yokes and stretch side panels.',
      },
      {
        q: 'Can we order tackle twill numbers alongside sublimated jerseys?',
        a: 'Yes. Choose lightweight 4K full-dye sublimation or sewn multi-layer tackle twill numbers and crests on 240–260 GSM interlock.',
      },
      {
        q: 'Do you manufacture 7-pad slotted and integrated football pants?',
        a: 'Yes. Both slotted belt-tunnel pants and integrated 7-pad game pants are made in matching Pantone shades with MOQ 10 sets or pieces (order from 10 sets).',
      },
      {
        q: 'How long do custom football uniform orders take?',
        a: 'Free digital mockups arrive within 12 hours with unlimited revisions and no setup fees. Bulk production takes 15–25 days (10 days for a sample), and free express shipping takes 4–7 days via DHL, FedEx, or UPS.',
      },
    ],
    soccer: [
      {
        q: 'What fabric weight is used for custom soccer uniforms?',
        a: 'Match jerseys use 150–160 GSM breathable moisture-wicking interlock with perforated side mesh, paired with 160 GSM matte shorts.',
      },
      {
        q: 'Can we include contrasting goalkeeper kits in our club order?',
        a: 'Yes. Goalkeeper tops and padded shorts can be added to the same dye-matched order with high-visibility IFAB Law 4 colours.',
      },
      {
        q: 'Are numbers and club crests included without extra screen charges?',
        a: 'Yes. All prices are all-inclusive covering fabric, cut and sew, names, numbers, logos, private labelling, packaging, free express shipping, and import duty—zero design or setup fees.',
      },
      {
        q: 'Can clubs reorder single replacement soccer jerseys mid-season?',
        a: 'Yes. There is MOQ 10 sets on initial orders or reorders—order even 10 sets if that is all you need, colour-matched to your original archive.',
      },
    ],
    basketball: [
      {
        q: 'Do you make dual-layer reversible basketball uniforms?',
        a: 'Yes. Reversible sets use two layers of lightweight 150 GSM air mesh so scrimmage and tournament teams stay cool on both sides.',
      },
      {
        q: 'Are jersey numbers and armholes NFHS Rule 3-4 compliant?',
        a: 'Yes. Front and back number heights, contrast borders, and wide shooter or women’s contoured armholes meet NFHS and NCAA guidelines.',
      },
      {
        q: 'What is the minimum order for AAU or school basketball sets?',
        a: 'There is MOQ 10 sets or pieces—order one piece or full rosters across Youth YXS–YXL and Adult XS–4XL. Six volume tiers run from 1–20 up to 501–1000 pieces.',
      },
      {
        q: 'Can we choose V-neck or round-neck basketball collars?',
        a: 'Yes. V-neck, round-neck, and wishbone collars are available in sublimated knit or striped rib trim at all-inclusive pricing.',
      },
    ],
    rugby: [
      {
        q: 'How strong are Zarko custom rugby jerseys in scrums and tackles?',
        a: 'Our match rugby jerseys use 280–320 GSM poly-elastane collision fabric with triple-needle bar-tacked stress zones and reinforced neck loops.',
      },
      {
        q: 'Do rugby shorts come in heavy cotton-twill or ripstop?',
        a: 'Yes. Choose heavy cotton-twill or reinforced stretch ripstop rugby shorts with bar-tacked side slits and inner gripper waists.',
      },
      {
        q: 'Can we mix tight forward-pack cuts and semi-fit back cuts?',
        a: 'Yes. You can specify snug pro-fit or semi-fit sizing across any roster size with minimum order 10 sets or pieces (10 sets).',
      },
      {
        q: 'Are sponsor logos and club crests sublimated into the shirt?',
        a: 'Yes. Full-dye sublimation infuses graphics directly into the 320 GSM blend—all names, numbers, crests, private labelling, free express shipping, and import duty are included.',
      },
    ],
    wrestling: [
      {
        q: 'Are Zarko wrestling singlets NFHS and USA Wrestling compliant?',
        a: 'Yes. Cut lines, underarm depth, contrast zones, and non-slip silicone leg grippers follow NFHS and USA Wrestling competition rules.',
      },
      {
        q: 'Do sublimated graphics turn white when 280 GSM lycra stretches?',
        a: 'No. We use high-density penetration sublimation on 92/8 poly-elastane so deep blacks and school colours hold coverage under mat stretch.',
      },
      {
        q: 'Can teams order 2-piece compression shirts and fight shorts?',
        a: 'Yes. Both traditional one-piece singlets and sanctioned 2-piece compression gear are available with MOQ 10 sets or pieces (order from 10 sets).',
      },
      {
        q: 'How are seams finished to prevent mat burn?',
        a: 'Every singlet uses flush 6-thread flatlock stitching so interior seams sit smooth against the skin.',
      },
    ],
    'ice-hockey': [
      {
        q: 'What fabric weight do your custom ice hockey uniforms use?',
        a: 'Our ice hockey uniforms and jerseys are cut from 220–260 GSM heavyweight air-knit polyester with double-layer elbows and reinforced shoulder yokes.',
      },
      {
        q: 'Do you manufacture oversized goalie cuts and lace-up pro collars?',
        a: 'Yes. We offer skater cuts (S–3XL), dedicated Goalie cuts, lace-up or V-neck collars, and integrated fight straps on pro-spec hockey orders.',
      },
      {
        q: 'Can teams choose stitched tackle twill crests over sublimation?',
        a: 'Yes. Order crisp 4K full-dye sublimation with unlimited artwork or stitched tackle twill crests and player numbers, with zero design or setup fees.',
      },
      {
        q: 'What is the minimum order for custom ice hockey jerseys and socks?',
        a: 'Minimum order is 10 sets or pieces., with reorders also zero minimum. All prices include free express duty-paid delivery in 4–7 days via DHL, FedEx, or UPS across 50+ countries.',
      },
    ],
  };

  const faqs = SPORT_SPECIFIC_FAQS[(slug || '').toLowerCase()] || [
    {
      q: `What is the minimum order for custom ${cleanSport.toLowerCase()} uniforms?`,
      a: `There is MOQ 10 sets or pieces for custom ${cleanSport.toLowerCase()} apparel—order from 10 sets up to 1000+ pieces across six volume tiers, and reorders carry zero minimum.`,
    },
    {
      q: `How do I customize ${cleanSport.toLowerCase()} colours, logos, and player numbers?`,
      a: 'Share your crest and colour notes for a free digital mockup within 12 hours with unlimited revisions and no design or setup fees, or use our 3D Kit Builder.',
    },
    {
      q: 'What production and shipping timeline should our program plan for?',
      a: 'Samples finish in 10 days (credited in full against bulk orders). Bulk production runs 15–25 days after mockup approval, plus free 4–7 day express duty-paid delivery via DHL, FedEx, or UPS across 50+ countries.',
    },
    {
      q: 'What is included in your listed uniform price?',
      a: 'Every listed USD price is all-inclusive: fabric, cut & sew, names, numbers, logos, private labelling, packaging, free express shipping, and import duty. Payment is 50% deposit and 50% before dispatch (orders under $500 paid in full upfront); quotes valid 30 days.',
    },
  ];

  const relatedSports = [
    { slug: 'basketball', label: 'Custom Basketball Jerseys & Uniforms', to: '/custom-basketball-uniforms' },
    { slug: 'volleyball', label: 'Custom Volleyball Uniforms', to: '/custom-volleyball-uniforms' },
    { slug: 'softball', label: 'Custom Softball Uniforms', to: '/custom-softball-uniforms' },
    { slug: 'ice-hockey', label: 'Ice Hockey Uniforms & Jerseys', to: '/custom-ice-hockey-uniforms' },
    { slug: 'football', label: 'Custom Football Uniforms', to: '/custom-football-uniforms' },
    { slug: 'soccer', label: 'Custom Soccer Uniforms', to: '/custom-soccer-uniforms' },
  ].filter((item) => item.slug !== (slug || '').toLowerCase());

  const pricedValues = filteredProducts.flatMap((p) => {
    if (p?.isQuoteOnly || !Array.isArray(p?.tiers) || p.tiers.length === 0) return [];
    return p.tiers.map((t) => Number(t.price)).filter((v) => Number.isFinite(v) && v > 0);
  });

  const schemaOffer = pricedValues.length > 0
    ? {
        '@type': 'AggregateOffer',
        priceCurrency: 'USD',
        lowPrice: Math.min(...pricedValues).toFixed(2),
        highPrice: Math.max(...pricedValues).toFixed(2),
        offerCount: String(filteredProducts.length || 12),
        availability: 'https://schema.org/InStock',
        url: canonicalCategoryUrl,
      }
    : {
        '@type': 'Offer',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: canonicalCategoryUrl,
      };

  const categoryJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalCategoryUrl}#collection`,
        name: pageTitle,
        description: pageDescription,
        url: canonicalCategoryUrl,
        isPartOf: { '@id': 'https://www.zarkosportswear.com/#website' },
      },
      {
        '@type': 'Product',
        name: fallbackConfig?.h1Title || `Custom ${cleanSport} Uniforms`,
        description: pageDescription,
        image: `https://www.zarkosportswear.com${SPORT_ACTION_PHOTO[slug] || '/images/hero/zarko-hero-football-jersey.webp'}`,
        brand: { '@type': 'Brand', name: 'Zarko Sportswear' },
        manufacturer: { '@id': 'https://www.zarkosportswear.com/#organization' },
        category: `${cleanSport} Teamwear`,
        offers: schemaOffer,
      },
      {
        '@type': 'Service',
        serviceType: `Custom ${cleanSport} Uniform & Jersey Manufacturing`,
        provider: { '@id': 'https://www.zarkosportswear.com/#organization' },
        areaServed: ['US', 'GB', 'CA', 'AU'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.zarkosportswear.com/' },
          { '@type': 'ListItem', position: 2, name: `Custom ${cleanSport} Uniforms`, item: canonicalCategoryUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  return (
    <main className="bg-white min-h-screen text-black">
      <SeoHead
        title={pageTitle}
        description={pageDescription}
        canonical={canonicalCategoryUrl}
        keywords={fallbackConfig?.seoKeywords || `custom ${cleanSport.toLowerCase()} uniforms, ${cleanSport.toLowerCase()} jersey supplier, sublimated teamwear`}
        jsonLd={categoryJsonLd}
      />

      {/* Category Header with Full-Bleed Sport Action Background Photograph */}
      <section className="relative w-full bg-black text-white border-b border-black py-14 sm:py-20 overflow-hidden">
        <img
          src={SPORT_ACTION_PHOTO[slug] || '/images/fullwidth/hero_stadium.jpg'}
          alt={`Custom sublimated ${cleanSport.toLowerCase()} uniform action showcase — Zarko Sportswear`}
          width={1440}
          height={640}
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = '/images/fullwidth/hero_stadium.jpg';
          }}
        />
        {/* Readability Scrim Preserving Natural Sport Photography */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/35"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <nav aria-label="Breadcrumb" className="font-sans text-[11px] uppercase tracking-wider text-white/75 flex items-center gap-2">
              <Link to="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <span className="text-white font-semibold">{cleanSport}</span>
            </nav>

            <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] text-white">
              {tier1Override?.h1 || fallbackConfig?.h1Title || `Custom ${cleanSport} Uniforms`}
            </h1>

            <p className="text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">
              {tier1Override?.lead ||
                data?.description ||
                `Factory-direct custom ${cleanSport.toLowerCase()} jerseys, pants, and team kits manufactured in Sialkot with MOQ 10 sets or pieces, free mockup within 12 hours, and duty paid USA delivery.`}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#quote-form-section"
                className="h-11 px-6 bg-white text-black border border-white hover:bg-black hover:text-white font-sans text-xs font-semibold uppercase tracking-widest inline-flex items-center transition-colors rounded-[6px]"
              >
                Get a Quote
              </a>
              <Link
                to="/builder"
                className="h-11 px-6 bg-black/70 text-white border border-white hover:bg-white hover:text-black font-sans text-xs font-semibold uppercase tracking-widest inline-flex items-center transition-colors rounded-[6px]"
              >
                Open 3D Builder
              </Link>
              <a
                href={`https://wa.me/923039200750?text=${encodeURIComponent(
                  `Hello Zarko Sportswear, I want a factory quote for custom ${cleanSport} uniforms.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-6 bg-black/50 text-white border border-white/50 hover:border-white font-sans text-xs font-semibold uppercase tracking-widest inline-flex items-center transition-colors rounded-[6px]"
              >
                WhatsApp +92 303 9200750
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Rugby Reinforced Shoulders Section (Push #1 near-first-page keyword) */}
      {(slug || '').toLowerCase() === 'rugby' && (
        <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-10">
          <div className="border border-black bg-[#FAFAFA] p-6 sm:p-8 rounded-[6px] space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-black">
              Rugby Jerseys with Reinforced Shoulders
            </h2>
            <p className="text-sm sm:text-base text-[#333333] max-w-4xl leading-relaxed">
              Built for high-impact scrums, rucks, and tackles, our custom rugby jerseys feature double-layer reinforced shoulder panels cut from heavyweight 280–320 GSM poly-elastane knit. Every high-stress contact zone—collar loop, shoulder yoke, sleeve gusset, and side seam—is bar-tacked and triple-needle stitched to resist grabbing and tearing across full seasons.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs sm:text-sm">
              <div className="bg-white border border-[#E5E5E5] p-4 rounded-[6px]">
                <strong className="uppercase block mb-1 text-black">Heavy Fabric &amp; Strong Stitching</strong>
                <span className="text-[#525252]">280–320 GSM anti-rip poly-elastane with flatlock &amp; reinforced bar-tacked contact seams.</span>
              </div>
              <div className="bg-white border border-[#E5E5E5] p-4 rounded-[6px]">
                <strong className="uppercase block mb-1 text-black">Jersey, Shorts and Socks Sets</strong>
                <span className="text-[#525252]">Match jerseys paired with reinforced rugby shorts and knit team socks, Pantone matched from one dye batch.</span>
              </div>
              <div className="bg-white border border-[#E5E5E5] p-4 rounded-[6px]">
                <strong className="uppercase block mb-1 text-black">Youth and Adult Sizes · MOQ 10</strong>
                <span className="text-[#525252]">Mix Youth YXS–YXL and Adult XS–4XL with free mockup within 12 hours and duty paid USA delivery.</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Catalog Toolbar & Grid */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-10 sm:py-12">
        <div className="border border-black bg-[#FAFAFA] p-3 sm:p-4 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-[6px]">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="category-cut-select" className="sr-only">Filter category</label>
            <select
              id="category-cut-select"
              value={selectedSub}
              onChange={(e) => {
                const sub = e.target.value;
                setSelectedSub(sub);
                const next = new URLSearchParams(searchParams);
                if (sub === 'All') next.delete('sub');
                else next.set('sub', sub);
                setSearchParams(next);
              }}
              className="h-10 px-3 bg-white border border-black font-sans text-xs uppercase text-black focus:outline-none rounded-[6px]"
            >
              {subcategories.map((sub) => (
                <option key={sub} value={sub}>
                  {sub === 'All' ? `All ${cleanSport} Items` : sub}
                </option>
              ))}
            </select>

            {(selectedSub !== 'All' || searchTerm) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedSub('All');
                  setSearchTerm('');
                  setSearchParams({});
                }}
                className="h-10 px-3 border border-black bg-white hover:bg-black hover:text-white font-sans text-xs uppercase cursor-pointer rounded-[6px]"
              >
                Reset
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search ${cleanSport.toLowerCase()}...`}
              aria-label={`Search ${cleanSport} catalog`}
              className="h-10 px-3 bg-white border border-black text-xs text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="h-10 px-3 bg-white border border-black font-sans text-xs uppercase text-black focus:outline-none rounded-[6px]"
            >
              <option value="featured">Featured</option>
              <option value="name-asc">A &rarr; Z</option>
              <option value="name-desc">Z &rarr; A</option>
            </select>

            <div className="flex border border-black rounded-[6px]">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`h-10 px-3 font-sans text-xs uppercase cursor-pointer ${
                  viewMode === 'grid' ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                Grid
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`h-10 px-3 font-sans text-xs uppercase border-l border-black cursor-pointer ${
                  viewMode === 'list' ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                List
              </button>
            </div>

            <span className="font-sans text-xs text-[#525252] px-2">
              {filteredProducts.length} Items
            </span>
          </div>
        </div>

        {/* Product Grid */}
        <section aria-labelledby="catalog-designs-heading">
          <h2 id="catalog-designs-heading" className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-black mb-6">
            Custom {cleanSport} Uniform Designs
          </h2>
          {filteredProducts.length > 0 ? (
            <div
              className={
                viewMode === 'list'
                  ? 'space-y-4'
                  : 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5'
              }
            >
              {filteredProducts.map((product, index) => (
                <ProductCatalogCard
                  key={product.id || `${product.name}-${index}`}
                  id={product.id}
                  image={product.image}
                  name={product.name}
                  description={product.description}
                  price={product.price}
                  discount={product.discount}
                  categorySlug={slug}
                  sportName={cleanSport}
                  onQuickView={setQuickViewProduct}
                  viewMode={viewMode}
                />
              ))}
            </div>
          ) : (
            <div className="border border-black bg-[#FAFAFA] p-10 text-center max-w-lg mx-auto space-y-4 rounded-[6px]">
              <p className="font-display text-2xl font-bold uppercase text-black">
                No Matching Designs
              </p>
              <p className="text-xs text-[#525252]">
                No items matched your filter criteria. Reset filters to view all {cleanSport} uniform layouts.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSub('All');
                  setSearchTerm('');
                  setSearchParams({});
                }}
                className="px-5 py-2.5 bg-black text-white font-sans text-xs uppercase tracking-widest cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        {/* Supporting B2B Conversion Sections */}
        <CategoryPricingCalculator slug={slug} cleanSport={cleanSport} />
        <CategoryBuyerGuide slug={slug} cleanSport={cleanSport} />
        <CategorySeoEditorial slug={slug} cleanSport={cleanSport} />
        <CategorySizeChart cleanSport={cleanSport} />
        <CategorySeasonDeadlines cleanSport={cleanSport} />
        <CategoryFabricSpecs cleanSport={cleanSport} slug={slug} />
        <CategoryCaseStudies cleanSport={cleanSport} />

        {/* FAQ Accordion */}
        <section className="py-10 sm:py-12 border-t border-[#E5E5E5]">
          <div className="mb-6 border-b border-black pb-4">
            <h2 className="font-display text-3xl font-extrabold uppercase text-black">
              {cleanSport} Ordering FAQ
            </h2>
          </div>

          <div className="divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={faq.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? -1 : idx)}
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

        {/* Related Sports Cross-Links */}
        <section className="py-8 border-t border-[#E5E5E5] space-y-4">
          <h2 className="font-display text-2xl font-extrabold uppercase text-black">
            Related Sublimated Teamwear &amp; Sports Uniforms
          </h2>
          <nav aria-label="Related sports categories" className="flex flex-wrap gap-2.5 font-sans text-xs">
            {relatedSports.map((rel) => (
              <Link
                key={rel.slug}
                to={rel.to}
                className="px-3.5 py-2 border border-[#E5E5E5] hover:border-black bg-[#FAFAFA] hover:bg-black hover:text-white rounded-[6px] transition-colors"
              >
                {rel.label} &rarr;
              </Link>
            ))}
            <Link
              to="/products"
              className="px-3.5 py-2 border border-black bg-white text-black hover:bg-black hover:text-white rounded-[6px] transition-colors font-semibold"
            >
              All Custom Uniforms &rarr;
            </Link>
          </nav>
        </section>

        {/* Embedded Custom Order Form */}
        <section id="quote-form-section" className="my-12 scroll-mt-24">
          <div className="mb-6">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-black">
              Start Your Custom {cleanSport} Order
            </h2>
          </div>
          <CustomOrderPage isEmbedded={true} preselectedSport={cleanSport} />
        </section>
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-black/75 flex items-center justify-center p-4"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-white border border-black grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto rounded-[6px]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close modal"
              className="absolute top-3 right-3 z-10 w-8 h-8 border border-black bg-white text-black hover:bg-black hover:text-white font-sans text-xs cursor-pointer rounded-[6px]"
            >
              X
            </button>

            <div className="p-8 bg-[#FAFAFA] border-b md:border-b-0 md:border-r border-[#E5E5E5] flex items-center justify-center">
              <img
                src={imageUrl(quickViewProduct.image || '/images/zarko-placeholder-garment.jpg', {
                  width: 800,
                  quality: 'auto:best',
                })}
                alt={`Custom sublimated ${quickViewProduct.name} for ${cleanSport.toLowerCase()} teams — Zarko Sportswear`}
                width={320}
                height={320}
                className="max-h-72 object-contain"
              />
            </div>

            <div className="p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-2 pr-6">
                <span className="font-sans text-[10px] uppercase tracking-widest text-[#525252] block">
                  {cleanSport} • OEM Factory Spec
                </span>
                <p className="font-display text-2xl font-bold uppercase text-black">
                  {quickViewProduct.name}
                </p>
                <p className="text-xs text-[#525252]">
                  {quickViewProduct.description ||
                    '240-260 GSM interlock polyester, NFHS regulation cut, and 4K molecular dye-sublimation.'}
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <span className="font-sans text-[10px] uppercase text-[#525252] block mb-1">
                    Sample Size
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {['S', 'M', 'L', 'XL', '2XL', '3XL'].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setQuickViewSize(s)}
                        className={`px-2.5 py-1 border font-sans text-xs cursor-pointer ${
                          quickViewSize === s
                            ? 'bg-black text-white border-black'
                            : 'bg-white text-black border-[#E5E5E5]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="font-sans text-[10px] uppercase text-[#525252] block mb-1">
                    Volume
                  </span>
                  <div className="grid grid-cols-2 gap-1">
                    {['1–20 Pcs (No Min)', '21–50 Pcs', '51–100 Pcs', '101–200 Pcs', '201–500 Pcs', '501–1000 Pcs'].map((vol) => (
                      <button
                        key={vol}
                        type="button"
                        onClick={() => setQuickViewVolume(vol)}
                        className={`p-1.5 border font-sans text-[11px] cursor-pointer ${
                          quickViewVolume === vol
                            ? 'bg-black text-white border-black'
                            : 'bg-white text-black border-[#E5E5E5]'
                        }`}
                      >
                        {vol}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <a
                  href={`https://wa.me/923039200750?text=${encodeURIComponent(
                    `Hi Zarko Sportswear, quote requested for ${quickViewProduct.name} (Size: ${quickViewSize}, Volume: ${quickViewVolume}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs uppercase tracking-widest flex items-center justify-center transition-colors rounded-[6px]"
                >
                  WhatsApp Quote (+92 303 9200750)
                </a>
                <Link
                  to={getProductUrl(quickViewProduct, slug)}
                  state={{ product: quickViewProduct }}
                  className="w-full h-10 bg-white text-black border border-black hover:bg-[#F5F5F5] font-sans text-xs uppercase tracking-widest flex items-center justify-center transition-colors rounded-[6px]"
                >
                  Open Full Spec Page &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
