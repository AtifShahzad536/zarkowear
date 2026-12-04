import { useEffect, useMemo } from 'react';

function ensureMeta(attr, value, content) {
  const selector = `meta[${attr}="${value}"]`;
  let element = document.head.querySelector(selector);
  const created = !element;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, value);
    document.head.appendChild(element);
  }
  const previous = element.getAttribute('content');
  element.setAttribute('content', content);
  return { element, created, previous };
}

function ensureLink(rel, href) {
  const selector = `link[rel="${rel}"]`;
  let element = document.head.querySelector(selector);
  const created = !element;
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  const previous = element.getAttribute('href');
  element.setAttribute('href', href);
  return { element, created, previous };
}

const stringify = (value) => (value ? JSON.stringify(value) : '');

export default function SeoHead({
  title,
  description,
  canonical,
  openGraph,
  twitter,
  jsonLd,
  keywords,
  author,
  robots,
  viewport,
  themeColor = '#000000',
  image,
  siteName,
  locale,
  alternateLangs,
}) {
  const jsonLdString = useMemo(() => (jsonLd ? JSON.stringify(jsonLd) : ''), [jsonLd]);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    const previousTitle = document.title;
    if (title) document.title = title;

    const metaRecords = [];
    if (description) metaRecords.push(ensureMeta('name', 'description', description));
    if (keywords) metaRecords.push(ensureMeta('name', 'keywords', keywords));
    if (author) metaRecords.push(ensureMeta('name', 'author', author));
    if (robots) metaRecords.push(ensureMeta('name', 'robots', robots));
    metaRecords.push(ensureMeta('name', 'viewport', viewport || 'width=device-width, initial-scale=1.0'));
    if (themeColor) metaRecords.push(ensureMeta('name', 'theme-color', themeColor));

    const resolvedOg = {
      'og:type': 'website',
      'og:site_name': siteName || 'Zarko Sportswear',
      'og:locale': locale || 'en_US',
      ...(title ? { 'og:title': title } : {}),
      ...(description ? { 'og:description': description } : {}),
      ...(canonical ? { 'og:url': canonical } : {}),
      ...(image ? { 'og:image': image } : {}),
      ...(openGraph || {}),
    };
    Object.entries(resolvedOg).forEach(([property, content]) => {
      if (content) metaRecords.push(ensureMeta('property', property, content));
    });

    const resolvedTwitter = {
      'twitter:card': 'summary_large_image',
      ...(title ? { 'twitter:title': title } : {}),
      ...(description ? { 'twitter:description': description } : {}),
      ...(canonical ? { 'twitter:url': canonical } : {}),
      ...(image ? { 'twitter:image': image } : {}),
      ...(twitter || {}),
    };
    Object.entries(resolvedTwitter).forEach(([name, content]) => {
      if (content) metaRecords.push(ensureMeta('name', name, content));
    });

    let linkRecord;
    if (canonical) {
      linkRecord = ensureLink('canonical', canonical);
    }
    const existingDynamicAlternates = document.head.querySelectorAll('link[data-dynamic-hreflang="true"]');
    existingDynamicAlternates.forEach((el) => el.remove());

    if (alternateLangs) {
      alternateLangs.forEach((lang) => {
        ensureLink('alternate', lang.href).element.setAttribute('hreflang', lang.lang);
      });
    }

    let jsonLdElement;
    if (jsonLdString) {
      jsonLdElement = document.createElement('script');
      jsonLdElement.type = 'application/ld+json';
      jsonLdElement.setAttribute('data-seo-head', 'true');
      jsonLdElement.textContent = jsonLdString;
      document.head.appendChild(jsonLdElement);
    }

    metaRecords.push(ensureMeta('http-equiv', 'X-UA-Compatible', 'IE=edge'));
    metaRecords.push(ensureMeta('name', 'format-detection', 'telephone=no'));

    return () => {
      if (title) document.title = previousTitle;
      metaRecords.forEach(({ element, created, previous }) => {
        if (created) element.remove();
        else if (previous !== null) element.setAttribute('content', previous);
        else element.removeAttribute('content');
      });
      if (linkRecord) {
        const { element, created, previous } = linkRecord;
        if (created) element.remove();
        else if (previous !== null) element.setAttribute('href', previous);
        else element.removeAttribute('href');
      }
      if (jsonLdElement) jsonLdElement.remove();
    };
  }, [title, description, canonical, keywords, author, robots, viewport, themeColor, image, siteName, locale, stringify(openGraph), stringify(twitter), jsonLdString, alternateLangs]);

  return null;
}
