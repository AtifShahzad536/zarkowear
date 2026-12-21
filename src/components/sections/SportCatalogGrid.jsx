import React from 'react';
import { Link } from 'react-router-dom';

const EDITORIAL_SPORTS = [
  {
    id: 'football',
    name: 'Football',
    image: '/images/sports/zarko-sport-football.jpg',
    to: '/custom-football-uniforms',
    gridClass: 'col-span-2 lg:col-span-6 lg:row-span-2 h-[300px] sm:h-[360px] lg:h-auto',
    titleClass: 'text-4xl sm:text-5xl',
  },
  {
    id: 'soccer',
    name: 'Soccer',
    image: '/images/sports/zarko-sport-soccer.jpg',
    to: '/custom-soccer-uniforms',
    gridClass: 'col-span-2 sm:col-span-1 lg:col-span-4 lg:row-span-1 h-[210px] lg:h-auto',
    titleClass: 'text-2xl sm:text-3xl',
  },
  {
    id: 'basketball',
    name: 'Basketball',
    image: '/images/sports/zarko-sport-basketball.jpg',
    to: '/custom-basketball-uniforms',
    gridClass: 'col-span-1 lg:col-span-2 lg:row-span-1 h-[210px] lg:h-auto',
    titleClass: 'text-xl sm:text-2xl',
  },
  {
    id: 'baseball',
    name: 'Baseball',
    image: '/images/sports/zarko-sport-baseball.jpg',
    to: '/custom-baseball-uniforms',
    gridClass: 'col-span-1 lg:col-span-2 lg:row-span-1 h-[210px] lg:h-auto',
    titleClass: 'text-xl sm:text-2xl',
  },
  {
    id: 'wrestling',
    name: 'Wrestling',
    image: '/images/sports/zarko-sport-wrestling.jpg',
    to: '/custom-wrestling-singlets',
    gridClass: 'col-span-2 sm:col-span-1 lg:col-span-4 lg:row-span-1 h-[210px] lg:h-auto',
    titleClass: 'text-2xl sm:text-3xl',
  },
  {
    id: 'rugby',
    name: 'Rugby',
    image: '/images/sports/zarko-sport-rugby.jpg',
    to: '/custom-rugby-uniforms',
    gridClass: 'col-span-2 lg:col-span-5 lg:row-span-1 h-[220px] lg:h-auto',
    titleClass: 'text-3xl sm:text-4xl',
  },
  {
    id: 'cricket',
    name: 'Cricket',
    image: '/images/sports/zarko-sport-cricket.jpg',
    to: '/custom-cricket-uniforms',
    gridClass: 'col-span-1 lg:col-span-3 lg:row-span-1 h-[210px] lg:h-auto',
    titleClass: 'text-2xl sm:text-3xl',
  },
  {
    id: 'volleyball',
    name: 'Volleyball',
    image: '/images/sports/zarko-sport-volleyball.jpg',
    to: '/custom-volleyball-uniforms',
    gridClass: 'col-span-1 lg:col-span-4 lg:row-span-1 h-[210px] lg:h-auto',
    titleClass: 'text-2xl sm:text-3xl',
  },
];

const SECONDARY_CATEGORIES = [
  { label: 'Softball', to: '/custom-softball-uniforms' },
  { label: 'Ice hockey', to: '/custom-ice-hockey-uniforms' },
  { label: 'Field hockey', to: '/custom-field-hockey-uniforms' },
  { label: 'Lacrosse', to: '/custom-lacrosse-uniforms' },
  { label: 'Tennis', to: '/custom-tennis-apparel' },
  { label: 'Running', to: '/custom-running-apparel' },
  { label: 'Goalkeeper', to: '/custom-goalkeeper-uniforms' },
  { label: 'Gym wear', to: '/custom-gym-fitness-wear' },
  { label: 'Streetwear', to: '/custom-streetwear-apparel' },
  { label: 'Shoes', to: '/shoes' },
  { label: 'Gloves', to: '/custom-sports-gloves' },
  { label: 'Caps', to: '/custom-sports-caps-headwear' },
  { label: 'Bags', to: '/custom-sports-gear-bags' },
];

export default function SportCatalogGrid({ onQuickQuote }) {
  return (
    <section
      id="pick-your-sport"
      aria-labelledby="pick-your-sport-heading"
      className="bg-white border-b border-black py-14 sm:py-20 scroll-mt-28"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Minimal Editorial Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-black">
          <h2
            id="pick-your-sport-heading"
            className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-black"
          >
            Custom Uniforms for Every Sport
          </h2>
          <p className="text-sm text-[#525252] max-w-md">
            Select a sport collection to view uniform designs or request a team quote.
          </p>
        </div>

        {/* Asymmetric Editorial Photo Mosaic (Big + Small Pairing, No Cards) */}
        <div className="grid grid-cols-2 lg:grid-cols-12 lg:auto-rows-[235px] gap-2">
          {EDITORIAL_SPORTS.map((sport) => (
            <div
              key={sport.id}
              className={`group relative overflow-hidden rounded-[6px] bg-black ${sport.gridClass}`}
            >
              <Link
                to={sport.to}
                aria-label={`Explore ${sport.name} uniforms`}
                className="block w-full h-full relative"
              >
                <img
                  src={sport.image}
                  alt={`${sport.name} uniform collection — Zarko Sportswear`}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/zarko-placeholder-garment.jpg';
                  }}
                />

                {/* Clean Typographic Title Bar Anchored Directly Inside Frame */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                  <div className="bg-black/85 px-3.5 py-2 text-white rounded-[6px]">
                    <h3 className={`font-display ${sport.titleClass} font-extrabold uppercase tracking-tight leading-none text-white`}>
                      {sport.name}
                    </h3>
                    <span className="block text-[11px] uppercase tracking-widest text-[#D4D4D4] mt-1 opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-6 transition-all duration-300 overflow-hidden">
                      Explore Line &rarr;
                    </span>
                  </div>
                </div>
              </Link>

              {/* Minimal Corner Quick Quote Action on Hover */}
              {onQuickQuote && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onQuickQuote(sport.name);
                  }}
                  aria-label={`Request quick quote for ${sport.name}`}
                  className="opacity-0 group-hover:opacity-100 focus:opacity-100 absolute top-3 right-3 px-3 py-1.5 bg-white text-black border border-black hover:bg-black hover:text-white text-[11px] font-semibold uppercase tracking-wider rounded-[6px] transition-all duration-200 cursor-pointer"
                >
                  Quote
                </button>
              )}
            </div>
          ))}
        </div>

        {/* 12 Secondary Categories Horizontal Strip */}
        <div className="mt-8 border-t border-b border-black py-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-black shrink-0">
              Also Manufacturing:
            </span>
            <nav aria-label="Additional sportswear categories" className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {SECONDARY_CATEGORIES.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="text-xs sm:text-sm text-[#525252] hover:text-black hover:underline underline-offset-4 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
