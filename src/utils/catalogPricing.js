import catalogProducts from '../data/catalog-products.data.json';

export function getExactProductPricing(productName = '', categorySlug = '') {
  const nameLow = (productName || '').toLowerCase().trim();
  const catLow = (categorySlug || '').toLowerCase().trim();

  const exact =
    catalogProducts.find(
      (p) =>
        (p.name.toLowerCase() === nameLow || p.slug === nameLow.replace(/[^a-z0-9]+/g, '-')) &&
        (!catLow || p.sport.toLowerCase() === catLow)
    ) ||
    catalogProducts.find(
      (p) => p.name.toLowerCase() === nameLow || p.slug === nameLow.replace(/[^a-z0-9]+/g, '-')
    );

  if (exact) {
    if (exact.isQuoteOnly || !Array.isArray(exact.tiers) || exact.tiers.length === 0) {
      return { label: 'Price on Quote', type: 'Custom Quote', isQuoteOnly: true };
    }
    const bottomTier = exact.tiers[exact.tiers.length - 1];
    const suffix = exact.unitType === 'set' ? ' / set' : exact.unitType === 'pair' ? ' / pair' : '';
    const unitLabel = exact.unitType === 'set' ? 'Full Set' : exact.unitType === 'pair' ? 'Per Pair' : 'Per Piece';
    return {
      label: `From ${bottomTier.formatted}${suffix}`,
      type: unitLabel,
      isQuoteOnly: false,
    };
  }

  return { label: 'Price on Quote', type: 'Custom Quote', isQuoteOnly: true };
}
