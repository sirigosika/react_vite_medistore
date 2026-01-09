import React from 'react';

const ContactUs = () => {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Contact Us</h1>
        <p className="text-gray-600">We're here to help you</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Store Information */}
        <div className="bg-white rounded-xl shadow-md border border-green-100 p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="text-3xl mr-3">🏥</span>
            Store Details
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <span className="text-xl">📍</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Address</p>
                <p className="text-gray-900 font-medium">123 Medical Center Road</p>
                <p className="text-gray-900 font-medium">Healthcare City, HC 40001</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <span className="text-xl">📞</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Phone</p>
                <p className="text-gray-900 font-medium">+91 98765 43210</p>
                <p className="text-gray-500 text-sm">Mon-Sat: 9:00 AM - 10:00 PM</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <span className="text-xl">✉️</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Email</p>
                <p className="text-gray-900 font-medium">support@medistore.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Supplier Support */}
        <div className="bg-white rounded-xl shadow-md border border-green-100 p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="text-3xl mr-3">🚛</span>
            Supplier Support
          </h2>
          
          <div className="bg-orange-50 rounded-xl p-6 mb-6 border border-orange-100">
            <h3 className="font-bold text-orange-900 mb-2">Emergency Restock</h3>
            <p className="text-orange-800 text-sm mb-4">
              For urgent medicine requirements, contact our priority supplier line.
            </p>
            <a href="tel:+919876543211" className="inline-block bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
              Call Supplier
            </a>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold text-gray-500">Main Distributor</p>
              <p className="text-gray-900 font-medium">PharmaDistro Ltd.</p>
              <p className="text-gray-600 text-sm">+91 11 2233 4455</p>
            </div>
            <div className="pt-4 border-t border-gray-100">
              <p className="text-sm font-semibold text-gray-500">Equipment Support</p>
              <p className="text-gray-900 font-medium">MediTech Solutions</p>
              <p className="text-gray-600 text-sm">+91 11 2233 4466</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
