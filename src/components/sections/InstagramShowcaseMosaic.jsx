import React from 'react';

const GALLERY_TILES = [
  {
    src: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389230/zarkowear/products/football/custom-football-uniform-sets.png',
    alt: 'Custom football uniform set manufactured by Zarko Sportswear',
    isCutout: true,
  },
  {
    src: '/images/factory/zarko-factory-stitching-atelier.jpg',
    alt: 'Triple-needle sportswear sewing floor in Sialkot',
    isCutout: false,
  },
  {
    src: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389204/zarkowear/products/baseball/custom-baseball-dugout-jackets.png',
    alt: 'Custom dugout baseball jacket',
    isCutout: true,
  },
  {
    src: '/images/fullwidth/team_huddle.jpg',
    alt: 'Team wearing custom uniforms during huddle',
    isCutout: false,
  },
  {
    src: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389260/zarkowear/products/volleyball/custom-volleyball-uniform-sets.png',
    alt: 'Custom sublimated volleyball uniform set',
    isCutout: true,
  },
  {
    src: '/images/factory/zarko-factory-laser-cutting.jpg',
    alt: 'Laser pattern cutting room at Zarko Sportswear',
    isCutout: false,
  },
  {
    src: '/images/fullwidth/basketball_court.jpg',
    alt: 'Basketball matchwear court action',
    isCutout: false,
  },
  {
    src: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389213/zarkowear/products/basketball/custom-basketball-reversible-uniforms.png',
    alt: 'Dual-layer reversible basketball jersey and shorts',
    isCutout: true,
  },
  {
    src: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389263/zarkowear/products/wrestling/custom-wrestling-team-singlets.png',
    alt: 'Custom sublimated team wrestling singlet by Zarko Sportswear',
    isCutout: true,
  },
  {
    src: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389251/zarkowear/products/soccer/custom-soccer-polo-style-jerseys.png',
    alt: 'Custom sublimated soccer match jersey',
    isCutout: true,
  },
  {
    src: '/images/factory/zarko-factory-ddp-cargo.jpg',
    alt: 'Custom teamware bulk cartons ready for DDP air dispatch',
    isCutout: false,
  },
  {
    src: 'https://res.cloudinary.com/dwo0pt9cq/image/upload/v1796389248/zarkowear/products/rugby/custom-rugby-standard-uniforms.png',
    alt: 'Reinforced custom rugby kit by Zarko Sportswear',
    isCutout: true,
  },
];

export default function InstagramShowcaseMosaic() {
  return (
    <section
      aria-labelledby="instagram-mosaic-heading"
      className="relative w-full border-b border-black bg-white overflow-hidden"
    >
      {/* Seamless 6x2 Mosaic Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-0">
        {GALLERY_TILES.map((tile, idx) => (
          <a
            key={idx}
            href="https://www.instagram.com/zarko_sports.wear/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View on Instagram: ${tile.alt}`}
            className="group relative aspect-square overflow-hidden border-r border-b border-[#E5E5E5] bg-[#FAFAFA] block"
          >
            <img
              src={tile.src}
              alt={tile.alt}
              loading="lazy"
              className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-105 ${
                tile.isCutout ? 'object-contain p-4 bg-[#F5F5F5]' : 'object-cover'
              }`}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/images/zarko-placeholder-garment.jpg';
              }}
            />
          </a>
        ))}
      </div>

      {/* Centered Clean White Editorial Instagram Callout Card */}
      <div className="lg:absolute lg:inset-0 flex items-center justify-center pointer-events-none p-6 lg:p-0">
        <a
          href="https://www.instagram.com/zarko_sports.wear/"
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto bg-white border border-black px-8 py-8 sm:px-10 sm:py-9 max-w-sm w-full text-center space-y-2.5 hover:bg-[#FAFAFA] transition-colors rounded-[6px] block"
        >
          <h2
            id="instagram-mosaic-heading"
            className="font-display text-3xl font-extrabold uppercase tracking-wider text-black"
          >
            INSTAGRAM
          </h2>
          <div className="text-xs text-[#525252] font-medium">
            @zarko_sports.wear
          </div>
          <p className="text-xs sm:text-sm text-[#525252] leading-relaxed pt-1">
            Follow Zarko Sportswear for the latest custom sportswear, team uniforms, activewear and behind-the-scenes looks at our manufacturing.
          </p>
        </a>
      </div>
    </section>
  );
}
