import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Link } from 'react-router-dom';
import './Portfolio.css';

function Portfolio() {
  const { portfolio, removeFromPortfolio, updateAllocation } = usePortfolio();
  const [editingId, setEditingId] = useState(null);
  const [editAmount, setEditAmount] = useState(0);

  const handleEditClick = (item) => {
    setEditingId(item.id);
    setEditAmount(item.allocatedAmount);
  };

  const handleSaveEdit = (id) => {
    updateAllocation(id, editAmount);
    setEditingId(null);
  };

  if (portfolio.items.length === 0) {
    return (
      <div className="portfolio-page">
        <div className="container">
          <h1>Your Portfolio</h1>
          <div className="empty-portfolio">
            <p>Your portfolio is empty. Start by adding some products!</p>
            <Link to="/products">
              <button className="btn btn-primary">Browse Products</button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Bonus Part 4: Diversification Score
  const categoryCount = new Set(portfolio.items.map(item => item.category)).size;
  const diversificationScore = (categoryCount / 4 * 100).toFixed(0);

  // Check if high-risk is over 70%
  const highRiskWarning = portfolio.riskDistribution.high > 70;

  return (
    <div className="portfolio-page">
      <div className="container">
        <h1>Your Portfolio</h1>

        {/* Portfolio Summary */}
        <div className="portfolio-summary">
          <div className="summary-card">
            <h3>Total Invested</h3>
            <p className="big-value">PKR {portfolio.totalInvested.toLocaleString()}</p>
          </div>
          <div className="summary-card">
            <h3>Weighted Return</h3>
            <p className="big-value return-value">{portfolio.weightedReturn.toFixed(2)}%</p>
          </div>
          <div className="summary-card">
            <h3>Products</h3>
            <p className="big-value">{portfolio.items.length}</p>
          </div>
          {/* Bonus Part 4: Diversification Score */}
          <div className="summary-card">
            <h3>Diversification</h3>
            <p className="big-value">{diversificationScore}%</p>
          </div>
        </div>

        {/* Risk Distribution */}
        <div className="risk-distribution-section">
          <h2>Risk Distribution</h2>
          {highRiskWarning && (
            <div className="warning-box">
              ⚠️ Warning: Your portfolio has more than 70% high-risk products. Consider diversifying.
            </div>
          )}
          <div className="risk-breakdown">
            <div className="risk-item">
              <span>Low Risk</span>
              <div className="risk-bar-container">
                <div 
                  className="risk-bar-fill low" 
                  style={{ width: `${portfolio.riskDistribution.low}%` }}
                ></div>
              </div>
              <span>{portfolio.riskDistribution.low.toFixed(1)}%</span>
            </div>
            <div className="risk-item">
              <span>Medium Risk</span>
              <div className="risk-bar-container">
                <div 
                  className="risk-bar-fill medium" 
                  style={{ width: `${portfolio.riskDistribution.medium}%` }}
                ></div>
              </div>
              <span>{portfolio.riskDistribution.medium.toFixed(1)}%</span>
            </div>
            <div className="risk-item">
              <span>High Risk</span>
              <div className="risk-bar-container">
                <div 
                  className="risk-bar-fill high" 
                  style={{ width: `${portfolio.riskDistribution.high}%` }}
                ></div>
              </div>
              <span>{portfolio.riskDistribution.high.toFixed(1)}%</span>
            </div>
          </div>
        </div>

        {/* Portfolio Items */}
        <div className="portfolio-items">
          <h2>Your Investments</h2>
          <div className="items-list">
            {portfolio.items.map(item => (
              <div key={item.id} className="portfolio-item">
                <div className="item-info">
                  <h3>{item.name}</h3>
                  <span className="category-badge">{item.category}</span>
                  <span className={`risk-badge risk-${item.riskLevel}`}>
                    {item.riskLevel}
                  </span>
                </div>
                <div className="item-details">
                  <div className="detail-row">
                    <span>Expected Return:</span>
                    <strong>{item.expectedReturn}%</strong>
                  </div>
                  <div className="detail-row">
                    <span>Allocated Amount:</span>
                    {editingId === item.id ? (
                      <div className="edit-amount">
                        <input 
                          type="number" 
                          value={editAmount}
                          onChange={(e) => setEditAmount(Number(e.target.value))}
                        />
                        <button 
                          className="btn btn-primary btn-sm"
                          onClick={() => handleSaveEdit(item.id)}
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <strong>PKR {item.allocatedAmount.toLocaleString()}</strong>
                    )}
                  </div>
                </div>
                <div className="item-actions">
                  {editingId !== item.id && (
                    <button 
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleEditClick(item)}
                    >
                      Edit Amount
                    </button>
                  )}
                  <button 
                    className="btn btn-danger btn-sm"
                    onClick={() => removeFromPortfolio(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
