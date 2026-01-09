import React from 'react';

/**
 * Bill Item Component
 * Displays a single item in the current bill
 * @param {object} item - Bill item object
 * @param {function} onRemove - Callback to remove item
 * @param {function} onQuantityChange - Callback when quantity changes
 */
const BillItem = ({ item, onRemove, onQuantityChange }) => {
  const handleQuantityChange = (e) => {
    const newQuantity = parseInt(e.target.value) || 0;
    onQuantityChange(item.productId, newQuantity);
  };

  return (
    <div className="flex items-center justify-between p-5 bg-white m-2 rounded-xl border-2 border-gray-100 hover:border-medical-primary/30 hover:shadow-md transition-all duration-200">
      <div className="flex-1">
        <h4 className="font-bold text-gray-900 text-lg mb-1">{item.productName}</h4>
        <p className="text-xs text-gray-500 font-mono bg-gray-100 px-2 py-1 rounded inline-block">
          {item.productId}
        </p>
      </div>
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-3">
          <label className="text-sm font-semibold text-gray-700">Qty:</label>
          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={handleQuantityChange}
            className="w-20 px-3 py-2 border-2 border-gray-300 rounded-lg text-center font-semibold focus:ring-2 focus:ring-medical-primary focus:border-medical-primary"
          />
        </div>
        <div className="text-right min-w-[120px]">
          <p className="text-xs text-gray-500 mb-1">
            ₹{item.price.toFixed(2)} × {item.quantity}
          </p>
          <p className="text-lg font-bold text-medical-primary">
            ₹{item.total.toFixed(2)}
          </p>
        </div>
        <button
          onClick={() => onRemove(item.productId)}
          className="ml-2 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 font-semibold rounded-lg transition-colors duration-200"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default BillItem;
