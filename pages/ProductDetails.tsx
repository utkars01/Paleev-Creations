import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingBag, Truck, ShieldCheck, RefreshCw, Ruler } from 'lucide-react';
import { PRODUCTS, formatINR } from '../constants';
import { useAppContext } from '../App';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useAppContext();
  const [selectedSize, setSelectedSize] = useState<string>('');
  
  const product = PRODUCTS.find(p => p.id === Number(id));

  if (!product) {
    return <div className="p-12 text-center">Product not found. <button onClick={() => navigate('/shop')} className="text-blue-600 underline">Back to Shop</button></div>;
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size.");
      return;
    }
    addToCart(product, selectedSize);
  };

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image */}
          <div className="aspect-[3/4] bg-gray-100 rounded-2xl overflow-hidden shadow-sm">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <span className="text-sm text-gray-500 uppercase tracking-wide font-medium">{product.category}</span>
            <h1 className="text-4xl font-serif font-bold text-gray-900 mt-2 mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-bold text-primary">{formatINR(product.price)}</span>
              <div className="flex items-center text-yellow-500">
                {[...Array(5)].map((_, i) => (
                   <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
                ))}
                <span className="ml-2 text-gray-400 text-sm">({product.rating} / 5)</span>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              {product.description} Crafted with premium materials designed for durability and comfort. 
              Perfect for your wardrobe upgrade.
            </p>

            {/* Size Selector */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-gray-900">Select Size</h3>
                <button className="text-sm text-accent flex items-center gap-1 hover:underline">
                  <Ruler className="w-4 h-4" /> Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-lg border flex items-center justify-center font-medium transition-all ${
                      selectedSize === size
                        ? 'border-primary bg-primary text-white shadow-md transform scale-105'
                        : 'border-gray-200 text-gray-900 hover:border-gray-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {!selectedSize && <p className="text-red-500 text-sm mt-2">Please select a size</p>}
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Truck className="w-5 h-5 text-accent" />
                <span>Free delivery on orders over ₹999</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <ShieldCheck className="w-5 h-5 text-accent" />
                <span>2 Year Quality Warranty</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <RefreshCw className="w-5 h-5 text-accent" />
                <span>30 Day Easy Returns</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={handleAddToCart}
                disabled={!selectedSize}
                className="flex-1 bg-primary text-white py-4 px-8 rounded-full font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-5 h-5" /> Add to Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;