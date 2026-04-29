import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    setCartCount(cartCount + 1);
  };

  const removeFromCart = (productId) => {
    const item = cart.find(item => item.id === productId);
    if (item) {
      setCartCount(cartCount - item.quantity);
      setCart(cart.filter(item => item.id !== productId));
    }
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      const oldItem = cart.find(item => item.id === productId);
      const difference = quantity - oldItem.quantity;
      setCartCount(cartCount + difference);
      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, quantity }
          : item
      ));
    }
  };

  return (
    <div className="App">
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        cartCount={cartCount}
      />
      
      <div className="page-content">
        {currentPage === 'home' && (
          <HomePage 
            setCurrentPage={setCurrentPage}
            addToCart={addToCart}
          />
        )}
        {currentPage === 'products' && (
          <ProductsPage addToCart={addToCart} />
        )}
        {currentPage === 'cart' && (
          <CartPage 
            cart={cart} 
            removeFromCart={removeFromCart}
            updateCartQuantity={updateCartQuantity}
          />
        )}
      </div>

      <footer className="footer">
        <p>&copy; 2026 Gulay ng Buhay. All rights reserved.</p>
        <p>Fresh vegetables and fruits delivered to your door</p>
      </footer>
    </div>
  );
}

export default App;
