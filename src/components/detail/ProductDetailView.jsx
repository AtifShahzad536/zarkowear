import React, { useEffect, useState, useMemo } from 'react';
import { useLocation, Link, useParams } from 'react-router-dom';
import { imageUrl, getCategories, submitContactInquiry } from '../../services/api';
import toast from 'react-hot-toast';
import SizeChartModal from './SizeChartModal';
import SeoHead from '../ui/SeoHead';
import ProductCatalogCard from '../catalog/ProductCatalogCard';
import catalogProducts from '../../data/catalog-products.data.json';
import { categoryConfigs } from '../../data/sports-catalog.data';
import DetailPricingCalculator from './DetailPricingCalculator';
import DetailComparisonTable from './DetailComparisonTable';
import DetailCareGuide from './DetailCareGuide';
import DetailFaqAccordion from './DetailFaqAccordion';
import { PARENT_TO_SPORT_MAP, buildProductSlug, getCategoryUrl, getProductUrl } from '../../utils/seo-urls';

const defaultProduct = {
  name: 'Complete Squad Custom Teamwear Bundle',
  image: '/images/hero/zarko-hero-football-jersey.webp',
  description: 'End-to-end bespoke bundle: Sublimated match jersey, match shorts, warm-up tee, tracksuit, and kit bag.',
  sport: 'football',
  categorySlug: 'football',
};

const cleanSlug = (name) => {
  if (!name) return '';
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
};

const COLOR_SCHEMES = [
  'Custom Team Pantone Matching',
  'Black / White',
  'Navy / White',
  'Charcoal / Chalk',
  'Black / Slate',
];

const CUSTOMIZATION_OPTIONS = [
  'Full 360-Degree All-Over Digital Sublimation (Zero Setup Fee)',
  'Fabric, Cut & Sew, Names, Numbers & Logos Included',
  'Private Labelling, Woven Neck Tags & Polybag Packaging Included',
  'Free Digital Mockup within 12 hours (Unlimited Revisions)',
  'MOQ 10 Sets or Pieces (10-Day Sample Option)',
  'Free Express Shipping (4–7 Days via DHL/FedEx/UPS) — Duty Paid',
];

export default function ProductDetailView() {
  const { pathname, search, state } = useLocation();
  const params = useParams();

  const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [inquiryMode, setInquiryMode] = useState('online');
  const [inquiryLoading, setInquiryLoading] = useState(false);
  const [inquirySuccess, setInquirySuccess] = useState(null);
  const [inquiryError, setInquiryError] = useState('');
  const [whatsappCustomNote, setWhatsappCustomNote] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  const [product, setProduct] = useState(defaultProduct);
  const [notFoundProduct, setNotFoundProduct] = useState(false);
  const [categoriesList, setCategoriesList] = useState([]);
  const [relatedProductsState, setRelatedProductsState] = useState([]);
  const [selectedSize, setSelectedSize] = useState('L');
  const [selectedColorScheme, setSelectedColorScheme] = useState('Custom Team Pantone Matching');
  const [selectedQty] = useState('10–20 pcs (MOQ 10 sets)');

  useEffect(() => {
    getCategories()
      .then((data) => {
        if (Array.isArray(data)) setCategoriesList(data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (state?.product) {
      setProduct(state.product);
      window.scrollTo(0, 0);
      return;
    }
    if (state && state.name) {
      setProduct(state);
      window.scrollTo(0, 0);
      return;
    }

    const query = new URLSearchParams(search);
    const querySlug = (query.get('product') || '').toLowerCase().trim();
    const pathProductSlug = (params?.productSlug || '').toLowerCase().trim();
    const pathCategorySlug = (params?.categorySlug || '').toLowerCase().trim();
    const targetSlug = pathProductSlug || querySlug;
    const targetSport = PARENT_TO_SPORT_MAP[pathCategorySlug] || '';

    if (!targetSlug) {
      setNotFoundProduct(false);
      setProduct(defaultProduct);
      window.scrollTo(0, 0);
      return;
    }

    const matchesProduct = (item, catSlug = '') => {
      if (!item) return false;
      const itemId = (item.id || '').toLowerCase();
      const itemNameSlug = cleanSlug(item.name);
      const generatedSlug = buildProductSlug(item.name, item.id, catSlug).toLowerCase();
      return (
        itemId === targetSlug ||
        itemNameSlug === targetSlug ||
        generatedSlug === targetSlug ||
        targetSlug.endsWith(itemId) ||
        targetSlug.includes(itemId) ||
        targetSlug.endsWith(itemNameSlug)
      );
    };

    let foundProduct = catalogProducts.find((it) => matchesProduct(it, it.sport));

    if (!foundProduct && targetSport) {
      foundProduct = catalogProducts.find(
        (it) => it.sport.toLowerCase() === targetSport.toLowerCase() && targetSlug.includes(cleanSlug(it.name))
      );
    }

    if (!foundProduct) {
      for (const cat of categoriesList) {
        if (Array.isArray(cat.products)) {
          const p = cat.products.find((item) => matchesProduct(item, cat.slug));
          if (p) {
            foundProduct = { ...p, categorySlug: cat.slug, sport: cat.name };
            break;
          }
        }
      }
    }

    if (!foundProduct) {
      for (const catKey in categoryConfigs) {
        const cat = categoryConfigs[catKey];
        if (cat.featured && matchesProduct(cat.featured, catKey)) {
          foundProduct = { ...cat.featured, categorySlug: catKey };
          break;
        }
        const p = cat.products?.find((item) => matchesProduct(item, catKey));
        if (p) {
          foundProduct = { ...p, categorySlug: catKey };
          break;
        }
      }
    }

    if (!foundProduct) {
      setNotFoundProduct(true);
      setProduct({
        ...defaultProduct,
        sport: targetSport || 'football',
        categorySlug: targetSport || 'football',
      });
    } else {
      setNotFoundProduct(false);
      setProduct(foundProduct);
    }
    window.scrollTo(0, 0);
  }, [pathname, search, state, categoriesList, params]);

  const sportInfo = useMemo(() => {
    const lower = `${product.name || ''} ${product.categorySlug || ''} ${product.sport || ''}`.toLowerCase();
    if (lower.includes('flag-football') || lower.includes('flag football')) return { name: 'Flag Football', slug: 'flag-football' };
    if (lower.includes('football')) return { name: 'American Football', slug: 'football' };
    if (lower.includes('baseball')) return { name: 'Baseball', slug: 'baseball' };
    if (lower.includes('softball')) return { name: 'Softball', slug: 'softball' };
    if (lower.includes('soccer')) return { name: 'Soccer', slug: 'soccer' };
    if (lower.includes('basketball')) return { name: 'Basketball', slug: 'basketball' };
    if (lower.includes('volleyball')) return { name: 'Volleyball', slug: 'volleyball' };
    if (lower.includes('ice-hockey') || lower.includes('hockey')) return { name: 'Ice Hockey', slug: 'ice-hockey' };
    if (lower.includes('cricket')) return { name: 'Cricket', slug: 'cricket' };
    if (lower.includes('wrestling')) return { name: 'Wrestling', slug: 'wrestling' };
    if (lower.includes('rugby')) return { name: 'Rugby', slug: 'rugby' };
    if (lower.includes('lacrosse')) return { name: 'Lacrosse', slug: 'lacrosse' };
    if (lower.includes('esports')) return { name: 'Esports', slug: 'esports' };
    return { name: 'Teamwear', slug: 'football' };
  }, [product]);

  useEffect(() => {
    const currentSport = (product.sport || sportInfo.slug || 'football').toLowerCase();
    const sameSport = catalogProducts.filter(
      (p) => p.sport.toLowerCase() === currentSport && p.name !== product.name
    );
    const pool = sameSport.length > 0 ? sameSport : catalogProducts;
    setRelatedProductsState(pool.slice(0, 4));
  }, [product, sportInfo]);

  const displayImage = imageUrl(product.image || '/images/hero/zarko-hero-football-jersey.webp', {
    width: 1200,
    quality: 'auto:best',
  });

  const handleWhatsAppQuote = (customMsg = '') => {
    const message =
      `Official Custom Teamwear Inquiry - Zarko Sportswear\n` +
      `Product: ${product.name}\n` +
      `Sport: ${sportInfo.name}\n` +
      `Size Scale: ${selectedSize}\n` +
      `Colours: ${selectedColorScheme}\n` +
      `Volume: ${selectedQty}\n` +
      (customMsg ? `Notes: ${customMsg}\n` : '') +
      `Please prepare a free digital mockup (12 hours, unlimited revisions).`;
    window.open(`https://wa.me/923039200750?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const handleShareCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      toast.success('Product URL copied to clipboard.');
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      toast.error('Copy failed. Please copy the browser URL manually.');
    }
  };

  const handleSubmitInquiry = async (e) => {
    e.preventDefault();
    setInquiryLoading(true);
    setInquiryError('');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());

    try {
      await submitContactInquiry({
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company || data.address || '',
        message: `PRODUCT: ${product.name}\nSIZE: ${selectedSize}\nCOLOURS: ${selectedColorScheme}\nQTY: ${data.quantity || selectedQty}\n${data.message || ''}`,
        type: 'product_inquiry',
        sport: sportInfo.name,
        quantity: data.quantity || selectedQty,
      });
      setInquirySuccess({
        name: data.name,
        email: data.email,
        phone: data.phone,
        product: product.name,
        quantity: data.quantity || selectedQty,
      });
      toast.success('Inquiry submitted successfully.');
    } catch (err) {
      setInquiryError(err.message || 'Unable to submit online. Please message WhatsApp +92 303 9200750.');
    } finally {
      setInquiryLoading(false);
    }
  };

  if (notFoundProduct) {
    const parentUrl = getCategoryUrl(sportInfo.slug);
    return (
      <main className="min-h-[70vh] bg-white text-black flex items-center justify-center border-b border-black px-4 py-20">
        <SeoHead
          title="Product Not Found | ZARKO Sportswear"
          description="The requested custom uniform spec could not be found. Browse our sport catalogs or submit a direct factory quote."
          robots="noindex, nofollow"
        />
        <section className="max-w-xl w-full border border-black rounded-[6px] bg-[#FAFAFA] p-8 sm:p-12 text-center space-y-6">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-black">
            Product Spec Not Found
          </h1>
          <p className="text-sm text-[#525252]">
            This uniform design URL is unavailable or has moved. Browse our {sportInfo.name} catalog or request a custom mockup directly.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to={parentUrl}
              className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
            >
              Browse {sportInfo.name}
            </Link>
            <Link
              to="/custom"
              className="h-11 px-6 bg-white text-black border border-black hover:bg-[#F5F5F5] font-sans text-xs uppercase tracking-widest inline-flex items-center rounded-[6px] transition-colors"
            >
              Start Custom Order
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const rawLowerName = (product.name || '').toLowerCase().trim();
  const matchedCatalogItem =
    catalogProducts.find(
      (p) => p.name.toLowerCase() === rawLowerName || p.slug === cleanSlug(product.name)
    ) || null;

  const canonicalUrl = `https://www.zarkosportswear.com${getProductUrl(product, sportInfo.slug)}`;
  const rawName = (product.name || 'Custom Team Uniform').trim();
  const maxBaseLen = 58;
  const trimmedName = rawName.length > maxBaseLen ? `${rawName.slice(0, maxBaseLen).trim()}` : rawName;
  const pageTitle = `${trimmedName} | ZARKO`;
  const priceSnippet =
    matchedCatalogItem && !matchedCatalogItem.isQuoteOnly && matchedCatalogItem.tiers?.length
      ? `From ${matchedCatalogItem.tiers[5].formatted}/${matchedCatalogItem.unitType || 'pc'}. `
      : '';
  const baseDesc = `Order ${rawName.toLowerCase()} with MOQ 10 sets or pieces. ${priceSnippet}free mockup within 12 hours, free express duty-paid shipping in 4–7 days.`;
  const pageDescription = baseDesc.length > 160 ? `${baseDesc.slice(0, 157).trim()}...` : baseDesc;

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: rawName,
        image: displayImage,
        description: product.description || pageDescription,
        category: `${sportInfo.name} Team Uniforms`,
        brand: {
          '@type': 'Brand',
          name: 'Zarko Sportswear',
        },
        manufacturer: {
          '@id': 'https://www.zarkosportswear.com/#organization',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.zarkosportswear.com/' },
          { '@type': 'ListItem', position: 2, name: sportInfo.name, item: `https://www.zarkosportswear.com${getCategoryUrl(sportInfo.slug)}` },
          { '@type': 'ListItem', position: 3, name: rawName, item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <main className="bg-white min-h-screen text-black py-10 sm:py-12">
      <SeoHead
        title={pageTitle}
        description={pageDescription}
        canonical={canonicalUrl}
        image={displayImage}
        openGraph={{ 'og:title': pageTitle, 'og:description': pageDescription, 'og:url': canonicalUrl, 'og:type': 'product' }}
        jsonLd={productJsonLd}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-12">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black font-sans text-[11px] uppercase tracking-wider">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[#525252]">
            <Link to="/" className="hover:text-black">&larr; Home</Link>
            <span>/</span>
            <Link to={getCategoryUrl(sportInfo.slug)} className="hover:text-black">{sportInfo.name}</Link>
            <span>/</span>
            <span className="text-black font-semibold truncate max-w-xs">{product.name}</span>
          </nav>

          <Link to={getCategoryUrl(sportInfo.slug)} className="text-black hover:underline">
            Back to {sportInfo.name}
          </Link>
        </div>

        {/* Main 2-Col Top Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Pure White/Off-white Monochrome Frame */}
          <div className="lg:col-span-6 space-y-4">
            <div className="border border-black bg-[#FAFAFA] p-8 sm:p-12 flex items-center justify-center min-h-[380px] rounded-[6px]">
              <img
                src={displayImage}
                alt={`${product.name} - Custom ${sportInfo.name} Sportswear`}
                width={520}
                height={520}
                className="w-full max-h-[380px] object-contain"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/zarko-placeholder-garment.jpg';
                }}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 font-sans text-xs">
              <div className="border border-black bg-[#F5F5F5] p-4 rounded-[6px]">
                <div className="font-bold text-black uppercase">MOQ 10 sets or pieces</div>
                <div className="text-[#525252] mt-0.5">Mix Youth, Women&apos;s &amp; Adult sizes freely</div>
              </div>
              <div className="border border-black bg-[#F5F5F5] p-4 rounded-[6px]">
                <div className="font-bold text-black uppercase">Free Mockup in 12 Hours</div>
                <div className="text-[#525252] mt-0.5">Duty paid express delivery to the USA</div>
              </div>
            </div>
          </div>

          {/* Right: Title, Spec Box & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
              <span className="font-sans text-xs uppercase tracking-wider text-[#525252]">
                {sportInfo.name}
              </span>
              <button
                type="button"
                onClick={handleShareCopy}
                className="border border-black bg-white text-black hover:bg-black hover:text-white px-3 py-1 font-sans text-[10px] uppercase tracking-widest cursor-pointer transition-colors rounded-[6px]"
              >
                {copiedLink ? 'Copied URL' : 'Share Spec'}
              </button>
            </div>

            <div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-black leading-none">
                {product.name}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#525252] leading-relaxed">
                {product.description ||
                  `Custom ${product.name.toLowerCase()} engineered in Sialkot with moisture-wicking interlock fabric, reinforced stress seams, and 4K sublimation.`}
              </p>
            </div>

            <div className="border border-black bg-[#FAFAFA] p-5 grid grid-cols-2 gap-4 font-sans text-xs rounded-[6px]">
              <div>
                <span className="text-[#525252] uppercase text-[10px] block">Minimum Order</span>
                <span className="font-bold text-black">MOQ 10 Sets or Pieces</span>
              </div>
              <div>
                <span className="text-[#525252] uppercase text-[10px] block">Mockup Proof</span>
                <span className="font-bold text-black">Free within 12 hours (Unlimited)</span>
              </div>
              <div>
                <span className="text-[#525252] uppercase text-[10px] block">Sample / Bulk Production</span>
                <span className="font-bold text-black">10 Days / 15–25 Days</span>
              </div>
              <div>
                <span className="text-[#525252] uppercase text-[10px] block">Shipping &amp; Duty</span>
                <span className="font-bold text-black">Free Express (4–7 Days, Duty Paid)</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setInquiryMode('online');
                  setIsInquiryModalOpen(true);
                }}
                className="h-12 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs font-semibold uppercase tracking-widest cursor-pointer transition-colors rounded-[6px]"
              >
                Get Quote
              </button>
              <button
                type="button"
                onClick={() => handleWhatsAppQuote()}
                className="h-12 bg-white text-black border border-black hover:bg-black hover:text-white font-sans text-xs font-semibold uppercase tracking-widest cursor-pointer transition-colors rounded-[6px]"
              >
                WhatsApp Sales
              </button>
              <Link
                to="/builder"
                className="h-12 bg-[#F5F5F5] text-black border border-black hover:bg-black hover:text-white font-sans text-xs font-semibold uppercase tracking-widest flex items-center justify-center transition-colors rounded-[6px]"
              >
                3D Builder
              </Link>
            </div>

            {/* Sizes & Colours */}
            <div className="space-y-4 pt-2">
              <div className="border border-[#E5E5E5] p-4 space-y-3 rounded-[6px]">
                <div className="flex items-center justify-between font-sans text-xs">
                  <span className="uppercase font-semibold text-black">Size Scale</span>
                  <button
                    type="button"
                    onClick={() => setIsSizeChartOpen(true)}
                    className="underline text-black cursor-pointer"
                  >
                    Open Size Chart
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1.5 border font-sans text-xs cursor-pointer ${
                        selectedSize === s
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-[#E5E5E5] hover:border-black'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border border-[#E5E5E5] p-4 space-y-3 rounded-[6px]">
                <span className="block font-sans text-xs uppercase font-semibold text-black">
                  Colour Matching Options
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {COLOR_SCHEMES.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColorScheme(color)}
                      className={`px-3 py-1.5 border font-sans text-xs cursor-pointer ${
                        selectedColorScheme === color
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-[#E5E5E5] hover:border-black'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Customization Features List */}
        <section className="border border-black bg-[#FAFAFA] p-6 sm:p-8 space-y-4 rounded-[6px]">
          <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-black">
            Customization &amp; Private Label Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 font-sans text-xs text-black">
            {CUSTOMIZATION_OPTIONS.map((opt) => (
              <div key={opt} className="p-3 bg-white border border-[#E5E5E5] rounded-[6px]">
                &bull; {opt}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 pt-2 font-sans text-xs text-[#525252]">
            <Link to="/sportswear-fabrics" className="underline text-black hover:text-[#525252]">
              View Athletic Fabric GSM Specs &rarr;
            </Link>
            <Link to="/sublimation-sportswear" className="underline text-black hover:text-[#525252]">
              Compare Sublimation vs. Tackle Twill &rarr;
            </Link>
          </div>
        </section>

        {/* Fixed Dynamic Wholesale Pricing Calculator */}
        <DetailPricingCalculator
          productName={product.name}
          sportSlug={sportInfo.slug}
          cleanSport={sportInfo.name}
        />

        {/* Cut Comparison Table */}
        <DetailComparisonTable />

        {/* Buying Guide & Care */}
        <DetailCareGuide cleanSport={sportInfo.name} />

        {/* FAQ */}
        <DetailFaqAccordion productName={product.name} sportSlug={sportInfo.slug} />

        {/* Related Products */}
        {relatedProductsState.length > 0 && (
          <section className="space-y-6 pt-4">
            <div className="flex items-end justify-between border-b border-black pb-3">
              <h2 className="font-display text-3xl font-extrabold uppercase text-black">
                Related {sportInfo.name} Products
              </h2>
              <Link to={getCategoryUrl(sportInfo.slug)} className="font-sans text-xs uppercase underline">
                View All &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {relatedProductsState.map((relProduct, idx) => (
                <ProductCatalogCard
                  key={relProduct.id || `${relProduct.name}-${idx}`}
                  id={relProduct.id}
                  image={relProduct.image}
                  name={relProduct.name}
                  description={relProduct.description}
                  price={relProduct.price}
                  categorySlug={relProduct.categorySlug || sportInfo.slug}
                  sportName={sportInfo.name}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Inquiry Modal */}
      {isInquiryModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-black/75 flex items-center justify-center p-4"
          onClick={() => setIsInquiryModalOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white border border-black text-black p-6 space-y-4 max-h-[90vh] overflow-y-auto rounded-[6px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-black pb-3">
              <div>
                <p className="font-display text-2xl font-bold uppercase text-black">
                  Factory Quote Request
                </p>
                <p className="font-sans text-[11px] text-[#525252] truncate">{product.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsInquiryModalOpen(false)}
                className="w-8 h-8 border border-black font-sans text-xs cursor-pointer rounded-[6px]"
                aria-label="Close quote modal"
              >
                X
              </button>
            </div>

            <div className="grid grid-cols-2 border border-black rounded-[6px]">
              <button
                type="button"
                onClick={() => setInquiryMode('online')}
                className={`py-2 font-sans text-xs uppercase cursor-pointer ${
                  inquiryMode === 'online' ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                Email Form
              </button>
              <button
                type="button"
                onClick={() => setInquiryMode('whatsapp')}
                className={`py-2 font-sans text-xs uppercase border-l border-black cursor-pointer ${
                  inquiryMode === 'whatsapp' ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                WhatsApp Direct
              </button>
            </div>

            {inquiryMode === 'online' ? (
              inquirySuccess ? (
                <div className="space-y-4 py-4 font-sans text-xs">
                  <div className="p-3 bg-black text-white">Inquiry logged for {inquirySuccess.product}.</div>
                  <p className="text-[#525252]">
                    Our team will reply to {inquirySuccess.email} within 12 hours with your free digital mockup. Quotes are valid 30 days.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsInquiryModalOpen(false);
                      setInquirySuccess(null);
                    }}
                    className="w-full h-11 bg-black text-white uppercase tracking-widest cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitInquiry} className="space-y-3">
                  <input
                    name="name"
                    required
                    placeholder="Your Name *"
                    className="w-full h-11 px-3 border border-black text-sm focus:outline-none rounded-[6px]"
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="Email *"
                    className="w-full h-11 px-3 border border-black text-sm focus:outline-none rounded-[6px]"
                  />
                  <input
                    name="phone"
                    type="tel"
                    required
                    placeholder="WhatsApp / Phone *"
                    className="w-full h-11 px-3 border border-black text-sm focus:outline-none rounded-[6px]"
                  />
                  <input
                    name="quantity"
                    defaultValue={selectedQty}
                    required
                    placeholder="Quantity (Order from 10 sets) *"
                    className="w-full h-11 px-3 border border-black text-sm focus:outline-none rounded-[6px]"
                  />
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Colours, logo placement, target delivery date..."
                    className="w-full p-3 border border-black text-sm focus:outline-none rounded-[6px]"
                  />
                  {inquiryError && (
                    <div className="p-2 border border-black text-xs font-sans rounded-[6px]">{inquiryError}</div>
                  )}
                  <button
                    type="submit"
                    disabled={inquiryLoading}
                    className="w-full h-11 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs uppercase tracking-widest transition-colors cursor-pointer rounded-[6px]"
                  >
                    {inquiryLoading ? 'Sending...' : 'Send request'}
                  </button>
                </form>
              )
            ) : (
              <div className="space-y-3">
                <textarea
                  rows={3}
                  value={whatsappCustomNote}
                  onChange={(e) => setWhatsappCustomNote(e.target.value)}
                  placeholder="Optional team count or uniform notes..."
                  className="w-full p-3 border border-black text-sm focus:outline-none rounded-[6px]"
                />
                <button
                  type="button"
                  onClick={() => {
                    handleWhatsAppQuote(whatsappCustomNote);
                    setIsInquiryModalOpen(false);
                  }}
                  className="w-full h-11 bg-black text-white font-sans text-xs uppercase tracking-widest cursor-pointer"
                >
                  Open WhatsApp +92 303 9200750
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <SizeChartModal isOpen={isSizeChartOpen} onClose={() => setIsSizeChartOpen(false)} />
    </main>
  );
}
