import React, { createContext, useContext, useState, useEffect } from 'react';

const CustomerContext = createContext();

export const CustomerProvider = ({ children }) => {
  const [pendingBills, setPendingBills] = useState(() => {
    const saved = localStorage.getItem('pendingBills');
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('pendingBills', JSON.stringify(pendingBills));
  }, [pendingBills]);

  // Add pending bill
  const addPendingBill = (bill) => {
    if (bill.paymentType === 'payLater') {
      setPendingBills(prevBills => [...prevBills, bill]);
    }
  };

  // Mark bill as paid
  const markBillAsPaid = (billId) => {
    setPendingBills(prevBills =>
      prevBills.map(bill =>
        bill.billId === billId
          ? { ...bill, status: 'paid', paidDate: new Date().toISOString() }
          : bill
      )
    );
  };

  // Get total pending amount
  const getTotalPendingAmount = () => {
    return pendingBills
      .filter(bill => bill.status === 'pending')
      .reduce((sum, bill) => sum + bill.total, 0);
  };

  // Get pending bills count
  const getPendingBillsCount = () => {
    return pendingBills.filter(bill => bill.status === 'pending').length;
  };

  // Send reminder (simulated)
  const sendReminder = (billId) => {
    setPendingBills(prevBills =>
      prevBills.map(bill =>
        bill.billId === billId
          ? {
              ...bill,
              lastReminderSent: new Date().toISOString(),
              reminderCount: (bill.reminderCount || 0) + 1
            }
          : bill
      )
    );
    return true; // Simulate success
  };

  const value = {
    pendingBills,
    addPendingBill,
    markBillAsPaid,
    getTotalPendingAmount,
    getPendingBillsCount,
    sendReminder
  };

  return (
    <CustomerContext.Provider value={value}>
      {children}
    </CustomerContext.Provider>
  );
};

export const useCustomer = () => {
  const context = useContext(CustomerContext);
  if (!context) {
    throw new Error('useCustomer must be used within CustomerProvider');
  }
  return context;
};
