import React, { useState } from 'react';

const ADULT_SIZES = [
  { size: 'XS', chest: '34–36 in', waist: '28–30 in', length: '27 in', height: "5'4\"–5'6\"" },
  { size: 'S', chest: '36–38 in', waist: '30–32 in', length: '28 in', height: "5'6\"–5'8\"" },
  { size: 'M', chest: '38–40 in', waist: '32–34 in', length: '29 in', height: "5'8\"–5'10\"" },
  { size: 'L', chest: '40–42 in', waist: '34–36 in', length: '30 in', height: "5'10\"–6'0\"" },
  { size: 'XL', chest: '42–44 in', waist: '36–38 in', length: '31 in', height: "6'0\"–6'2\"" },
  { size: '2XL', chest: '44–46 in', waist: '38–40 in', length: '32 in', height: "6'2\"–6'4\"" },
  { size: '3XL', chest: '46–48 in', waist: '40–42 in', length: '33 in', height: "6'3\"+" },
  { size: '4XL', chest: '48–50 in', waist: '42–44 in', length: '34 in', height: "6'4\"+" },
];

const YOUTH_SIZES = [
  { size: 'YXS (4–5)', chest: '24–26 in', waist: '20–22 in', length: '19 in', approxAge: '4–6 yrs' },
  { size: 'YS (6–8)', chest: '26–28 in', waist: '22–24 in', length: '21 in', approxAge: '6–8 yrs' },
  { size: 'YM (10–12)', chest: '28–30 in', waist: '24–26 in', length: '23 in', approxAge: '9–11 yrs' },
  { size: 'YL (14–16)', chest: '30–32 in', waist: '26–28 in', length: '25 in', approxAge: '12–14 yrs' },
  { size: 'YXL (18–20)', chest: '32–34 in', waist: '28–30 in', length: '27 in', approxAge: '14–16 yrs' },
];

export default function CategorySizeChart({ cleanSport = 'Sportswear' }) {
  const [activeTab, setActiveTab] = useState('adult');

  return (
    <section className="w-full py-10 sm:py-12 border-t border-[#E5E5E5]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-6 border-b border-black">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-black">
            Custom {cleanSport} Size Chart
          </h2>
        </div>

        <div className="inline-flex border border-black rounded-[6px] overflow-hidden bg-white">
          <button
            type="button"
            onClick={() => setActiveTab('adult')}
            className={`px-4 py-2 font-sans text-xs uppercase cursor-pointer !rounded-none ${
              activeTab === 'adult' ? 'bg-black text-white' : 'bg-white text-black hover:bg-[#F5F5F5]'
            }`}
          >
            Adult (XS–4XL)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('youth')}
            className={`px-4 py-2 font-sans text-xs uppercase cursor-pointer border-l border-black !rounded-none ${
              activeTab === 'youth' ? 'bg-black text-white' : 'bg-white text-black hover:bg-[#F5F5F5]'
            }`}
          >
            Youth (YXS–YXL)
          </button>
        </div>
      </div>

      <div className="border border-black overflow-hidden rounded-[6px]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans border-collapse">
            <thead>
              <tr className="bg-black text-white uppercase tracking-wider">
                <th className="py-3 px-4">Size</th>
                <th className="py-3 px-4">Chest</th>
                <th className="py-3 px-4">Waist</th>
                <th className="py-3 px-4">Length</th>
                <th className="py-3 px-4">{activeTab === 'adult' ? 'Height' : 'Age'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5]">
              {(activeTab === 'adult' ? ADULT_SIZES : YOUTH_SIZES).map((row) => (
                <tr key={row.size} className="hover:bg-[#F5F5F5]">
                  <td className="py-3 px-4 font-bold text-black bg-[#F5F5F5]">{row.size}</td>
                  <td className="py-3 px-4 text-black">{row.chest}</td>
                  <td className="py-3 px-4 text-[#525252]">{row.waist}</td>
                  <td className="py-3 px-4 text-[#525252]">{row.length}</td>
                  <td className="py-3 px-4 text-[#525252]">{activeTab === 'adult' ? row.height : row.approxAge}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-4 text-xs font-semibold text-black">
        Note: Sizes may vary by style and custom size available for teams
      </p>
    </section>
  );
}
