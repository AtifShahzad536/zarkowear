import React, { useState } from 'react';

const SIZES_DATA = {
  mens: [
    { size: 'XS', chest: '32–34"', waist: '26–28"', hip: '32–34"' },
    { size: 'S', chest: '35–37"', waist: '29–31"', hip: '35–37"' },
    { size: 'M', chest: '38–40"', waist: '32–34"', hip: '38–40"' },
    { size: 'L', chest: '41–43"', waist: '35–37"', hip: '41–43"' },
    { size: 'XL', chest: '44–46"', waist: '38–40"', hip: '44–46"' },
    { size: '2XL', chest: '47–49"', waist: '41–43"', hip: '47–49"' },
    { size: '3XL', chest: '50–54"', waist: '42–47"', hip: '51–56"' },
  ],
  womens: [
    { size: 'XS', chest: '30–32"', waist: '24–26"', hip: '33–35"' },
    { size: 'S', chest: '33–35"', waist: '27–29"', hip: '36–38"' },
    { size: 'M', chest: '36–38"', waist: '30–32"', hip: '39–41"' },
    { size: 'L', chest: '39–41"', waist: '33–35"', hip: '42–44"' },
    { size: 'XL', chest: '42–44"', waist: '36–38"', hip: '45–47"' },
    { size: '2XL', chest: '45–47"', waist: '39–41"', hip: '48–50"' },
  ],
  youth: [
    { size: 'YS', chest: '26–28"', waist: '22–24"', hip: '26–28"' },
    { size: 'YM', chest: '29–31"', waist: '25–27"', hip: '29–31"' },
    { size: 'YL', chest: '32–34"', waist: '28–30"', hip: '32–34"' },
    { size: 'YXL', chest: '35–37"', waist: '31–33"', hip: '35–37"' },
  ],
};

export default function SizeChartModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('mens');
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-chart-modal-title"
      className="fixed inset-0 z-[100] bg-black/75 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-white border border-black text-black rounded-[6px] overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-black px-6 py-4 flex items-center justify-between bg-[#F5F5F5]">
          <h3 id="size-chart-modal-title" className="font-display text-2xl font-bold uppercase text-black">
            Official USA Size Chart (Inches)
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size chart"
            className="w-8 h-8 border border-black bg-white text-black hover:bg-black hover:text-white font-sans text-xs cursor-pointer rounded-[6px]"
          >
            X
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <div className="inline-flex border border-black rounded-[6px] overflow-hidden bg-white">
            {['mens', 'womens', 'youth'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 font-sans text-xs uppercase cursor-pointer border-r last:border-r-0 border-black !rounded-none ${
                  activeTab === tab ? 'bg-black text-white' : 'bg-white text-black hover:bg-[#F5F5F5]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="border border-black overflow-x-auto rounded-[6px]">
            <table className="w-full text-left font-sans text-xs border-collapse">
              <thead>
                <tr className="bg-black text-white uppercase">
                  <th className="py-2.5 px-4">Size</th>
                  <th className="py-2.5 px-4">Chest</th>
                  <th className="py-2.5 px-4">Waist</th>
                  <th className="py-2.5 px-4">Hip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5]">
                {SIZES_DATA[activeTab].map((row) => (
                  <tr key={row.size} className="hover:bg-[#F5F5F5]">
                    <td className="py-2.5 px-4 font-bold text-black bg-[#F5F5F5]">{row.size}</td>
                    <td className="py-2.5 px-4">{row.chest}</td>
                    <td className="py-2.5 px-4 text-[#525252]">{row.waist}</td>
                    <td className="py-2.5 px-4 text-[#525252]">{row.hip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs font-semibold text-black">
            Note: Sizes may vary by style and custom size available for teams
          </p>
        </div>
      </div>
    </div>
  );
}
