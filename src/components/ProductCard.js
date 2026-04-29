import React, { useState } from 'react';
import { FiShoppingCart } from 'react-icons/fi';

function ProductCard({ product, addToCart }) {
  const [imageError, setImageError] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        {!imageError ? (
          <img 
            src={product.image} 
            alt={product.name}
            className="product-image"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="product-image-fallback">
            <div style={{ fontSize: '60px' }}>🥬</div>
          </div>
        )}
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">₱{product.price}</span>
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            title="Add to Cart"
          >
            <FiShoppingCart size={16} style={{ marginRight: '6px' }} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
