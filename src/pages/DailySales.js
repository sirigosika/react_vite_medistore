import React, { useMemo, useState } from 'react';
import { useBilling } from '../context/BillingContext';

const DailySales = () => {
  const { bills } = useBilling();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Filter bills by selected date
  const dailyBills = useMemo(() => {
    return bills.filter(bill => bill.date.startsWith(selectedDate));
  }, [bills, selectedDate]);

  // Calculate stats
  const stats = useMemo(() => {
    const totalSales = dailyBills.reduce((sum, bill) => sum + bill.total, 0);
    const totalBills = dailyBills.length;
    const cashSales = dailyBills
      .filter(bill => bill.paymentType === 'payNow')
      .reduce((sum, bill) => sum + bill.total, 0);
    const creditSales = dailyBills
      .filter(bill => bill.paymentType === 'payLater')
      .reduce((sum, bill) => sum + bill.total, 0);

    return { totalSales, totalBills, cashSales, creditSales };
  }, [dailyBills]);

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Daily Sales</h1>
          <p className="text-gray-600">Track your daily transactions and revenue</p>
        </div>
        <div>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 border-2 border-green-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-200 font-semibold text-gray-700"
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500">
          <p className="text-sm text-gray-500 font-medium">Total Sales</p>
          <p className="text-3xl font-bold text-green-700">₹{stats.totalSales.toFixed(2)}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500">
          <p className="text-sm text-gray-500 font-medium">Total Bills</p>
          <p className="text-3xl font-bold text-blue-700">{stats.totalBills}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-emerald-500">
          <p className="text-sm text-gray-500 font-medium">Cash Sales</p>
          <p className="text-3xl font-bold text-emerald-700">₹{stats.cashSales.toFixed(2)}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-amber-500">
          <p className="text-sm text-gray-500 font-medium">Credit Sales</p>
          <p className="text-3xl font-bold text-amber-700">₹{stats.creditSales.toFixed(2)}</p>
        </div>
      </div>

      {/* Bills Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-green-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">Transactions for {new Date(selectedDate).toLocaleDateString()}</h2>
        </div>
        
        {dailyBills.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">🧾</span>
            </div>
            <p className="text-gray-500 text-lg font-medium">No transactions found for this date.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Bill ID</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Time</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Items</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Amount</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {dailyBills.map((bill) => (
                  <tr key={bill.billId} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900">{bill.billId.split('-')[1]}...</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-500">
                        {new Date(bill.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{bill.items.length} items</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        bill.paymentType === 'payNow' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {bill.paymentType === 'payNow' ? 'Cash' : 'Credit'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span className="text-sm font-bold text-gray-900">₹{bill.total.toFixed(2)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DailySales;
