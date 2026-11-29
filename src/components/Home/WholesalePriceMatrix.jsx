import React, { useState, useMemo } from 'react';
import { FaCheckCircle, FaArrowRight, FaSearch } from 'react-icons/fa';
import wholesaleData from '../../data/wholesalePrices.json';

const sportsList = [
  { id: 'all', label: 'All Popular Sports' },
  { id: 'Soccer', label: 'Soccer' },
  { id: 'Basketball', label: 'Basketball' },
  { id: 'Football', label: 'Football' },
  { id: 'Baseball', label: 'Baseball' },
  { id: 'Wrestling', label: 'Wrestling' },
  { id: 'Flag Football', label: 'Flag Football' },
  { id: 'Volleyball', label: 'Volleyball' },
  { id: 'Ice Hockey', label: 'Ice Hockey' },
  { id: 'Lacrosse', label: 'Lacrosse' },
  { id: 'Rugby', label: 'Rugby' },
  { id: 'Softball', label: 'Softball' },
  { id: 'Esports', label: 'Esports' },
];

export default function WholesalePriceMatrix() {
  const [selectedSport, setSelectedSport] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  // Filter items
  const filteredItems = useMemo(() => {
    let items = [];

    if (selectedSport === 'all') {
      // Pick key featured items from each sport if 'all', or all if searching
      Object.keys(wholesaleData).forEach((sport) => {
        const sportItems = wholesaleData[sport].map((it) => ({ ...it, sport }));
        items.push(...sportItems);
      });
    } else {
      const sportItems = wholesaleData[selectedSport] || [];
      items = sportItems.map((it) => ({ ...it, sport: selectedSport }));
    }

    if (selectedType !== 'all') {
      items = items.filter((it) => it.type === selectedType);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (it) => it.name.toLowerCase().includes(q) || it.sport.toLowerCase().includes(q)
      );
    } else if (selectedSport === 'all') {
      // If showing "all" with no query, show high-demand priority products (top 15-20)
      const priorityOrder = [
        'Custom Soccer Standard Uniforms',
        'Custom Soccer Round Neck Jerseys',
        'Custom Soccer Shorts',
        'Custom Round Neck Basketball Uniforms',
        'Custom Basketball Reversible Uniforms',
        'Custom Basketball Performance Shorts',
        'Custom Football Uniform Sets',
        'Custom Football Game Jerseys',
        'Custom Football Pants',
        'Custom Baseball Uniforms Set',
        'Custom Full Button Baseball Jerseys',
        'Custom Baseball Pants',
        'Custom Wrestling Team Singlets',
        'Custom Wrestling Board Shorts',
        'Custom Flag Football Uniform Sets',
        'Custom Flag Football Jerseys',
        'Custom Volleyball Uniforms (Uniform Sets)',
        'Custom Volleyball Short Sleeve Jerseys',
        'Custom Ice Hockey Home Uniforms',
        'Custom Ice Hockey Game Day Home Jerseys',
        'Custom Lacrosse Standard Uniforms',
        'Custom Lacrosse Standard Jerseys',
        'Custom Rugby Standard Uniforms',
        'Custom Rugby Practice Jerseys',
        'Custom Softball Racerback Uniforms',
        'Custom Esports Uniforms',
        'Custom Esports Short Sleeve Jerseys'
      ];
      items = items.filter((it) => priorityOrder.includes(it.name));
    }

    return items;
  }, [selectedSport, searchQuery, selectedType]);

  return (
    <section className="bg-white py-16 sm:py-20 border-y border-slate-200">
      <div className="max-w-[94%] mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8 space-y-3">
          <span className="text-[10px] uppercase tracking-[0.22em] font-extrabold text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
            Transparent Factory Pricing • No Hidden Costs
          </span>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-slate-900 uppercase"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Official 2026 Wholesale Tier Matrix
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-medium">
            Factory-direct wholesale rates in USD per player / piece. Low 15-set MOQ. Air express delivery & US import duties (DDP door-to-door) are completely included in landed pricing.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="max-w-6xl mx-auto mb-4 space-y-3">
          {/* Sports Pill Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none text-xs">
            {sportsList.map((sport) => {
              const isActive = selectedSport === sport.id;
              return (
                <button
                  key={sport.id}
                  onClick={() => {
                    setSelectedSport(sport.id);
                  }}
                  className={`px-3 py-1.5 rounded-full whitespace-nowrap font-semibold transition-all ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {sport.label}
                </button>
              );
            })}
          </div>

          {/* Search & Sub-Filter Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-xs">
            <div className="relative w-full sm:w-72">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search all 290+ products (e.g. jersey, shorts, hoodie)..."
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <span className="text-slate-500 font-medium">Category:</span>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="bg-white border border-slate-200 rounded px-2.5 py-1.5 text-slate-800 focus:outline-none focus:border-indigo-500 font-medium"
              >
                <option value="all">All Types</option>
                <option value="Full Set">Full Uniform Sets</option>
                <option value="Top / Jersey">Jerseys & Tops</option>
                <option value="Bottom">Pants & Shorts</option>
                <option value="Outerwear">Outerwear & Hoodies</option>
                <option value="Gear / Accessory">Bags & Accessories</option>
              </select>
              <span className="text-[11px] font-bold text-slate-500 bg-white px-2.5 py-1 border border-slate-200 rounded">
                {filteredItems.length} Products
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Table */}
        <div className="max-w-6xl mx-auto overflow-hidden bg-white border border-slate-200 rounded-lg shadow-xs">
          <div
            className="overflow-x-auto max-h-[560px] overflow-y-auto overscroll-contain"
            data-lenis-prevent="true"
            onWheel={(e) => {
              e.stopPropagation();
            }}
            style={{ overscrollBehavior: 'contain', WebkitOverflowScrolling: 'touch' }}
          >
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="sticky top-0 z-10">
                <tr className="bg-slate-900 text-white uppercase text-[11px] tracking-wider">
                  <th className="py-3.5 px-4 font-bold">Sport / Product Name</th>
                  <th className="py-3.5 px-2.5 text-center font-bold">Category</th>
                  <th className="py-3.5 px-3 text-center font-bold">1–24 Sets</th>
                  <th className="py-3.5 px-3 text-center font-bold">25–50 Sets</th>
                  <th className="py-3.5 px-3 text-center font-bold">51–100 Sets</th>
                  <th className="py-3.5 px-3 text-center font-bold bg-indigo-600 text-white">101+ Sets (Bulk)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredItems.length > 0 ? (
                  filteredItems.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4 font-bold text-slate-900">
                        {item.name}
                        <span className="block text-[11px] font-normal text-slate-500">
                          {item.sport} • Custom Sublimation / Tackle Twill
                        </span>
                      </td>
                      <td className="py-3 px-2.5 text-center">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded whitespace-nowrap ${
                            item.type === 'Full Set'
                              ? 'bg-slate-900 text-white'
                              : item.type === 'Top / Jersey'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : item.type === 'Bottom'
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : item.type === 'Outerwear'
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {item.type}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center font-semibold text-slate-800">{item.t1}</td>
                      <td className="py-3 px-3 text-center font-semibold text-slate-800">{item.t2}</td>
                      <td className="py-3 px-3 text-center font-semibold text-slate-800">{item.t3}</td>
                      <td className="py-3 px-3 text-center font-black text-indigo-600 bg-indigo-50/50">
                        {item.t4}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-500">
                      No products found matching &ldquo;{searchQuery}&rdquo;. Try another sport or search term.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer Trust Bar */}
          <div className="bg-slate-50 p-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-1.5 font-bold text-emerald-700">
                <FaCheckCircle className="text-emerald-600" /> Free 12-Hour Digital Mockup
              </span>
              <span className="flex items-center gap-1.5 font-bold text-slate-700">
                <FaCheckCircle className="text-indigo-600" /> Low 15-Set MOQ
              </span>
              <span className="flex items-center gap-1.5 font-bold text-slate-700">
                <FaCheckCircle className="text-indigo-600" /> 8–12 Business Days Production
              </span>
              <span className="flex items-center gap-1.5 font-bold text-slate-700">
                <FaCheckCircle className="text-indigo-600" /> Delivered Duty Paid (DDP USA)
              </span>
            </div>
            <a
              href="#homepage-quote-form"
              className="font-bold text-indigo-600 hover:text-indigo-800 transition uppercase tracking-wider flex items-center gap-1"
            >
              Request Custom Quote Below <FaArrowRight className="text-[10px]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
