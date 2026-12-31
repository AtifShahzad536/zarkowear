import React from 'react';
import { Link } from 'react-router-dom';
import TrustCertifications from './TrustCertifications';
import BrandWordmark from './BrandWordmark';
import { useSiteConfig } from '../../context/SiteConfigContext';
import { trackSocialClick } from '../../services/cmsApi';

const DEFAULT_SPORTS = [
  { label: 'Football', url: '/custom-football-uniforms' },
  { label: 'Flag Football', url: '/custom-flag-football-uniforms' },
  { label: 'Soccer', url: '/custom-soccer-uniforms' },
  { label: 'Basketball', url: '/custom-basketball-uniforms' },
  { label: 'Baseball', url: '/custom-baseball-uniforms' },
  { label: 'Softball', url: '/custom-softball-uniforms' },
  { label: 'Volleyball', url: '/custom-volleyball-uniforms' },
  { label: 'Ice Hockey', url: '/custom-ice-hockey-uniforms' },
  { label: 'Rugby', url: '/custom-rugby-uniforms' },
  { label: 'Lacrosse', url: '/custom-lacrosse-uniforms' },
  { label: 'Field Hockey', url: '/custom-field-hockey-uniforms' },
  { label: 'Cricket', url: '/custom-cricket-uniforms' },
];

const COMBAT_INDIVIDUAL_SPORTS = [
  { label: 'Wrestling Singlets', url: '/custom-wrestling-singlets' },
  { label: 'Esports Jerseys', url: '/custom-esports-uniforms' },
  { label: 'Activewear & Gym OEM', url: '/custom-gym-fitness-wear' },
  { label: 'Streetwear & Hoodies', url: '/custom-streetwear-apparel' },
  { label: 'Running & Track', url: '/custom-running-apparel' },
  { label: 'Tennis Apparel', url: '/custom-tennis-apparel' },
  { label: 'Goalkeeper Kits', url: '/custom-goalkeeper-uniforms' },
  { label: 'Sports Gear Bags', url: '/custom-sports-gear-bags' },
  { label: 'Caps & Headwear', url: '/custom-sports-caps-headwear' },
  { label: 'Sports Gloves', url: '/custom-sports-gloves' },
];

const DEFAULT_COMPANY = [
  { label: 'All Uniforms', url: '/products' },
  { label: '3D Uniform Builder', url: '/builder' },
  { label: 'Manufacturing & Machinery', url: '/manufacturing' },
  { label: 'Sportswear Fabrics & GSM', url: '/sportswear-fabrics' },
  { label: 'Sublimation vs. Tackle Twill', url: '/sublimation-sportswear' },
  { label: 'Free Express Shipping', url: '/shipping' },
  { label: 'New York / Manhattan Supply', url: '/custom-sportswear-new-york' },
  { label: 'Texas, CA, FL & IL Supply', url: '/custom-sportswear-texas' },
  { label: 'B2B Buyer Guides', url: '/blogs' },
  { label: 'FAQ & Payment Terms', url: '/faq' },
  { label: 'About & Contact', url: '/contact' },
];

export default function SiteFooter() {
  const { siteSettings, navigation, socialLinks } = useSiteConfig();

  const contact = siteSettings?.contactInfo || {};
  const footerCfg = siteSettings?.footerConfig || {};

  const sportLinks = DEFAULT_SPORTS.length >= (navigation?.footer_sports?.length || 0)
    ? DEFAULT_SPORTS
    : navigation.footer_sports;
  const companyLinks = DEFAULT_COMPANY;

  const whatsapp = contact.whatsapp || '+92 303 9200750';
  const whatsappUrl = contact.whatsappUrl || 'https://wa.me/923039200750';
  const email = contact.email || 'zarkosportswear@gmail.com';
  const aboutText =
    footerCfg.aboutText ||
    'ZARKO — Sportswear manufacturer, Sialkot, Pakistan. Custom team uniforms with MOQ 10 sets or pieces and free express duty-paid delivery across 50+ countries.';
  const copyrightText =
    footerCfg.copyrightText ||
    `© ${new Date().getFullYear()} ZARKO — Sportswear manufacturer, Sialkot, Pakistan.`;

  const activeSocials = (socialLinks || []).filter(
    (s) => s.isActive && (s.placement === 'all' || s.placement === 'footer'),
  );

  const SHOW_TRUST_CERTIFICATIONS = false; // Temporarily hidden per request

  return (
    <footer className="bg-white text-black border-t border-black">
      {SHOW_TRUST_CERTIFICATIONS && <TrustCertifications />}

      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E5E5E5]">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-3">
            <div>
              <BrandWordmark lazy />
            </div>
            <p className="text-sm text-[#525252] max-w-sm">{aboutText}</p>
            <div className="pt-2 font-sans text-xs space-y-1 text-black">
              <div>
                WhatsApp:{' '}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-[#525252]"
                >
                  {whatsapp}
                </a>
              </div>
              <div>
                Email:{' '}
                <a
                  href={`mailto:${email}`}
                  className="underline underline-offset-4 hover:text-[#525252]"
                >
                  {email}
                </a>
              </div>
            </div>

            {activeSocials.length > 0 && (
              <div className="flex flex-wrap gap-3 pt-2 text-xs font-sans uppercase tracking-wider">
                {activeSocials.map((s) => (
                  <a
                    key={s._id}
                    href={s.url}
                    target={s.openInNewTab ? '_blank' : undefined}
                    rel={s.openInNewTab ? 'noopener noreferrer' : undefined}
                    onClick={() => trackSocialClick(s._id).catch(() => {})}
                    className="underline underline-offset-4 hover:text-[#525252]"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Team Sports Directory */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs uppercase tracking-widest font-semibold text-black">
              Team Sports
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2 gap-x-4 text-xs font-sans text-[#525252]">
              {sportLinks.map((item, idx) => (
                <li key={item.id || idx}>
                  <Link to={item.url || item.to} className="hover:text-black">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Combat & Individual Sports */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-sans text-xs uppercase tracking-widest font-semibold text-black">
              Individual &amp; Gear
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2 gap-x-4 text-xs font-sans text-[#525252]">
              {COMBAT_INDIVIDUAL_SPORTS.map((item) => (
                <li key={item.url}>
                  <Link to={item.url} className="hover:text-black">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* B2B Services, USA Supply & Company */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs uppercase tracking-widest font-semibold text-black">
              B2B Services &amp; USA Supply
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2 gap-x-4 text-xs font-sans text-[#525252]">
              {companyLinks.map((item, idx) => (
                <li key={item.id || idx}>
                  <Link to={item.url || item.to} className="hover:text-black">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Required Links Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-sans text-xs text-[#525252]">
          <p>{copyrightText}</p>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            <Link to="/products" className="hover:text-black">Products</Link>
            <Link to="/manufacturing" className="hover:text-black">Factory</Link>
            <Link to="/faq" className="hover:text-black">FAQ</Link>
            <Link to="/search" className="hover:text-black">Search</Link>
            <Link to="/privacy-policy" className="hover:text-black">Privacy</Link>
            <Link to="/terms" className="hover:text-black">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
