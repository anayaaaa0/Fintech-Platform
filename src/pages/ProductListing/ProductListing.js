import React, { useState, useEffect } from 'react';
import ProductCard from '../../components/ProductCard/ProductCard';
import FilterPanel from '../../components/FilterPanel/FilterPanel';
import SearchBar from '../../components/SearchBar/SearchBar';
import { transformProduct } from '../../utils/dataTransform';
import './ProductListing.css';

function ProductListing() {
  const [products, setProducts] = useState([]);
  const [searchedProducts, setSearchedProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    riskLevel: [],
    category: 'all',
    minReturn: 0,
    maxReturn: 100,
    liquidity: 'all',
    timeHorizon: 'all',
    maxBudget: 1000000
  });

  // Bonus Part 2: Sorting
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    // Fetch all products
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        const transformed = data.map(transformProduct);
        setProducts(transformed);
        setSearchedProducts(transformed);
        setFilteredProducts(transformed);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error:', error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    // Apply all filters together (AND logic) on searched products
    let filtered = searchedProducts.filter(product => {
      // Risk filter
      const passRisk = filters.riskLevel.length === 0 || 
                       filters.riskLevel.includes(product.riskLevel);
      
      // Category filter
      const passCategory = filters.category === 'all' || 
                          product.category === filters.category;
      
      // Return range filter
      const passReturn = product.expectedReturn >= filters.minReturn && 
                        product.expectedReturn <= filters.maxReturn;
      
      // Liquidity filter
      const passLiquidity = filters.liquidity === 'all' || 
                           product.liquidity === filters.liquidity;
      
      // Time horizon filter
      const passHorizon = filters.timeHorizon === 'all' || 
                         product.timeHorizon === filters.timeHorizon;
      
      // Budget filter
      const passBudget = product.minInvestment <= filters.maxBudget;

      return passRisk && passCategory && passReturn && 
             passLiquidity && passHorizon && passBudget;
    });

    // Bonus Part 2: Apply sorting
    if (sortBy === 'return-high') {
      filtered.sort((a, b) => b.expectedReturn - a.expectedReturn);
    } else if (sortBy === 'return-low') {
      filtered.sort((a, b) => a.expectedReturn - b.expectedReturn);
    } else if (sortBy === 'investment-low') {
      filtered.sort((a, b) => a.minInvestment - b.minInvestment);
    } else if (sortBy === 'investment-high') {
      filtered.sort((a, b) => b.minInvestment - a.minInvestment);
    }

    setFilteredProducts(filtered);
  }, [filters, searchedProducts, sortBy]);

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  const handleSearchResults = (results) => {
    setSearchedProducts(results);
  };

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div className="product-listing-page">
      <div className="container">
        <h1>All Financial Products</h1>
        
        {/* Bonus Part 5: Search Bar */}
        <SearchBar products={products} onSearchResults={handleSearchResults} />
        
        <FilterPanel 
          filters={filters}
          onFilterChange={handleFilterChange}
          productCount={filteredProducts.length}
        />

        {/* Bonus Part 2: Sorting Options */}
        <div className="sort-section">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="default">Default</option>
            <option value="return-high">Highest Return</option>
            <option value="return-low">Lowest Return</option>
            <option value="investment-low">Lowest Investment</option>
            <option value="investment-high">Highest Investment</option>
          </select>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="no-products">
            <p>No products match your filters. Try adjusting your criteria.</p>
          </div>
        ) : (
          <div className="grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductListing;
