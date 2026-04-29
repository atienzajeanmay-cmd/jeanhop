import React, { useState } from 'react';
import { FiFilter } from 'react-icons/fi';
import { FaLeaf } from 'react-icons/fa';
import ProductCard from '../components/ProductCard';
import products from '../data/products';

function ProductsPage({ addToCart }) {
  const [filter, setFilter] = useState('all');

  const getFilteredProducts = () => {
    if (filter === 'all') return products;
    return products.filter(p => p.category === filter);
  };

  const filteredProducts = getFilteredProducts();

  return (
    <div className="products-page">
      <h1 style={{ marginBottom: '20px', color: '#1a472a', fontSize: '40px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '12px' }}>
        <FiFilter size={32} />
        Our Products
      </h1>
      
      {/* Filter Buttons */}
      <div className="filters">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
          title="View all products"
        >
          All Products ({products.length})
        </button>
        <button 
          className={`filter-btn ${filter === 'vegetables' ? 'active' : ''}`}
          onClick={() => setFilter('vegetables')}
          title="View vegetables"
        >
          <FaLeaf size={18} style={{ marginRight: '6px' }} />
          Vegetables ({products.filter(p => p.category === 'vegetables').length})
        </button>
        <button 
          className={`filter-btn ${filter === 'fruits' ? 'active' : ''}`}
          onClick={() => setFilter('fruits')}
          title="View fruits"
        >
          <FaLeaf size={18} style={{ marginRight: '6px', transform: 'rotate(180deg)' }} />
          Fruits ({products.filter(p => p.category === 'fruits').length})
        </button>
      </div>

      {/* Products Grid */}
      <div className="products-grid">
        {filteredProducts.map(product => (
          <ProductCard 
            key={product.id} 
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>

      {/* No Products Message */}
      {filteredProducts.length === 0 && (
        <div style={{ 
          textAlign: 'center', 
          padding: '60px 20px',
          backgroundColor: 'white',
          borderRadius: '10px',
          marginTop: '20px'
        }}>
          <h2 style={{ color: '#1a472a' }}>No products found</h2>
          <p style={{ color: '#666' }}>Try a different filter</p>
        </div>
      )}
    </div>
  );
}

export default ProductsPage;
