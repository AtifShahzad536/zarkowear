import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import { getHomeSettings, imageUrl } from '../../services/api';

const LEFT_HERO_LINKS = [
  {
    id: 'facebook',
    label: 'Follow Zarko Sportswear on Facebook',
    href: 'https://www.facebook.com/zarkosportswear',
    icon: FaFacebookF,
    external: true,
  },
  {
    id: 'instagram',
    label: 'Follow Zarko Sportswear on Instagram',
    href: 'https://www.instagram.com/zarko_sports.wear/',
    icon: FaInstagram,
    external: true,
  },
];

const RIGHT_HERO_LINKS = [
  {
    id: 'whatsapp',
    label: 'Message Zarko Sportswear on WhatsApp',
    href: 'https://wa.me/923039200750',
    icon: FaWhatsapp,
    external: true,
  },
  {
    id: 'email',
    label: 'Email Zarko Sportswear sales desk',
    href: 'mailto:zarkosportswear@gmail.com',
    icon: FaEnvelope,
    external: false,
  },
];

const HERO_PRODUCTS = [
  {
    id: 'football',
    category: 'Football',
    name: 'Elite Football Jersey',
    alt: 'Custom sublimated football jersey for school and club teams — Zarko Sportswear',
    spec: '260 GSM Pro-Interlock • Double-Ply Shoulder Yoke',
    image: '/images/hero/zarko-hero-football-jersey.webp',
    link: '/custom-football-uniforms',
  },
  {
    id: 'basketball',
    category: 'Basketball',
    name: 'Pro Basketball Jersey',
    alt: 'Custom sublimated basketball jersey for college and AAU teams — Zarko Sportswear',
    spec: '180 GSM Dual-Layer Air Mesh • Reversible Court Cut',
    image: '/images/hero/zarko-hero-basketball-jersey.webp',
    link: '/custom-basketball-uniforms',
  },
  {
    id: 'wrestling',
    category: 'Wrestling',
    name: 'Elite Wrestling Singlet',
    alt: 'Custom sublimated wrestling singlet for high school and club athletes — Zarko Sportswear',
    spec: '280 GSM 4-Way Poly-Spandex • Silicone Leg Grippers',
    image: '/images/hero/zarko-hero-wrestling-singlet.webp',
    link: '/custom-wrestling-singlets',
  },
  {
    id: 'cricket',
    category: 'Cricket',
    name: 'Premium Cricket Jersey',
    alt: 'Custom sublimated T20 cricket uniform jersey in moisture-wicking mesh — Zarko Sportswear',
    spec: '160 GSM Dri-FIT Micro-Mesh • UPF 50+ Protection',
    image: '/images/hero/zarko-hero-cricket-jersey.webp',
    link: '/custom-cricket-uniforms',
  },
  {
    id: 'gym',
    category: 'Gym',
    name: 'Performance Gym Hoodie',
    alt: 'Custom athletic performance fleece hoodie for training clubs — Zarko Sportswear',
    spec: '300 GSM Stretch Tech Fleece • Flatlock Construction',
    image: '/images/hero/zarko-hero-gym-hoodie.webp',
    link: '/custom-gym-fitness-wear',
  },
];

export default function HeroShowcaseSlider({ onStartOrder, sectionConfig = null }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [screenSize, setScreenSize] = useState('desktop');
  const [dbHeroImages, setDbHeroImages] = useState([]);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
  const autoplayRef = useRef(null);
  const pauseRef = useRef(null);

  useEffect(() => {
    let alive = true;
    getHomeSettings()
      .then((data) => {
        if (!alive) return;
        if (data?.heroImages?.length > 0) {
          setDbHeroImages(data.heroImages);
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const slides = useMemo(
    () =>
      HERO_PRODUCTS.map((prod, idx) =>
        dbHeroImages[idx] ? { ...prod, image: dbHeroImages[idx] } : prod
      ),
    [dbHeroImages]
  );

  useEffect(() => {
    const getSize = (w) => (w < 640 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop');
    const rafId = requestAnimationFrame(() => setScreenSize(getSize(window.innerWidth)));
    const observer = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect?.width ?? window.innerWidth;
      setScreenSize(getSize(w));
    });
    observer.observe(document.documentElement);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (isAutoplayPaused) return;
    autoplayRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [isAutoplayPaused, slides.length]);

  const handleSelect = (idx) => {
    setActiveIndex(idx);
    setIsAutoplayPaused(true);
    if (autoplayRef.current) clearInterval(autoplayRef.current);
    if (pauseRef.current) clearTimeout(pauseRef.current);
    pauseRef.current = setTimeout(() => setIsAutoplayPaused(false), 8000);
  };

  const spacingX = screenSize === 'mobile' ? 52 : screenSize === 'tablet' ? 140 : 210;
  const spacingY = screenSize === 'mobile' ? 16 : screenSize === 'tablet' ? 24 : 36;
  const activeProduct = slides[activeIndex];

  const handleScrollToSports = (e) => {
    e.preventDefault();
    const el = document.getElementById('pick-your-sport');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Custom uniforms factory showcase"
      className="w-full bg-white border-b border-black relative overflow-hidden select-none"
    >
      <div className="max-w-[1280px] mx-auto px-3 sm:px-8 pt-5 pb-8 sm:pt-8 sm:pb-12 flex flex-col items-center relative">
        {/* Left Vertical Pair: Gently Floating Borderless Circular Social Links */}
        <div
          aria-label="Social media channels"
          className="flex flex-col gap-1.5 sm:gap-3.5 absolute left-1.5 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-30"
        >
          {LEFT_HERO_LINKS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.id}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.label}
                title={item.label}
                animate={{ y: [-4, 4, -4] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: idx * 0.6,
                }}
                whileHover={{ scale: 1.08 }}
                className="w-7 h-7 sm:w-10 sm:h-10 md:w-11 md:h-11 bg-[#F5F5F5] text-black hover:bg-black hover:text-white border-0 rounded-full flex items-center justify-center transition-colors"
              >
                <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
              </motion.a>
            );
          })}
        </div>

        {/* Right Vertical Pair: Gently Floating Borderless Circular Contact Links */}
        <div
          aria-label="Direct factory contact"
          className="flex flex-col gap-1.5 sm:gap-3.5 absolute right-1.5 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-30"
        >
          {RIGHT_HERO_LINKS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.id}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.label}
                title={item.label}
                animate={{ y: [-4, 4, -4] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.3 + idx * 0.6,
                }}
                whileHover={{ scale: 1.08 }}
                className="w-7 h-7 sm:w-10 sm:h-10 md:w-11 md:h-11 bg-[#F5F5F5] text-black hover:bg-black hover:text-white border-0 rounded-full flex items-center justify-center transition-colors"
              >
                <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
              </motion.a>
            );
          })}
        </div>

        {/* 1. V-Shaped Hero Slider on Top (No Arrows) */}
        <div className="w-full relative h-[185px] sm:h-[290px] flex items-center justify-center overflow-visible">
          {slides.map((prod, idx) => {
            let diff = idx - activeIndex;
            const n = slides.length;
            if (diff > n / 2) diff -= n;
            if (diff <= -n / 2) diff += n;

            const isActive = diff === 0;
            const xPos = diff * spacingX;
            const yPos = -Math.abs(diff) * spacingY;
            const scaleVal = isActive ? 1.12 : 0.7 - Math.abs(diff) * 0.08;
            const opacityVal = isActive
              ? 1
              : screenSize === 'mobile'
                ? Math.max(0.32, 0.58 - Math.abs(diff) * 0.13)
                : Math.max(0.22, 0.45 - Math.abs(diff) * 0.12);
            const rotVal = diff * 5;

            return (
              <motion.div
                key={prod.id}
                style={{ zIndex: 20 - Math.abs(diff) }}
                animate={{
                  x: xPos,
                  y: yPos,
                  scale: scaleVal,
                  opacity: opacityVal,
                  rotate: rotVal,
                }}
                transition={{ type: 'spring', stiffness: 150, damping: 22, mass: 0.8 }}
                onClick={() => handleSelect(idx)}
                className={`absolute cursor-pointer origin-bottom pointer-events-auto ${
                  isActive ? 'z-20' : 'hover:opacity-80'
                }`}
              >
                <div className="w-[112px] h-[112px] sm:w-[245px] sm:h-[245px] flex items-center justify-center">
                  <img
                    src={imageUrl(prod.image, { width: 900, quality: 'auto:best' })}
                    alt={prod.alt || `Custom sublimated ${prod.name} for athletic teams — Zarko Sportswear`}
                    width={245}
                    height={245}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : 'low'}
                    className="w-full h-full object-contain pointer-events-none"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/zarko-placeholder-garment.jpg';
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Active Slide Name + Dots Indicator (Replaced Number Buttons with Dots) */}
        <div className="mt-2 flex flex-col items-center gap-2.5 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="flex flex-col items-center"
            >
              <Link
                to={activeProduct.link}
                className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-black hover:underline"
              >
                {activeProduct.name}
              </Link>
              <span className="font-sans text-[11px] text-[#525252]">
                {activeProduct.spec}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Dot Indicators */}
          <div className="flex items-center justify-center gap-2.5" role="tablist" aria-label="Uniform showcase slides">
            {slides.map((s, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Show ${s.name}`}
                  onClick={() => handleSelect(idx)}
                  className={`hero-dot transition-all cursor-pointer ${
                    isSelected
                      ? 'w-2.5 h-2.5 bg-black'
                      : 'w-2 h-2 bg-[#D4D4D4] hover:bg-[#525252]'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* 2. Compact Main Headline, Subtext & CTA Buttons Below Slider */}
        <div className="mt-6 pt-6 border-t border-[#E5E5E5] w-full max-w-2xl text-center space-y-3">
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#525252]">
            {sectionConfig?.badge || 'YOUR TEAM. YOUR COLOURS. OUR FACTORY.'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold uppercase tracking-tight leading-none text-black">
            {sectionConfig?.title || 'CUSTOM SPORTSWEAR MANUFACTURER & TEAMWEAR FACTORY'}
          </h1>
          <p className="text-xs sm:text-sm text-[#525252] max-w-lg mx-auto font-normal leading-relaxed">
            {sectionConfig?.subtitle || 'Custom uniforms, sports apparel, and team clothing for schools, clubs, and brands — ordered direct from our Sialkot factory with no minimum order and free express duty-paid shipping.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={onStartOrder}
              className="h-10 px-5 bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-[11px] font-semibold uppercase tracking-widest transition-colors rounded-[6px] cursor-pointer"
            >
              {sectionConfig?.ctaLabel || 'Start your order'}
            </button>
            <a
              href={sectionConfig?.secondaryCtaUrl || '#pick-your-sport'}
              onClick={handleScrollToSports}
              className="h-10 px-5 bg-white text-black border border-black hover:bg-[#F5F5F5] font-sans text-[11px] font-semibold uppercase tracking-widest inline-flex items-center justify-center transition-colors rounded-[6px]"
            >
              {sectionConfig?.secondaryCtaLabel || 'View sports'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
