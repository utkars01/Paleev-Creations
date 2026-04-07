import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Filter } from 'lucide-react';
import { PRODUCTS, formatINR } from '../constants';

const Shop: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'All');
  const [priceRange, setPriceRange] = useState<number>(10000);
  
  useEffect(() => {
    if (initialCategory) setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const categories = ['All', 'Men', 'Women', 'Kids', 'Unisex'];

  const filteredProducts = PRODUCTS.filter(product => {
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
    const priceMatch = product.price <= priceRange;
    return categoryMatch && priceMatch;
  });

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-lg shadow-sm sticky top-24">
              <div className="flex items-center gap-2 mb-6 text-gray-900 border-b pb-4">
                <Filter className="w-5 h-5" />
                <h2 className="font-bold text-lg">Filters</h2>
              </div>
              
              <div className="mb-8">
                <h3 className="font-medium mb-3 text-sm uppercase tracking-wider text-gray-500">Categories</h3>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center cursor-pointer group">
                      <input 
                        type="radio" 
                        name="category" 
                        value={cat}
                        checked={selectedCategory === cat}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-4 h-4 text-primary border-gray-300 focus:ring-primary"
                      />
                      <span className={`ml-3 text-sm ${selectedCategory === cat ? 'font-medium text-primary' : 'text-gray-600 group-hover:text-primary'}`}>
                        {cat}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-medium mb-3 text-sm uppercase tracking-wider text-gray-500">Max Price</h3>
                <input 
                  type="range" 
                  min="500" 
                  max="10000" 
                  step="500"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between mt-2 text-sm text-gray-600">
                  <span>{formatINR(500)}</span>
                  <span className="font-medium text-primary">{formatINR(priceRange)}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="mb-6 flex justify-between items-center">
               <h1 className="text-2xl font-serif font-bold text-gray-900">
                 {selectedCategory === 'All' ? 'All Products' : `${selectedCategory}'s Collection`}
               </h1>
               <span className="text-sm text-gray-500">{filteredProducts.length} items found</span>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Link to={`/product/${product.id}`} key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden group flex flex-col">
                    <div className="aspect-[3/4] overflow-hidden bg-gray-200 relative">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <p className="text-xs text-gray-500 mb-1">{product.category}</p>
                      <h3 className="text-base font-medium text-gray-900 mb-2 group-hover:text-accent transition-colors">{product.name}</h3>
                      <div className="mt-auto flex justify-between items-center">
                        <span className="text-lg font-bold text-gray-900">{formatINR(product.price)}</span>
                        <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                          ★ {product.rating}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-lg shadow-sm">
                <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                <button 
                  onClick={() => { setSelectedCategory('All'); setPriceRange(10000); }}
                  className="mt-4 text-accent font-medium hover:underline"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;