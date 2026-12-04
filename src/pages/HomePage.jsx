import React, { useState } from 'react';
import SeoHead from '../components/ui/SeoHead';
import homeSeo from '../seo/home-seo.data';
import HeroShowcaseSlider from '../components/sections/HeroShowcaseSlider';
import FactoryMetricsStrip from '../components/sections/FactoryMetricsStrip';
import SportCatalogGrid from '../components/sections/SportCatalogGrid';
import KitBuilderCalloutBand from '../components/sections/KitBuilderCalloutBand';
import OrderingProcessSteps from '../components/sections/OrderingProcessSteps';
import GlobalExportMarketsBand from '../components/sections/GlobalExportMarketsBand';
import QualityControlShowcase from '../components/sections/QualityControlShowcase';
import ProSpecsShowcase from '../components/sections/ProSpecsShowcase';
import FabricSpecTable from '../components/sections/FabricSpecTable';
import InstagramShowcaseMosaic from '../components/sections/InstagramShowcaseMosaic';
import ClubStorePartnerBand from '../components/sections/ClubStorePartnerBand';
import SizeChartSection from '../components/sections/SizeChartSection';
import StartOrderCalloutBand from '../components/sections/StartOrderCalloutBand';
import MockupQuoteForm from '../components/sections/MockupQuoteForm';
import { useSiteConfig } from '../context/SiteConfigContext';

export default function HomePage() {
  const [selectedSportForQuote, setSelectedSportForQuote] = useState('Football');
  const { homeSections, homeSettings, siteSettings } = useSiteConfig();

  const scrollToQuote = (sportName) => {
    if (sportName) {
      setSelectedSportForQuote(sportName);
    }
    const el = document.getElementById('get-your-mockup');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Helper checks CMS section visibility (defaults to true so static/offline loads identically)
  const isSectionVisible = (key) => {
    if (!homeSections || homeSections.length === 0) return true;
    const match = homeSections.find((s) => s.sectionKey === key);
    return match ? match.isVisible !== false : true;
  };

  const getSectionData = (key) => (homeSections || []).find((s) => s.sectionKey === key) || null;
  const builderEnabled = homeSettings?.customBuilderEnabled !== false && siteSettings?.systemFeatures?.builder3dEnabled !== false;
  const clubEnabled = siteSettings?.systemFeatures?.clubRegistrationEnabled !== false;

  return (
    <main className="bg-white min-h-screen text-black">
      <SeoHead
        {...homeSeo}
        title={siteSettings?.seoDefaults?.defaultTitle || homeSeo.title}
        description={siteSettings?.seoDefaults?.defaultDescription || homeSeo.description}
      />

      {isSectionVisible('hero') && (
        <HeroShowcaseSlider onStartOrder={() => scrollToQuote('')} sectionConfig={getSectionData('hero')} />
      )}

      <FactoryMetricsStrip />

      {isSectionVisible('sport_grid') && (
        <SportCatalogGrid onQuickQuote={(sportName) => scrollToQuote(sportName)} />
      )}

      {builderEnabled && <KitBuilderCalloutBand />}

      {isSectionVisible('process_steps') && (
        <OrderingProcessSteps onStartOrder={() => scrollToQuote('')} />
      )}

      {isSectionVisible('export_markets') && <GlobalExportMarketsBand />}

      {isSectionVisible('quality_control') && <QualityControlShowcase />}

      {isSectionVisible('pro_specs') && <ProSpecsShowcase />}

      {isSectionVisible('fabric_matrix') && <FabricSpecTable />}

      {isSectionVisible('size_chart') && <SizeChartSection onSubmitRoster={() => scrollToQuote('')} />}

      {isSectionVisible('gallery_mosaic') && <InstagramShowcaseMosaic />}

      {clubEnabled && isSectionVisible('club_partner_cta') && <ClubStorePartnerBand />}

      {isSectionVisible('start_order_cta') && (
        <StartOrderCalloutBand onStartOrder={() => scrollToQuote('')} />
      )}

      <MockupQuoteForm preselectedSport={selectedSportForQuote} />
    </main>
  );
}
