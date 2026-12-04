import React, { useState, useMemo } from 'react';

const PRICING_DATA = {
  soccer: {
    sportName: 'Soccer',
    leadTitle: 'Soccer uniforms before your first whistle.',
    items: [
      { id: 'full-kit', name: 'Matchday Kit (Jersey + Shorts + Socks)', t1: 79.99, t2: 74.99, t3: 69.99, t4: 64.99 },
      { id: 'jersey', name: 'Pro Game Jersey (Single / Top Only)', t1: 44.99, t2: 42.99, t3: 39.99, t4: 34.99 },
      { id: 'shorts', name: 'Performance Match Shorts (Individual)', t1: 42.99, t2: 39.99, t3: 36.99, t4: 34.99 },
      { id: 'gk-kit', name: 'Padded Goalkeeper Kit (Padded Top + Shorts)', t1: 89.99, t2: 84.99, t3: 79.99, t4: 74.99 },
      { id: 'socks', name: 'Custom Sublimated Team Socks (Pair)', t1: 22.99, t2: 19.99, t3: 18.99, t4: 14.99 },
    ],
  },
  basketball: {
    sportName: 'Basketball',
    leadTitle: 'Team jerseys before your next tip-off.',
    items: [
      { id: 'full-kit', name: 'Game Uniform Set (Pro-Mesh Top + Shorts)', t1: 69.99, t2: 64.99, t3: 62.99, t4: 59.99 },
      { id: 'jersey', name: 'Pro Game Jersey (Single / Top Only)', t1: 44.99, t2: 42.99, t3: 39.99, t4: 36.99 },
      { id: 'shorts', name: 'Performance Team Shorts (Individual)', t1: 39.99, t2: 34.99, t3: 32.99, t4: 29.99 },
      { id: 'reversible', name: 'Dual-Layer Reversible Set (Home & Away)', t1: 99.99, t2: 94.99, t3: 92.99, t4: 89.99 },
      { id: 'warmup', name: 'Shooting Shirt / Warmup Top (Individual)', t1: 34.99, t2: 32.99, t3: 29.99, t4: 26.99 },
    ],
  },
  football: {
    sportName: 'American Football',
    leadTitle: 'Gridiron battle-ready uniforms before opening kickoff.',
    items: [
      { id: 'full-kit', name: 'Full Uniform (Heavy Dazzle Jersey + 7-Pad Pants)', t1: 97.98, t2: 90.98, t3: 82.98, t4: 72.98 },
      { id: 'jersey', name: 'Championship Game Jersey (Single / Top Only)', t1: 49.99, t2: 44.99, t3: 39.99, t4: 34.99 },
      { id: 'pants', name: 'Integrated 7-Pad Slotted Game Pants (Individual)', t1: 49.99, t2: 47.99, t3: 44.99, t4: 39.99 },
      { id: 'practice', name: 'Porthole Mesh Practice / Fan Jersey (Single)', t1: 44.99, t2: 42.99, t3: 39.99, t4: 36.99 },
    ],
  },
  baseball: {
    sportName: 'Baseball',
    leadTitle: 'Bespoke jerseys before opening day.',
    items: [
      { id: 'full-kit', name: 'Full-Button Set (Piped Jersey + Knickers/Pants)', t1: 92.99, t2: 89.99, t3: 84.99, t4: 79.99 },
      { id: 'jersey', name: 'Full Button-Down Jersey (Single / Top Only)', t1: 44.99, t2: 42.99, t3: 41.99, t4: 39.99 },
      { id: 'twobutton', name: 'Two-Button Pullover Travel Jersey (Single)', t1: 44.99, t2: 42.99, t3: 41.99, t4: 34.99 },
      { id: 'pants', name: 'Heavy Double-Knit Piped Baseball Pants (Individual)', t1: 49.99, t2: 47.99, t3: 44.99, t4: 39.99 },
    ],
  },
  softball: {
    sportName: 'Softball',
    leadTitle: 'Fastpitch & slowpitch jerseys before tournament weekend.',
    items: [
      { id: 'full-kit', name: 'Sublimated Fastpitch Uniform Set', t1: 89.99, t2: 79.99, t3: 74.99, t4: 67.99 },
      { id: 'jersey', name: 'Fastpitch Button / V-Neck Jersey (Single)', t1: 41.99, t2: 39.99, t3: 36.99, t4: 29.99 },
      { id: 'pants', name: 'Double-Knit Softball Pants with Pockets', t1: 49.99, t2: 47.99, t3: 44.99, t4: 39.99 },
    ],
  },
  volleyball: {
    sportName: 'Volleyball',
    leadTitle: 'Court-ready uniforms before match point.',
    items: [
      { id: 'full-kit', name: 'Volleyball Match Uniform Set', t1: 85.99, t2: 80.99, t3: 75.99, t4: 72.99 },
      { id: 'jersey', name: 'Short Sleeve / Cap Sleeve Match Jersey', t1: 44.99, t2: 42.99, t3: 39.99, t4: 37.99 },
      { id: 'shorts', name: 'High-Stretch Poly-Spandex Shorts', t1: 44.99, t2: 42.99, t3: 39.99, t4: 37.99 },
    ],
  },
  wrestling: {
    sportName: 'Wrestling',
    leadTitle: 'NFHS compliant singlets before your first dual meet.',
    items: [
      { id: 'singlet', name: 'Elite 280 GSM Team Singlet (Quad-Stretch)', t1: 54.99, t2: 52.99, t3: 49.99, t4: 46.99 },
      { id: 'fight-shorts', name: 'Wrestling Fight & Board Shorts (Pair)', t1: 48.99, t2: 44.99, t3: 42.99, t4: 39.99 },
      { id: 'warmup', name: 'Tear-Away Warmup Pants (Individual)', t1: 54.99, t2: 52.99, t3: 49.99, t4: 42.99 },
    ],
  },
  rugby: {
    sportName: 'Rugby',
    leadTitle: 'Scrum-tested rugby kits before kickoff.',
    items: [
      { id: 'full-kit', name: 'Standard Match Kit (Jersey + Drill Shorts)', t1: 83.99, t2: 77.99, t3: 71.99, t4: 67.99 },
      { id: 'jersey', name: 'Heavy-Duty 320 GSM Match Jersey', t1: 44.99, t2: 42.99, t3: 39.99, t4: 36.99 },
      { id: 'shorts', name: 'Heavy Cotton Twill Rugby Shorts', t1: 42.99, t2: 39.99, t3: 36.99, t4: 34.99 },
    ],
  },
  lacrosse: {
    sportName: 'Lacrosse',
    leadTitle: 'Game jerseys & pinnies before season opener.',
    items: [
      { id: 'full-kit', name: 'Standard Team Uniform Set', t1: 79.99, t2: 76.99, t3: 74.99, t4: 69.99 },
      { id: 'jersey', name: 'Vented Poly-Mesh Game Jersey', t1: 44.99, t2: 42.99, t3: 39.99, t4: 36.99 },
      { id: 'pinnie', name: 'Dual-Layer Reversible Practice Pinnie', t1: 49.99, t2: 44.99, t3: 42.99, t4: 39.99 },
    ],
  },
  'ice-hockey': {
    sportName: 'Ice Hockey',
    leadTitle: 'Heavy pro-knit sweaters before you hit the ice.',
    items: [
      { id: 'full-kit', name: 'Custom Ice Hockey Home Uniform Set', t1: 70.99, t2: 64.99, t3: 59.99, t4: 52.99 },
      { id: 'jersey', name: '260 GSM Pro-Knit Game Day Jersey', t1: 49.99, t2: 46.99, t3: 42.99, t4: 39.99 },
      { id: 'socks', name: 'Sublimated Pro-Knit Hockey Socks', t1: 22.99, t2: 19.99, t3: 18.99, t4: 14.99 },
    ],
  },
  'flag-football': {
    sportName: 'Flag Football',
    leadTitle: '7v7 battle sets before tournament kickoff.',
    items: [
      { id: 'full-kit', name: '7v7 Tournament Uniform Set', t1: 89.99, t2: 84.99, t3: 82.99, t4: 77.99 },
      { id: 'jersey', name: 'Snag-Free 7v7 Game Jersey', t1: 46.99, t2: 44.99, t3: 42.99, t4: 39.99 },
      { id: 'shorts', name: 'Pocketless 7v7 Game Shorts', t1: 46.99, t2: 44.99, t3: 42.99, t4: 39.99 },
    ],
  },
  esports: {
    sportName: 'Esports',
    leadTitle: 'Championship gaming jerseys before LAN finals.',
    items: [
      { id: 'full-kit', name: 'Pro Gaming Team Bundle (Jersey + Pants)', t1: 69.99, t2: 64.99, t3: 62.99, t4: 59.99 },
      { id: 'jersey', name: 'Custom Esports Short Sleeve Jersey', t1: 32.99, t2: 31.99, t3: 29.99, t4: 27.99 },
      { id: 'hoodie', name: 'Gaming Pullover / Zip Tech Hoodie', t1: 49.99, t2: 47.99, t3: 42.99, t4: 39.99 },
    ],
  },
};

const DEFAULT_SPORT_DATA = {
  sportName: 'Sportswear',
  leadTitle: 'Custom team uniforms before your first match.',
  items: [
    { id: 'full-kit', name: 'Full Custom Team Uniform Set', t1: 39.99, t2: 34.99, t3: 29.99, t4: 26.99 },
    { id: 'jersey', name: 'Sublimated Game Jersey Only', t1: 24.99, t2: 21.99, t3: 18.99, t4: 16.99 },
    { id: 'shorts', name: 'Custom Team Shorts / Bottoms', t1: 18.99, t2: 16.49, t3: 14.49, t4: 12.99 },
    { id: 'warmup', name: 'Team Warmup / Tracksuit Top', t1: 32.99, t2: 28.99, t3: 25.49, t4: 22.99 },
  ],
};

export default function CategoryPricingCalculator({ slug = 'soccer', cleanSport = 'Soccer' }) {
  const sportData = PRICING_DATA[slug] || {
    ...DEFAULT_SPORT_DATA,
    sportName: cleanSport,
    leadTitle: `${cleanSport} uniforms before your first match.`,
  };

  const [selectedItemId, setSelectedItemId] = useState(sportData.items[0]?.id || 'full-kit');
  const [quantity, setQuantity] = useState(25);

  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);
  const defaultEventDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 35);
    return d.toISOString().split('T')[0];
  }, []);
  const [firstMatchDate, setFirstMatchDate] = useState(defaultEventDate);

  const activeItem = useMemo(
    () => sportData.items.find((i) => i.id === selectedItemId) || sportData.items[0],
    [selectedItemId, sportData.items]
  );

  const { unitPrice, tierLabel, savingsPercent } = useMemo(() => {
    const q = Math.max(15, Number(quantity) || 15);
    let price = activeItem.t1;
    let label = 'Tier 1 (15-24 Sets)';
    let savings = 0;

    if (q >= 101) {
      price = activeItem.t4;
      label = 'Tier 4 (101+ Sets)';
      savings = Math.round(((activeItem.t1 - activeItem.t4) / activeItem.t1) * 100);
    } else if (q >= 51) {
      price = activeItem.t3;
      label = 'Tier 3 (51-100 Sets)';
      savings = Math.round(((activeItem.t1 - activeItem.t3) / activeItem.t1) * 100);
    } else if (q >= 25) {
      price = activeItem.t2;
      label = 'Tier 2 (25-50 Sets)';
      savings = Math.round(((activeItem.t1 - activeItem.t2) / activeItem.t1) * 100);
    }
    return { unitPrice: price, tierLabel: label, savingsPercent: savings };
  }, [quantity, activeItem]);

  const totalEstimatedCost = useMemo(() => (Math.max(15, Number(quantity) || 15) * unitPrice).toFixed(2), [quantity, unitPrice]);

  const deadlineAnalysis = useMemo(() => {
    if (!firstMatchDate) return null;
    const matchDate = new Date(firstMatchDate);
    const now = new Date();
    const diffDays = Math.ceil((matchDate - now) / (1000 * 60 * 60 * 24));
    const approveByDate = new Date(matchDate);
    approveByDate.setDate(approveByDate.getDate() - 16);
    const dispatchDate = new Date(approveByDate);
    dispatchDate.setDate(dispatchDate.getDate() + 11);
    const format = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    let statusText = 'Optimal Timing — Standard Production';
    if (diffDays < 16) statusText = 'Rush Order Required (< 16 Days)';
    else if (diffDays <= 22) statusText = 'Tight Timeline — Approve This Week';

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
          {cleanSport} Team Uniform Pricing &amp; Timeline
        </h2>
        <p className="mt-2 text-sm text-[#525252] max-w-3xl">
          <strong className="text-black">{sportData.leadTitle}</strong> Low 15-set minimums, free 12-hour digital mockups, and transparent tiered wholesale rates for US schools and clubs.
        </p>
      </div>

      {/* Pricing Table */}
      <div className="mb-10 border border-black overflow-x-auto rounded-[6px]">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="bg-black text-white font-sans text-[11px] uppercase tracking-wider">
              <th className="py-3 px-4">Uniform Component</th>
              <th className="py-3 px-4 text-center">15-24 Sets</th>
              <th className="py-3 px-4 text-center">25-50 Sets</th>
              <th className="py-3 px-4 text-center">51-100 Sets</th>
              <th className="py-3 px-4 text-center">101+ Bulk</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5E5] font-sans">
            {sportData.items.map((item, idx) => (
              <tr key={idx} className="hover:bg-[#F5F5F5] transition-colors">
                <td className="py-3 px-4 font-sans font-semibold text-black">{item.name}</td>
                <td className="py-3 px-4 text-center text-black">${item.t1.toFixed(2)}</td>
                <td className="py-3 px-4 text-center text-black">${item.t2.toFixed(2)}</td>
                <td className="py-3 px-4 text-center text-black">${item.t3.toFixed(2)}</td>
                <td className="py-3 px-4 text-center font-bold text-black bg-[#F5F5F5]">${item.t4.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Interactive Estimators */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Price Estimator */}
        <div className="border border-black bg-[#FAFAFA] p-6 space-y-5 rounded-[6px]">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
            <h3 className="font-display text-2xl font-bold uppercase text-black">
              Team Price Calculator
            </h3>
            {savingsPercent > 0 && (
              <span className="border border-black bg-black text-white px-2.5 py-0.5 font-sans text-[11px] uppercase rounded-[6px]">
                Save {savingsPercent}%
              </span>
            )}
          </div>

          <div>
            <label htmlFor="cat-calc-pkg" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
              Select Uniform Package
            </label>
            <select
              id="cat-calc-pkg"
              value={selectedItemId}
              onChange={(e) => setSelectedItemId(e.target.value)}
              className="w-full h-11 px-3 bg-white border border-black text-sm text-black focus:outline-none rounded-[6px]"
            >
              {sportData.items.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} — from ${item.t4.toFixed(2)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2 font-sans text-xs">
              <label htmlFor="cat-calc-qty" className="uppercase text-black">Quantity (MOQ: 15)</label>
              <span className="border border-black bg-white px-2 py-0.5 font-bold text-black rounded-[6px]">{quantity} Sets</span>
            </div>
            <input
              id="cat-calc-qty"
              type="range"
              min="15"
              max="200"
              step="1"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full mono-slider"
            />
          </div>

          <div className="border border-black bg-white p-4 space-y-2 font-sans text-xs rounded-[6px]">
            <div className="flex justify-between">
              <span className="text-[#525252]">Active Tier:</span>
              <span className="text-black font-semibold">{tierLabel}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#525252]">Landed Unit Cost:</span>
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
            Lock Tier &amp; Request Free Mockup &rarr;
          </a>
        </div>

        {/* Deadline Calculator */}
        <div className="border border-black bg-[#FAFAFA] p-6 space-y-5 rounded-[6px]">
          <div className="border-b border-[#E5E5E5] pb-3">
            <h3 className="font-display text-2xl font-bold uppercase text-black">
              Delivery Deadline Calculator
            </h3>
          </div>

          <div>
            <label htmlFor="cat-match-date" className="block font-sans text-[11px] uppercase tracking-wider text-black mb-1.5">
              First Match / Tip-Off Date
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
                {deadlineAnalysis.statusText} ({deadlineAnalysis.daysRemaining} days remaining)
              </div>
              <div className="border border-black bg-white p-4 space-y-2.5 rounded-[6px]">
                <div className="flex justify-between">
                  <span className="text-[#525252]">1. Approve Proof By:</span>
                  <span className="text-black font-bold">{deadlineAnalysis.approveBy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#525252]">2. Production Ready:</span>
                  <span className="text-black font-bold">{deadlineAnalysis.dispatchBy}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E5E5E5]">
                  <span className="text-black font-semibold">3. USA Arrival:</span>
                  <span className="text-black font-bold">DDP Air Pre-Paid</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
