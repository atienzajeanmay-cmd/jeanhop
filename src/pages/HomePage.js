import React from 'react';
import { FiCheck, FiTrendingDown, FiTruck, FiAward } from 'react-icons/fi';
import { FaLeaf } from 'react-icons/fa';
import ProductCard from '../components/ProductCard';
import products from '../data/products';

function HomePage({ setCurrentPage, addToCart }) {
  // Get featured products (first 8)
  const featuredProducts = products.slice(0, 8);
  // Get vegetables and fruits for quick categories
  const vegetables = products.filter(p => p.category === 'vegetables').slice(0, 4);
  const fruits = products.filter(p => p.category === 'fruits').slice(0, 4);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to Gulay ng Buhay</h1>
        <p>Fresh vegetables and fruits delivered to your doorstep!</p>
        <p style={{ fontSize: '14px', marginBottom: '20px', opacity: 0.9 }}>
          Premium quality, affordable prices, 100% fresh guarantee
        </p>
        <button 
          className="hero-button"
          onClick={() => setCurrentPage('products')}
        >
          Start Shopping →
        </button>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <h2 className="section-title">Featured Products</h2>
        <div className="products-grid">
          {featuredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      </section>

      {/* Vegetables Section */}
      <section className="featured-section">
        <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
          <FaLeaf size={36} color="#1a9b5e" />
          Fresh Vegetables
        </h2>
        <div className="products-grid">
          {vegetables.map(product => (
            <ProductCard 
              key={product.id} 
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button 
            className="hero-button"
            onClick={() => setCurrentPage('products')}
            style={{ backgroundColor: '#1a9b5e', color: 'white', marginRight: '10px' }}
          >
            View All Vegetables
          </button>
        </div>
      </section>

      {/* Fruits Section */}
      <section className="featured-section">
        <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
          <FaLeaf size={36} color="#1a9b5e" style={{ transform: 'rotate(180deg)' }} />
          Fresh Fruits
        </h2>
        <div className="products-grid">
          {fruits.map(product => (
            <ProductCard 
              key={product.id} 
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button 
            className="hero-button"
            onClick={() => setCurrentPage('products')}
            style={{ backgroundColor: '#1a9b5e', color: 'white' }}
          >
            View All Fruits
          </button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ 
        backgroundColor: 'white', 
        padding: '60px 40px', 
        borderRadius: '16px',
        marginBottom: '40px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
        border: '1px solid rgba(0, 0, 0, 0.05)'
      }}>
        <h2 className="section-title" style={{ marginBottom: '50px' }}>Why Choose Gulay ng Buhay?</h2>
        <div className="products-grid" style={{ marginTop: '30px' }}>
          <div style={{ textAlign: 'center', padding: '32px 24px', backgroundColor: '#f8fdfb', borderRadius: '14px', border: '1px solid rgba(26, 155, 94, 0.1)', transition: 'all 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ fontSize: '48px', marginBottom: '16px', color: '#1a9b5e' }}>
              <FiCheck size={48} />
            </div>
            <h3 style={{ color: '#0f3d1f', marginBottom: '12px', fontWeight: 800, fontSize: '20px' }}>100% Fresh</h3>
            <p style={{ color: '#666', fontSize: '14px', lineHeight: 1.6, fontWeight: 300 }}>Handpicked vegetables and fruits, guaranteed fresh daily from trusted local farmers</p>
          </div>
          <div style={{ textAlign: 'center', padding: '32px 24px', backgroundColor: '#f8fdfb', borderRadius: '14px', border: '1px solid rgba(26, 155, 94, 0.1)', transition: 'all 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ fontSize: '48px', marginBottom: '16px', color: '#1a9b5e' }}>
              <FiTrendingDown size={48} />
            </div>
            <h3 style={{ color: '#0f3d1f', marginBottom: '12px', fontWeight: 800, fontSize: '20px' }}>Best Prices</h3>
            <p style={{ color: '#666', fontSize: '14px', lineHeight: 1.6, fontWeight: 300 }}>Affordable prices directly from local farmers with no middlemen markup</p>
          </div>
          <div style={{ textAlign: 'center', padding: '32px 24px', backgroundColor: '#f8fdfb', borderRadius: '14px', border: '1px solid rgba(26, 155, 94, 0.1)', transition: 'all 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ fontSize: '48px', marginBottom: '16px', color: '#1a9b5e' }}>
              <FiTruck size={48} />
            </div>
            <h3 style={{ color: '#0f3d1f', marginBottom: '12px', fontWeight: 800, fontSize: '20px' }}>Fast Delivery</h3>
            <p style={{ color: '#666', fontSize: '14px', lineHeight: 1.6, fontWeight: 300 }}>Quick delivery to your home or office within 24 hours</p>
          </div>
          <div style={{ textAlign: 'center', padding: '32px 24px', backgroundColor: '#f8fdfb', borderRadius: '14px', border: '1px solid rgba(26, 155, 94, 0.1)', transition: 'all 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ fontSize: '48px', marginBottom: '16px', color: '#1a9b5e' }}>
              <FiAward size={48} />
            </div>
            <h3 style={{ color: '#0f3d1f', marginBottom: '12px', fontWeight: 800, fontSize: '20px' }}>Quality Assured</h3>
            <p style={{ color: '#666', fontSize: '14px', lineHeight: 1.6, fontWeight: 300 }}>Every product is carefully inspected for premium quality standards</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
