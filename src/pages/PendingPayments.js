import React, { useState } from 'react';
import { useCustomer } from '../context/CustomerContext';
import Alert from '../components/Alert';

/**
 * Pending Payments Page
 * Displays all pending credit bills and allows sending reminders
 */
const PendingPayments = () => {
  const { pendingBills, markBillAsPaid, sendReminder } = useCustomer();
  const [alert, setAlert] = useState(null);

  const pendingBillsList = pendingBills.filter(bill => bill.status === 'pending');

  const handleMarkAsPaid = (billId) => {
    markBillAsPaid(billId);
    setAlert({ message: 'Bill marked as paid!', type: 'success' });
  };

  const handleSendReminder = (billId, customerName) => {
    sendReminder(billId);
    setAlert({
      message: `Reminder sent to ${customerName}!`,
      type: 'success'
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Pending Payments</h1>
        <p className="text-gray-600">Manage credit bills and customer payments</p>
      </div>

      {/* Alert */}
      {alert && (
        <Alert
          message={alert.message}
          type={alert.type}
          onClose={() => setAlert(null)}
        />
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="stat-card">
          <div className="flex items-center justify-between relative z-10">
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-2">
                Total Pending Bills
              </h3>
              <p className="text-4xl font-bold text-gray-900">{pendingBillsList.length}</p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-xl flex items-center justify-center text-3xl shadow-lg">
              📋
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center justify-between relative z-10">
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-2">
                Total Pending Amount
              </h3>
              <p className="text-4xl font-bold bg-gradient-to-r from-medical-primary to-medical-primary-light bg-clip-text text-transparent">
                ₹{pendingBillsList.reduce((sum, bill) => sum + bill.total, 0).toFixed(2)}
              </p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-medical-primary to-medical-primary-light rounded-xl flex items-center justify-center text-3xl shadow-lg">
              💰
            </div>
          </div>
        </div>
      </div>

      {/* Pending Bills List */}
      {pendingBillsList.length === 0 ? (
        <div className="card p-16 text-center">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-5xl">✅</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">All Clear!</h3>
          <p className="text-lg text-gray-600 mb-2">No pending payments</p>
          <p className="text-sm text-gray-500">All bills have been paid</p>
        </div>
      ) : (
        <div className="card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Bill ID
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {pendingBillsList.map((bill) => (
                  <tr key={bill.billId} className="hover:bg-gray-50 transition-colors duration-150">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-semibold text-gray-900 font-mono">
                        {bill.billId}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900">
                        {bill.customerInfo?.customerName || 'N/A'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-600">
                        {bill.customerInfo?.contactNumber || 'N/A'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-600">
                        {formatDate(bill.date)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-bold text-medical-primary">
                        ₹{bill.total.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="badge-warning">
                        Pending
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() =>
                            handleSendReminder(
                              bill.billId,
                              bill.customerInfo?.customerName || 'Customer'
                            )
                          }
                          className="px-4 py-2 bg-blue-50 text-medical-primary hover:bg-blue-100 font-semibold rounded-lg transition-colors duration-200 text-sm"
                        >
                          📧 Send Reminder
                          {bill.lastReminderSent && (
                            <span className="block text-xs text-gray-500 font-normal mt-1">
                              Last: {formatDate(bill.lastReminderSent)}
                            </span>
                          )}
                        </button>
                        <button
                          onClick={() => handleMarkAsPaid(bill.billId)}
                          className="px-4 py-2 bg-green-50 text-medical-secondary hover:bg-green-100 font-semibold rounded-lg transition-colors duration-200 text-sm"
                        >
                          ✓ Mark Paid
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default PendingPayments;
