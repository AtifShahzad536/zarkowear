import React from 'react';

const METRICS = [
  { value: 'MOQ 10 sets', label: 'Order from 10 sets (reorders 1+)' },
  { value: '12 hoursrs', label: 'Free mockup • unlimited edits' },
  { value: '15–25 days', label: 'Bulk production (10d sample)' },
  { value: 'Free Express', label: 'Duty paid 4–7d • 50+ countries' },
];

export default function FactoryMetricsStrip() {
  return (
    <section
      aria-label="Factory manufacturing metrics"
      className="bg-[#F5F5F5] border-b border-black"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E5E5E5]">
          {METRICS.map((item, idx) => (
            <div
              key={item.value}
              className={`py-6 sm:py-8 ${idx % 2 === 1 ? 'pl-6 sm:pl-8 lg:px-8' : 'pr-6 lg:px-8'} ${
                idx === 0 ? 'lg:pl-0' : ''
              }`}
            >
              <div className="font-sans text-2xl sm:text-3xl font-bold text-black tracking-tight uppercase">
                {item.value}
              </div>
              <div className="text-xs sm:text-sm text-[#525252] mt-1 font-normal">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
