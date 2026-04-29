import React, { useState } from 'react';
import { FiShoppingCart, FiHeart, FiInfo, FiCheck } from 'react-icons/fi';

function CartPage({ cart, removeFromCart, updateCartQuantity }) {
  const [imageErrors, setImageErrors] = useState({});

  const handleImageError = (productId) => {
    setImageErrors({...imageErrors, [productId]: true});
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-empty">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}><FiShoppingCart size={32} /> Your cart is empty</h2>
          <p>Start shopping to add items to your cart!</p>
        </div>
      </div>
    );
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = Math.round(subtotal * 0.12); // 12% tax
  const shipping = subtotal > 500 ? 0 : 50; // Free shipping for orders over 500
  const total = subtotal + tax + shipping;

  return (
    <div className="cart-page">
      <h1 style={{ marginBottom: '20px', color: '#1a472a' }}>Shopping Cart</h1>
      
      <div className="cart-container">
        {/* Cart Items */}
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-image">
                {!imageErrors[item.id] ? (
                  <img 
                    src={item.image} 
                    alt={item.name}
                    onError={() => handleImageError(item.id)}
                  />
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', backgroundColor: '#f0f0f0' }}>
                    <FiShoppingCart size={32} style={{ color: '#999' }} />
                  </div>
                )}
              </div>
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p>₱{item.price} each</p>
              </div>
              <div className="quantity-control">
                <button 
                  className="quantity-btn"
                  onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                >
                  −
                </button>
                <span className="quantity-display">{item.quantity}</span>
                <button 
                  className="quantity-btn"
                  onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ color: '#1a472a', fontWeight: 'bold', marginBottom: '5px' }}>
                  ₱{item.price * item.quantity}
                </p>
                <button 
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        <div className="cart-summary">
          <h3>Order Summary</h3>
          
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>₱{subtotal}</span>
          </div>
          
          <div className="summary-row">
            <span>Tax (12%):</span>
            <span>₱{tax}</span>
          </div>
          
          <div className="summary-row">
            <span>Shipping:</span>
            <span>
              {shipping === 0 ? (
                <span style={{ color: '#4caf50' }}>FREE</span>
              ) : (
                `₱${shipping}`
              )}
            </span>
          </div>

          {shipping > 0 && (
            <p style={{ fontSize: '12px', color: '#666', marginBottom: '15px' }}>
              Free shipping on orders over ₱500
            </p>
          )}
          
          <div className="summary-row total">
            <span>Total:</span>
            <span>₱{total}</span>
          </div>

          <button className="checkout-btn">
            Proceed to Checkout
          </button>

          <button 
            style={{
              width: '100%',
              background: 'white',
              color: '#2d5a2d',
              border: '2px solid #4caf50',
              padding: '12px',
              borderRadius: '5px',
              fontSize: '14px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginTop: '10px',
              transition: 'all 0.3s'
            }}
          >
            Continue Shopping
          </button>

          {/* Promo Info */}
          <div style={{
            backgroundColor: '#f8fdfb',
            padding: '16px 20px',
            borderRadius: '10px',
            marginTop: '24px',
            fontSize: '13px',
            color: '#0f3d1f',
            borderLeft: '4px solid #1a9b5e',
            border: '1px solid rgba(26, 155, 94, 0.2)',
            transition: 'all 0.3s ease'
          }}>
            <strong style={{ fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}><FiHeart size={18} style={{ color: '#1a9b5e' }} /> Exclusive Promo!</strong>
            <p style={{ marginTop: '8px', fontWeight: 300, lineHeight: 1.6 }}>
              Free delivery on orders over ₱500! Limited time offer.
            </p>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div style={{
        backgroundColor: 'white',
        padding: '32px 40px',
        borderRadius: '16px',
        marginTop: '32px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
        border: '1px solid rgba(0, 0, 0, 0.05)',
        background: 'linear-gradient(135deg, #ffffff 0%, #f8fdfb 100%)'
      }}>
        <h3 style={{ color: '#0f3d1f', marginBottom: '24px', fontWeight: 800, fontSize: '20px', letterSpacing: '-0.3px', display: 'flex', alignItems: 'center', gap: '12px' }}><FiInfo size={22} style={{ color: '#1a9b5e' }} /> Delivery Information</h3>
        <ul style={{ marginLeft: '24px', color: '#666', lineHeight: 2.2, fontSize: '15px', fontWeight: 400 }}>
          <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FiCheck size={18} style={{ color: '#1a9b5e', flexShrink: 0 }} /> <span>Same-day delivery available for orders before 12 PM</span></li>
          <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FiCheck size={18} style={{ color: '#1a9b5e', flexShrink: 0 }} /> <span>All vegetables and fruits are fresh and pesticide-free</span></li>
          <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FiCheck size={18} style={{ color: '#1a9b5e', flexShrink: 0 }} /> <span>Products are carefully packaged to ensure freshness</span></li>
          <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FiCheck size={18} style={{ color: '#1a9b5e', flexShrink: 0 }} /> <span>100% money-back guarantee if not satisfied</span></li>
        </ul>
      </div>
    </div>
  );
}

export default CartPage;
