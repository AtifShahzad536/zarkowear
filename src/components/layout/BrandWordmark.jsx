import React from 'react';

/**
 * Shared ZARKO SPORTSWEAR lockup joining the stylized Z emblem with "ARKO"
 * and a "SPORTSWEAR" sub-label aligned directly underneath "ARKO".
 */
export default function BrandWordmark({ lazy = false }) {
  return (
    <span className="inline-flex items-start gap-[1px] select-none">
      <img
        src="/images/brand/zarko-wordmark-logo.webp"
        alt="Z"
        width={28}
        height={26}
        loading={lazy ? 'lazy' : undefined}
        className="h-[22px] sm:h-[26px] w-auto object-contain block shrink-0"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = '/new-logo.png';
        }}
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[23px] sm:text-[27px] font-extrabold uppercase tracking-[0.04em] text-black leading-[0.82]">
          ARKO
        </span>
        <span className="font-sans text-[7px] sm:text-[8px] font-bold uppercase tracking-[0.22em] text-[#525252] leading-none mt-[2px]">
          SPORTSWEAR
        </span>
      </span>
    </span>
  );
}
