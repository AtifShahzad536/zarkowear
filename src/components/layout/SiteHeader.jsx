import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import TopAnnouncementBar from './TopAnnouncementBar';
import BrandWordmark from './BrandWordmark';
import { useSiteConfig } from '../../context/SiteConfigContext';

const PRODUCT_NAV_LINKS = [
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

const MEGA_MENU_GROUPS = [
  {
    heading: 'Team Sports',
    links: [
      { label: 'American Football Uniforms', to: '/custom-football-uniforms' },
      { label: '7v7 Flag Football Kits', to: '/custom-flag-football-uniforms' },
      { label: 'Basketball Jerseys & Sets', to: '/custom-basketball-uniforms' },
      { label: 'Soccer Kits & Goalkeeper', to: '/custom-soccer-uniforms' },
      { label: 'Baseball Uniforms & Pants', to: '/custom-baseball-uniforms' },
      { label: 'Softball Fastpitch Kits', to: '/custom-softball-uniforms' },
      { label: 'Volleyball & Libero Sets', to: '/custom-volleyball-uniforms' },
      { label: 'Ice Hockey Jerseys & Socks', to: '/custom-ice-hockey-uniforms' },
      { label: 'Rugby Kits & Sweatshirts', to: '/custom-rugby-uniforms' },
      { label: 'Lacrosse Pinnies & Skorts', to: '/custom-lacrosse-uniforms' },
      { label: 'Field Hockey Kits & Kilts', to: '/custom-field-hockey-uniforms' },
      { label: 'Cricket T20 & Test Kits', to: '/custom-cricket-uniforms' },
    ],
  },
  {
    heading: 'Combat, Activewear & Gear',
    links: [
      { label: 'Wrestling Singlets (NFHS)', to: '/custom-wrestling-singlets' },
      { label: 'Esports & Gaming Jerseys', to: '/custom-esports-uniforms' },
      { label: 'Activewear & Private Label Gym', to: '/custom-gym-fitness-wear' },
      { label: 'Streetwear, Hoodies & Polos', to: '/custom-streetwear-apparel' },
      { label: 'Running & Track Singlets', to: '/custom-running-apparel' },
      { label: 'Tennis Polos & Skorts', to: '/custom-tennis-apparel' },
      { label: 'Goalkeeper Padded Kits', to: '/custom-goalkeeper-uniforms' },
      { label: 'Team Gear Bags & Backpacks', to: '/custom-sports-gear-bags' },
      { label: 'Custom Embroidered Caps', to: '/custom-sports-caps-headwear' },
      { label: 'Batting & Receiver Gloves', to: '/custom-sports-gloves' },
    ],
  },
  {
    heading: '3D Builder, Factory & USA Delivery',
    links: [
      { label: 'All Custom Uniforms', to: '/products' },
      { label: '3D Uniform Builder Hub', to: '/builder' },
      { label: '3D Basketball Builder', to: '/builder/basketball' },
      { label: '3D Football & Soccer Builder', to: '/builder/football' },
      { label: 'Manufacturing & Machinery', to: '/manufacturing' },
      { label: 'Sportswear Fabrics & GSM', to: '/sportswear-fabrics' },
      { label: 'Sublimation vs. Tackle Twill', to: '/sublimation-sportswear' },
      { label: 'Free Express Shipping', to: '/shipping' },
      { label: 'New York / Manhattan Supply', to: '/custom-sportswear-new-york' },
      { label: 'Texas, CA, FL & IL Supply', to: '/custom-sportswear-california' },
      { label: 'Club & Store Accounts', to: '/register-club-store' },
      { label: 'Buyer Guides & Cost Blog', to: '/blogs' },
    ],
  },
];

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { navigation } = useSiteConfig();

  const sportLinks = navigation?.header_sports?.length
    ? navigation.header_sports.map((it) => ({ id: it.id, label: it.label, to: it.url || it.to }))
    : PRODUCT_NAV_LINKS;

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen && !megaOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, megaOpen]);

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

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 text-xs font-sans uppercase tracking-wider text-black">
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMegaOpen((prev) => !prev)}
              aria-expanded={megaOpen}
              className="hover:text-[#525252] transition-colors cursor-pointer uppercase tracking-wider inline-flex items-center gap-1 py-2"
            >
              <span>Sports &amp; Apparel</span>
              <span className="text-[10px]" aria-hidden="true">{megaOpen ? '▲' : '▼'}</span>
            </button>
          </div>
          <Link to="/products" className="hover:text-[#525252] transition-colors">
            All Uniforms
          </Link>
          <Link to="/manufacturing" className="hover:text-[#525252] transition-colors">
            Factory
          </Link>
          <Link to="/sportswear-fabrics" className="hover:text-[#525252] transition-colors">
            Fabrics
          </Link>
          <Link to="/register-club-store" className="hover:text-[#525252] transition-colors">
            Club &amp; Store
          </Link>
          <Link to="/builder" className="hover:text-[#525252] transition-colors">
            3D Builder
          </Link>
          <Link to="/blogs" className="hover:text-[#525252] transition-colors">
            Guides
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

      {/* Desktop Monochrome Mega-Menu Directory */}
      <AnimatePresence initial={false}>
        {megaOpen && (
          <Motion.div
            key="desktop-mega-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
            className="hidden lg:block absolute left-0 right-0 bg-white border-b border-black shadow-lg z-50"
          >
            <div className="max-w-[1280px] mx-auto px-8 py-6 grid grid-cols-3 gap-8">
              {MEGA_MENU_GROUPS.map((group) => (
                <div key={group.heading} className="space-y-3">
                  <p className="font-sans text-[11px] font-bold uppercase tracking-widest text-[#525252] border-b border-[#E5E5E5] pb-2">
                    {group.heading}
                  </p>
                  <ul className="grid grid-cols-1 gap-1.5 text-xs font-sans">
                    {group.links.map((item) => (
                      <li key={item.to + item.label}>
                        <Link
                          to={item.to}
                          onClick={() => setMegaOpen(false)}
                          className="text-black hover:underline underline-offset-4 block py-0.5"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Motion.div>
        )}
      </AnimatePresence>

      {/* Product Category Navlinks Strip */}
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
                <Link to="/manufacturing" onClick={() => setMobileOpen(false)} className="p-2.5 border border-[#E5E5E5] hover:border-black text-black text-center rounded-[6px] transition-colors">
                  Manufacturing
                </Link>
                <Link to="/sportswear-fabrics" onClick={() => setMobileOpen(false)} className="p-2.5 border border-[#E5E5E5] hover:border-black text-black text-center rounded-[6px] transition-colors">
                  Fabrics &amp; GSM
                </Link>
                <Link to="/custom-gym-fitness-wear" onClick={() => setMobileOpen(false)} className="p-2.5 border border-[#E5E5E5] hover:border-black text-black text-center rounded-[6px] transition-colors">
                  Activewear OEM
                </Link>
                <Link to="/custom-sportswear-new-york" onClick={() => setMobileOpen(false)} className="p-2.5 border border-[#E5E5E5] hover:border-black text-black text-center rounded-[6px] transition-colors">
                  USA Supply
                </Link>
                <Link to="/builder" onClick={() => setMobileOpen(false)} className="p-2.5 border border-[#E5E5E5] hover:border-black text-black text-center rounded-[6px] transition-colors">
                  3D Builder
                </Link>
                <Link to="/blogs" onClick={() => setMobileOpen(false)} className="p-2.5 border border-[#E5E5E5] hover:border-black text-black text-center rounded-[6px] transition-colors">
                  Buying Guides
                </Link>
              </div>
            </Motion.div>
          </Motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
