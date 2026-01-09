import React, { createContext, useContext, useState, useEffect } from 'react';

const BillingContext = createContext();

export const BillingProvider = ({ children }) => {
  const [currentBill, setCurrentBill] = useState(() => {
    const saved = localStorage.getItem('currentBill');
    return saved ? JSON.parse(saved) : [];
  });

  const [bills, setBills] = useState(() => {
    const saved = localStorage.getItem('bills');
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('currentBill', JSON.stringify(currentBill));
  }, [currentBill]);

  useEffect(() => {
    localStorage.setItem('bills', JSON.stringify(bills));
  }, [bills]);

  // Add item to current bill
  const addToBill = (product, quantity) => {
    const existingItem = currentBill.find(item => item.productId === product.productId);
    
    if (existingItem) {
      // Update quantity if product already exists
      setCurrentBill(prevBill =>
        prevBill.map(item =>
          item.productId === product.productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      // Add new item
      setCurrentBill(prevBill => [
        ...prevBill,
        {
          productId: product.productId,
          productName: product.productName,
          price: product.price,
          quantity: quantity,
          total: product.price * quantity
        }
      ]);
    }
  };

  // Remove item from current bill
  const removeFromBill = (productId) => {
    setCurrentBill(prevBill => prevBill.filter(item => item.productId !== productId));
  };

  // Update item quantity in bill
  const updateBillItemQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromBill(productId);
      return;
    }
    
    setCurrentBill(prevBill =>
      prevBill.map(item =>
        item.productId === productId
          ? { ...item, quantity: newQuantity, total: item.price * newQuantity }
          : item
      )
    );
  };

  // Calculate grand total
  const getGrandTotal = () => {
    return currentBill.reduce((sum, item) => sum + item.total, 0);
  };

  // Generate bill ID
  const generateBillId = () => {
    return `BILL-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  };

  // Clear current bill
  const clearBill = () => {
    setCurrentBill([]);
  };

  // Save bill (for Pay Now)
  const saveBill = (paymentType, customerInfo = null) => {
    const bill = {
      billId: generateBillId(),
      date: new Date().toISOString(),
      items: [...currentBill],
      total: getGrandTotal(),
      paymentType,
      customerInfo,
      status: paymentType === 'payNow' ? 'paid' : 'pending'
    };

    setBills(prevBills => [...prevBills, bill]);
    clearBill();
    return bill;
  };

  const value = {
    currentBill,
    bills,
    addToBill,
    removeFromBill,
    updateBillItemQuantity,
    getGrandTotal,
    clearBill,
    saveBill
  };

  return (
    <BillingContext.Provider value={value}>
      {children}
    </BillingContext.Provider>
  );
};

export const useBilling = () => {
  const context = useContext(BillingContext);
  if (!context) {
    throw new Error('useBilling must be used within BillingProvider');
  }
  return context;
};
