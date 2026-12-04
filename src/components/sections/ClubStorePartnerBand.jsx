import React from 'react';
import { Link } from 'react-router-dom';

const PARTNER_TRACKS = [
  {
    title: 'Sports Clubs, Schools & Leagues',
    points: [
      'Special seasonal partner rates discussed directly with our factory desk',
      'Archived Pantone dye profiles so mid-season fill-in orders match exactly',
      'Purchase orders (PO) and Youth YXS to Adult 4XL size mixing included',
    ],
  },
  {
    title: 'Sporting Goods Stores & Dealers',
    points: [
      'Custom wholesale pricing tailored to your annual stock and team roster volume',
      'Unbranded blind drop-shipping or custom woven neck labels available',
      'Free fabric swatch book shipped ahead of seasonal showroom orders',
    ],
  },
];

export default function ClubStorePartnerBand() {
  return (
    <section
      id="register-club-store"
      aria-labelledby="register-club-store-heading"
      className="bg-[#FAFAFA] text-black border-b border-black py-16 sm:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Description & Primary CTAs */}
          <div className="lg:col-span-6 space-y-5">
            <h2
              id="register-club-store-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] text-black"
            >
              REGISTER YOUR CLUB OR STORE
            </h2>

            <p className="text-sm sm:text-base text-[#525252] leading-relaxed max-w-xl">
              High school athletic departments, travel clubs, and sporting goods stores can open a factory partner account with Zarko. Partner discounts are arranged one-on-one based on your kit volume, sport lines, and yearly reorder schedule.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/register-club-store"
                className="h-12 px-7 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 transition-colors rounded-[6px]"
              >
                <span>Register Club or Store</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <a
                href="https://wa.me/923039200750?text=Hi%20Zarko%20Sportswear%2C%20we%20want%20to%20register%20our%20club%20or%20store%20for%20partner%20pricing."
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-6 bg-white text-black border border-black hover:bg-[#F5F5F5] font-sans text-xs font-semibold uppercase tracking-widest inline-flex items-center transition-colors rounded-[6px]"
              >
                Discuss Rates on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Column: Two Left-Accented Partner Tracks */}
          <div className="lg:col-span-6 space-y-5">
            {PARTNER_TRACKS.map((track) => (
              <div
                key={track.title}
                className="border-0 border-l-4 border-black bg-white rounded-r-[6px] pl-5 pr-5 py-5 space-y-2.5"
              >
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-black">
                  {track.title}
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#525252]">
                  {track.points.map((pt) => (
                    <li key={pt}>&bull; {pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
