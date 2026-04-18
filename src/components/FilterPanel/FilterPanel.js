import React from 'react';
import './FilterPanel.css';

function FilterPanel({ filters, onFilterChange, productCount }) {
  return (
    <div className="filter-panel">
      <h3>Filter Products ({productCount} found)</h3>
      
      {/* Risk Level Filter */}
      <div className="filter-group">
        <label>Risk Level:</label>
        <div className="checkbox-group">
          <label>
            <input 
              type="checkbox" 
              checked={filters.riskLevel.includes('low')}
              onChange={(e) => {
                const newRisk = e.target.checked 
                  ? [...filters.riskLevel, 'low']
                  : filters.riskLevel.filter(r => r !== 'low');
                onFilterChange('riskLevel', newRisk);
              }}
            />
            Low
          </label>
          <label>
            <input 
              type="checkbox" 
              checked={filters.riskLevel.includes('medium')}
              onChange={(e) => {
                const newRisk = e.target.checked 
                  ? [...filters.riskLevel, 'medium']
                  : filters.riskLevel.filter(r => r !== 'medium');
                onFilterChange('riskLevel', newRisk);
              }}
            />
            Medium
          </label>
          <label>
            <input 
              type="checkbox" 
              checked={filters.riskLevel.includes('high')}
              onChange={(e) => {
                const newRisk = e.target.checked 
                  ? [...filters.riskLevel, 'high']
                  : filters.riskLevel.filter(r => r !== 'high');
                onFilterChange('riskLevel', newRisk);
              }}
            />
            High
          </label>
        </div>
      </div>

      {/* Category Filter */}
      <div className="filter-group">
        <label>Category:</label>
        <select 
          value={filters.category}
          onChange={(e) => onFilterChange('category', e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="savings">Savings</option>
          <option value="investment">Investment</option>
          <option value="insurance">Insurance</option>
          <option value="crypto">Crypto</option>
        </select>
      </div>

      {/* Return Range Filter */}
      <div className="filter-group">
        <label>Expected Return (%):</label>
        <div className="range-inputs">
          <input 
            type="number" 
            placeholder="Min"
            value={filters.minReturn}
            onChange={(e) => onFilterChange('minReturn', Number(e.target.value))}
          />
          <input 
            type="number" 
            placeholder="Max"
            value={filters.maxReturn}
            onChange={(e) => onFilterChange('maxReturn', Number(e.target.value))}
          />
        </div>
      </div>

      {/* Liquidity Filter */}
      <div className="filter-group">
        <label>Liquidity:</label>
        <select 
          value={filters.liquidity}
          onChange={(e) => onFilterChange('liquidity', e.target.value)}
        >
          <option value="all">All</option>
          <option value="easy">Easy</option>
          <option value="moderate">Moderate</option>
          <option value="locked">Locked</option>
        </select>
      </div>

      {/* Time Horizon Filter */}
      <div className="filter-group">
        <label>Time Horizon:</label>
        <select 
          value={filters.timeHorizon}
          onChange={(e) => onFilterChange('timeHorizon', e.target.value)}
        >
          <option value="all">All</option>
          <option value="short">Short</option>
          <option value="medium">Medium</option>
          <option value="long">Long</option>
        </select>
      </div>

      {/* Min Investment Filter */}
      <div className="filter-group">
        <label>Max Budget (PKR):</label>
        <input 
          type="number" 
          placeholder="Enter amount"
          value={filters.maxBudget}
          onChange={(e) => onFilterChange('maxBudget', Number(e.target.value))}
        />
      </div>
    </div>
  );
}

export default FilterPanel;
