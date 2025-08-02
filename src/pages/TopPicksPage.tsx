import ProductView from '../components/ProductView';
import React from 'react'

const TopPicksPage = () => {
  return <ProductView title="Top Selling"  filterCondition={p => p.isTopPick} />;
  
}

export default TopPicksPage