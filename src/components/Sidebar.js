import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Left Sidebar Component
 * Fixed vertical sidebar with medical green theme
 */
const Sidebar = () => {
  const location = useLocation();
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/inventory', label: 'Inventory', icon: '📦' },
    { path: '/billing', label: 'Billing', icon: '🧾' },
    { path: '/daily-sales', label: 'Daily Sales', icon: '📈' },
    { path: '/pending-payments', label: 'Pending Payments', icon: '💰' },
    { path: '/contact', label: 'Contact Us', icon: '📞' },
    { path: '/help', label: 'Help', icon: '❓' }
  ];

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-16 bottom-0 bg-[#15803d] transition-all duration-300 z-40 ${
          isDesktopCollapsed ? 'w-16' : 'w-64'
        } hidden lg:block`}
      >
        <div className="flex flex-col h-full">
          {/* Toggle Button */}
          <div className="flex justify-end p-2">
            <button
              onClick={() => setIsDesktopCollapsed(!isDesktopCollapsed)}
              className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/20 rounded transition-colors"
              aria-label="Toggle sidebar"
            >
              <span className="text-lg">{isDesktopCollapsed ? '→' : '←'}</span>
            </button>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 px-2 py-4 space-y-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-[#15803d] shadow-md'
                      : 'text-white hover:bg-white/10'
                  }`}
                  title={isDesktopCollapsed ? item.label : ''}
                >
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  {!isDesktopCollapsed && (
                    <span className={`ml-3 font-medium ${isActive ? 'font-semibold' : ''}`}>
                      {item.label}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      <div className="lg:hidden">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="fixed bottom-4 right-4 w-14 h-14 bg-[#16a34a] text-white rounded-full shadow-lg flex items-center justify-center z-40 hover:bg-[#15803d] transition-colors"
          aria-label="Toggle menu"
        >
          <span className="text-2xl">{isMobileOpen ? '✕' : '☰'}</span>
        </button>

        {/* Mobile Sidebar */}
        {isMobileOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/50 z-30"
              onClick={() => setIsMobileOpen(false)}
            />
            <aside className="fixed left-0 top-16 bottom-0 w-64 bg-[#15803d] z-40 shadow-2xl">
              <nav className="flex flex-col h-full px-4 py-6 space-y-2">
                {menuItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMobileOpen(false)}
                      className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                        isActive
                          ? 'bg-white text-[#15803d] shadow-md'
                          : 'text-white hover:bg-white/10'
                      }`}
                    >
                      <span className="text-xl">{item.icon}</span>
                      <span className={`ml-3 font-medium ${isActive ? 'font-semibold' : ''}`}>
                        {item.label}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </aside>
          </>
        )}
      </div>
    </>
  );
};

export default Sidebar;
