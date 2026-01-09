import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { InventoryProvider } from './context/InventoryContext';
import { BillingProvider } from './context/BillingContext';
import { CustomerProvider } from './context/CustomerContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Billing from './pages/Billing';
import PendingPayments from './pages/PendingPayments';
import DailySales from './pages/DailySales';
import ContactUs from './pages/ContactUs';
import Help from './pages/Help';

/**
 * Main App Component
 * Sets up routing and context providers
 */
function App() {
  return (
    <Router>
      <InventoryProvider>
        <BillingProvider>
          <CustomerProvider>
            <Layout>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/billing" element={<Billing />} />
                <Route path="/daily-sales" element={<DailySales />} />
                <Route path="/pending-payments" element={<PendingPayments />} />
                <Route path="/contact" element={<ContactUs />} />
                <Route path="/help" element={<Help />} />
              </Routes>
            </Layout>
          </CustomerProvider>
        </BillingProvider>
      </InventoryProvider>
    </Router>
  );
}

export default App;
