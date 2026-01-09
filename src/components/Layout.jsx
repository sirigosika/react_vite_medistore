import React, { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

/**
 * Layout Component
 * Provides navigation and consistent layout across pages
 * Uses new Navbar and Sidebar components with medical green theme
 */
const Layout = ({ children }) => {
  const [globalSearchTerm, setGlobalSearchTerm] = useState('');

  const handleGlobalSearch = (searchTerm) => {
    setGlobalSearchTerm(searchTerm);
    // Pass search term to pages via context or props if needed
  };

  return (
    <div className="min-h-screen bg-[#f0fdf4]">
      {/* Top Navigation Bar */}
      <Navbar onSearch={handleGlobalSearch} />

      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="pt-16 lg:pl-64 transition-all duration-300 min-h-screen">
        <div className="p-4 lg:p-6 xl:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
