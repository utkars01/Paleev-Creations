import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, formatINR } from '../constants';

const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-elegant/60 via-primary/40 to-accent/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-cream/10 to-transparent" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-8 animate-in slide-in-from-bottom-10 fade-in duration-1000 drop-shadow-2xl">
            Define Your <span className="bg-gradient-to-r from-accent via-yellow-300 to-accent bg-clip-text text-transparent">Style</span>
          </h1>
          <p className="text-xl md:text-2xl text-cream/90 mb-10 max-w-3xl mx-auto leading-relaxed font-light tracking-wide">
            Discover premium fashion crafted with passion. Curated collections for every style, powered by AI styling assistance.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-accent to-primary text-white text-lg font-semibold rounded-full hover:from-primary hover:to-accent transition-all duration-500 transform hover:scale-110 shadow-luxury hover:shadow-2xl"
          >
            Explore Collection
            <ArrowRight className="ml-3 w-6 h-6" />
          </Link>
        </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link to="/shop?category=Women" className="group relative h-96 overflow-hidden rounded-lg cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=800&auto=format&fit=crop" 
                alt="Women" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-2">Women</h3>
                  <span className="text-sm font-medium border-b border-white pb-1 group-hover:border-accent transition-colors">Explore</span>
                </div>
              </div>
            </Link>

            <Link to="/shop?category=Men" className="group relative h-96 overflow-hidden rounded-lg cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800&auto=format&fit=crop" 
                alt="Men" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-2">Men</h3>
                  <span className="text-sm font-medium border-b border-white pb-1 group-hover:border-accent transition-colors">Explore</span>
                </div>
              </div>
            </Link>

            <Link to="/shop?category=Kids" className="group relative h-96 overflow-hidden rounded-lg cursor-pointer">
              <img 
                src="https://i.pinimg.com/736x/78/6b/bc/786bbcd047ee0bd9f0ffbe95504b7f68.jpg" 
                alt="Kids" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-2">Kids</h3>
                  <span className="text-sm font-medium border-b border-white pb-1 group-hover:border-accent transition-colors">Explore</span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-3xl font-serif font-bold text-primary">Trending Now</h2>
            <Link to="/shop" className="text-primary font-medium hover:text-accent transition-colors">View All</Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <Link to={`/product/${product.id}`} key={product.id} className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
                <div className="aspect-[3/4] overflow-hidden bg-gray-200 relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {product.rating > 4.7 && (
                    <span className="absolute top-2 left-2 bg-accent text-white text-xs font-bold px-2 py-1 rounded">Bestseller</span>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-500 mb-1">{product.category}</p>
                  <h3 className="text-lg font-medium text-gray-900 group-hover:text-accent transition-colors truncate">{product.name}</h3>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-lg font-bold text-gray-900">{formatINR(product.price)}</span>
                    <span className="text-xs text-yellow-500 flex items-center">★ {product.rating}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Banner */}
      <section className="bg-primary py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">Join the Paleev Club</h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Sign up for exclusive offers, early access to new collections, and personalized styling tips.</p>
            <div className="flex max-w-md mx-auto gap-2">
              <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 rounded-lg focus:outline-none" />
              <button className="bg-accent text-white px-6 py-3 rounded-lg font-bold hover:bg-yellow-600 transition-colors">Subscribe</button>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;