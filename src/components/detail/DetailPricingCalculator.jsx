import React, { useState, useMemo, useEffect } from 'react';
import catalogProducts from '../../data/catalog-products.data.json';

function resolveProductEntry(productName = '', sportSlug = '') {
  const nameLow = (productName || '').toLowerCase().trim();
  const slugClean = (sportSlug || '').toLowerCase().trim();

  const exact =
    catalogProducts.find(
      (p) =>
        (p.name.toLowerCase() === nameLow || p.slug === nameLow.replace(/[^a-z0-9]+/g, '-')) &&
        (!slugClean || p.sport.toLowerCase() === slugClean)
    ) ||
    catalogProducts.find(
      (p) => p.name.toLowerCase() === nameLow || p.slug === nameLow.replace(/[^a-z0-9]+/g, '-')
    );

  const companionSet =
    catalogProducts.find(
      (p) =>
        p.sport.toLowerCase() === (exact?.sport || slugClean) &&
        !p.isQuoteOnly &&
        p.unitType === 'set'
    ) || null;

  return { exact, companionSet };
}

export default function DetailPricingCalculator({
  productName = 'Custom Team Uniform',
  sportSlug = 'soccer',
  cleanSport = 'Soccer',
}) {
  const resolved = useMemo(
    () => resolveProductEntry(productName, sportSlug),
    [productName, sportSlug]
  );

  const [selectedMode, setSelectedMode] = useState('this_item');
  const [quantity, setQuantity] = useState(25);

  useEffect(() => {
    setSelectedMode('this_item');
  }, [productName]);

  const activeItem =
    selectedMode === 'set' && resolved.companionSet
      ? resolved.companionSet
      : resolved.exact;

  const isQuoteOnly = !activeItem || activeItem.isQuoteOnly || !Array.isArray(activeItem.tiers) || activeItem.tiers.length === 0;
  const tiers = useMemo(() => (Array.isArray(activeItem?.tiers) ? activeItem.tiers : []), [activeItem]);
  const unitWord = activeItem?.unitType === 'set' ? 'set' : activeItem?.unitType === 'pair' ? 'pair' : 'piece';

  const activeTier = useMemo(() => {
    if (!tiers.length) return null;
    const q = Math.max(1, Number(quantity) || 1);
    return (
      tiers.find((t) => q >= t.minQty && q <= t.maxQty) ||
      tiers[tiers.length - 1]
    );
  }, [quantity, tiers]);

  const unitPrice = activeTier ? activeTier.price : 0;
  const totalEstimate = Number((unitPrice * Math.max(1, Number(quantity) || 1)).toFixed(2));

  const whatsappMessage = encodeURIComponent(
    isQuoteOnly
      ? `Hello Zarko Sportswear,\nCustom quote requested for:\n• Product: ${productName}\n• Sport: ${cleanSport}\n• Quantity: ${quantity} ${unitWord}(s) (MOQ 10 sets)\nPlease share all-inclusive factory pricing (duty-paid express shipping included) and Free mockup within 12 hours.`
      : `Hello Zarko Sportswear,\nFactory order inquiry:\n• Product: ${activeItem.name}\n• Sport: ${cleanSport}\n• Quantity: ${quantity} ${unitWord}(s) (${activeTier?.label} @ $${unitPrice.toFixed(2)}/${unitWord})\n• Estimated All-Inclusive Total: $${totalEstimate.toLocaleString()} (fabric, decoration, private labelling, duty-paid express shipping included)\nPlease confirm my free mockup within 12 hours.`
  );

  return (
    <section className="py-10 border-t border-[#E5E5E5] space-y-8">
      <div className="border-b border-black pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-black">
            All-Inclusive 6-Tier Factory Pricing
          </h2>
          <p className="text-xs sm:text-sm text-[#525252] mt-1">
            Order from <strong>1 {unitWord}</strong> with zero minimum order. Price includes fabric, cut &amp; sew, names/numbers/logos, private labelling, packaging, free express shipping (4–7 days), and import duty.
          </p>
        </div>
        <span className="font-sans text-[11px] uppercase tracking-wider border border-black bg-[#FAFAFA] px-3 py-1 rounded-[6px] shrink-0">
          Quote Valid 30 Days
        </span>
      </div>

      {/* Mode Switch if a matching Full Set exists */}
      {resolved.companionSet && resolved.exact?.name !== resolved.companionSet.name && (
        <div>
          <span className="block font-sans text-xs uppercase tracking-wider text-black mb-2 font-semibold">
            View Pricing For
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-xl">
            <button
              type="button"
              onClick={() => setSelectedMode('this_item')}
              className={`py-3 px-4 font-sans text-xs uppercase tracking-wider border transition-colors cursor-pointer rounded-[6px] ${
                selectedMode === 'this_item'
                  ? 'bg-black border-black text-white'
                  : 'bg-[#FAFAFA] border-[#E5E5E5] text-black hover:border-black'
              }`}
            >
              {productName}
            </button>
            <button
              type="button"
              onClick={() => setSelectedMode('set')}
              className={`py-3 px-4 font-sans text-xs uppercase tracking-wider border transition-colors cursor-pointer rounded-[6px] ${
                selectedMode === 'set'
                  ? 'bg-black border-black text-white'
                  : 'bg-[#FAFAFA] border-[#E5E5E5] text-black hover:border-black'
              }`}
            >
              {resolved.companionSet.name} (Full Set)
            </button>
          </div>
        </div>
      )}

      {/* Full 6-Tier USD Pricing Table */}
      {isQuoteOnly ? (
        <div className="border border-black bg-[#FAFAFA] p-6 sm:p-8 rounded-[6px] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-block border border-black bg-black text-white px-2.5 py-0.5 text-[10px] font-sans uppercase tracking-wider rounded-[6px]">
              Custom Quote Only
            </span>
            <h3 className="font-display text-2xl font-bold uppercase text-black">
              {productName} — Priced on Request
            </h3>
            <p className="text-xs sm:text-sm text-[#525252] max-w-xl">
              This specialty style is quoted custom based on your specs, order volume (10 sets, MOQ 10 sets), and fabric choice—always all-inclusive with free duty-paid express shipping.
            </p>
          </div>
          <a
            href={`https://wa.me/923039200750?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs font-semibold uppercase tracking-widest inline-flex items-center justify-center rounded-[6px] shrink-0 transition-colors"
          >
            Request Custom Quote &rarr;
          </a>
        </div>
      ) : (
        <>
          <div className="border border-black rounded-[6px] overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse font-sans">
              <thead>
                <tr className="bg-black text-white text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-4">Quantity Tier ({unitWord}s)</th>
                  {tiers.map((t) => (
                    <th key={t.label} className="py-3 px-4 text-center">
                      {t.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <th scope="row" className="py-4 px-4 font-bold text-black bg-[#FAFAFA] border-r border-[#E5E5E5]">
                    USD / {unitWord} (All-Inclusive)
                  </th>
                  {tiers.map((t, idx) => {
                    const isSelected = activeTier?.label === t.label;
                    return (
                      <td
                        key={t.label}
                        className={`py-4 px-4 text-center font-bold border-l border-[#E5E5E5] ${
                          isSelected
                            ? 'bg-black text-white'
                            : idx === tiers.length - 1
                              ? 'bg-[#F5F5F5] text-black'
                              : 'text-black'
                        }`}
                      >
                        {t.formatted}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2 font-sans text-xs">
                  <label htmlFor="detail-calc-qty" className="uppercase tracking-wider text-black font-semibold">
                    Select Quantity (MOQ 10 sets — 1+ {unitWord})
                  </label>
                  <span className="border border-black bg-[#F5F5F5] px-2.5 py-0.5 font-bold text-black rounded-[6px]">
                    {quantity} {unitWord}(s)
                  </span>
                </div>
                <input
                  id="detail-calc-qty"
                  type="range"
                  min={10}
                  max={1000}
                  step={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full mono-slider"
                />
                <div className="flex justify-between font-sans text-[10px] text-[#525252] uppercase mt-2">
                  <span>1–20 (Sample / Small)</span>
                  <span>51–100</span>
                  <span>201–500</span>
                  <span>501–1000 (Lowest)</span>
                </div>
              </div>

              <div className="border border-[#E5E5E5] bg-[#FAFAFA] p-4 rounded-[6px] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans text-[#525252]">
                <div><strong className="text-black">100% All-Inclusive:</strong> Fabric, cut &amp; sew, names, numbers, logos, private labelling &amp; packaging.</div>
                <div><strong className="text-black">Free Express Shipping:</strong> Duty-paid delivery in 4–7 days via DHL, FedEx, or UPS to 50+ countries.</div>
                <div><strong className="text-black">Sample Policy:</strong> 1 sample made in 10 days at the 1–20 rate—credited in full against your bulk order.</div>
                <div><strong className="text-black">Payment Terms:</strong> 50% deposit, 50% before dispatch (orders under $500 paid in full upfront).</div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-black text-white p-6 sm:p-7 space-y-5 rounded-[6px]">
              <div className="border-b border-[#525252] pb-4 flex items-end justify-between">
                <div>
                  <span className="font-sans text-[10px] uppercase tracking-widest text-[#A3A3A3] block">
                    All-Inclusive Unit Rate
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-sans text-3xl sm:text-4xl font-bold text-white">
                      ${unitPrice.toFixed(2)}
                    </span>
                    <span className="font-sans text-xs text-[#A3A3A3] uppercase">/ {unitWord}</span>
                  </div>
                </div>
                <span className="font-sans text-[10px] border border-white px-2 py-0.5 uppercase rounded-[6px]">
                  Free Duty-Paid Express
                </span>
              </div>

              <div className="space-y-2.5 font-sans text-xs">
                <div className="flex justify-between">
                  <span className="text-[#A3A3A3]">Active Bracket:</span>
                  <span className="text-white">{activeTier?.label} {unitWord}s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A3A3A3]">Mockup &amp; Setup:</span>
                  <span className="text-white">Free (12 hours, Unlimited Edits)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A3A3A3]">Sample / Bulk Lead:</span>
                  <span className="text-white">10 Days / 15–25 Days</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#525252] text-sm">
                  <span className="text-[#D4D4D4] uppercase">Total ({quantity} {unitWord}s):</span>
                  <span className="font-bold text-white">${totalEstimate.toLocaleString()}</span>
                </div>
              </div>

              <a
                href={`https://wa.me/923039200750?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 bg-white text-black border border-white hover:bg-black hover:text-white font-sans text-xs font-semibold uppercase tracking-widest flex items-center justify-center transition-colors rounded-[6px]"
              >
                Lock Quote on WhatsApp (30d Valid)
              </a>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
