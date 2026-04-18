import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import RiskBadge from '../RiskBadge/RiskBadge';
import './ProductCard.css';

function ProductCard({ product }) {
  const { portfolio, addToPortfolio } = usePortfolio();
  const [added, setAdded] = useState(false);

  const isInPortfolio = portfolio.items.some(item => item.id === product.id);

  const handleAdd = () => {
    if (!isInPortfolio) {
      addToPortfolio(product, product.minInvestment);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  return (
    <div className="product-card">
      <div className="product-header">
        <h3>{product.name}</h3>
        <span className="category-badge">{product.category}</span>
      </div>
      
      <div className="details-overlay">
        <RiskBadge riskLevel={product.riskLevel} />
        <p className="return-display">Return: {product.expectedReturn}%</p>
        <p className="liquidity">Liquidity: {product.liquidity}</p>
        <p className="min-investment">Min: PKR {product.minInvestment.toLocaleString()}</p>
      </div>

      <div className="card-actions">
        <Link to={`/product/${product.id}`}>
          <button className="btn btn-secondary">View Details</button>
        </Link>
        <button 
          className={`btn ${added ? 'btn-success' : 'btn-primary'}`}
          onClick={handleAdd}
          disabled={isInPortfolio}
        >
          {isInPortfolio ? 'In Portfolio' : added ? 'Added ✓' : 'Add to Portfolio'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
