import React from 'react';
import { FaLeaf } from 'react-icons/fa';
import { FiShoppingCart, FiHome, FiPackage } from 'react-icons/fi';

function Header({ currentPage, setCurrentPage, cartCount }) {
  return (
    <header className="header">
      <div className="logo" onClick={() => setCurrentPage('home')}>
        <FaLeaf size={28} />
        Gulay ng Buhay
      </div>
      
      <nav className="nav-buttons">
        <button 
          className={`nav-button ${currentPage === 'home' ? 'active' : ''}`}
          onClick={() => setCurrentPage('home')}
          title="Home"
        >
          <FiHome size={18} style={{ marginRight: '6px' }} />
          Home
        </button>
        <button 
          className={`nav-button ${currentPage === 'products' ? 'active' : ''}`}
          onClick={() => setCurrentPage('products')}
          title="Shop"
        >
          <FiPackage size={18} style={{ marginRight: '6px' }} />
          Shop
        </button>
        <button 
          className={`nav-button cart-button ${currentPage === 'cart' ? 'active' : ''}`}
          onClick={() => setCurrentPage('cart')}
          title="Cart"
        >
          <FiShoppingCart size={18} />
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
      </nav>
    </header>
  );
}

export default Header;
