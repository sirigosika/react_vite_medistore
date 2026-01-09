import React, { useState, useEffect } from 'react';

/**
 * Reusable Search Bar Component
 * Debounced search input with medical green theme
 * @param {function} onSearch - Callback function called with search term
 * @param {string} placeholder - Placeholder text
 */
const SearchBar = ({ onSearch, placeholder = 'Search...' }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onSearch) {
        onSearch(searchTerm);
      }
    }, 300); // 300ms debounce delay

    return () => clearTimeout(timer);
  }, [searchTerm, onSearch]);

  const handleClear = () => {
    setSearchTerm('');
    if (onSearch) {
      onSearch('');
    }
  };

  return (
    <div className="relative w-full">
      <div className="relative">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-2.5 bg-white rounded-lg border-2 border-white/30 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/50 text-gray-900 placeholder-gray-500 transition-all"
        />
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          <span className="text-lg">🔍</span>
        </div>
        {searchTerm && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Clear search"
          >
            <span className="text-lg">✕</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
