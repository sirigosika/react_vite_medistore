import React from 'react';
import SearchBar from './SearchBar';

/**
 * Top Navigation Bar Component
 * Fixed top navbar with medical green theme
 */
const Navbar = ({ onSearch }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-[#16a34a] shadow-lg z-50">
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        {/* Left: Logo + Name */}
        <div className="flex items-center space-x-3 flex-shrink-0">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-md">
            <span className="text-2xl">🏥</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">MediStock</h1>
            <p className="text-xs text-green-100">Medical Store</p>
          </div>
        </div>

        {/* Center: Global Search Bar */}
        <div className="flex-1 max-w-2xl mx-4 lg:mx-8 hidden md:block">
          <SearchBar onSearch={onSearch} placeholder="Search products by name or QR code..." />
        </div>

        {/* Right: User Icon + Store Name */}
        <div className="flex items-center space-x-4 flex-shrink-0">
          <div className="hidden lg:block text-right">
            <p className="text-sm font-semibold text-white">Store Admin</p>
            <p className="text-xs text-green-100">Main Branch</p>
          </div>
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center border-2 border-white/30 hover:bg-white/30 transition-colors cursor-pointer">
            <span className="text-xl">👤</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
