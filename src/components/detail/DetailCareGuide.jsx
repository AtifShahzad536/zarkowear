import React from 'react';

export default function DetailCareGuide({ cleanSport = 'Sports' }) {
  const checks = [
    { num: '01', title: 'Confirm Fit & Pad Clearance', desc: 'Select semi-fitted cuts for speed positions or wide articulated shoulder yokes for padded contact play.' },
    { num: '02', title: 'Check NFHS / NCAA Rules', desc: 'Verify 4-inch front / 8-inch back number contrast requirements before approving your mockup.' },
    { num: '03', title: 'Select Right GSM Weight', desc: 'Heavy contact turf sports perform best with 240–320 GSM interlock; indoor court play excels with 160–180 GSM air mesh.' },
    { num: '04', title: 'Schedule Season Lead Time', desc: 'Sample orders take 10 days (credited in full against bulk); bulk runs finish in 15–25 days after mockup approval plus 4–7 day free express shipping.' },
    { num: '05', title: 'Lock Roster Sizes Early', desc: 'Use chest/waist tape measurements instead of guessing retail shirt sizes for youth and adult rosters.' },
  ];

  const careTips = [
    { title: 'Cold Water Wash', desc: 'Wash inside-out in cold water (max 30°C / 85°F) after matchday use.' },
    { title: 'No Softener', desc: 'Avoid fabric softeners that coat moisture-wicking polyester fibers.' },
    { title: 'Air Hang Dry', desc: 'Hang dry in shade or use ultra-low tumble dry to protect elastane stretch.' },
    { title: 'Zero Direct Iron', desc: 'Never apply a hot iron directly onto tackle twill or sublimated crests.' },
  ];

  return (
    <section className="space-y-8">
      <div className="py-8 border-t border-[#E5E5E5] space-y-5">
        <div className="border-b border-black pb-4">
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-black">
            How To Order Custom {cleanSport} Uniforms
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {checks.map((chk) => (
            <div key={chk.num} className="p-4 border border-[#E5E5E5] bg-[#FAFAFA] space-y-2 rounded-[6px]">
              <span className="font-sans text-xs font-bold border border-black bg-white px-2 py-0.5 inline-block rounded-[6px]">
                {chk.num}
              </span>
              <h3 className="font-display text-lg font-bold uppercase text-black leading-tight">
                {chk.title}
              </h3>
              <p className="text-xs text-[#525252] leading-relaxed">{chk.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="py-8 border-t border-[#E5E5E5] space-y-5">
        <h2 className="font-display text-2xl font-bold uppercase text-black">
          Garment Care &amp; Wash Instructions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {careTips.map((tip) => (
            <div key={tip.title} className="p-4 border border-[#E5E5E5] bg-white space-y-1 rounded-[6px]">
              <div className="font-sans text-xs font-bold uppercase text-black">{tip.title}</div>
              <p className="text-xs text-[#525252] leading-relaxed">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
