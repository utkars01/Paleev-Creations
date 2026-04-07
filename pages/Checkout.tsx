import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../App';
import { formatINR } from '../constants';
import { PaymentMethod } from '../types';
import { CreditCard, Banknote, Landmark, Wallet } from 'lucide-react';

const Checkout: React.FC = () => {
  const { cart, clearCart } = useAppContext();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '', 
    lastName: '', 
    email: '',
    phone: '',
    address: '', 
    city: '', 
    zip: '', 
    payment: PaymentMethod.CARD
  });

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = total * 0.18; // 18% GST
  const finalTotal = total + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      clearCart();
      // Navigate to login with a "success" state flag or query param
      navigate('/login?flow=post-checkout');
    }, 2000);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
        <button onClick={() => navigate('/shop')} className="text-accent hover:underline">Continue Shopping</button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900 mb-8 text-center">Checkout</h1>
        
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Billing Details */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h2 className="text-xl font-bold mb-6">Shipping Information</h2>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <input required placeholder="First Name" className="p-3 border rounded-lg w-full focus:ring-1 focus:ring-primary outline-none" onChange={e => setFormData({...formData, firstName: e.target.value})} />
                <input required placeholder="Last Name" className="p-3 border rounded-lg w-full focus:ring-1 focus:ring-primary outline-none" onChange={e => setFormData({...formData, lastName: e.target.value})} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input required type="email" placeholder="Email ID" className="p-3 border rounded-lg w-full focus:ring-1 focus:ring-primary outline-none" onChange={e => setFormData({...formData, email: e.target.value})} />
                <input required type="tel" placeholder="Contact Number" className="p-3 border rounded-lg w-full focus:ring-1 focus:ring-primary outline-none" onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>

              <input required placeholder="Address" className="p-3 border rounded-lg w-full mb-4 focus:ring-1 focus:ring-primary outline-none" onChange={e => setFormData({...formData, address: e.target.value})} />
              
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="City" className="p-3 border rounded-lg w-full focus:ring-1 focus:ring-primary outline-none" onChange={e => setFormData({...formData, city: e.target.value})} />
                <input required placeholder="ZIP Code" className="p-3 border rounded-lg w-full focus:ring-1 focus:ring-primary outline-none" onChange={e => setFormData({...formData, zip: e.target.value})} />
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h2 className="text-xl font-bold mb-6">Payment Method</h2>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { id: PaymentMethod.CARD, icon: CreditCard, label: 'Credit/Debit Card' },
                  { id: PaymentMethod.UPI, icon: Wallet, label: 'UPI (GPay, PhonePe)' },
                  { id: PaymentMethod.NETBANKING, icon: Landmark, label: 'Net Banking' },
                  { id: PaymentMethod.COD, icon: Banknote, label: 'Cash on Delivery' },
                ].map((m) => (
                  <label key={m.id} className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${formData.payment === m.id ? 'border-primary bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}>
                    <input 
                      type="radio" 
                      name="payment" 
                      value={m.id} 
                      checked={formData.payment === m.id} 
                      onChange={() => setFormData({...formData, payment: m.id})}
                      className="w-4 h-4 text-primary focus:ring-primary"
                    />
                    <div className="ml-3 flex items-center gap-3">
                      <m.icon className="w-5 h-5 text-gray-600" />
                      <span className="font-medium text-gray-900">{m.label}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white p-6 rounded-xl shadow-sm sticky top-24">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              <ul className="divide-y divide-gray-100 mb-6">
                {cart.map((item) => (
                  <li key={`${item.id}-${item.selectedSize}`} className="py-4 flex justify-between">
                    <div className="flex gap-4">
                      <div className="w-16 h-16 rounded-md overflow-hidden bg-gray-100">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                        <p className="text-xs text-gray-400">Size: {item.selectedSize}</p>
                      </div>
                    </div>
                    <p className="font-medium">{formatINR(item.price * item.quantity)}</p>
                  </li>
                ))}
              </ul>
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatINR(total)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>GST (18%)</span>
                  <span>{formatINR(tax)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-gray-100 mt-2">
                  <span>Total</span>
                  <span>{formatINR(finalTotal)}</span>
                </div>
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="w-full mt-8 bg-primary text-white py-4 rounded-lg font-bold hover:bg-gray-800 transition-colors disabled:opacity-70 flex justify-center items-center"
              >
                {loading ? 'Processing...' : `Pay ${formatINR(finalTotal)}`}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;