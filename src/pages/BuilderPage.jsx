import React, { useEffect, useState, Suspense, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../features/builder/Navbar';
import toast from 'react-hot-toast';
import SeoHead from '../components/ui/SeoHead';
import MaintenancePage from './MaintenancePage';

import { lazyWithRetry } from '../utils/lazy-retry';

// Lazy load builder engine with retry
const Builder = lazyWithRetry(() => import('../features/builder/Builder'), 'BuilderEngine');
const LandingPage = lazyWithRetry(() => import('../features/builder/LandingPage'), 'BuilderLanding');

import {
  setSelectedDesign,
  setPrimaryColor, setPrimaryIsGrad, setPrimaryColor2,
  setSecondaryColor, setSecondaryIsGrad, setSecondaryColor2,
  setThirdColor, setThirdIsGrad, setThirdColor2,
  setGlobalPattern, setLightingPreset, setMaterialFinish, setMouseFollow,
  incrementRefreshKey, setFromPage
} from '../features/builder/builderSlice';
import { motion, AnimatePresence } from 'framer-motion';

const MotionDiv = motion.div;

const SPORT_CUSTOMIZER_META = {
  basketball: {
    slug: 'basketball',
    label: 'Basketball',
    filterKey: 'BASKETBALL',
    h1: '3D Custom Basketball Jersey Builder & Designer',
    seoTitle: '3D Basketball Uniform Builder & Jersey Designer | ZARKO',
    seoDescription: 'Design your own custom basketball jerseys in 3D online. Choose mesh colours, reversible trim & numbers. Sets from $20.19, no minimum order & free express delivery.',
    intro: 'Customize single-layer 180 GSM basketball uniforms and dual-layer reversible AAU sets in real-time 360° 3D before production.',
    categoryTo: '/custom-basketball-uniforms',
    ctaHeading: 'Browse 6-Tier Custom Basketball Uniforms',
  },
  softball: {
    slug: 'softball',
    label: 'Softball',
    filterKey: 'SOFTBALL',
    h1: '3D Fastpitch Softball Uniform Builder & Customizer',
    seoTitle: '3D Softball Uniform Builder & Jersey Customizer | ZARKO',
    seoDescription: 'Customize fastpitch softball racerbacks, two-button jerseys & sliding sets in 3D online. No minimum order, 24–48h free mockup & free 4–7d express delivery.',
    intro: 'Preview racerback sleeveless tops, two-button fastpitch jerseys, and double-knit tournament sets in real-time 3D.',
    categoryTo: '/custom-softball-uniforms',
    ctaHeading: 'Browse 6-Tier Custom Softball Uniforms',
  },
  football: {
    slug: 'football',
    label: 'Football',
    filterKey: 'FOOTBALL',
    h1: '3D American Football Jersey Builder & Customizer',
    seoTitle: '3D Football Uniform Builder & Jersey Customizer | ZARKO',
    seoDescription: 'Design custom football jerseys and 7v7 flag kits in 3D online. Heavyweight pad-ready yokes, no minimum order (1+ pc) & free express duty-paid delivery.',
    intro: 'Configure 240–260 GSM varsity football jerseys, dazzle cowls, and 7v7 flag compression tops in interactive 360° 3D.',
    categoryTo: '/custom-football-uniforms',
    ctaHeading: 'Browse 6-Tier Custom Football Uniforms',
  },
  soccer: {
    slug: 'soccer',
    label: 'Soccer',
    filterKey: 'SOCCER',
    h1: '3D Custom Soccer Jersey Builder & Kit Designer',
    seoTitle: '3D Soccer Kit Builder & Uniform Customizer | ZARKO',
    seoDescription: 'Design sublimated custom soccer jerseys and club kits in 3D online. Kits from $17.16, no minimum order, 24–48h free proof & free 4–7d express shipping.',
    intro: 'Create matching home, away, and goalkeeper soccer kits on breathable 150–160 GSM micro-interlock templates in real-time 3D.',
    categoryTo: '/custom-soccer-uniforms',
    ctaHeading: 'Browse 6-Tier Custom Soccer Uniforms',
  },
  rugby: {
    slug: 'rugby',
    label: 'Rugby',
    filterKey: 'RUGBY',
    h1: '3D Custom Rugby Uniform Builder & Jersey Creator',
    seoTitle: '3D Rugby Uniform Builder & Kit Customizer | ZARKO',
    seoDescription: 'Customize heavyweight 320 GSM rugby jerseys and team kits in 3D online. Reinforced yokes, no minimum order (1+ pc) & free express duty-paid shipping.',
    intro: 'Preview 280–320 GSM scrum-ready rugby jerseys, reinforced collars, and striped club hoops in 360° 3D.',
    categoryTo: '/custom-rugby-uniforms',
    ctaHeading: 'Browse 6-Tier Custom Rugby Uniforms',
  },
};

export const BuilderPage = ({ sportSlug: propSportSlug }) => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedDesign, refreshKey, fromPage, ...builderState } = useSelector((state) => state.builder);

  const [config, setConfig] = useState({
    dynamicDesigns: [],
    defaultPatterns: [],
    defaultLogos: []
  });
  const [isLoadingConfig, setIsLoadingConfig] = useState(true);
  const [builderEnabled, setBuilderEnabled] = useState(true);

  // Local transition state
  const [isTransitioning, setIsTransitioning] = useState(false);
  const normalizedParam = (propSportSlug || id || '').toLowerCase();
  const sportHubMeta = SPORT_CUSTOMIZER_META[normalizedParam] || null;
  const isBuilderView = Boolean(id && !sportHubMeta);

  const seoData = useMemo(() => {
    if (isBuilderView) {
      const rawDesign = selectedDesign?.name ? selectedDesign.name : 'Sports Jersey';
      const baseTitle = `3D Custom ${rawDesign}`;
      const pageTitle = baseTitle.length > 52 ? `${baseTitle.slice(0, 52).trim()} | ZARKO` : `${baseTitle} | ZARKO Sportswear`;
      const designName = rawDesign.toUpperCase();
      return {
        title: pageTitle,
        description: `Customize your ${rawDesign.toLowerCase()} in real-time 3D with Pantone colours, vector team logos, and player numbers. No minimum order (1+ pc).`,
        keywords: `design custom ${designName.toLowerCase()}, custom ${designName.toLowerCase()} 3d, 3d jersey builder, sublimation jersey customizer`,
        canonical: `https://www.zarkosportswear.com/builder/${id}`,
        openGraph: {
          'og:title': pageTitle,
          'og:description': `Customize your ${rawDesign.toLowerCase()} online in 360° 3D with factory sublimation manufacturing and free express duty-paid shipping.`,
          'og:type': 'website',
          'og:url': `https://www.zarkosportswear.com/builder/${id}`
        },
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebApplication",
              "@id": `https://www.zarkosportswear.com/builder/${id}#app`,
              "name": `Zarko 3D Customizer - ${designName}`,
              "url": `https://www.zarkosportswear.com/builder/${id}`,
              "description": `Interactive real-time 3D customization tool for ${designName} with USA factory direct fulfillment.`,
              "applicationCategory": "DesignApplication",
              "operatingSystem": "All",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD",
                "availability": "https://schema.org/InStock"
              }
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.zarkosportswear.com/" },
                { "@type": "ListItem", "position": 2, "name": "3D Customizer", "item": "https://www.zarkosportswear.com/builder" },
                { "@type": "ListItem", "position": 3, "name": designName, "item": `https://www.zarkosportswear.com/builder/${id}` }
              ]
            }
          ]
        }
      };
    } else if (sportHubMeta) {
      return {
        title: sportHubMeta.seoTitle,
        description: sportHubMeta.seoDescription,
        keywords: `custom ${sportHubMeta.slug} jersey builder, 3d ${sportHubMeta.slug} uniform designer, customize a ${sportHubMeta.slug} jersey online, team uniform customizer`,
        canonical: `https://www.zarkosportswear.com/builder/${sportHubMeta.slug}`,
        openGraph: {
          'og:title': sportHubMeta.seoTitle,
          'og:description': sportHubMeta.seoDescription,
          'og:type': 'website',
          'og:url': `https://www.zarkosportswear.com/builder/${sportHubMeta.slug}`
        },
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareApplication",
              "name": sportHubMeta.h1,
              "applicationCategory": "DesignApplication",
              "operatingSystem": "Web Browser",
              "url": `https://www.zarkosportswear.com/builder/${sportHubMeta.slug}`,
              "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.zarkosportswear.com/" },
                { "@type": "ListItem", "position": 2, "name": "3D Builder", "item": "https://www.zarkosportswear.com/builder" },
                { "@type": "ListItem", "position": 3, "name": sportHubMeta.label, "item": `https://www.zarkosportswear.com/builder/${sportHubMeta.slug}` }
              ]
            }
          ]
        }
      };
    } else {
      return {
        title: '3D Uniform Builder & Custom Jersey Creator | ZARKO',
        description: "Customize a jersey online with ZARKO's 3D sports uniform customizer & uniform designer. Choose Pantone colours, upload team crests & order with no minimum.",
        keywords: 'uniform builder, custom uniform builder, sports uniform customizer, customize a jersey, jersey creator, custom uniform designer, 3d jersey builder',
        canonical: 'https://www.zarkosportswear.com/builder',
        openGraph: {
          'og:title': '3D Uniform Builder & Custom Jersey Creator | ZARKO',
          'og:description': "Customize a jersey online with ZARKO's interactive 3D sports uniform customizer and designer. Full sublimation printing and express USA delivery.",
          'og:type': 'website',
          'og:url': 'https://www.zarkosportswear.com/builder'
        },
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["WebApplication", "SoftwareApplication"],
              "@id": "https://www.zarkosportswear.com/builder#app",
              "name": "Zarko 3D Custom Sports Jersey & Uniform Builder",
              "url": "https://www.zarkosportswear.com/builder",
              "description": "Professional 3D sports apparel customization tool for athletic teams, schools, and clubs.",
              "applicationCategory": "DesignApplication",
              "operatingSystem": "All (Web Browser, iOS, Android, macOS, Windows)",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD",
                "availability": "https://schema.org/InStock"
              },
              "featureList": [
                "Real-time 360 3D Rendering",
                "4K Full-Dye Sublimation Pre-Press",
                "Custom Pantone & Gradient Color Engine",
                "Vector Logo & Sponsor Placement",
                "Instant Team Roster Sizing & Numbering",
                "Direct Factory USA Fulfillment"
              ]
            },
            {
              "@type": "FAQPage",
              "@id": "https://www.zarkosportswear.com/builder#faq",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "How does the 3D Custom Jersey Builder work?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Our online 3D customizer allows you to pick base sportswear models, select solid or gradient colors, apply textures, and preview your uniforms 360-degrees in real-time before placing a factory direct order."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What is the MOQ for custom team uniforms in 3D?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "There is no minimum order quantity—order one piece if that is all you need, and reorders also carry zero minimum, all with free express shipping."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Can I customize a jersey online without a graphic designer?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Use our online uniform builder and jersey creator to pick panel colors, apply custom fonts, and upload your crest. Our Sialkot art desk verifies your proof before production."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Can I add custom team logos and player rosters?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, you can upload your vector team crest, sponsor logos, and provide individual player names and numbers—zero design or setup fees."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How long does USA delivery take?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Free digital mockups arrive within 24–48 hours with unlimited revisions. Bulk production runs 15–25 days (10 days for a sample) plus 4–7 days free express duty-paid shipping."
                  }
                }
              ]
            },
            {
              "@type": "HowTo",
              "@id": "https://www.zarkosportswear.com/builder#howto",
              "name": "How to Design Custom Sports Uniforms in 3D",
              "step": [
                {
                  "@type": "HowToStep",
                  "position": 1,
                  "name": "Pick Base 3D Model",
                  "text": "Select from football, wrestling, basketball, baseball, cricket, or training apparel."
                },
                {
                  "@type": "HowToStep",
                  "position": 2,
                  "name": "Apply Colors & Gradients",
                  "text": "Choose custom primary, secondary, and accent colors with solid or gradient transitions."
                },
                {
                  "@type": "HowToStep",
                  "position": 3,
                  "name": "Preview in 360 3D",
                  "text": "Inspect your customized teamwear in high-fidelity 3D with dynamic lighting presets."
                },
                {
                  "@type": "HowToStep",
                  "position": 4,
                  "name": "Submit for Factory Production",
                  "text": "Provide team sizes and roster details for direct factory sublimation manufacturing."
                }
              ]
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.zarkosportswear.com/" },
                { "@type": "ListItem", "position": 2, "name": "3D Customizer", "item": "https://www.zarkosportswear.com/builder" }
              ]
            }
          ]
        }
      };
    }
  }, [isBuilderView, selectedDesign, id, sportHubMeta]);

  // Fetch builder configuration (models, patterns, logos) from Express API
  useEffect(() => {
    const apiBase = (import.meta.env.VITE_API_BASE || '').trim();
    const endpoint = apiBase ? `${apiBase}/api/builder/config` : '/api/builder/config';
    const settingsEndpoint = apiBase ? `${apiBase}/api/home/settings` : '/api/home/settings';

    setIsLoadingConfig(true);
    Promise.all([
      fetch(endpoint).then(res => res.json()),
      fetch(settingsEndpoint).then(res => res.json())
    ])
      .then(([data, settings]) => {
        if (settings.customBuilderEnabled === false) {
          setBuilderEnabled(false);
          setIsLoadingConfig(false);
          return;
        }
        setBuilderEnabled(true);
        setConfig({
          dynamicDesigns: data.dynamicDesigns || [],
          defaultPatterns: data.defaultPatterns || [],
          defaultLogos: data.defaultLogos || []
        });
        setIsLoadingConfig(false);
      })
      .catch(err => {
        console.error('Failed to load builder configuration:', err);
        toast.error('Failed to load 3D Customizer configuration.');
        setIsLoadingConfig(false);
      });
  }, [navigate]);

  // Set default back URL
  useEffect(() => {
    dispatch(setFromPage('/custom'));
  }, [dispatch]);

  // Handle Global Reset for Colors
  useEffect(() => {
    const handleResetAllColors = () => {
      dispatch(setPrimaryColor('#ffffff'));
      dispatch(setPrimaryIsGrad(false));
      dispatch(setPrimaryColor2('#ffffff'));
      dispatch(setSecondaryColor('#ffffff'));
      dispatch(setSecondaryIsGrad(false));
      dispatch(setSecondaryColor2('#ffffff'));
      dispatch(setThirdColor('#ffffff'));
      dispatch(setThirdIsGrad(false));
      dispatch(setThirdColor2('#ffffff'));
    };
    window.addEventListener('eay:resetAll', handleResetAllColors);
    return () => window.removeEventListener('eay:resetAll', handleResetAllColors);
  }, [dispatch]);

  // Load the correct design when ID changes (skip when rendering sport hub page)
  useEffect(() => {
    if (isBuilderView && id && config.dynamicDesigns.length > 0) {
      const decodedId = decodeURIComponent(id);
      const design = config.dynamicDesigns.find(d => d.id === decodedId || d.name.toUpperCase() === decodedId.toUpperCase());
      if (design) {
        dispatch(setSelectedDesign(design));
      }
    }
  }, [isBuilderView, id, config.dynamicDesigns, dispatch]);

  const handleSelectDesign = (design) => {
    if (!design?.id) return;
    navigate(`/builder/${encodeURIComponent(design.id)}`);
  };

  const handleBackToLanding = () => {
    setIsTransitioning(true);
    dispatch(incrementRefreshKey());
    setTimeout(() => {
      setIsTransitioning(false);
      navigate('/builder');
    }, 180);
  };

  if (isLoadingConfig) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-black border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-semibold text-[#525252] uppercase tracking-widest">Loading 3D Studio...</span>
        </div>
      </div>
    );
  }

  if (!builderEnabled) {
    return <MaintenancePage />;
  }

  return (
    <MotionDiv
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`min-h-[100dvh] flex flex-col bg-white ${isBuilderView ? 'h-[100dvh] overflow-hidden' : ''}`}
    >
      <SeoHead {...seoData} />
      <AnimatePresence mode="wait">

        {/* ── GPU Clearing Transition Spinner ── */}
        {isTransitioning && (
          <MotionDiv
            key="transition"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center bg-white py-40"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 border-2 border-black border-t-transparent rounded-full animate-spin" />
              <span className="text-[10px] font-bold text-[#525252] uppercase tracking-widest">Preparing 3D Studio...</span>
            </div>
          </MotionDiv>
        )}

        {/* ── Landing Page (/builder) ── */}
        {!isTransitioning && !isBuilderView && (
          <MotionDiv
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col"
          >
            <Navbar onBack={null} backTo={fromPage} isEditor={false} />
            <Suspense fallback={<div className="flex-1 flex items-center justify-center text-[#737373]">Loading Designs...</div>}>
              <LandingPage
                availableDesigns={config.dynamicDesigns}
                pagination={null}
                initialSport={sportHubMeta?.filterKey || 'ALL'}
                sportMeta={sportHubMeta}
                {...builderState}
                setPrimaryColor={(val) => dispatch(setPrimaryColor(val))}
                setPrimaryIsGrad={(val) => dispatch(setPrimaryIsGrad(val))}
                setPrimaryColor2={(val) => dispatch(setPrimaryColor2(val))}
                setSecondaryColor={(val) => dispatch(setSecondaryColor(val))}
                setSecondaryIsGrad={(val) => dispatch(setSecondaryIsGrad(val))}
                setSecondaryColor2={(val) => dispatch(setSecondaryColor2(val))}
                setThirdColor={(val) => dispatch(setThirdColor(val))}
                setThirdIsGrad={(val) => dispatch(setThirdIsGrad(val))}
                setThirdColor2={(val) => dispatch(setThirdColor2(val))}
                setGlobalPattern={(val) => dispatch(setGlobalPattern(val))}
                setLightingPreset={(val) => dispatch(setLightingPreset(val))}
                setMaterialFinish={(val) => dispatch(setMaterialFinish(val))}
                setMouseFollow={(val) => dispatch(setMouseFollow(val))}
                onSelectDesign={handleSelectDesign}
              />
            </Suspense>
          </MotionDiv>
        )}

        {/* ── 3D Builder (/builder/:id) ── */}
        {!isTransitioning && isBuilderView && (
          <MotionDiv
            key={`builder-${refreshKey}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col h-full min-h-0 overflow-hidden"
          >
            <Navbar onBack={handleBackToLanding} backTo={fromPage} isEditor={true} />
            <div className="flex-1 overflow-hidden">
              <Suspense fallback={
                <div className="w-full h-full flex flex-col items-center justify-center bg-white text-[#525252] gap-4">
                  <div className="w-9 h-9 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-xs font-semibold uppercase tracking-widest">Loading 3D Engine...</span>
                </div>
              }>
                <Builder defaultPatterns={config.defaultPatterns} defaultLogos={config.defaultLogos} />
              </Suspense>
            </div>
          </MotionDiv>
        )}

      </AnimatePresence>
    </MotionDiv>
  );
};

export default BuilderPage;

