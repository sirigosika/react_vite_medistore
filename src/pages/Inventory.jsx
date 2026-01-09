import React, { useState, useMemo } from 'react';
import { useInventory } from '../context/InventoryContext';
import InventoryTable from '../components/inventory/InventoryTable';
import SearchBar from '../components/SearchBar';
import Modal from '../components/common/Modal';
import AddProductForm from '../components/inventory/AddProductForm';
import EditProductForm from '../components/inventory/EditProductForm';
import Toast from '../components/common/Toast';

/**
 * Inventory Page
 * Displays all products and low stock items with search functionality
 * Allows adding, editing, and deleting products
 */
const Inventory = () => {
  const { products, getLowStockProducts, deleteProduct } = useInventory();
  const [activeTab, setActiveTab] = useState('all'); // 'all' or 'lowStock'
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  // Toast state
  const [toast, setToast] = useState(null);

  const lowStockProducts = getLowStockProducts();

  // Filter products based on search term
  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) {
      return activeTab === 'all' ? products : lowStockProducts;
    }

    const searchLower = searchTerm.toLowerCase();
    const productsToFilter = activeTab === 'all' ? products : lowStockProducts;

    return productsToFilter.filter(
      (product) =>
        product.productName.toLowerCase().includes(searchLower) ||
        product.QRCodeValue.toLowerCase().includes(searchLower) ||
        product.productId.toLowerCase().includes(searchLower)
    );
  }, [products, lowStockProducts, searchTerm, activeTab]);

  const handleAddSuccess = () => {
    setIsAddModalOpen(false);
    setToast({ message: 'Product added successfully!', type: 'success' });
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setIsEditModalOpen(true);
  };

  const handleEditSuccess = () => {
    setIsEditModalOpen(false);
    setEditingProduct(null);
    setToast({ message: 'Product updated successfully!', type: 'success' });
  };

  const handleDeleteClick = (product) => {
    if (window.confirm(`Are you sure you want to delete ${product.productName}?`)) {
      deleteProduct(product.productId);
      setToast({ message: 'Product deleted successfully!', type: 'success' });
    }
  };

  return (
    <div>
      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Inventory Management</h1>
            <p className="text-gray-600">Manage and track your product inventory</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="w-full sm:w-64">
              <SearchBar
                onSearch={setSearchTerm}
                placeholder="Search products..."
              />
            </div>
             <div className="bg-white rounded-xl shadow-md px-6 py-4 border border-green-100 flex-1 sm:flex-none hidden md:block">
              <div className="text-center">
                <p className="text-sm text-gray-500 mb-1">Total Products</p>
                <p className="text-3xl font-bold text-[#16a34a]">{products.length}</p>
              </div>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-6 py-4 bg-[#16a34a] text-white rounded-xl shadow-md hover:bg-[#15803d] transition-colors font-bold text-lg flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>+</span> Add Product
            </button>
          </div>
        </div>
      </div>

      {/* Tabs and Search Results Info */}
      <div className="bg-white rounded-xl shadow-md p-4 mb-6 border border-green-100">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <nav className="flex space-x-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`flex-1 sm:flex-none py-3 px-6 rounded-lg font-semibold text-sm transition-all duration-200 ${
                activeTab === 'all'
                  ? 'bg-gradient-to-r from-[#16a34a] to-[#22c55e] text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100 bg-gray-50'
              }`}
            >
              All Products ({products.length})
            </button>
            <button
              onClick={() => setActiveTab('lowStock')}
              className={`flex-1 sm:flex-none py-3 px-6 rounded-lg font-semibold text-sm transition-all duration-200 ${
                activeTab === 'lowStock'
                  ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100 bg-gray-50'
              }`}
            >
              Low Stock ({lowStockProducts.length})
            </button>
          </nav>
          {searchTerm && (
            <div className="text-sm text-gray-600">
              <span className="font-semibold text-[#16a34a]">{filteredProducts.length}</span> product{filteredProducts.length !== 1 ? 's' : ''} found
            </div>
          )}
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-green-100">
        <InventoryTable 
          products={filteredProducts} 
          showLowStockOnly={activeTab === 'lowStock'} 
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
        />
      </div>

      {/* Info Box */}
      {activeTab === 'lowStock' && lowStockProducts.length === 0 && (
        <div className="card p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 mt-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-2xl">✅</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-green-900 mb-1">All Good!</h3>
              <p className="text-green-800">
                All products have sufficient stock. No immediate action needed.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Product"
      >
        <AddProductForm
          onSuccess={handleAddSuccess}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Edit Product Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Product"
      >
        {editingProduct && (
          <EditProductForm
            product={editingProduct}
            onSuccess={handleEditSuccess}
            onCancel={() => setIsEditModalOpen(false)}
          />
        )}
      </Modal>
    </div>
  );
};

export default Inventory;
