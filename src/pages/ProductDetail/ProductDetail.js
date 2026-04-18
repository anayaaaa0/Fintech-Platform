import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import { transformProduct, getInsight } from '../../utils/dataTransform';
import RiskBadge from '../../components/RiskBadge/RiskBadge';
import './ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const { portfolio, addToPortfolio } = usePortfolio();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Bonus Part 3: Return Calculator
  const [investmentAmount, setInvestmentAmount] = useState(0);
  const [timeYears, setTimeYears] = useState(1);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        const transformed = transformProduct(data);
        setProduct(transformed);
        setInvestmentAmount(transformed.minInvestment);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error:', error);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="loading">Loading product details...</div>;
  if (!product) return <div className="loading">Product not found</div>;

  const isInPortfolio = portfolio.items.some(item => item.id === product.id);
  const decisionInsight = getInsight(product);

  // Calculate projected returns
  const projectedReturns = (investmentAmount * Math.pow(1 + product.expectedReturn/100, timeYears)).toFixed(2);
  const totalGain = (projectedReturns - investmentAmount).toFixed(2);

  return (
    <div className="product-detail-page">
      <div className="container">
        <Link to="/products" className="back-link">← Back to Products</Link>
        
        <div className="detail-grid">
          <div className="detail-main">
            <h1>{product.name}</h1>
            <div className="badges">
              <span className="category-badge">{product.category}</span>
              <RiskBadge riskLevel={product.riskLevel} />
            </div>

            <div className="key-metrics">
              <div className="metric">
                <h3>Expected Return</h3>
                <p className="return-value">{product.expectedReturn}%</p>
              </div>
              <div className="metric">
                <h3>Minimum Investment</h3>
                <p>PKR {product.minInvestment.toLocaleString()}</p>
              </div>
              <div className="metric">
                <h3>Liquidity</h3>
                <p className="capitalize">{product.liquidity}</p>
              </div>
              <div className="metric">
                <h3>Time Horizon</h3>
                <p className="capitalize">{product.timeHorizon}-term</p>
              </div>
            </div>

            <div className="description-section">
              <h2>About This Product</h2>
              <p>{product.description}</p>
            </div>

            <div className="decision-insight">
              <h2>Decision Insights</h2>
              <p>{decisionInsight}</p>
            </div>

            <div className="action-buttons">
              <button 
                className={`btn ${isInPortfolio ? 'btn-success' : 'btn-primary'}`}
                onClick={() => !isInPortfolio && addToPortfolio(product, product.minInvestment)}
                disabled={isInPortfolio}
              >
                {isInPortfolio ? 'Already in Portfolio ✓' : 'Add to Portfolio'}
              </button>
            </div>
          </div>

          {/* Bonus Part 3: Return Projection Calculator */}
          <div className="calculator-sidebar">
            <h2>Return Calculator</h2>
            <div className="calculator">
              <label>Investment Amount (PKR):</label>
              <input 
                type="number" 
                value={investmentAmount}
                onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                min={product.minInvestment}
              />

              <label>Investment Period (Years):</label>
              <input 
                type="number" 
                value={timeYears}
                onChange={(e) => setTimeYears(Number(e.target.value))}
                min={1}
                max={30}
              />

              <div className="calculator-result">
                <h3>Projected Returns</h3>
                <div className="result-row">
                  <span>Initial Investment:</span>
                  <span>PKR {investmentAmount.toLocaleString()}</span>
                </div>
                <div className="result-row">
                  <span>After {timeYears} year(s):</span>
                  <span className="result-value">PKR {Number(projectedReturns).toLocaleString()}</span>
                </div>
                <div className="result-row total-gain">
                  <span>Total Gain:</span>
                  <span>PKR {Number(totalGain).toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="risk-visualization">
              <h3>Risk Level</h3>
              <div className="risk-bar">
                <div className={`risk-fill risk-fill-${product.riskLevel}`}></div>
              </div>
              <div className="risk-labels">
                <span>Low</span>
                <span>Medium</span>
                <span>High</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
