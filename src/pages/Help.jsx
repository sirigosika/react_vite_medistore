import React from 'react';

const Help = () => {
  const guides = [
    {
      title: 'Adding Products',
      icon: '📦',
      steps: [
        'Go to the Inventory page.',
        'Click on the "Add Product" button.',
        'You can either scan a QR code or enter details manually.',
        'If no QR code is provided, one will be auto-generated.',
        'Fill in required fields: Name, Quantity, Price, Expiry.',
        'Click "Add Product" to save.'
      ]
    },
    {
      title: 'Billing Process',
      icon: '🧾',
      steps: [
        'Go to the Billing page.',
        'Scan a product QR code or manually select from search.',
        'Enter quantity and click "Add to Bill".',
        'Review the bill items in the list.',
        'Click "Pay Now" for cash transactions.',
        'Click "Pay Later" for credit (requires customer details).'
      ]
    },
    {
      title: 'Managing Inventory',
      icon: '📊',
      steps: [
        'Inventory updates automatically after sales.',
        'Use the Search bar to find products quickly.',
        'Filter by "Low Stock" to see items needing restock.',
        'Use the Edit button to update price or quantity.',
        'Delete obsolete products using the Delete button.'
      ]
    }
  ];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Help Center</h1>
        <p className="text-gray-600">Guides and tutorials for using the application</p>
      </div>

      {/* Quick Tips */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl shadow-lg p-8 mb-10 text-white">
        <h2 className="text-2xl font-bold mb-4">💡 Quick Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <h3 className="font-bold text-lg mb-2">Keyboard Shortcuts</h3>
            <p className="text-green-50 text-sm">Use Tab to navigate forms quickly. Enter to submit.</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <h3 className="font-bold text-lg mb-2">Scanner Mode</h3>
            <p className="text-green-50 text-sm">Ensure your cursor is in the QR input field before scanning.</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <h3 className="font-bold text-lg mb-2">Auto-Save</h3>
            <p className="text-green-50 text-sm">All data is automatically saved to your browser's local storage.</p>
          </div>
        </div>
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {guides.map((guide, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="bg-gray-50 p-6 border-b border-gray-100 flex items-center">
              <span className="text-4xl mr-4">{guide.icon}</span>
              <h3 className="text-xl font-bold text-gray-900">{guide.title}</h3>
            </div>
            <div className="p-6">
              <ol className="space-y-4">
                {guide.steps.map((step, stepIndex) => (
                  <li key={stepIndex} className="flex items-start">
                    <span className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5">
                      {stepIndex + 1}
                    </span>
                    <span className="text-gray-600 text-sm leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="mt-12 bg-white rounded-xl shadow-md border border-gray-100 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div>
            <h3 className="font-bold text-gray-800 mb-2">How do I back up my data?</h3>
            <p className="text-gray-600">Currently, data is stored in your browser. We recommend exporting reports regularly or not clearing browser cache.</p>
          </div>
          <div>
            <h3 className="font-bold text-gray-800 mb-2">Can I use this on multiple devices?</h3>
            <p className="text-gray-600">This is a local-only application. Data does not sync between devices.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;
