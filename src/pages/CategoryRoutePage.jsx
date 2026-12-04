import React from 'react';
import CategoryCatalogView from '../components/catalog/CategoryCatalogView';

export default function CategoryRoutePage({ slug }) {
  return <CategoryCatalogView slug={slug} />;
}
