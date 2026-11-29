import React, { useState, useMemo, useEffect } from 'react';
import { FiDollarSign, FiClock, FiShield, FiTruck, FiArrowRight, FiCheck } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import wholesaleData from '../../data/wholesalePrices.json';

// Helper to find the matching catalog item and pricing tiers for the current product
function resolveProductCatalog(productName = '', sportSlug = '') {
  const nameLow = productName.toLowerCase();
  const slugClean = (sportSlug || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  let matchedSportKey = null;
  for (const k of Object.keys(wholesaleData)) {
    const kClean = k.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (kClean === slugClean || slugClean.includes(kClean) || kClean.includes(slugClean)) {
      matchedSportKey = k;
      break;
    }
  }

  // Fallback to Soccer if not matched
  if (!matchedSportKey) matchedSportKey = 'Soccer';

  const sportItems = wholesaleData[matchedSportKey] || [];

  // Determine item classification
  const isPant = /pants?|trousers?|knickers?|shell|girdle/i.test(nameLow);
  const isShort = /shorts?/i.test(nameLow) && !isPant;
  const isSinglet = /singlet/i.test(nameLow);
  const isSet = (/set|kit|uniform/i.test(nameLow) && !/jersey only|pant only|shorts only/i.test(nameLow)) || /two-piece/i.test(nameLow);
  const isJersey = (/jersey|shirt|top|tee/i.test(nameLow) && !isSet);
  const isSock = /socks?/i.test(nameLow);
  const isHoodie = /hoodie|jacket|sweatshirt|pullover|coat/i.test(nameLow);

  let currentCategory = 'single';
  let categoryLabel = 'Single Item';

  if (isSet) {
    currentCategory = 'set';
    categoryLabel = 'Full Uniform Set';
  } else if (isPant) {
    currentCategory = 'pants';
    categoryLabel = 'Game Pants / Bottoms';
  } else if (isShort) {
    currentCategory = 'shorts';
    categoryLabel = 'Game Shorts';
  } else if (isSinglet) {
    currentCategory = 'singlet';
    categoryLabel = 'One-Piece Singlet';
  } else if (isJersey) {
    currentCategory = 'jersey';
    categoryLabel = 'Game Jersey / Top';
  } else if (isHoodie) {
    currentCategory = 'outerwear';
    categoryLabel = 'Outerwear / Hoodie';
  } else if (isSock) {
    currentCategory = 'socks';
    categoryLabel = 'Match Socks';
  }

  // Find exact matching item in catalog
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
    } else if (isSet && (inLow.includes('uniform') || inLow.includes('set'))) {
      matchedItem = it;
      break;
    } else if (isJersey && (inLow.includes('jersey') || inLow.includes('shirt') || inLow.includes('top'))) {
      matchedItem = it;
      break;
    } else if (isSock && inLow.includes('sock')) {
      matchedItem = it;
      break;
    } else if (isHoodie && (inLow.includes('hoodie') || inLow.includes('jacket') || inLow.includes('sweatshirt'))) {
      matchedItem = it;
      break;
    }
  }

  // If no specific match, default to first item in that sport
  if (!matchedItem && sportItems.length > 0) {
    matchedItem = sportItems[0];
  }

  // Also locate the complement (e.g. if looking at pants/jersey, find the full set in that sport)
  let companionSet = sportItems.find((it) => it.type === 'Full Set' || /uniform|set/i.test(it.name));

  return {
    matchedSport: matchedSportKey,
    currentCategory,
    categoryLabel,
    matchedItem,
    companionSet
  };
}

export default function DetailPricingCalculator({ productName = 'Custom Team Uniform', sportSlug = 'soccer', cleanSport = 'Soccer' }) {
  const catalogMeta = useMemo(() => resolveProductCatalog(productName, sportSlug), [productName, sportSlug]);

  // Determine if viewing single item or full set
  // Defaults to the actual item type of this product!
  const isDefaultSet = catalogMeta.currentCategory === 'set';
  const [selectedMode, setSelectedMode] = useState(isDefaultSet ? 'set' : 'this_item');
  const [quantity, setQuantity] = useState(25);
  const [decoration, setDecoration] = useState('sublimation'); // 'sublimation' | 'tackle-twill'

  // Reset mode when product changes
  useEffect(() => {
    setSelectedMode(isDefaultSet ? 'set' : 'this_item');
  }, [productName, isDefaultSet]);

  // Active pricing item
  const activeCatalogItem = useMemo(() => {
    if (selectedMode === 'set' && catalogMeta.companionSet) {
      return catalogMeta.companionSet;
    }
    return catalogMeta.matchedItem || catalogMeta.companionSet;
  }, [selectedMode, catalogMeta]);

  // Parse exact tier prices: t1 (1-24), t2 (25-50), t3 (51-100), t4 (101+)
  const tiers = useMemo(() => {
    if (!activeCatalogItem) {
      return { t1: 49.99, t2: 47.99, t3: 44.99, t4: 39.99 };
    }
    const cleanNum = (str) => Number((str || '').replace(/[^0-9.]/g, '')) || 0;
    return {
      t1: cleanNum(activeCatalogItem.t1),
      t2: cleanNum(activeCatalogItem.t2),
      t3: cleanNum(activeCatalogItem.t3),
      t4: cleanNum(activeCatalogItem.t4)
    };
  }, [activeCatalogItem]);

  // Decoration add-on (Tackle Twill +$5 / name & number)
  const decoAddon = useMemo(() => (decoration === 'tackle-twill' ? 5.0 : 0), [decoration]);

  // Base tier unit price based on selected quantity
  const { baseUnitRate, tierLabel } = useMemo(() => {
    if (quantity >= 101) return { baseUnitRate: tiers.t4, tierLabel: '101+ Sets (Bulk Wholesale)' };
    if (quantity >= 51) return { baseUnitRate: tiers.t3, tierLabel: '51–100 Sets (Club Tier)' };
    if (quantity >= 25) return { baseUnitRate: tiers.t2, tierLabel: '25–50 Sets (Team Tier)' };
    return { baseUnitRate: tiers.t1, tierLabel: '15–24 Sets (Standard Tier)' };
  }, [quantity, tiers]);

  const unitPrice = useMemo(() => {
    return Number((baseUnitRate + decoAddon).toFixed(2));
  }, [baseUnitRate, decoAddon]);

  const totalEstimate = useMemo(() => {
    return Number((unitPrice * quantity).toFixed(2));
  }, [unitPrice, quantity]);

  // Production turnaround logic
  const turnaroundDays = useMemo(() => {
    if (quantity >= 250) return '14–18 Business Days';
    if (quantity >= 100) return '10–14 Business Days';
    return '8–12 Business Days';
  }, [quantity]);

  const arrivalDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + (quantity >= 100 ? 19 : 14));
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }, [quantity]);

  // WhatsApp Message Generator
  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Zarko Sportswear! I would like to order/inquire:\n\n` +
      `Product: ${productName}\n` +
      `Configuration: ${selectedMode === 'set' ? 'Full Match Uniform Set' : catalogMeta.categoryLabel}\n` +
      `Catalog Reference: ${activeCatalogItem?.name || productName}\n` +
      `Quantity: ${quantity} units\n` +
      `Estimated Rate: $${unitPrice.toFixed(2)}/unit (Total: $${totalEstimate.toFixed(2)})\n` +
      `Decoration: ${decoration === 'tackle-twill' ? 'Stitched Tackle Twill' : '4K Italian Sublimation'}\n` +
      `Delivery: DDP USA Air Express Included\n\n` +
      `Please provide final digital mockups and payment details.`
    );
    window.open(`https://wa.me/923039200750?text=${text}`, '_blank');
  };

  return (
    <section className="bg-white rounded-xl border border-slate-200/90 p-5 sm:p-7 shadow-2xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-600 block mb-1">
            ✦ Factory-Direct Pricing System
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Instant Wholesale Price &amp; Delivery Calculator
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Published factory catalog rates for <span className="font-semibold text-slate-700">{activeCatalogItem?.name || productName}</span>. DDP USA express shipping included.
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-800 text-xs font-semibold shrink-0">
          <FiTruck className="text-emerald-600 text-sm" />
          <span>DDP USA (Duties Pre-Paid)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Inputs */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Item Configuration: Dynamically adjusts to this exact product vs full set */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1.5">
              1. Item Configuration
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {/* Option A: This Exact Product */}
              <button
                type="button"
                onClick={() => setSelectedMode('this_item')}
                className={`py-2.5 px-3 rounded-[6px] text-xs font-semibold uppercase tracking-wider border transition cursor-pointer flex flex-col items-center justify-center text-center ${
                  selectedMode === 'this_item'
                    ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>{catalogMeta.categoryLabel} (This Item)</span>
                <span className={`text-[10px] lowercase font-normal mt-0.5 ${selectedMode === 'this_item' ? 'text-slate-300' : 'text-slate-500'}`}>
                  individual item rate
                </span>
              </button>

              {/* Option B: Complete Coordinated Team Set */}
              <button
                type="button"
                onClick={() => setSelectedMode('set')}
                className={`py-2.5 px-3 rounded-[6px] text-xs font-semibold uppercase tracking-wider border transition cursor-pointer flex flex-col items-center justify-center text-center ${
                  selectedMode === 'set'
                    ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>Full Uniform Set (Top + Bottom)</span>
                <span className={`text-[10px] lowercase font-normal mt-0.5 ${selectedMode === 'set' ? 'text-slate-300' : 'text-slate-500'}`}>
                  complete matched team kit
                </span>
              </button>
            </div>
          </div>

          {/* 2. Quantity Slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                2. Order Quantity (MOQ 15 sets)
              </label>
              <span className="text-xs font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-[4px]">
                {quantity} Sets / Units
              </span>
            </div>
            <input
              type="range"
              min="15"
              max="250"
              step="5"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
            {/* Catalog Tier Marks */}
            <div className="grid grid-cols-4 text-[10px] font-semibold text-slate-500 mt-1 text-center">
              <span className={quantity <= 24 ? 'text-indigo-600 font-bold' : ''}>15–24 (${tiers.t1})</span>
              <span className={quantity >= 25 && quantity <= 50 ? 'text-indigo-600 font-bold' : ''}>25–50 (${tiers.t2})</span>
              <span className={quantity >= 51 && quantity <= 100 ? 'text-indigo-600 font-bold' : ''}>51–100 (${tiers.t3})</span>
              <span className={quantity >= 101 ? 'text-indigo-600 font-bold' : ''}>101+ (${tiers.t4})</span>
            </div>
          </div>

          {/* 3. Customization & Decoration */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1.5">
              3. Customization &amp; Decoration
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDecoration('sublimation')}
                className={`py-2 px-3 rounded-[6px] text-xs font-semibold border transition cursor-pointer text-left ${
                  decoration === 'sublimation'
                    ? 'bg-indigo-50/80 text-indigo-900 border-indigo-300 shadow-2xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="font-bold">4K Dye-Sublimation</div>
                <div className="text-[10px] font-normal text-slate-500">All logos, names &amp; numbers included</div>
              </button>

              <button
                type="button"
                onClick={() => setDecoration('tackle-twill')}
                className={`py-2 px-3 rounded-[6px] text-xs font-semibold border transition cursor-pointer text-left ${
                  decoration === 'tackle-twill'
                    ? 'bg-indigo-50/80 text-indigo-900 border-indigo-300 shadow-2xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="font-bold">Stitched Tackle Twill</div>
                <div className="text-[10px] font-normal text-slate-500">+$5.00 / item pro twill embroidery</div>
              </button>
            </div>
          </div>
        </div>

        {/* Right Output Box */}
        <div className="lg:col-span-5 bg-slate-900 text-white rounded-xl p-5 sm:p-6 space-y-4 shadow-lg border border-slate-800">
          <div>
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">
              <span>Estimated Landed Cost</span>
              <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/30">
                {tierLabel}
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
                ${unitPrice.toFixed(2)}
              </span>
              <span className="text-xs text-slate-400 uppercase font-semibold">
                / {selectedMode === 'set' ? 'full set' : 'piece'}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Estimated Total: <span className="font-bold text-white">${totalEstimate.toLocaleString()}</span> for {quantity} units
            </p>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-800 text-xs">
            <div className="flex justify-between text-slate-300">
              <span className="text-slate-400">Selected Item:</span>
              <span className="font-semibold text-white text-right max-w-[200px] truncate" title={activeCatalogItem?.name || productName}>
                {activeCatalogItem?.name || productName}
              </span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span className="text-slate-400">Production Time:</span>
              <span className="font-semibold text-white">{turnaroundDays}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span className="text-slate-400">Estimated Delivery USA:</span>
              <span className="font-semibold text-white">{arrivalDate}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span className="text-slate-400">Shipping &amp; Duties:</span>
              <span className="font-semibold text-emerald-400">Included in Price (Door-to-Door DDP)</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span className="text-slate-400">Digital 3D Mockup:</span>
              <span className="font-semibold text-white">Free in 12 Hours</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleWhatsApp}
            className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-98"
          >
            <FaWhatsapp className="text-base" />
            <span>Lock This Price on WhatsApp</span>
          </button>

          <p className="text-[10px] text-slate-400 text-center font-normal">
            Official PDF invoice with final freight sent within 2 hours.
          </p>
        </div>
      </div>
    </section>
  );
}
