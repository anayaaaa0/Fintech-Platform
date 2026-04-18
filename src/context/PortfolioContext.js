import React, { createContext, useState, useContext } from 'react';

const PortfolioContext = createContext();

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState({
    items: [],
    totalInvested: 0,
    weightedReturn: 0,
    riskDistribution: { low: 0, medium: 0, high: 0 }
  });

  // Add product to portfolio
  const addToPortfolio = (product) => {
    const newItems = [...portfolio.items, { ...product, amount: product.minInvestment }];
    updatePortfolio(newItems);
  };

  // Remove from portfolio
  const removeFromPortfolio = (id) => {
    const newItems = portfolio.items.filter(item => item.id !== id);
    updatePortfolio(newItems);
  };

  // Update amount
  const updateAllocation = (id, amount) => {
    const newItems = portfolio.items.map(item =>
      item.id === id ? { ...item, amount } : item
    );
    updatePortfolio(newItems);
  };

  // Calculate stats
  const updatePortfolio = (items) => {
    if (items.length === 0) {
      setPortfolio({
        items: [],
        totalInvested: 0,
        weightedReturn: 0,
        riskDistribution: { low: 0, medium: 0, high: 0 }
      });
      return;
    }

    const total = items.reduce((sum, item) => sum + item.amount, 0);
    const weighted = items.reduce((sum, item) => 
      sum + (item.amount / total) * item.expectedReturn, 0
    );

    const risk = { low: 0, medium: 0, high: 0 };
    items.forEach(item => {
      risk[item.riskLevel] += item.amount;
    });

    setPortfolio({
      items,
      totalInvested: total,
      weightedReturn: weighted,
      riskDistribution: {
        low: (risk.low / total) * 100,
        medium: (risk.medium / total) * 100,
        high: (risk.high / total) * 100
      }
    });
  };

  return (
    <PortfolioContext.Provider value={{
      portfolio,
      addToPortfolio,
      removeFromPortfolio,
      updateAllocation
    }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  return useContext(PortfolioContext);
}
