import React from 'react';
import { Truck, Clock, MapPin, Globe } from 'lucide-react';

const ShippingPolicy: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-primary py-12 px-6 text-center text-white">
            <h1 className="text-3xl font-serif font-bold mb-4">Shipping Policy</h1>
            <p className="text-gray-300 max-w-2xl mx-auto">
              We are committed to delivering your order accurately, in good condition, and always on time.
            </p>
          </div>

          <div className="p-8 space-y-10">
            {/* Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
               <div className="bg-gray-50 p-6 rounded-xl flex items-start gap-4">
                <Truck className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold mb-1">Free Shipping</h3>
                  <p className="text-sm text-gray-600">On all orders above ₹999 across India.</p>
                </div>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl flex items-start gap-4">
                <Clock className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold mb-1">Fast Delivery</h3>
                  <p className="text-sm text-gray-600">Most orders are delivered within 5-7 business days.</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-3">Shipment Processing Time</h2>
                <p className="text-gray-600 leading-relaxed">
                  All orders are processed within 2-3 business days. Orders are not shipped or delivered on weekends or holidays. 
                  If we are experiencing a high volume of orders, shipments may be delayed by a few days. Please allow additional days in transit for delivery. 
                  If there will be a significant delay in shipment of your order, we will contact you via email or telephone.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-3">Shipping Rates & Delivery Estimates</h2>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-left text-sm text-gray-600">
                    <thead className="bg-gray-50 text-gray-900 font-medium">
                      <tr>
                        <th className="px-4 py-3">Shipping Method</th>
                        <th className="px-4 py-3">Estimated Delivery Time</th>
                        <th className="px-4 py-3">Shipment Cost</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr>
                        <td className="px-4 py-3">Standard Shipping (Orders under ₹999)</td>
                        <td className="px-4 py-3">5-7 business days</td>
                        <td className="px-4 py-3">₹99</td>
                      </tr>
                       <tr>
                        <td className="px-4 py-3">Standard Shipping (Orders ₹999+)</td>
                        <td className="px-4 py-3">5-7 business days</td>
                        <td className="px-4 py-3 font-bold text-green-600">Free</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3">Express Shipping</td>
                        <td className="px-4 py-3">2-3 business days</td>
                        <td className="px-4 py-3">₹249</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-3">Shipment Confirmation & Order Tracking</h2>
                <p className="text-gray-600 leading-relaxed">
                  You will receive a Shipment Confirmation email once your order has shipped containing your tracking number(s). 
                  The tracking number will be active within 24 hours.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-3">International Shipping</h2>
                <p className="text-gray-600 leading-relaxed">
                  We currently do not ship outside of India.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingPolicy;