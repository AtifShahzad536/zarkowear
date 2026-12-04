import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteConfig } from '../../context/SiteConfigContext';

export default function TopAnnouncementBar() {
  const { siteSettings } = useSiteConfig();
  const bar = siteSettings?.announcementBar;

  if (bar && bar.enabled === false) {
    return null;
  }

  const leftText =
    bar?.leftText || 'Made in Sialkot. Delivered to your door in the USA with duties paid.';
  const phoneLabel = bar?.rightPhoneLabel || 'WhatsApp +92 303 9200750';
  const phoneHref = bar?.rightPhoneHref || 'https://wa.me/923039200750';
  const specLabel = bar?.rightSpecLabel || 'Factory Spec';
  const specHref = bar?.rightSpecHref || '/manufacturing';

  return (
    <div className="bg-black text-white border-b border-black">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-9 flex items-center justify-between gap-4 font-sans text-[11px] tracking-wider uppercase">
        <p className="truncate">{leftText}</p>
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <a
            href={phoneHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:underline underline-offset-4"
          >
            {phoneLabel}
          </a>
          <span aria-hidden="true">|</span>
          <Link to={specHref} className="text-white hover:underline underline-offset-4">
            {specLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
