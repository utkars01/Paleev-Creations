import React from 'react';
import { Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">Contact Us</h1>
          <h2 className="text-lg font-bold text-primary mb-3 uppercase tracking-wider">PALEEV CREATIONS</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have a question about your order, sizing, or our collection? We're here to help. 
            Reach out to our team using any of the methods below.
          </p>
        </div>

        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Phone Info */}
          <div className="bg-white p-8 rounded-2xl shadow-sm flex flex-col items-center text-center space-y-4 hover:shadow-md transition-shadow">
            <div className="bg-primary/10 p-4 rounded-full">
              <Phone className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Phone</h3>
              <p className="text-gray-600 mb-2">Customer Support (Mon-Sat, 9am - 7pm)</p>
              <a href="tel:+919217853941" className="text-2xl font-bold text-primary hover:text-accent transition-colors">
                +91 9217853941
              </a>
            </div>
          </div>

          {/* Office Info */}
          <div className="bg-white p-8 rounded-2xl shadow-sm flex flex-col items-center text-center space-y-4 hover:shadow-md transition-shadow">
            <div className="bg-primary/10 p-4 rounded-full">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Office</h3>
              <address className="text-gray-600 not-italic leading-relaxed text-lg">
                Paleev Creations <br />
                UNIT NO. CF-1124, FUSION UFARIA MALL, NOIDA EXTENSION,SECTOR - 16B, , NOIDA<br />
                GAUTAM BUDDHA NAGAR, UTTAR PRADESH - 201318 <br />
                India
              </address>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;