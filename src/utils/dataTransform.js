// Simple data transformation from API to financial products
export function transformProduct(item) {
  // Map categories
  const categoryMap = {
    'electronics': 'crypto',
    'jewelery': 'investment',
    "men's clothing": 'savings',
    "women's clothing": 'insurance'
  };

  const category = categoryMap[item.category] || 'savings';
  
  // Assign risk based on category
  const riskMap = {
    'savings': 'low',
    'investment': 'medium',
    'insurance': 'low',
    'crypto': 'high'
  };
  
  const risk = riskMap[category];
  
  // Assign returns based on risk
  const returns = {
    'low': 3 + Math.random() * 4,
    'medium': 7 + Math.random() * 5,
    'high': 15 + Math.random() * 12
  };

  return {
    id: item.id,
    name: item.title.substring(0, 50),
    category: category,
    description: item.description,
    minInvestment: Math.round(item.price * 1000),
    riskLevel: risk,
    expectedReturn: parseFloat(returns[risk].toFixed(2)),
    liquidity: category === 'savings' ? 'easy' : category === 'insurance' ? 'locked' : 'moderate',
    timeHorizon: risk === 'low' ? 'short' : risk === 'medium' ? 'medium' : 'long',
    image: item.image
  };
}

// Generate simple insight
export function getInsight(product) {
  let text = '';
  
  if (product.riskLevel === 'low') {
    text = 'Safe choice for conservative investors. ';
  } else if (product.riskLevel === 'high') {
    text = 'High returns but volatile. ';
  } else {
    text = 'Balanced risk and reward. ';
  }
  
  if (product.liquidity === 'locked') {
    text += 'Funds locked for better returns.';
  } else {
    text += 'Easy access to your money.';
  }
  
  return text;
}
