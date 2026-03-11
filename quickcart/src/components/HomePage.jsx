import React from 'react';
import ProductList from './ProductList';

function HomePage({ products, onAddToCart, searchTerm }) {
  // TODO: Filter products based on searchTerm
  // Hint: const filtered = products.filter(p => 
  //   p.name.toLowerCase().includes(searchTerm.toLowerCase())
  // );
  
  return (
    <div className="home-page">
      {/* TODO: Show filtered count if searching */}
      {/* TODO: Render ProductList with filtered products */}
      {/* TODO: Show "No products found" if filtered.length === 0 */}
    </div>
  );
}

export default HomePage;