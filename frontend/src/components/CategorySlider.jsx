import React from 'react';
import { Leaf } from 'lucide-react';

export default function CategorySlider({ 
  categories, 
  selectedCategory, 
  handleCategorySelect, 
  getCategoryIcon 
}) {
  return (
    <div className="categories-slider">
      <button
        className={`category-pill ${selectedCategory === null ? 'active' : ''}`}
        onClick={() => handleCategorySelect(null)}
      >
        <Leaf size={16} /> All Products
      </button>
      {categories.map(cat => (
        <button
          key={cat.id}
          className={`category-pill ${selectedCategory === cat.id ? 'active' : ''}`}
          onClick={() => handleCategorySelect(cat.id)}
        >
          {getCategoryIcon(cat.name)} {cat.name}
        </button>
      ))}
    </div>
  );
}
