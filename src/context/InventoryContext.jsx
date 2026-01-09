import React, { createContext, useContext, useState, useEffect } from 'react';

const InventoryContext = createContext();

// Mock initial data
const initialProducts = [
  {
    productId: 'P001',
    productName: 'Paracetamol 500mg',
    QRCodeValue: 'QR001',
    quantityAvailable: 50,
    price: 25.00,
    expiryDate: '2025-12-31'
  },
  {
    productId: 'P002',
    productName: 'Aspirin 100mg',
    QRCodeValue: 'QR002',
    quantityAvailable: 5,
    price: 15.00,
    expiryDate: '2025-06-30'
  },
  {
    productId: 'P003',
    productName: 'Antibiotic Capsules',
    QRCodeValue: 'QR003',
    quantityAvailable: 30,
    price: 120.00,
    expiryDate: '2025-09-15'
  },
  {
    productId: 'P004',
    productName: 'Cough Syrup 100ml',
    QRCodeValue: 'QR004',
    quantityAvailable: 8,
    price: 85.00,
    expiryDate: '2025-11-20'
  },
  {
    productId: 'P005',
    productName: 'Vitamin D3',
    QRCodeValue: 'QR005',
    quantityAvailable: 100,
    price: 200.00,
    expiryDate: '2026-01-10'
  }
];

export const InventoryProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    // Load from localStorage or use initial data
    const saved = localStorage.getItem('inventory');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  // Save to localStorage whenever products change
  useEffect(() => {
    localStorage.setItem('inventory', JSON.stringify(products));
  }, [products]);

  // Find product by QR code
  const findProductByQR = (qrCode) => {
    return products.find(p => p.QRCodeValue === qrCode);
  };

  // Update product quantity (reduce stock)
  const updateProductQuantity = (productId, quantityToReduce) => {
    setProducts(prevProducts =>
      prevProducts.map(product =>
        product.productId === productId
          ? { ...product, quantityAvailable: Math.max(0, product.quantityAvailable - quantityToReduce) }
          : product
      )
    );
  };

  // Add new product
  const addProduct = (product) => {
    setProducts(prevProducts => [...prevProducts, product]);
  };

  // Update existing product
  const updateProduct = (productId, updatedData) => {
    setProducts(prevProducts =>
      prevProducts.map(product =>
        product.productId === productId
          ? { ...product, ...updatedData }
          : product
      )
    );
  };

  // Delete product
  const deleteProduct = (productId) => {
    setProducts(prevProducts => prevProducts.filter(p => p.productId !== productId));
  };

  // Get low stock products (quantity < 10)
  const getLowStockProducts = () => {
    return products.filter(p => p.quantityAvailable < 10);
  };

  const value = {
    products,
    findProductByQR,
    updateProductQuantity,
    addProduct,
    updateProduct,
    deleteProduct,
    getLowStockProducts
  };

  return (
    <InventoryContext.Provider value={value}>
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within InventoryProvider');
  }
  return context;
};
