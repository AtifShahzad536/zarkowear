import React from 'react';
import { Link } from 'react-router-dom';

const SPORT_REVIEWS = [
  {
    sport: 'soccer',
    name: 'Coach Marcus Vance',
    role: 'Varsity Soccer Head Coach',
    team: 'North Texas Premier Elite Academy',
    location: 'Dallas, TX, USA',
    text: 'Ordered 550 complete matchday kits across 14 divisions. Free digital mockups arrived within 12 hours and DHL delivered directly with duties paid.',
  },
  {
    sport: 'wrestling',
    name: 'David Reynolds',
    role: 'Athletic Director',
    team: 'Buckeye Youth Wrestling Association',
    location: 'Columbus, OH, USA',
    text: '1,200+ custom compression singlets. Heavy 280 GSM poly-spandex held up through every tournament with zero seam failures.',
  },
  {
    sport: 'volleyball',
    name: 'Elena Rostova',
    role: 'Club Director',
    team: 'SoCal Agility Volleyball Club',
    location: 'San Diego, CA, USA',
    text: 'NFHS color contrast Libero uniforms nailed on the first digital mockup. Fast turnaround and consistent sizing.',
  },
];

export default function CategoryCaseStudies({ cleanSport = 'Sportswear', sportSlug = '' }) {
  const normalizedSlug = (sportSlug || cleanSport || '').toLowerCase();
  const matchedReviews = SPORT_REVIEWS.filter((r) => r.sport === normalizedSlug);

  if (matchedReviews.length > 0) {
    return (
      <section className="w-full py-10 sm:py-12 border-t border-[#E5E5E5]">
        <div className="mb-8 border-b border-black pb-5">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-black">
            {cleanSport} Program Feedback
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {matchedReviews.map((rev) => (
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

  return (
    <section className="w-full py-10 sm:py-12 border-t border-[#E5E5E5]">
      <div className="mb-8 border-b border-black pb-5">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-black">
          Factory-Direct {cleanSport} Production Standards
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        <div className="bg-white border border-black p-6 rounded-[6px] space-y-2">
          <strong className="font-display text-xl font-bold uppercase block text-black">
            Sialkot Cut-and-Sew Floor
          </strong>
          <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
            Produced in-house at our factory in Motra, Sialkot, Punjab 51310, Pakistan with Pantone color checking, sublimation transfer, and seam inspection before packing.
          </p>
        </div>
        <div className="bg-white border border-black p-6 rounded-[6px] space-y-2">
          <strong className="font-display text-xl font-bold uppercase block text-black">
            MOQ 10 &amp; Free 12-Hour Mockup
          </strong>
          <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
            Start your {cleanSport.toLowerCase()} team order with just 10 sets or pieces. Approve your free digital proof within 12 hours before production begins.
          </p>
        </div>
        <div className="bg-white border border-black p-6 rounded-[6px] space-y-2">
          <strong className="font-display text-xl font-bold uppercase block text-black">
            Duty Paid USA Delivery
          </strong>
          <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
            Every order ships express air courier door-to-door across the USA with customs duties pre-paid. Need guidance?{' '}
            <Link to="/custom" className="underline text-black">Start a custom order</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
