import React from 'react';
import { useParams } from 'react-router-dom';
import ProductList from './ProductList';

function CategoryPage({ products, onAddToCart }) {
  // TODO: Get category from URL params
  // Hint: const { category } = useParams();
  
  // TODO: Filter products by category
  // const filteredProducts = products.filter(p => p.category === category);
  
  return (
    <div className="category-page">
      {/* TODO: Show category title */}
      {/* <h2>{category} Products</h2> */}
      
      {/* TODO: Render filtered products */}
      {/* TODO: Handle empty state */}
    </div>
  );
}

export default CategoryPage;