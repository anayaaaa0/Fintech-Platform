// Bonus Part 5: Search Functionality
import React, { useState, useEffect } from 'react';
import './SearchBar.css';

function SearchBar({ products, onSearchResults }) {
  const [searchTerm, setSearchTerm] = useState('');
  
  useEffect(() => {
    // Debouncing - wait 300ms after user stops typing
    const timer = setTimeout(() => {
      if (searchTerm.trim() === '') {
        onSearchResults(products);
      } else {
        const filtered = products.filter(product =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
        onSearchResults(filtered);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, products, onSearchResults]);

  return (
    <div className="search-bar">
      <input 
        type="text"
        placeholder="Search products by name or category..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {searchTerm && (
        <button 
          className="clear-search"
          onClick={() => setSearchTerm('')}
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
