import React, { createContext, useContext, useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, User as UserIcon, Menu, X, Instagram, Facebook, Twitter } from 'lucide-react';
import { Product, CartItem } from './types';
import { formatINR } from './constants';
import AiStylist from './components/AiStylist';

import Home from './pages/Home';
import Shop from './pages/Shop';
import About from './pages/About';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import ReturnPolicy from './pages/ReturnPolicy';
import Contact from './pages/Contact';
import Terms from './pages/Terms';
import ShippingPolicy from './pages/ShippingPolicy';

// --- Context ---
interface AppContextType {
  cart: CartItem[];
  addToCart: (product: Product, size: string) => void;
  removeFromCart: (productId: number, size: string) => void;
  updateQuantity: (productId: number, size: string, qty: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
}

export const AppContext = createContext<AppContextType>({} as AppContextType);

export const useAppContext = () => useContext(AppContext);

// --- Layout Components ---

const Navbar: React.FC = () => {
  const { cart, setIsCartOpen } = useAppContext();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-cream/95 backdrop-blur-lg border-b border-accent/20 shadow-elegant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
             <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary text-white flex items-center justify-center rounded-tr-xl rounded-bl-xl font-serif font-bold text-xl shadow-luxury transform group-hover:scale-105 transition-all duration-300">P</div>
             <span className="font-serif text-2xl font-bold tracking-tight text-elegant group-hover:text-primary transition-colors duration-300">Paleev Creations</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-all duration-300 hover:text-accent hover:scale-105 relative ${
                  location.pathname === link.path 
                    ? 'text-primary font-semibold' 
                    : 'text-elegant/70 hover:text-elegant'
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent rounded-full"></div>
                )}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <Link to="/login" className="text-elegant/70 hover:text-primary transition-all duration-300 hover:scale-110">
              <UserIcon className="w-5 h-5" />
            </Link>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative text-elegant/70 hover:text-primary transition-all duration-300 hover:scale-110"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-luxury">
                  {cart.length}
                </span>
              )}
            </button>
            <button 
              className="md:hidden text-elegant/70 hover:text-primary transition-all duration-300"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-cream/98 backdrop-blur-lg border-t border-accent/20 shadow-elegant">
          <div className="px-4 pt-4 pb-6 space-y-2">
             {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-3 rounded-lg text-base font-medium text-elegant hover:bg-accent/10 hover:text-primary transition-all duration-300 transform hover:translate-x-1"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const CartSidebar: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity } = useAppContext();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
      
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-xl flex flex-col h-full animate-in slide-in-from-right duration-300">
          
          <div className="flex items-center justify-between px-4 py-6 border-b border-gray-100">
            <h2 className="text-lg font-serif font-bold text-gray-900">Shopping Bag</h2>
            <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-gray-500">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingBag className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500">Your bag is empty.</p>
                <button 
                  onClick={() => { setIsCartOpen(false); navigate('/shop'); }}
                  className="mt-4 text-accent font-medium hover:underline"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-gray-100">
                {cart.map((item) => (
                  <li key={`${item.id}-${item.selectedSize}`} className="flex py-6">
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover object-center" />
                    </div>
                    <div className="ml-4 flex flex-1 flex-col">
                      <div>
                        <div className="flex justify-between text-base font-medium text-gray-900">
                          <h3>{item.name}</h3>
                          <p className="ml-4">{formatINR(item.price * item.quantity)}</p>
                        </div>
                        <p className="mt-1 text-sm text-gray-500">{item.category} • Size: {item.selectedSize}</p>
                      </div>
                      <div className="flex flex-1 items-end justify-between text-sm">
                        <div className="flex items-center border border-gray-200 rounded">
                           <button 
                            onClick={() => updateQuantity(item.id, item.selectedSize, Math.max(1, item.quantity - 1))}
                            className="px-2 py-1 hover:bg-gray-100"
                           >-</button>
                           <span className="px-2">{item.quantity}</span>
                           <button 
                            onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                            className="px-2 py-1 hover:bg-gray-100"
                           >+</button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id, item.selectedSize)}
                          type="button" 
                          className="font-medium text-red-500 hover:text-red-600"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {cart.length > 0 && (
            <div className="border-t border-gray-100 px-4 py-6 sm:px-6">
              <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
                <p>Subtotal</p>
                <p>{formatINR(total)}</p>
              </div>
              <p className="mt-0.5 text-sm text-gray-500 mb-6">Shipping and taxes calculated at checkout.</p>
              <button
                onClick={() => { setIsCartOpen(false); navigate('/checkout'); }}
                className="flex w-full items-center justify-center rounded-md border border-transparent bg-primary px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-gray-800"
              >
                Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-elegant text-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <h3 className="font-serif text-3xl font-bold mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">Paleev Creations</h3>
            <p className="text-secondary/80 text-sm leading-relaxed">
              Crafting elegance through fashion. Premium apparel for the discerning style enthusiast.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-accent text-lg">Shop</h4>
            <ul className="space-y-3 text-secondary/70 text-sm">
              <li><Link to="/shop?category=Men" className="hover:text-accent transition-colors duration-300">Men's Collection</Link></li>
              <li><Link to="/shop?category=Women" className="hover:text-accent transition-colors duration-300">Women's Collection</Link></li>
              <li><Link to="/shop?category=Kids" className="hover:text-accent transition-colors duration-300">Kids' Collection</Link></li>
              <li><Link to="/shop" className="hover:text-accent transition-colors duration-300">New Arrivals</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-accent text-lg">Support</h4>
            <ul className="space-y-3 text-secondary/70 text-sm">
              <li><Link to="/contact" className="hover:text-accent transition-colors duration-300">Contact Us</Link></li>
              <li><Link to="/terms" className="hover:text-accent transition-colors duration-300">Terms & Conditions</Link></li>
              <li><Link to="/return-policy" className="hover:text-accent transition-colors duration-300">Return & Refund Policy</Link></li>
              <li><Link to="/shipping-policy" className="hover:text-accent transition-colors duration-300">Shipping Policy</Link></li>
              <li><a href="#" className="hover:text-accent transition-colors duration-300">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-accent text-lg">Connect</h4>
            <div className="flex space-x-5 mb-6">
              <a href="#" className="text-secondary/60 hover:text-accent transition-all duration-300 hover:scale-110"><Instagram className="w-6 h-6" /></a>
              <a href="#" className="text-secondary/60 hover:text-accent transition-all duration-300 hover:scale-110"><Facebook className="w-6 h-6" /></a>
              <a href="#" className="text-secondary/60 hover:text-accent transition-all duration-300 hover:scale-110"><Twitter className="w-6 h-6" /></a>
            </div>
            <div className="text-secondary/80 text-sm space-y-2">
              <p className="flex items-center gap-2">
                <span className="text-accent">📞</span> +91 9217853941
              </p>
              <p className="flex items-center gap-2">
                <span className="text-accent">📍</span> Noida Extension, UP
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-secondary/20 mt-12 pt-8 text-center text-secondary/60 text-sm">
          &copy; {new Date().getFullYear()} Paleev Creations. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product, size: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.selectedSize === size) 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: size }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number, size: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.selectedSize === size)));
  };

  const updateQuantity = (id: number, size: string, qty: number) => {
    setCart(prev => prev.map(item => 
      (item.id === id && item.selectedSize === size) ? { ...item, quantity: qty } : item
    ));
  };

  const clearCart = () => setCart([]);

  return (
    <AppContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, isCartOpen, setIsCartOpen }}>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <CartSidebar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/login" element={<Login />} />
              <Route path="/about" element={<About />} />
              <Route path="/return-policy" element={<ReturnPolicy />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/shipping-policy" element={<ShippingPolicy />} />
            </Routes>
          </main>
          <Footer />
          <AiStylist />
        </div>
      </Router>
    </AppContext.Provider>
  );
};

export default App;