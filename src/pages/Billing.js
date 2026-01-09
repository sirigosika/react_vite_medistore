import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { useBilling } from '../context/BillingContext';
import { useCustomer } from '../context/CustomerContext';
import QRScannerInput from '../components/QRScannerInput';
import BillItem from '../components/BillItem';
import CustomerForm from '../components/CustomerForm';
import Alert from '../components/Alert';

/**
 * Billing Page
 * Handles QR scanning, bill creation, and payment processing
 */
const Billing = () => {
  const { products, findProductByQR, updateProductQuantity } = useInventory();
  const {
    currentBill,
    addToBill,
    removeFromBill,
    updateBillItemQuantity,
    getGrandTotal,
    clearBill,
    saveBill
  } = useBilling();
  const { addPendingBill } = useCustomer();

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [alert, setAlert] = useState(null);

  // Handle product found via QR scan
  const handleProductFound = (product) => {
    setSelectedProduct(product);
    setQuantity(1);
    setAlert({ message: `Product found: ${product.productName}`, type: 'success' });
  };

  // Handle product not found
  const handleProductNotFound = (qrValue) => {
    setAlert({ message: `Product with QR code "${qrValue}" not found!`, type: 'error' });
    setSelectedProduct(null);
  };

  // Add product to bill
  const handleAddToBill = () => {
    if (!selectedProduct) {
      setAlert({ message: 'Please scan a product first!', type: 'warning' });
      return;
    }

    if (quantity <= 0) {
      setAlert({ message: 'Quantity must be greater than 0!', type: 'warning' });
      return;
    }

    if (quantity > selectedProduct.quantityAvailable) {
      setAlert({
        message: `Only ${selectedProduct.quantityAvailable} units available!`,
        type: 'error'
      });
      return;
    }

    // Add to bill
    addToBill(selectedProduct, quantity);

    // Update inventory (reduce stock)
    updateProductQuantity(selectedProduct.productId, quantity);

    setAlert({
      message: `${quantity} × ${selectedProduct.productName} added to bill`,
      type: 'success'
    });

    // Reset
    setSelectedProduct(null);
    setQuantity(1);
  };

  // Handle payment
  const handlePayNow = () => {
    if (currentBill.length === 0) {
      setAlert({ message: 'Bill is empty!', type: 'warning' });
      return;
    }

    const bill = saveBill('payNow');
    // Inventory is already updated when items were added to bill
    setAlert({
      message: `Bill ${bill.billId} generated successfully!`,
      type: 'success'
    });
  };

  const handlePayLater = () => {
    if (currentBill.length === 0) {
      setAlert({ message: 'Bill is empty!', type: 'warning' });
      return;
    }
    setShowCustomerForm(true);
  };

  const handleCustomerSubmit = (customerInfo) => {
    const bill = saveBill('payLater', customerInfo);
    addPendingBill(bill);
    setShowCustomerForm(false);
    setAlert({
      message: `Bill ${bill.billId} saved as credit for ${customerInfo.customerName}`,
      type: 'success'
    });
  };

  const handlePrintBill = () => {
    if (currentBill.length === 0) {
      setAlert({ message: 'Bill is empty!', type: 'warning' });
      return;
    }
    window.print();
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Billing</h1>
        <p className="text-gray-600">Scan products and generate bills</p>
      </div>

      {/* Alert */}
      {alert && (
        <Alert
          message={alert.message}
          type={alert.type}
          onClose={() => setAlert(null)}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: QR Scanner & Product Selection */}
        <div className="space-y-6">
          <div className="card p-6">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-medical-primary to-medical-primary-light rounded-lg flex items-center justify-center mr-4 shadow-md">
                <span className="text-2xl">📱</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Scan Product</h2>
                <p className="text-sm text-gray-600">Enter QR code to add items</p>
              </div>
            </div>
            <QRScannerInput
              onProductFound={handleProductFound}
              onProductNotFound={handleProductNotFound}
            />

            {selectedProduct && (
              <div className="mt-6 card p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200">
                <div className="flex items-start mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-medical-primary to-medical-primary-light rounded-xl flex items-center justify-center mr-4 shadow-md">
                    <span className="text-3xl">📦</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {selectedProduct.productName}
                    </h3>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-700">
                        <span className="font-medium w-24">Product ID:</span>
                        <span className="font-mono bg-white px-2 py-1 rounded">{selectedProduct.productId}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-700">
                        <span className="font-medium w-24">Price:</span>
                        <span className="font-bold text-medical-primary">₹{selectedProduct.price.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-700">
                        <span className="font-medium w-24">Available:</span>
                        <span className={`badge ${selectedProduct.quantityAvailable < 10 ? 'badge-danger' : 'badge-success'}`}>
                          {selectedProduct.quantityAvailable} units
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-blue-200 flex items-center space-x-4">
                  <label className="text-sm font-semibold text-gray-700">
                    Quantity:
                  </label>
                  <input
                    type="number"
                    min="1"
                    max={selectedProduct.quantityAvailable}
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="w-24 px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-primary focus:border-medical-primary font-semibold text-center"
                  />
                  <button
                    onClick={handleAddToBill}
                    className="flex-1 btn-primary"
                  >
                    ➕ Add to Bill
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Current Bill */}
        <div className="card p-6">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-medical-secondary to-medical-secondary-light rounded-lg flex items-center justify-center mr-4 shadow-md">
                <span className="text-2xl">🧾</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Current Bill</h2>
                <p className="text-sm text-gray-600">{currentBill.length} item{currentBill.length !== 1 ? 's' : ''}</p>
              </div>
            </div>
            {currentBill.length > 0 && (
              <button
                onClick={() => {
                  // Restore all quantities to inventory before clearing
                  currentBill.forEach(item => {
                    updateProductQuantity(item.productId, item.quantity);
                  });
                  clearBill();
                }}
                className="px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 font-semibold rounded-lg transition-colors duration-200 text-sm"
              >
                🗑️ Clear Bill
              </button>
            )}
          </div>

          {currentBill.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-5xl">🧾</span>
              </div>
              <p className="text-lg font-semibold text-gray-700 mb-2">No items in bill</p>
              <p className="text-sm text-gray-500">Scan products to add them to the bill</p>
            </div>
          ) : (
            <>
              <div className="border-2 border-gray-200 rounded-xl mb-6 max-h-96 overflow-y-auto bg-gray-50">
                {currentBill.map((item) => (
                  <BillItem
                    key={item.productId}
                    item={item}
                    onRemove={(productId) => {
                      // Restore quantity to inventory before removing
                      const billItem = currentBill.find(i => i.productId === productId);
                      if (billItem) {
                        updateProductQuantity(productId, billItem.quantity);
                      }
                      removeFromBill(productId);
                    }}
                    onQuantityChange={(productId, newQuantity) => {
                      // Find original product from inventory to check availability
                      const billItem = currentBill.find(i => i.productId === productId);
                      if (!billItem) return;
                      
                      // Find product in inventory by productId
                      const product = products.find(p => p.productId === productId);
                      
                      if (!product) {
                        setAlert({ message: 'Product not found!', type: 'error' });
                        return;
                      }
                      
                      // Available quantity = current inventory + quantity already in bill
                      const availableQuantity = product.quantityAvailable + billItem.quantity;
                      
                      if (newQuantity <= availableQuantity && newQuantity > 0) {
                        // Calculate quantity difference
                        const oldQuantity = billItem.quantity;
                        const quantityDiff = newQuantity - oldQuantity;
                        
                        // Update bill item
                        updateBillItemQuantity(productId, newQuantity);
                        
                        // Update inventory (reduce if increased, restore if decreased)
                        if (quantityDiff !== 0) {
                          updateProductQuantity(productId, -quantityDiff);
                        }
                      } else {
                        setAlert({
                          message: `Only ${availableQuantity} units available!`,
                          type: 'error'
                        });
                      }
                    }}
                  />
                ))}
              </div>

              <div className="border-t-2 border-gray-200 pt-6">
                <div className="bg-gradient-to-r from-medical-primary/10 to-medical-primary-light/10 rounded-xl p-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-800">
                      Grand Total:
                    </span>
                    <span className="text-3xl font-bold bg-gradient-to-r from-medical-primary to-medical-primary-light bg-clip-text text-transparent">
                      ₹{getGrandTotal().toFixed(2)}
                    </span>
                  </div>
                </div>

                {!showCustomerForm ? (
                  <div className="space-y-3">
                    <button
                      onClick={handlePayNow}
                      className="w-full btn-secondary"
                    >
                      💳 Pay Now
                    </button>
                    <button
                      onClick={handlePayLater}
                      className="w-full btn-warning"
                    >
                      📝 Pay Later (Credit)
                    </button>
                    <button
                      onClick={handlePrintBill}
                      className="w-full btn-outline"
                    >
                      🖨️ Print Bill
                    </button>
                  </div>
                ) : (
                  <CustomerForm
                    onSubmit={handleCustomerSubmit}
                    onCancel={() => setShowCustomerForm(false)}
                  />
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Billing;
