import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { transformProduct } from '../../utils/dataTransform';
import './Home.css';

function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch products from API
    fetch('https://fakestoreapi.com/products?limit=5')
      .then(res => res.json())
      .then(data => {
        const transformed = data.map(transformProduct);
        setFeaturedProducts(transformed);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching products:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="home-page">
      <div className="container">
        {/* Hero Section */}
        <div className="hero">
          <h1>Welcome to FinTech Discovery Platform</h1>
          <p>Discover the perfect financial products tailored to your investment goals and risk tolerance.</p>
          <Link to="/profile">
            <button className="btn btn-primary">Create Your Financial Profile</button>
          </Link>
        </div>

        {/* Platform Stats */}
        <div className="stats">
          <div className="stat-card">
            <h3>50+</h3>
            <p>Financial Products</p>
          </div>
          <div className="stat-card">
            <h3>4</h3>
            <p>Categories</p>
          </div>
          <div className="stat-card">
            <h3>100%</h3>
            <p>Personalized</p>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="categories">
          <h2>Explore by Category</h2>
          <div className="category-grid">
            <Link to="/products" className="category-card">
              <h3>Savings</h3>
              <p>Low risk, stable returns</p>
            </Link>
            <Link to="/products" className="category-card">
              <h3>Investment</h3>
              <p>Balanced growth opportunities</p>
            </Link>
            <Link to="/products" className="category-card">
              <h3>Insurance</h3>
              <p>Protection with returns</p>
            </Link>
            <Link to="/products" className="category-card">
              <h3>Crypto</h3>
              <p>High risk, high reward</p>
            </Link>
          </div>
        </div>

        {/* Featured Products */}
        <div className="featured">
          <h2>Featured Products</h2>
          <div className="featured-grid">
            {featuredProducts.map(product => (
              <div key={product.id} className="featured-card">
                <h3>{product.name}</h3>
                <div className="featured-info">
                  <span className="category">{product.category}</span>
                  <span className="return">{product.expectedReturn}% Return</span>
                  <span className={`risk-${product.riskLevel}`}>{product.riskLevel} Risk</span>
                </div>
                <Link to={`/product/${product.id}`}>
                  <button className="btn btn-secondary">View Details</button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
