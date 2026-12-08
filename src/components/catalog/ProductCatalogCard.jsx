import React from 'react';
import { Link } from 'react-router-dom';
import { imageUrl } from '../../services/api';
import { getProductUrl } from '../../utils/seo-urls';
import catalogProducts from '../../data/catalog-products.data.json';

function getExactProductPricing(productName = '', rawPrice) {
  if (rawPrice && typeof rawPrice === 'number' && rawPrice > 0) {
    return { label: `From $${rawPrice.toFixed(2)}`, type: 'Wholesale' };
  }

  const nameLow = (productName || '').toLowerCase().trim();
  const exact = catalogProducts.find(
    (p) => p.name.toLowerCase() === nameLow || p.slug === nameLow.replace(/[^a-z0-9]+/g, '-')
  );

  if (exact) {
    const isSet = /set|kit|uniform/i.test(exact.name) && !/jersey|pant|short|hoodie/i.test(exact.name);
    return {
      label: `From ${exact.t4 || '$' + exact.price.toFixed(2)}`,
      type: isSet ? 'Full Kit' : 'Single Item',
    };
  }

  const isSet = /set|kit|uniform/i.test(nameLow);
  if (/short/i.test(nameLow)) return { label: 'From $29.99', type: 'Shorts' };
  if (/pant/i.test(nameLow)) return { label: 'From $39.99', type: 'Pants' };
  if (/jersey|shirt|top/i.test(nameLow)) return { label: 'From $28.99', type: 'Jersey' };
  if (isSet) return { label: 'From $64.99', type: 'Full Set' };

  return { label: 'From $34.99', type: 'Single Item' };
}

export default function ProductCatalogCard({
  id,
  image,
  name,
  description,
  price,
  discount,
  categorySlug = '',
  sportName = 'Sportswear',
  onQuickView,
  viewMode = 'grid',
}) {
  const displayImage = imageUrl(image || '/images/zarko-placeholder-garment.jpg', {
    width: 800,
    quality: 'auto:best',
  });
  const targetUrl = getProductUrl({ id, name, categorySlug, sport: sportName }, categorySlug);
  const displayPrice = getExactProductPricing(name, price);
  const productData = { id, name, image, description, price, discount, categorySlug, sportName };

  if (viewMode === 'list') {
    return (
      <article className="group bg-white border border-[#E5E5E5] hover:border-black p-4 transition-colors flex flex-col sm:flex-row items-center justify-between gap-4 rounded-[6px]">
        <div className="h-32 w-full sm:w-32 shrink-0 bg-[#FAFAFA] border border-[#E5E5E5] rounded-[6px] p-3 flex items-center justify-center">
          <img
            alt={`Custom sublimated ${name || 'team uniform'} for ${sportName.toLowerCase()} clubs and schools`}
            src={displayImage}
            width={128}
            height={128}
            loading="lazy"
            className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-200"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/images/zarko-placeholder-garment.jpg';
            }}
          />
        </div>

        <div className="flex-1 space-y-1 text-left w-full">
          <div className="flex items-center gap-2 font-sans text-[10px] uppercase tracking-wider">
            <span className="border border-black bg-black text-white px-2 py-0.5 rounded-[6px]">{sportName}</span>
            <span className="border border-[#E5E5E5] bg-[#F5F5F5] text-[#525252] px-2 py-0.5 rounded-[6px]">MOQ 10 SETS</span>
          </div>

          <h3 className="font-display font-bold text-black text-lg uppercase tracking-tight">
            {name}
          </h3>

          <p className="text-xs text-[#525252] line-clamp-1">
            {description || 'Export-grade dry-fit interlock, NFHS regulation cuts, triple-needle reinforced seams.'}
          </p>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-[#E5E5E5]">
          <div className="text-left sm:text-right">
            <span className="block font-sans text-xs font-bold text-black">{displayPrice.label}</span>
            <span className="font-sans text-[10px] text-[#525252] uppercase block">
              {displayPrice.type} • MOQ 10
            </span>
          </div>

          <Link
            to={targetUrl}
            state={{ product: productData }}
            className="px-4 py-2 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs uppercase tracking-widest transition-colors rounded-[6px]"
          >
            Specs &rarr;
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-white border border-[#E5E5E5] hover:border-black transition-colors flex flex-col justify-between w-full h-full rounded-[6px] overflow-hidden">
      <div className="relative aspect-square w-full p-5 flex items-center justify-center border-b border-[#E5E5E5] bg-[#FAFAFA]">
        <Link
          to={targetUrl}
          state={{ product: productData }}
          aria-label={`View ${name} details`}
          className="h-full w-full flex items-center justify-center"
        >
          <img
            alt={`Custom sublimated ${name || 'sportswear kit'} for ${sportName.toLowerCase()} teams — Zarko Sportswear`}
            src={displayImage}
            width={300}
            height={300}
            loading="lazy"
            className="h-full w-full object-contain transform group-hover:scale-105 transition-transform duration-200 ease-out"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/images/zarko-placeholder-garment.jpg';
            }}
          />
        </Link>

        {onQuickView && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(productData);
            }}
            aria-label={`Quick view ${name}`}
            className="absolute bottom-2.5 right-2.5 opacity-0 group-hover:opacity-100 px-2.5 py-1 bg-white border border-black text-black hover:bg-black hover:text-white font-sans text-[10px] uppercase tracking-wider transition-all cursor-pointer rounded-[6px]"
          >
            Quick View
          </button>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between items-center text-center space-y-3">
        <div className="space-y-1 w-full">
          <Link to={targetUrl} state={{ product: productData }} className="block">
            <h3 className="font-display font-bold text-black text-base sm:text-lg hover:underline underline-offset-4 line-clamp-2 uppercase tracking-tight leading-tight">
              {name}
            </h3>
          </Link>

          <p className="font-sans text-[#525252] text-[10px] uppercase tracking-wider">
            {sportName}
          </p>

          <div className="pt-1.5 flex flex-col items-center justify-center gap-0.5">
            <span className="font-sans text-xs font-semibold text-black bg-[#F5F5F5] border border-[#E5E5E5] px-2.5 py-0.5 rounded-[6px]">
              {displayPrice.label}
            </span>
            <span className="font-sans text-[9px] text-[#525252] uppercase tracking-wider">
              {displayPrice.type} • MOQ 10
            </span>
          </div>
        </div>

        <Link
          to={targetUrl}
          state={{ product: productData }}
          aria-label={`View design and specs for ${name}`}
          className="w-full py-2.5 px-3 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-[11px] font-semibold uppercase tracking-widest transition-colors flex items-center justify-center rounded-[6px]"
        >
          View Design &rarr;
        </Link>
      </div>
    </article>
  );
}
