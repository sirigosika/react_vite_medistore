import React, { useState } from 'react';
import { useInventory } from '../../context/InventoryContext';

const AddProductForm = ({ onSuccess, onCancel }) => {
  const { addProduct, products } = useInventory();
  const [formData, setFormData] = useState({
    productName: '',
    QRCodeValue: '',
    quantityAvailable: '',
    price: '',
    expiryDate: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSimulateScan = () => {
    const randomQR = `QR${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
    setFormData(prev => ({ ...prev, QRCodeValue: randomQR }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.productName || !formData.quantityAvailable || !formData.price || !formData.expiryDate) {
      setError('Name, Quantity, Price, and Expiry Date are required');
      return;
    }

    if (parseInt(formData.quantityAvailable) < 0) {
      setError('Quantity cannot be negative');
      return;
    }

    if (parseFloat(formData.price) < 0) {
      setError('Price cannot be negative');
      return;
    }

    // Auto-generate QR if empty
    let finalQR = formData.QRCodeValue;
    if (!finalQR) {
      finalQR = `GEN${Date.now()}`;
    }

    // Check for duplicate QR
    if (products.some(p => p.QRCodeValue === finalQR)) {
      setError('Product with this QR Code already exists');
      return;
    }

    const newProduct = {
      productId: `P${Date.now()}`, // Simple ID generation
      productName: formData.productName,
      QRCodeValue: finalQR,
      quantityAvailable: parseInt(formData.quantityAvailable),
      price: parseFloat(formData.price),
      expiryDate: formData.expiryDate
    };

    addProduct(newProduct);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
          {error}
        </div>
      )}
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Product Name <span className="text-red-500">*</span></label>
        <input
          type="text"
          name="productName"
          value={formData.productName}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
          placeholder="e.g. Paracetamol"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">QR Code</label>
        <div className="flex gap-2">
          <input
            type="text"
            name="QRCodeValue"
            value={formData.QRCodeValue}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            placeholder="Scan or type QR code (Optional)"
          />
          <button
            type="button"
            onClick={handleSimulateScan}
            className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 text-sm font-medium whitespace-nowrap"
          >
            📱 Scan
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-1">If left empty, a unique code will be generated automatically.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
          <input
            type="number"
            name="quantityAvailable"
            value={formData.quantityAvailable}
            onChange={handleChange}
            min="0"
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            min="0"
            step="0.01"
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
        <input
          type="date"
          name="expiryDate"
          value={formData.expiryDate}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
        />
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-md"
        >
          Add Product
        </button>
      </div>
    </form>
  );
};

export default AddProductForm;
