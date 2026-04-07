import React from 'react';
import { RefreshCw, ShieldCheck, Clock, AlertCircle } from 'lucide-react';

const ReturnPolicy: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-primary py-12 px-6 text-center text-white">
            <h1 className="text-3xl font-serif font-bold mb-4">Return & Refund Policy</h1>
            <p className="text-gray-300 max-w-2xl mx-auto">
              At Paleev Creations, we strive to ensure you are completely satisfied with your purchase. 
              If you are not entirely happy, we are here to help.
            </p>
          </div>

          <div className="p-8 space-y-10">
            {/* Overview Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl text-center">
                <Clock className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-bold mb-2">30 Days Return</h3>
                <p className="text-sm text-gray-600">You have 30 days from the date of delivery to return your item.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl text-center">
                <RefreshCw className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-bold mb-2">Easy Process</h3>
                <p className="text-sm text-gray-600">Initiate returns directly from your account order history.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl text-center">
                <ShieldCheck className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-bold mb-2">Quality Guarantee</h3>
                <p className="text-sm text-gray-600">Full refund for any manufacturing defects or damage.</p>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Eligibility for Returns</h2>
              <ul className="space-y-3 text-gray-600 list-disc pl-5">
                <li>The item must be unused and in the same condition that you received it.</li>
                <li>The item must be in the original packaging with all tags intact.</li>
                <li>You must have the receipt or proof of purchase.</li>
                <li>Personalized or custom-made items are not eligible for return.</li>
                <li>Undergarments and swimwear are non-returnable for hygiene reasons.</li>
              </ul>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Refund Process</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Once we receive your item, we will inspect it and notify you that we have received your returned item. 
                  We will immediately notify you on the status of your refund after inspecting the item.
                </p>
                <p>
                  If your return is approved, we will initiate a refund to your credit card (or original method of payment).
                  You will receive the credit within a certain amount of days, depending on your card issuer's policies.
                </p>
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <AlertCircle className="h-5 w-5 text-yellow-400" aria-hidden="true" />
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-yellow-700">
                        Shipping costs are non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Exchanges</h2>
              <p className="text-gray-600">
                We only replace items if they are defective or damaged. If you need to exchange it for the same item (e.g., different size), 
                please contact us immediately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnPolicy;
