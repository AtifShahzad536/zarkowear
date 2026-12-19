import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SIZE_TABLES = {
  mens: {
    label: "Men's / Unisex",
    range: 'XS – 4XL',
    extraCol: 'Height',
    rows: [
      { size: 'XS', chestIn: '34–36"', waistIn: '28–30"', lengthIn: '27"', chestCm: '86–91 cm', waistCm: '71–76 cm', lengthCm: '69 cm', extra: '5\'4"–5\'6"' },
      { size: 'S', chestIn: '36–38"', waistIn: '30–32"', lengthIn: '28"', chestCm: '91–97 cm', waistCm: '76–81 cm', lengthCm: '71 cm', extra: '5\'6"–5\'8"' },
      { size: 'M', chestIn: '38–40"', waistIn: '32–34"', lengthIn: '29"', chestCm: '97–102 cm', waistCm: '81–86 cm', lengthCm: '74 cm', extra: '5\'8"–5\'10"' },
      { size: 'L', chestIn: '40–42"', waistIn: '34–36"', lengthIn: '30"', chestCm: '102–107 cm', waistCm: '86–91 cm', lengthCm: '76 cm', extra: '5\'10"–6\'0"' },
      { size: 'XL', chestIn: '42–44"', waistIn: '36–38"', lengthIn: '31"', chestCm: '107–112 cm', waistCm: '91–97 cm', lengthCm: '79 cm', extra: '6\'0"–6\'2"' },
      { size: '2XL', chestIn: '44–46"', waistIn: '38–40"', lengthIn: '32"', chestCm: '112–117 cm', waistCm: '97–102 cm', lengthCm: '81 cm', extra: '6\'2"–6\'4"' },
      { size: '3XL', chestIn: '46–48"', waistIn: '40–42"', lengthIn: '33"', chestCm: '117–122 cm', waistCm: '102–107 cm', lengthCm: '84 cm', extra: '6\'3"+' },
      { size: '4XL', chestIn: '48–50"', waistIn: '42–44"', lengthIn: '34"', chestCm: '122–127 cm', waistCm: '107–112 cm', lengthCm: '86 cm', extra: '6\'4"+' },
    ],
  },
  womens: {
    label: "Women's",
    range: 'XS – 2XL',
    extraCol: 'Hip',
    rows: [
      { size: 'XS', chestIn: '30–32"', waistIn: '24–26"', lengthIn: '24"', chestCm: '76–81 cm', waistCm: '61–66 cm', lengthCm: '61 cm', extra: '33–35" (84–89 cm)' },
      { size: 'S', chestIn: '33–35"', waistIn: '27–29"', lengthIn: '25"', chestCm: '84–89 cm', waistCm: '69–74 cm', lengthCm: '64 cm', extra: '36–38" (91–97 cm)' },
      { size: 'M', chestIn: '36–38"', waistIn: '30–32"', lengthIn: '26"', chestCm: '91–97 cm', waistCm: '76–81 cm', lengthCm: '66 cm', extra: '39–41" (99–104 cm)' },
      { size: 'L', chestIn: '39–41"', waistIn: '33–35"', lengthIn: '27"', chestCm: '99–104 cm', waistCm: '84–89 cm', lengthCm: '69 cm', extra: '42–44" (107–112 cm)' },
      { size: 'XL', chestIn: '42–44"', waistIn: '36–38"', lengthIn: '28"', chestCm: '107–112 cm', waistCm: '91–97 cm', lengthCm: '71 cm', extra: '45–47" (114–119 cm)' },
      { size: '2XL', chestIn: '45–47"', waistIn: '39–41"', lengthIn: '29"', chestCm: '114–119 cm', waistCm: '99–104 cm', lengthCm: '74 cm', extra: '48–50" (122–127 cm)' },
    ],
  },
  youth: {
    label: 'Youth',
    range: 'YXS – YXL',
    extraCol: 'Approx. Age',
    rows: [
      { size: 'YXS (4–5)', chestIn: '24–26"', waistIn: '20–22"', lengthIn: '19"', chestCm: '61–66 cm', waistCm: '51–56 cm', lengthCm: '48 cm', extra: '4–6 yrs' },
      { size: 'YS (6–8)', chestIn: '26–28"', waistIn: '22–24"', lengthIn: '21"', chestCm: '66–71 cm', waistCm: '56–61 cm', lengthCm: '53 cm', extra: '6–8 yrs' },
      { size: 'YM (10–12)', chestIn: '28–30"', waistIn: '24–26"', lengthIn: '23"', chestCm: '71–76 cm', waistCm: '61–66 cm', lengthCm: '58 cm', extra: '9–11 yrs' },
      { size: 'YL (14–16)', chestIn: '30–32"', waistIn: '26–28"', lengthIn: '25"', chestCm: '76–81 cm', waistCm: '66–71 cm', lengthCm: '64 cm', extra: '12–14 yrs' },
      { size: 'YXL (18–20)', chestIn: '32–34"', waistIn: '28–30"', lengthIn: '27"', chestCm: '81–86 cm', waistCm: '71–76 cm', lengthCm: '69 cm', extra: '14–16 yrs' },
    ],
  },
};

const MEASUREMENT_TIPS = [
  {
    label: '01 Chest Width',
    desc: 'Measure horizontally around the fullest part of the chest keeping the tape level under the arms.',
  },
  {
    label: '02 Natural Waist',
    desc: 'Measure around the narrowest point of the torso or where team shorts and pants sit during play.',
  },
  {
    label: '03 Jersey Length',
    desc: 'Measured from the highest point of the shoulder seam straight down to the finished jersey hem.',
  },
];

export default function SizeChartSection({ onSubmitRoster }) {
  const [division, setDivision] = useState('mens');
  const [unit, setUnit] = useState('in');

  const currentTable = SIZE_TABLES[division];

  return (
    <section
      id="size-chart"
      aria-labelledby="home-size-chart-heading"
      className="bg-white text-black border-b border-black py-16 sm:py-24 scroll-mt-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8">
        {/* Header & Division / Unit Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-black">
          <div className="space-y-3 max-w-2xl">
            <h2
              id="home-size-chart-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] text-black"
            >
              OFFICIAL TEAM SIZE CHART
            </h2>
            <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
              Mix any Youth, Women&apos;s, or Adult sizes with MOQ 10 sets or pieces (order from 10 sets) and zero extra grading surcharges.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Division Tabs */}
            <div
              role="tablist"
              aria-label="Size chart divisions"
              className="inline-flex border border-black rounded-[6px] overflow-hidden bg-white"
            >
              {Object.entries(SIZE_TABLES).map(([key, tab]) => {
                const isActive = division === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setDivision(key)}
                    className={`px-3.5 sm:px-4 py-2.5 text-xs font-semibold uppercase tracking-wider border-r last:border-r-0 border-black transition-colors cursor-pointer !rounded-none ${
                      isActive
                        ? 'bg-black text-white'
                        : 'bg-white text-black hover:bg-[#F5F5F5]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Units Toggle */}
            <div
              role="group"
              aria-label="Measurement unit"
              className="inline-flex border border-black rounded-[6px] overflow-hidden bg-white"
            >
              <button
                type="button"
                onClick={() => setUnit('in')}
                className={`px-3 py-2.5 text-xs font-semibold uppercase tracking-wider border-r border-black transition-colors cursor-pointer !rounded-none ${
                  unit === 'in' ? 'bg-black text-white' : 'bg-white text-black hover:bg-[#F5F5F5]'
                }`}
              >
                Inches
              </button>
              <button
                type="button"
                onClick={() => setUnit('cm')}
                className={`px-3 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer !rounded-none ${
                  unit === 'cm' ? 'bg-black text-white' : 'bg-white text-black hover:bg-[#F5F5F5]'
                }`}
              >
                CM
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width Size Matrix Table */}
        <div className="w-full border border-black rounded-[6px] overflow-hidden bg-white">
          <div className="px-4 py-3 bg-[#F5F5F5] border-b border-black flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-black">
            <span>
              {currentTable.label} Grading Scale ({currentTable.range})
            </span>
            <span className="text-[#525252]">
              {unit === 'in' ? 'US Inches' : 'Centimeters'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm font-sans border-collapse">
              <thead>
                <tr className="bg-black text-white uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-4 font-semibold">Size</th>
                  <th className="py-3 px-4 font-semibold">Chest</th>
                  <th className="py-3 px-4 font-semibold">Waist</th>
                  <th className="py-3 px-4 font-semibold">Length</th>
                  <th className="py-3 px-4 font-semibold">{currentTable.extraCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5]">
                {currentTable.rows.map((row) => (
                  <tr key={row.size} className="hover:bg-[#FAFAFA] transition-colors">
                    <td className="py-3 px-4 font-bold text-black bg-[#F5F5F5] border-r border-[#E5E5E5] whitespace-nowrap">
                      {row.size}
                    </td>
                    <td className="py-3 px-4 text-black font-medium whitespace-nowrap">
                      {unit === 'in' ? row.chestIn : row.chestCm}
                    </td>
                    <td className="py-3 px-4 text-[#525252] whitespace-nowrap">
                      {unit === 'in' ? row.waistIn : row.waistCm}
                    </td>
                    <td className="py-3 px-4 text-[#525252] whitespace-nowrap">
                      {unit === 'in' ? row.lengthIn : row.lengthCm}
                    </td>
                    <td className="py-3 px-4 text-[#525252] whitespace-nowrap">
                      {row.extra}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Borderless Fit Guide Text & Custom Sizing Note Placed Below Table */}
        <div className="pt-2 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-xs sm:text-sm font-semibold text-black">
              Note: Sizes may vary by style and custom size available for teams
            </p>
            <span className="text-[11px] uppercase tracking-wider text-[#525252] shrink-0">
              Tolerance ±0.5&quot; • Tall &amp; Wide Cuts Available
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-2">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-black">
                How To Measure Your Roster
              </h3>
              <p className="text-xs text-[#525252] leading-relaxed">
                Unsure between relaxed game-day fit and padded shoulder cuts? Match jersey chest width to player build. Custom team sizes including extended tall (+2&quot; length), goalie cuts, or 5XL–7XL blocks are graded with no surcharge.
              </p>
            </div>

            {MEASUREMENT_TIPS.map((tip) => (
              <div key={tip.label} className="space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-black">
                  {tip.label}
                </div>
                <p className="text-xs text-[#525252] leading-relaxed">
                  {tip.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Action Buttons at Bottom of Size Section */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {onSubmitRoster ? (
              <button
                type="button"
                onClick={onSubmitRoster}
                className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black text-xs font-semibold uppercase tracking-widest transition-colors rounded-[6px] cursor-pointer"
              >
                Submit Roster Sizes
              </button>
            ) : (
              <Link
                to="/custom"
                className="h-11 px-6 bg-black text-white border border-black hover:bg-white hover:text-black text-xs font-semibold uppercase tracking-widest inline-flex items-center justify-center transition-colors rounded-[6px]"
              >
                Submit Roster Sizes
              </Link>
            )}
            <a
              href="https://wa.me/923039200750?text=Hi%20Zarko%20Sportswear%2C%20I%20need%20help%20with%20custom%20team%20sizing."
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 px-6 bg-white text-black border border-black hover:bg-[#F5F5F5] text-xs font-semibold uppercase tracking-widest inline-flex items-center justify-center transition-colors rounded-[6px]"
            >
              Ask Sizing Advisor on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
