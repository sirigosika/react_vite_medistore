import React from 'react';
import { Link } from 'react-router-dom';
import { useInventory } from '../context/InventoryContext';
import { useCustomer } from '../context/CustomerContext';

/**
 * Dashboard Page
 * Shows summary statistics and quick access to other pages
 */
const Dashboard = () => {
  const { products, getLowStockProducts } = useInventory();
  const { getPendingBillsCount, getTotalPendingAmount } = useCustomer();

  const lowStockCount = getLowStockProducts().length;
  const totalProducts = products.length;
  const pendingCount = getPendingBillsCount();
  const pendingAmount = getTotalPendingAmount();

  const stats = [
    {
      title: 'Total Products',
      value: totalProducts,
      color: 'bg-blue-500',
      icon: '📦',
      link: '/inventory'
    },
    {
      title: 'Low Stock Items',
      value: lowStockCount,
      color: 'bg-red-500',
      icon: '⚠️',
      link: '/inventory'
    },
    {
      title: 'Pending Payments',
      value: pendingCount,
      color: 'bg-yellow-500',
      icon: '💰',
      link: '/pending-payments'
    },
    {
      title: 'Pending Amount',
      value: `₹${pendingAmount.toFixed(2)}`,
      color: 'bg-orange-500',
      icon: '💳',
      link: '/pending-payments'
    }
  ];

  const statColors = [
    'from-[#16a34a] to-[#22c55e]',
    'from-red-500 to-red-600',
    'from-yellow-500 to-yellow-600',
    'from-[#16a34a] to-[#22c55e]'
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Overview of your medical store operations</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Link
            key={index}
            to={stat.link}
            className="bg-white rounded-xl shadow-md border border-green-100 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-gray-500 text-sm font-medium mb-1">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 group-hover:scale-105 transition-transform duration-200">
                  {stat.value}
                </p>
              </div>
              <div className={`w-16 h-16 bg-gradient-to-br ${statColors[index]} rounded-xl flex items-center justify-center text-3xl shadow-lg transform group-hover:scale-110 transition-transform duration-200`}>
                {stat.icon}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-md border border-green-100 p-8 mb-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Quick Actions</h2>
          <p className="text-gray-600">Common tasks and shortcuts</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/billing"
            className="bg-gradient-to-r from-[#16a34a] to-[#22c55e] text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-center"
          >
            🧾 Create New Bill
          </Link>
          <Link
            to="/inventory"
            className="bg-gradient-to-r from-[#16a34a] to-[#22c55e] text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-center"
          >
            📦 View Inventory
          </Link>
          <Link
            to="/pending-payments"
            className="bg-gradient-to-r from-yellow-500 to-amber-500 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-center"
          >
            💰 Pending Payments
          </Link>
        </div>
      </div>

      {/* Low Stock Alert */}
      {lowStockCount > 0 && (
        <div className="bg-white rounded-xl shadow-md border-l-4 border-red-500 p-6 bg-gradient-to-r from-red-50 to-orange-50">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">⚠️</span>
              </div>
            </div>
            <div className="ml-4 flex-1">
              <h3 className="text-lg font-bold text-red-900 mb-1">
                Low Stock Alert
              </h3>
              <p className="text-red-800 mb-3">
                {lowStockCount} product{lowStockCount > 1 ? 's' : ''} {lowStockCount > 1 ? 'are' : 'is'} running low on stock. Please restock soon.
              </p>
              <Link
                to="/inventory"
                className="inline-flex items-center text-red-700 hover:text-red-900 font-semibold text-sm transition-colors"
              >
                View low stock items
                <span className="ml-2">→</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
