const homeSeo = {
  title: 'Custom Sportswear Manufacturer USA | MOQ 10, Free Mockup | Zarko',
  description:
    'Custom sportswear manufacturer for USA schools, clubs and teams. MOQ 10 sets, free mockup in 12 hours, factory direct pricing, duty paid USA delivery.',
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
    'og:title': 'Custom Sportswear Manufacturer USA | MOQ 10, Free Mockup | Zarko',
    'og:description':
      'Custom sportswear manufacturer for USA schools, clubs and teams. MOQ 10 sets, free mockup in 12 hours, factory direct pricing, duty paid USA delivery.',
    'og:url': 'https://www.zarkosportswear.com/',
    'og:image': 'https://www.zarkosportswear.com/images/hero/zarko-hero-football-jersey.webp',
    'og:image:width': '1200',
    'og:image:height': '900',
    'og:type': 'website',
    'og:site_name': 'Zarko Sportswear',
    'og:locale': 'en_US',
  },
  twitter: {
    'twitter:title': 'Custom Sportswear Manufacturer USA | MOQ 10, Free Mockup | Zarko',
    'twitter:description':
      'Custom sportswear manufacturer for USA schools, clubs and teams. MOQ 10 sets, free mockup in 12 hours, factory direct pricing, duty paid USA delivery.',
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
        postalCode: '51310',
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
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the minimum order quantity for USA team uniforms?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Minimum order is 10 sets or pieces per design. Schools, clubs, and leagues can mix Youth (YXS–YXL), Women’s, and Adult (XS–4XL) sizes in the same order.',
          },
        },
        {
          '@type': 'Question',
          name: 'How quickly will we receive a free uniform mockup?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our design team sends a free front and back digital mockup within 12 hours with unlimited revisions before cutting or printing starts.',
          },
        },
        {
          '@type': 'Question',
          name: 'Are USA import duties included in the delivery price?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Every order ships duty paid directly from our factory in Motra, Sialkot, Punjab 51310, Pakistan to your USA door via express courier.',
          },
        },
      ],
    },
  ],
};

export default homeSeo;
