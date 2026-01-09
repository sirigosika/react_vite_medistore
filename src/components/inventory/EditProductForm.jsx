import React, { useState, useEffect } from 'react';
import { useInventory } from '../../context/InventoryContext';

const EditProductForm = ({ product, onSuccess, onCancel }) => {
  const { updateProduct } = useInventory();
  const [formData, setFormData] = useState({
    quantityAvailable: '',
    price: '',
    expiryDate: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (product) {
      setFormData({
        quantityAvailable: product.quantityAvailable,
        price: product.price,
        expiryDate: product.expiryDate
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (formData.quantityAvailable === '' || formData.price === '' || !formData.expiryDate) {
      setError('All fields are required');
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

    updateProduct(product.productId, {
      quantityAvailable: parseInt(formData.quantityAvailable),
      price: parseFloat(formData.price),
      expiryDate: formData.expiryDate
    });
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="bg-gray-50 p-3 rounded-lg mb-4">
        <p className="text-sm text-gray-500">Product</p>
        <p className="font-semibold text-gray-900">{product.productName}</p>
        <p className="text-xs text-gray-400 mt-1">QR: {product.QRCodeValue}</p>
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
          Save Changes
        </button>
      </div>
    </form>
  );
};

export default EditProductForm;
