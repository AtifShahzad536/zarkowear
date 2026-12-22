import React, { useState, useMemo } from 'react';
import catalogProducts from '../../data/catalog-products.data.json';

const BRACKETS = ['10–20', '21–50', '51–100', '101–200', '201–500', '501–1000'];

export default function CategoryPricingCalculator({ slug = 'soccer', cleanSport = 'Soccer' }) {
  const sportItems = useMemo(() => {
    const clean = (slug || '').toLowerCase();
    return catalogProducts
      .filter((p) => p.sport.toLowerCase() === clean && !p.isQuoteOnly && Array.isArray(p.tiers) && p.tiers.length === 6)
      .slice(0, 8);
  }, [slug]);

  const [selectedSlug, setSelectedSlug] = useState('');
  const [quantity, setQuantity] = useState(25);
  const [firstMatchDate, setFirstMatchDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 35);
    return d.toISOString().split('T')[0];
  });

  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);
  const activeItem = useMemo(
    () => sportItems.find((i) => i.slug === selectedSlug) || sportItems[0] || null,
    [selectedSlug, sportItems]
  );

  const { activeTier, unitPrice, savingsPercent } = useMemo(() => {
    if (!activeItem) return { activeTier: null, unitPrice: 0, savingsPercent: 0 };
    const q = Math.max(1, Number(quantity) || 1);
    const tier =
      activeItem.tiers.find((t) => q >= t.minQty && q <= t.maxQty) ||
      activeItem.tiers[activeItem.tiers.length - 1];
    const t1 = activeItem.tiers[0].price;
    const pct = t1 > 0 ? Math.round(((t1 - tier.price) / t1) * 100) : 0;
    return { activeTier: tier, unitPrice: tier.price, savingsPercent: pct };
  }, [quantity, activeItem]);

  const totalEstimatedCost = useMemo(
    () => (Math.max(1, Number(quantity) || 1) * unitPrice).toFixed(2),
    [quantity, unitPrice]
  );

  const deadlineAnalysis = useMemo(() => {
    if (!firstMatchDate) return null;
    const matchDate = new Date(firstMatchDate);
    const now = new Date();
    const diffDays = Math.ceil((matchDate - now) / (1000 * 60 * 60 * 24));
    const approveByDate = new Date(matchDate);
    approveByDate.setDate(approveByDate.getDate() - 25);
    const dispatchDate = new Date(approveByDate);
    dispatchDate.setDate(dispatchDate.getDate() + 18);
    const format = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    let statusText = 'Optimal Window — Bulk 15–25 Days + Free Express 4–7 Days';
    if (diffDays < 22) statusText = 'Tight Window — Contact Factory Desk for Slot Check';

    return {
      daysRemaining: diffDays,
      approveBy: format(approveByDate),
      dispatchBy: format(dispatchDate),
      statusText,
    };
  }, [firstMatchDate]);

  return (
    <section className="w-full py-10 sm:py-12 border-t border-[#E5E5E5]">
      <div className="mb-8 border-b border-black pb-6">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-black">
          {cleanSport} All-Inclusive 6-Tier Pricing &amp; Timeline
        </h2>
        <p className="mt-2 text-sm text-[#525252] max-w-3xl">
          <strong className="text-black">MOQ 10 sets or pieces (order from 10 sets).</strong> Every USD rate includes fabric, cut &amp; sew, names/numbers/logos, private labelling, packaging, free express shipping (4–7 days via DHL/FedEx/UPS), and import duty.
        </p>
      </div>

      {sportItems.length === 0 ? (
        <div className="mb-10 border border-black bg-[#FAFAFA] p-6 sm:p-8 rounded-[6px] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-display text-2xl font-bold uppercase text-black">
              {cleanSport} Custom Quote Pricing
            </h3>
            <p className="text-xs sm:text-sm text-[#525252]">
              All {cleanSport.toLowerCase()} uniforms are quoted per project with MOQ 10 sets or pieces, free mockup within 12 hours, and free express duty-paid shipping.
            </p>
          </div>
          <a
            href="#quote-form-section"
            className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs font-semibold uppercase tracking-widest inline-flex items-center justify-center rounded-[6px] shrink-0"
          >
            Request Quote &rarr;
          </a>
        </div>
      ) : (
        <>
          {/* 6-Tier All-Inclusive Pricing Table */}
          <div className="mb-10 border border-black overflow-x-auto rounded-[6px]">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-black text-white font-sans text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-4">Product (USD / {sportItems[0]?.unitType === 'set' ? 'Set or Piece' : 'Piece'})</th>
                  {BRACKETS.map((b) => (
                    <th key={b} className="py-3 px-3 text-center whitespace-nowrap">
                      {b}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5] font-sans">
                {sportItems.map((item) => (
                  <tr key={item.slug} className="hover:bg-[#F5F5F5] transition-colors">
                    <td className="py-3 px-4 font-semibold text-black">
                      {item.name}
                      <span className="block text-[10px] font-normal text-[#525252] uppercase">
                        Per {item.unitType || 'piece'}
                      </span>
                    </td>
                    {item.tiers.map((t, i) => (
                      <td
                        key={t.label}
                        className={`py-3 px-3 text-center text-black ${
                          i === item.tiers.length - 1 ? 'font-bold bg-[#F5F5F5]' : ''
                        }`}
                      >
                        {t.formatted}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="border border-black bg-[#FAFAFA] p-6 space-y-5 rounded-[6px]">
              <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
                <h3 className="font-display text-2xl font-bold uppercase text-black">
                  Team Price Estimator
                </h3>
                {savingsPercent > 0 && (
                  <span className="border border-black bg-black text-white px-2.5 py-0.5 font-sans text-[11px] uppercase rounded-[6px]">
                    Save {savingsPercent}%
                  </span>
                )}
              </div>

              <div>
                <label htmlFor="cat-calc-pkg" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
                  Select Item
                </label>
                <select
                  id="cat-calc-pkg"
                  value={activeItem?.slug || ''}
                  onChange={(e) => setSelectedSlug(e.target.value)}
                  className="w-full h-11 px-3 bg-white border border-black text-sm text-black focus:outline-none rounded-[6px]"
                >
                  {sportItems.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {item.name} — From {item.tiers[5]?.formatted} / {item.unitType || 'pc'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2 font-sans text-xs">
                  <label htmlFor="cat-calc-qty" className="uppercase text-black">Quantity (MOQ 10 sets — 10 sets)</label>
                  <span className="border border-black bg-white px-2 py-0.5 font-bold text-black rounded-[6px]">
                    {quantity} {activeItem?.unitType || 'pc'}(s)
                  </span>
                </div>
                <input
                  id="cat-calc-qty"
                  type="range"
                  min="10"
                  max="1000"
                  step="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full mono-slider"
                />
              </div>

              <div className="border border-black bg-white p-4 space-y-2 font-sans text-xs rounded-[6px]">
                <div className="flex justify-between">
                  <span className="text-[#525252]">Active Bracket:</span>
                  <span className="text-black font-semibold">{activeTier?.label} pcs</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#525252]">All-Inclusive Unit Cost:</span>
                  <span className="text-black font-bold">${unitPrice.toFixed(2)}</span>
                </div>
                <div className="pt-2 border-t border-[#E5E5E5] flex justify-between items-baseline">
                  <span className="uppercase text-black font-semibold">Total Estimate:</span>
                  <span className="text-2xl font-bold text-black">${totalEstimatedCost}</span>
                </div>
              </div>

              <a
                href="#quote-form-section"
                className="w-full h-11 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs uppercase tracking-widest flex items-center justify-center transition-colors rounded-[6px]"
              >
                Lock Quote (Valid 30 Days) &rarr;
              </a>
            </div>

            <div className="border border-black bg-[#FAFAFA] p-6 space-y-5 rounded-[6px]">
              <div className="border-b border-[#E5E5E5] pb-3">
                <h3 className="font-display text-2xl font-bold uppercase text-black">
                  Sample &amp; Bulk Delivery Schedule
                </h3>
              </div>

              <div>
                <label htmlFor="cat-match-date" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
                  First Match / Event Date
                </label>
                <input
                  id="cat-match-date"
                  type="date"
                  min={todayStr}
                  value={firstMatchDate}
                  onChange={(e) => setFirstMatchDate(e.target.value)}
                  className="w-full h-11 px-3 bg-white border border-black font-sans text-sm text-black focus:outline-none rounded-[6px]"
                />
              </div>

              {deadlineAnalysis && (
                <div className="space-y-3 font-sans text-xs">
                  <div className="p-3 border border-black bg-black text-white rounded-[6px]">
                    {deadlineAnalysis.statusText} ({deadlineAnalysis.daysRemaining} days away)
                  </div>
                  <div className="border border-black bg-white p-4 space-y-2.5 rounded-[6px]">
                    <div className="flex justify-between">
                      <span className="text-[#525252]">Mockup Approval:</span>
                      <span className="text-black font-bold">12 hours Free Unlimited Edits</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#525252]">Sample / Bulk Lead:</span>
                      <span className="text-black font-bold">10 Days / 15–25 Days</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-[#E5E5E5]">
                      <span className="text-black font-semibold">Express Shipping (50+ Countries):</span>
                      <span className="text-black font-bold">Free 4–7 Days (Duty Paid)</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
