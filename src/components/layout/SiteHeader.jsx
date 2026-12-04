import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import TopAnnouncementBar from './TopAnnouncementBar';
import BrandWordmark from './BrandWordmark';
import { useSiteConfig } from '../../context/SiteConfigContext';

export const PRODUCT_NAV_LINKS = [
  { id: 'football', label: 'Football', to: '/custom-football-uniforms' },
  { id: 'soccer', label: 'Soccer', to: '/custom-soccer-uniforms' },
  { id: 'basketball', label: 'Basketball', to: '/custom-basketball-uniforms' },
  { id: 'baseball', label: 'Baseball', to: '/custom-baseball-uniforms' },
  { id: 'flag-football', label: 'Flag Football', to: '/custom-flag-football-uniforms' },
  { id: 'wrestling', label: 'Wrestling', to: '/custom-wrestling-singlets' },
  { id: 'volleyball', label: 'Volleyball', to: '/custom-volleyball-uniforms' },
  { id: 'ice-hockey', label: 'Ice Hockey', to: '/custom-ice-hockey-uniforms' },
  { id: 'lacrosse', label: 'Lacrosse', to: '/custom-lacrosse-uniforms' },
  { id: 'rugby', label: 'Rugby', to: '/custom-rugby-uniforms' },
  { id: 'softball', label: 'Softball', to: '/custom-softball-uniforms' },
  { id: 'esports', label: 'Esports', to: '/custom-esports-uniforms' },
];

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { navigation } = useSiteConfig();

  const sportLinks = navigation?.header_sports?.length
    ? navigation.header_sports.map((it) => ({ id: it.id, label: it.label, to: it.url || it.to }))
    : PRODUCT_NAV_LINKS;

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleSectionLink = (e, sectionId) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-black">
      <TopAnnouncementBar />

      {/* Main Header Row */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6 bg-white">
        <Link to="/" aria-label="Zarko Sportswear Home" className="shrink-0">
          <BrandWordmark />
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 text-xs font-sans uppercase tracking-wider text-black">
          <a
            href="/#pick-your-sport"
            onClick={(e) => handleSectionLink(e, 'pick-your-sport')}
            className="hover:text-[#525252] transition-colors"
          >
            Sports
          </a>
          <a
            href="/#how-it-works"
            onClick={(e) => handleSectionLink(e, 'how-it-works')}
            className="hover:text-[#525252] transition-colors"
          >
            How it works
          </a>
          <a
            href="/#built-for-contact"
            onClick={(e) => handleSectionLink(e, 'built-for-contact')}
            className="hover:text-[#525252] transition-colors"
          >
            Fabric
          </a>
          <Link to="/custom" className="hover:text-[#525252] transition-colors">
            Custom Orders
          </Link>
          <Link to="/register-club-store" className="hover:text-[#525252] transition-colors">
            Club &amp; Store
          </Link>
          <Link to="/builder" className="hover:text-[#525252] transition-colors">
            3D Builder
          </Link>
          <Link to="/contact" className="hover:text-[#525252] transition-colors">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="/#get-your-mockup"
            onClick={(e) => handleSectionLink(e, 'get-your-mockup')}
            className="h-10 px-5 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs font-semibold uppercase tracking-widest inline-flex items-center justify-center transition-colors rounded-[6px]"
          >
            Get a quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden h-10 w-10 border border-black bg-white text-black hover:bg-[#F5F5F5] flex items-center justify-center rounded-[6px] cursor-pointer transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              <Motion.span
                key={mobileOpen ? 'close' : 'open'}
                initial={{ opacity: 0, rotate: -45, scale: 0.85 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.85 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
                className="inline-flex items-center justify-center"
              >
                {mobileOpen ? <FaTimes size={15} /> : <FaBars size={15} />}
              </Motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Product Category Navlinks Strip (Flat Monochrome, Zero Dropdowns) */}
      <nav
        aria-label="Product category navigation"
        className="bg-[#FAFAFA] border-t border-[#E5E5E5]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="flex items-center gap-1 overflow-x-auto py-2 font-sans text-[11px] uppercase tracking-wider">
            {sportLinks.map((cat) => (
              <NavLink
                key={cat.id}
                to={cat.to}
                className={({ isActive }) =>
                  `px-3 py-1.5 whitespace-nowrap rounded-[6px] transition-colors ${
                    isActive
                      ? 'bg-black text-white font-semibold'
                      : 'text-[#525252] hover:text-black hover:bg-[#E5E5E5]/60'
                  }`
                }
              >
                {cat.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      {/* Smooth Animated Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <Motion.nav
            key="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-white border-t border-black"
          >
            <Motion.div
              initial={{ y: -10 }}
              animate={{ y: 0 }}
              exit={{ y: -10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="px-4 py-6 space-y-5 max-h-[80vh] overflow-y-auto"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {sportLinks.map((cat) => (
                  <Link
                    key={cat.id}
                    to={cat.to}
                    onClick={() => setMobileOpen(false)}
                    className="p-2.5 border border-[#E5E5E5] bg-[#FAFAFA] hover:border-black font-sans text-xs uppercase tracking-wider text-black text-center rounded-[6px] transition-colors"
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>

              <div className="border-t border-[#E5E5E5] pt-4 grid grid-cols-2 gap-2 font-sans text-xs uppercase">
                <a
                  href="/#how-it-works"
                  onClick={(e) => handleSectionLink(e, 'how-it-works')}
                  className="p-2.5 border border-[#E5E5E5] hover:border-black text-black text-center rounded-[6px] transition-colors"
                >
                  How it works
                </a>
                <a
                  href="/#built-for-contact"
                  onClick={(e) => handleSectionLink(e, 'built-for-contact')}
                  className="p-2.5 border border-[#E5E5E5] hover:border-black text-black text-center rounded-[6px] transition-colors"
                >
                  Fabric
                </a>
                <Link to="/custom" onClick={() => setMobileOpen(false)} className="p-2.5 border border-[#E5E5E5] hover:border-black text-black text-center rounded-[6px] transition-colors">
                  Custom Orders
                </Link>
                <Link to="/register-club-store" onClick={() => setMobileOpen(false)} className="p-2.5 border border-[#E5E5E5] hover:border-black text-black text-center rounded-[6px] transition-colors">
                  Club &amp; Store
                </Link>
                <Link to="/builder" onClick={() => setMobileOpen(false)} className="p-2.5 border border-[#E5E5E5] hover:border-black text-black text-center rounded-[6px] transition-colors">
                  3D Builder
                </Link>
                <Link to="/contact" onClick={() => setMobileOpen(false)} className="p-2.5 border border-[#E5E5E5] hover:border-black text-black text-center rounded-[6px] transition-colors">
                  Contact
                </Link>
              </div>
            </Motion.div>
          </Motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
