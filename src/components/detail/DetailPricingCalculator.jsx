import React, { useState, useMemo, useEffect } from 'react';
import wholesaleData from '../../data/wholesale-prices.data.json';
import catalogProducts from '../../data/catalog-products.data.json';

function resolveProductCatalog(productName = '', sportSlug = '') {
  const nameLow = (productName || '').toLowerCase();
  const slugClean = (sportSlug || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  const isPant = /pants?|trousers?|knickers?|shell|girdle/i.test(nameLow);
  const isShort = /shorts?/i.test(nameLow) && !isPant;
  const isSinglet = /singlet/i.test(nameLow);
  const isHoodie = /hoodie|jacket|sweatshirt|pullover|coat/i.test(nameLow);
  const isSock = /socks?/i.test(nameLow);
  const isJersey = /jersey|shirt|top|tee/i.test(nameLow) && !/set|kit/i.test(nameLow);
  const isSet =
    (/set|kit|uniform|bundle/i.test(nameLow) && !isPant && !isShort && !isJersey && !isHoodie && !isSock) ||
    /two-piece/i.test(nameLow);

  let categoryLabel = 'Single Item';
  let currentCategory = 'single';

  if (isSet) {
    currentCategory = 'set';
    categoryLabel = 'Full Uniform Set';
  } else if (isPant) {
    currentCategory = 'pants';
    categoryLabel = 'Game Pants / Bottoms Only';
  } else if (isShort) {
    currentCategory = 'shorts';
    categoryLabel = 'Game Shorts Only';
  } else if (isSinglet) {
    currentCategory = 'singlet';
    categoryLabel = 'One-Piece Singlet';
  } else if (isHoodie) {
    currentCategory = 'outerwear';
    categoryLabel = 'Outerwear / Jacket Only';
  } else if (isSock) {
    currentCategory = 'socks';
    categoryLabel = 'Match Socks Only';
  } else if (isJersey) {
    currentCategory = 'jersey';
    categoryLabel = 'Game Jersey / Top Only';
  }

  // 1. Try matching curated catalog product first
  const exactCatalogProduct = catalogProducts.find((p) => {
    const pName = p.name.toLowerCase();
    return pName === nameLow || p.slug === nameLow.replace(/[^a-z0-9]+/g, '-') || nameLow.includes(pName);
  });

  if (exactCatalogProduct) {
    const companionSet =
      catalogProducts.find(
        (p) => p.sport === exactCatalogProduct.sport && /uniform-set|uniforms-set/i.test(p.slug)
      ) || exactCatalogProduct;

    return {
      matchedSport: exactCatalogProduct.sport,
      currentCategory,
      categoryLabel,
      matchedItem: exactCatalogProduct,
      companionSet,
    };
  }

  // 2. Fallback to wholesale price matrix JSON
  let matchedSportKey = null;
  for (const k of Object.keys(wholesaleData)) {
    const kClean = k.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (kClean === slugClean || slugClean.includes(kClean) || kClean.includes(slugClean)) {
      matchedSportKey = k;
      break;
    }
  }
  if (!matchedSportKey) matchedSportKey = 'Soccer';
  const sportItems = wholesaleData[matchedSportKey] || [];

  let matchedItem = null;
  for (const it of sportItems) {
    const inLow = it.name.toLowerCase();
    if (isPant && (inLow.includes('pant') || inLow.includes('knicker'))) {
      matchedItem = it;
      break;
    } else if (isShort && inLow.includes('short')) {
      matchedItem = it;
      break;
    } else if (isSinglet && inLow.includes('singlet')) {
      matchedItem = it;
      break;
    } else if (isHoodie && (inLow.includes('hoodie') || inLow.includes('jacket') || inLow.includes('sweatshirt'))) {
      matchedItem = it;
      break;
    } else if (isSock && inLow.includes('sock')) {
      matchedItem = it;
      break;
    } else if (isJersey && (inLow.includes('jersey') || inLow.includes('shirt') || inLow.includes('top'))) {
      matchedItem = it;
      break;
    } else if (isSet && (inLow.includes('uniform') || inLow.includes('set'))) {
      matchedItem = it;
      break;
    }
  }

  if (!matchedItem && isPant) {
    matchedItem = { name: `${matchedSportKey} Game Pants`, t1: '$49.99', t2: '$47.99', t3: '$44.99', t4: '$39.99' };
  } else if (!matchedItem && sportItems.length > 0) {
    matchedItem = sportItems[0];
  }

  const companionSet =
    sportItems.find((it) => it.type === 'Full Set' || /uniform|set/i.test(it.name)) ||
    { name: `${matchedSportKey} Full Uniform Set`, t1: '$89.99', t2: '$84.99', t3: '$79.99', t4: '$72.99' };

  return {
    matchedSport: matchedSportKey,
    currentCategory,
    categoryLabel,
    matchedItem,
    companionSet,
  };
}

export default function DetailPricingCalculator({
  productName = 'Custom Team Uniform',
  sportSlug = 'soccer',
  cleanSport = 'Soccer',
}) {
  const catalogMeta = useMemo(
    () => resolveProductCatalog(productName, sportSlug),
    [productName, sportSlug]
  );

  const isDefaultSet = catalogMeta.currentCategory === 'set';
  const [selectedMode, setSelectedMode] = useState(isDefaultSet ? 'set' : 'this_item');
  const [quantity, setQuantity] = useState(25);
  const [decoration, setDecoration] = useState('sublimation');

  useEffect(() => {
    setSelectedMode(isDefaultSet ? 'set' : 'this_item');
  }, [productName, isDefaultSet]);

  const activeCatalogItem = useMemo(() => {
    if (selectedMode === 'set' && catalogMeta.companionSet) {
      return catalogMeta.companionSet;
    }
    return catalogMeta.matchedItem || catalogMeta.companionSet;
  }, [selectedMode, catalogMeta]);

  const tiers = useMemo(() => {
    if (!activeCatalogItem) {
      return { t1: 49.99, t2: 47.99, t3: 44.99, t4: 39.99 };
    }
    const cleanNum = (str) => Number((str || '').toString().replace(/[^0-9.]/g, '')) || 0;
    return {
      t1: cleanNum(activeCatalogItem.t1) || 49.99,
      t2: cleanNum(activeCatalogItem.t2) || 47.99,
      t3: cleanNum(activeCatalogItem.t3) || 44.99,
      t4: cleanNum(activeCatalogItem.t4) || 39.99,
    };
  }, [activeCatalogItem]);

  const decoAddon = decoration === 'tackle-twill' ? 6.5 : 0;

  const { baseUnitRate, tierLabel } = useMemo(() => {
    if (quantity >= 101) return { baseUnitRate: tiers.t4, tierLabel: '101+ Sets (Bulk Wholesale)' };
    if (quantity >= 51) return { baseUnitRate: tiers.t3, tierLabel: '51–100 Sets (Club Volume)' };
    if (quantity >= 25) return { baseUnitRate: tiers.t2, tierLabel: '25–50 Sets (Standard Team)' };
    return { baseUnitRate: tiers.t1, tierLabel: '10–24 Sets (Low MOQ)' };
  }, [quantity, tiers]);

  const unitPrice = Number((baseUnitRate + decoAddon).toFixed(2));
  const totalEstimate = Number((unitPrice * quantity).toFixed(2));

  const whatsappMessage = encodeURIComponent(
    `Hello Zarko Sportswear,\nFactory quotation request:\n• Product: ${activeCatalogItem?.name || productName}\n• Sport: ${cleanSport}\n• Configuration: ${selectedMode === 'set' ? 'Full Uniform Set' : catalogMeta.categoryLabel}\n• Quantity: ${quantity} units (${tierLabel})\n• Decoration: ${decoration === 'sublimation' ? '4K Full Dye-Sublimation' : 'Stitched Tackle Twill'}\n• Estimated Landed Rate: $${unitPrice.toFixed(2)}/unit (Total: $${totalEstimate.toLocaleString()})\nPlease send 12-hour digital mockup.`
  );

  return (
    <section className="py-10 border-t border-[#E5E5E5] space-y-6">
      <div className="border-b border-black pb-4">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-black">
          Instant Wholesale Pricing Calculator
        </h2>
        <p className="text-xs sm:text-sm text-[#525252] mt-1">
          Active Item Detected: <strong className="text-black">{catalogMeta.categoryLabel}</strong> ({cleanSport}). Door-to-door DDP air delivery to USA with pre-paid import duties included.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="block font-sans text-xs uppercase tracking-wider text-black mb-2 font-semibold">
              1. Uniform Configuration
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSelectedMode('this_item')}
                className={`py-3 px-3 font-sans text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                  selectedMode === 'this_item'
                    ? 'bg-black border-black text-white'
                    : 'bg-[#FAFAFA] border-[#E5E5E5] text-black hover:border-black'
                }`}
              >
                {catalogMeta.categoryLabel}
              </button>
              <button
                type="button"
                onClick={() => setSelectedMode('set')}
                className={`py-3 px-3 font-sans text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                  selectedMode === 'set'
                    ? 'bg-black border-black text-white'
                    : 'bg-[#FAFAFA] border-[#E5E5E5] text-black hover:border-black'
                }`}
              >
                Full Uniform Set
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2 font-sans text-xs">
              <label htmlFor="detail-calc-qty" className="uppercase tracking-wider text-black font-semibold">
                2. Order Quantity (Min. 10)
              </label>
              <span className="border border-black bg-[#F5F5F5] px-2.5 py-0.5 font-bold text-black rounded-[6px]">
                {quantity} Units
              </span>
            </div>
            <input
              id="detail-calc-qty"
              type="range"
              min={10}
              max={250}
              step={1}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full mono-slider"
            />
            <div className="flex justify-between font-sans text-[10px] text-[#525252] uppercase mt-2">
              <span>10 (MOQ)</span>
              <span>25 (Team)</span>
              <span>50 (Club)</span>
              <span>100+ (Bulk)</span>
            </div>
          </div>

          <div>
            <span className="block font-sans text-xs uppercase tracking-wider text-black mb-2 font-semibold">
              3. Customization &amp; Decoration
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDecoration('sublimation')}
                className={`p-3.5 text-left border transition-colors cursor-pointer ${
                  decoration === 'sublimation'
                    ? 'border-black bg-black text-white'
                    : 'border-[#E5E5E5] bg-white text-black hover:border-black'
                }`}
              >
                <div className="font-sans text-xs font-bold uppercase">4K Dye-Sublimation</div>
                <p className={`text-[11px] mt-1 ${decoration === 'sublimation' ? 'text-[#D4D4D4]' : 'text-[#525252]'}`}>
                  All logos, names &amp; numbers included at $0 added cost.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setDecoration('tackle-twill')}
                className={`p-3.5 text-left border transition-colors cursor-pointer ${
                  decoration === 'tackle-twill'
                    ? 'border-black bg-black text-white'
                    : 'border-[#E5E5E5] bg-white text-black hover:border-black'
                }`}
              >
                <div className="font-sans text-xs font-bold uppercase">Stitched Tackle Twill</div>
                <p className={`text-[11px] mt-1 ${decoration === 'tackle-twill' ? 'text-[#D4D4D4]' : 'text-[#525252]'}`}>
                  Heavy stitched pro numbers (+$6.50 / unit).
                </p>
              </button>
            </div>
          </div>
        </div>

        {/* Summary Panel */}
        <div className="lg:col-span-5 bg-black text-white p-6 sm:p-7 space-y-5">
          <div className="border-b border-[#525252] pb-4 flex items-end justify-between">
            <div>
              <span className="font-sans text-[10px] uppercase tracking-widest text-[#A3A3A3] block">
                Estimated Landed Cost
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-sans text-3xl sm:text-4xl font-bold text-white">
                  ${unitPrice.toFixed(2)}
                </span>
                <span className="font-sans text-xs text-[#A3A3A3] uppercase">/ unit</span>
              </div>
            </div>
            <span className="font-sans text-[10px] border border-white px-2 py-0.5 uppercase rounded-[6px]">
              DDP USA
            </span>
          </div>

          <div className="space-y-2.5 font-sans text-xs">
            <div className="flex justify-between">
              <span className="text-[#A3A3A3]">Selected Item:</span>
              <span className="text-white text-right">{activeCatalogItem?.name || productName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#A3A3A3]">Active Tier:</span>
              <span className="text-white">{tierLabel}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#A3A3A3]">Production Lead:</span>
              <span className="text-white">10–12 Business Days</span>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#525252] text-sm">
              <span className="text-[#D4D4D4] uppercase">Estimated Total ({quantity} units):</span>
              <span className="font-bold text-white">${totalEstimate.toLocaleString()}</span>
            </div>
          </div>

          <a
            href={`https://wa.me/923039200750?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-12 bg-white text-black border border-white hover:bg-black hover:text-white font-sans text-xs font-semibold uppercase tracking-widest flex items-center justify-center transition-colors rounded-[6px]"
          >
            Lock This Price on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
