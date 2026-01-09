import React, { useState } from 'react';

/**
 * Customer Form Component
 * Collects customer information for Pay Later bills
 * @param {function} onSubmit - Callback with customer data
 * @param {function} onCancel - Callback to cancel
 */
const CustomerForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    contactNumber: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.customerName.trim() && formData.contactNumber.trim()) {
      onSubmit(formData);
      setFormData({ customerName: '', contactNumber: '' });
    }
  };

  return (
    <div className="card p-6 bg-gradient-to-br from-yellow-50 to-amber-50 border-2 border-yellow-200">
      <div className="flex items-center mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-medical-warning to-amber-500 rounded-lg flex items-center justify-center mr-4 shadow-md">
          <span className="text-2xl">👤</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">Customer Information</h3>
          <p className="text-sm text-gray-600">Enter details for credit payment</p>
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Customer Name *
          </label>
          <input
            type="text"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            required
            className="input-field"
            placeholder="Enter customer name"
          />
        </div>
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Contact Number *
          </label>
          <input
            type="tel"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
            required
            className="input-field"
            placeholder="Enter contact number"
          />
        </div>
        <div className="flex space-x-3">
          <button
            type="submit"
            className="flex-1 btn-primary"
          >
            ✓ Confirm
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 btn-outline"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CustomerForm;
