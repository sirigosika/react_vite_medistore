import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';

/**
 * QR Scanner Input Component
 * Simulates QR code scanning by accepting text input
 * @param {function} onProductFound - Callback when product is found
 * @param {function} onProductNotFound - Callback when product is not found
 */
const QRScannerInput = ({ onProductFound, onProductNotFound }) => {
  const [qrValue, setQrValue] = useState('');
  const { findProductByQR } = useInventory();

  const handleQRChange = (e) => {
    const value = e.target.value;
    setQrValue(value);

    // Auto-search when QR code is entered (simulating scanner behavior)
    if (value.trim()) {
      const product = findProductByQR(value.trim());
      if (product) {
        onProductFound(product);
        setQrValue(''); // Clear input after successful scan
      } else {
        // Only show error if user has finished typing (e.g., after Enter or blur)
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      const product = findProductByQR(qrValue.trim());
      if (product) {
        onProductFound(product);
        setQrValue('');
      } else if (qrValue.trim()) {
        onProductNotFound(qrValue.trim());
      }
    }
  };

  const handleBlur = () => {
    if (qrValue.trim()) {
      const product = findProductByQR(qrValue.trim());
      if (!product) {
        onProductNotFound(qrValue.trim());
      }
    }
  };

  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-3">
        📱 Scan QR Code or Enter QR Value
      </label>
      <div className="relative">
        <input
          type="text"
          value={qrValue}
          onChange={handleQRChange}
          onKeyPress={handleKeyPress}
          onBlur={handleBlur}
          placeholder="Enter QR code value (e.g., QR001, QR002)..."
          className="input-field text-lg font-mono"
          autoFocus
        />
        {qrValue && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <span className="text-2xl">🔍</span>
          </div>
        )}
      </div>
      <p className="mt-2 text-xs text-gray-500 flex items-center">
        <span className="mr-2">💡</span>
        Press Enter or click outside to search
      </p>
    </div>
  );
};

export default QRScannerInput;
