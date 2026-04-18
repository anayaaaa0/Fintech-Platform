import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useUserProfile } from '../../context/UserProfileContext';
import { transformProduct } from '../../utils/dataTransform';
import ProductCard from '../../components/ProductCard/ProductCard';
import './Recommendations.css';

function Recommendations() {
  const { profile, getRecommendations, isProfileComplete } = useUserProfile();
  const [products, setProducts] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch all products
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        const transformed = data.map(transformProduct);
        setProducts(transformed);
        
        // Get recommendations if profile exists
        if (profile) {
          const recommended = getRecommendations(transformed);
          setRecommendations(recommended);
        }
        setLoading(false);
      })
      .catch(error => {
        console.error('Error:', error);
        setLoading(false);
      });
  }, [profile, getRecommendations]);

  if (loading) return <div className="loading">Loading recommendations...</div>;

  if (!isProfileComplete()) {
    return (
      <div className="recommendations-page">
        <div className="container">
          <div className="no-profile">
            <h1>No Profile Found</h1>
            <p>Please create your financial profile to get personalized recommendations.</p>
            <Link to="/profile">
              <button className="btn btn-primary">Create Profile</button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="recommendations-page">
      <div className="container">
        <h1>Personalized Recommendations</h1>
        
        {/* Profile Summary */}
        <div className="profile-indicator">
          <h3>Based on your profile:</h3>
          <div className="profile-tags">
            <span className="tag">{profile.riskTolerance} risk tolerance</span>
            <span className="tag">{profile.investmentHorizon}-term horizon</span>
            <span className="tag">{profile.liquidityPreference} liquidity</span>
            <span className="tag">PKR {profile.monthlyCapacity.toLocaleString()} budget</span>
          </div>
          <p className="match-count">
            We found <strong>{recommendations.length}</strong> products matching your profile
          </p>
        </div>

        {recommendations.length === 0 ? (
          <div className="no-recommendations">
            <p>No products match your current profile criteria.</p>
            <p>Try adjusting your profile settings or browse all products.</p>
            <div className="action-buttons">
              <Link to="/profile">
                <button className="btn btn-secondary">Edit Profile</button>
              </Link>
              <Link to="/products">
                <button className="btn btn-primary">Browse All Products</button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid">
            {recommendations.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Recommendation Explanation */}
        <div className="recommendation-logic">
          <h2>Why These Products?</h2>
          <p>
            These recommendations are based on your financial profile. We matched products that:
          </p>
          <ul>
            <li>Fit your <strong>{profile.riskTolerance}</strong> risk tolerance</li>
            <li>Align with your <strong>{profile.investmentHorizon}-term</strong> investment horizon</li>
            <li>Match your <strong>{profile.liquidityPreference}</strong> liquidity preference</li>
            <li>Are affordable within your PKR {profile.monthlyCapacity.toLocaleString()} budget</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Recommendations;
