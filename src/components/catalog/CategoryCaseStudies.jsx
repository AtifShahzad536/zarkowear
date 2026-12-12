import React from 'react';

const REVIEWS = [
  {
    name: 'Coach Marcus Vance',
    role: 'Varsity Soccer Head Coach',
    team: 'North Texas Premier Elite Academy',
    location: 'Dallas, TX, USA',
    text: 'Ordered 550 complete matchday kits across 14 divisions. Free digital mockups arrived within 24–48 hours and DHL delivered directly in 4–7 days with zero customs duty hassle.',
  },
  {
    name: 'David Reynolds',
    role: 'Athletic Director',
    team: 'Buckeye Youth Wrestling Association',
    location: 'Columbus, OH, USA',
    text: '1,200+ custom compression singlets. Heavy 280 GSM poly-spandex held up through every tournament with zero seam failures.',
  },
  {
    name: 'Elena Rostova',
    role: 'Club Director',
    team: 'SoCal Agility Volleyball Club',
    location: 'San Diego, CA, USA',
    text: 'NFHS color contrast Libero uniforms nailed on the first digital mockup. Fast turnaround and consistent sizing.',
  },
];

export default function CategoryCaseStudies({ cleanSport = 'Soccer' }) {
  return (
    <section className="w-full py-10 sm:py-12 border-t border-[#E5E5E5]">
      <div className="mb-8 border-b border-black pb-5">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-black">
          Trusted By American {cleanSport} Programs
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {REVIEWS.map((rev) => (
          <article key={rev.name} className="bg-white border border-black p-6 flex flex-col justify-between space-y-4 rounded-[6px]">
            <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
              &ldquo;{rev.text}&rdquo;
            </p>
            <div className="pt-4 border-t border-[#E5E5E5] font-sans text-xs">
              <strong className="block text-black uppercase">{rev.name}</strong>
              <span className="block text-[#525252]">{rev.role}</span>
              <span className="block text-[11px] text-[#525252] mt-0.5">{rev.team} • {rev.location}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
