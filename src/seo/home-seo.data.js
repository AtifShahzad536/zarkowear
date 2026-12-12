const homeSeo = {
  title: 'Custom Sportswear Manufacturer for US Teams | ZARKO',
  description:
    'Custom sportswear manufacturer in Sialkot exporting sublimated team uniforms & kits to US schools & clubs. No minimum order (1+ pc), 24–48h free mockup & free express shipping.',
  canonical: 'https://www.zarkosportswear.com/',
  keywords:
    'custom sportswear, custom sportswear manufacturer, custom team clothing, custom teamwear manufacturer, custom uniforms, custom sportswear suppliers, sportswear manufacturer sialkot',
  author: 'Zarko Sportswear',
  robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  themeColor: '#000000',
  image: 'https://www.zarkosportswear.com/images/hero/zarko-hero-football-jersey.webp',
  siteName: 'Zarko Sportswear',
  locale: 'en_US',
  openGraph: {
    'og:title': 'Custom Sportswear Manufacturer for US Teams | ZARKO',
    'og:description':
      'Custom sportswear manufacturer in Sialkot exporting sublimated team uniforms & kits to US schools & clubs. No minimum order (1+ pc), 24–48h free mockup & free express shipping.',
    'og:url': 'https://www.zarkosportswear.com/',
    'og:image': 'https://www.zarkosportswear.com/images/hero/zarko-hero-football-jersey.webp',
    'og:image:width': '1200',
    'og:image:height': '900',
    'og:type': 'website',
    'og:site_name': 'Zarko Sportswear',
    'og:locale': 'en_US',
  },
  twitter: {
    'twitter:title': 'Custom Sportswear Manufacturer for US Teams | ZARKO',
    'twitter:description':
      'Custom sportswear manufacturer in Sialkot exporting sublimated team uniforms & kits to US schools & clubs. No minimum order (1+ pc), 24–48h free mockup & free express shipping.',
    'twitter:card': 'summary_large_image',
    'twitter:image': 'https://www.zarkosportswear.com/images/hero/zarko-hero-football-jersey.webp',
    'twitter:site': '@zarkosportswear',
    'twitter:creator': '@zarkosportswear',
  },
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': 'https://www.zarkosportswear.com/#organization',
      name: 'Zarko Sportswear',
      url: 'https://www.zarkosportswear.com/',
      logo: 'https://www.zarkosportswear.com/new-logo.png',
      image: 'https://www.zarkosportswear.com/images/hero/zarko-hero-football-jersey.webp',
      description:
        'Custom sportswear manufacturer based in Sialkot, Pakistan producing team uniforms and activewear for schools, clubs, and brands across the USA, UK, Canada, and Australia.',
      email: 'zarkosportswear@gmail.com',
      telephone: '+92 303 9200750',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Motra',
        addressLocality: 'Sialkot',
        addressRegion: 'Punjab',
        postalCode: '51040',
        addressCountry: 'PK',
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+92-303-9200750',
          email: 'zarkosportswear@gmail.com',
          contactType: 'Sales & Custom Orders',
          areaServed: ['US', 'GB', 'CA', 'AU', 'PK'],
          availableLanguage: ['English', 'Urdu'],
        },
      ],
      sameAs: [
        'https://www.facebook.com/zarkosportswear',
        'https://www.instagram.com/zarko_sports.wear/',
        'https://www.linkedin.com/in/atif-shahzad903/',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': 'https://www.zarkosportswear.com/#website',
      url: 'https://www.zarkosportswear.com/',
      name: 'Zarko Sportswear',
      publisher: { '@id': 'https://www.zarkosportswear.com/#organization' },
    },
  ],
};

export default homeSeo;
