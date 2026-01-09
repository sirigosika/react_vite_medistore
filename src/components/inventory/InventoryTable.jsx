import React from 'react';

/**
 * Inventory Table Component
 * Displays products in a table format with Actions column
 */
const InventoryTable = ({ products, showLowStockOnly = false, onEdit, onDelete }) => {
  const displayProducts = showLowStockOnly
    ? products.filter(p => p.quantityAvailable < 10)
    : products;

  if (displayProducts.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-4xl">📦</span>
        </div>
        <p className="text-gray-500 text-lg font-medium">
          {showLowStockOnly ? 'No low stock products found.' : 'No products available.'}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead className="sticky top-0 z-10">
          <tr className="bg-gradient-to-r from-[#16a34a] to-[#22c55e] border-b-2 border-green-600">
            <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
              Product ID
            </th>
            <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
              Product Name
            </th>
            <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
              QR Code
            </th>
            <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
              Quantity
            </th>
            <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
              Price (₹)
            </th>
            <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
              Expiry Date
            </th>
            <th className="px-6 py-4 text-right text-xs font-bold text-white uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-100">
          {displayProducts.map((product) => {
            const isLowStock = product.quantityAvailable < 10;
            return (
              <tr
                key={product.productId}
                className={`transition-colors duration-150 ${
                  isLowStock 
                    ? 'bg-gradient-to-r from-red-50 to-orange-50 hover:from-red-100 hover:to-orange-100 border-l-4 border-red-500' 
                    : 'hover:bg-gray-50'
                }`}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-semibold text-gray-900">{product.productId}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-gray-900">{product.productName}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-600 font-mono bg-gray-100 px-2 py-1 rounded">
                    {product.QRCodeValue}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                      isLowStock 
                        ? 'bg-red-100 text-red-800 border-2 border-red-300' 
                        : 'bg-green-100 text-green-800 border-2 border-green-300'
                    }`}
                  >
                    {product.quantityAvailable} units
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-semibold text-gray-900">
                    ₹{product.price.toFixed(2)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-600">
                    {new Date(product.expiryDate).toLocaleDateString()}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={() => onEdit(product)}
                    className="text-indigo-600 hover:text-indigo-900 mr-4 font-bold"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(product)}
                    className="text-red-600 hover:text-red-900 font-bold"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryTable;
