
import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import AIAssistant from './components/AIAssistant';
import { Product, CartItem } from './types';
import { PRODUCTS, CATEGORIES } from './constants';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isStylistOpen, setIsStylistOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  return (
    <div className="min-h-screen pb-20">
      <Navbar 
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)}
        onOpenStylist={() => setIsStylistOpen(true)}
      />

      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
            alt="Fashion Model" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-2xl">
            <span className="inline-block bg-black text-white text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 mb-6 rounded-full animate-in slide-in-from-left duration-700">
              New Collection 2024
            </span>
            <h1 className="font-display text-7xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tighter animate-in slide-in-from-left duration-700 delay-100">
              FUTURE <br /> FASHION
            </h1>
            <p className="mt-8 text-lg text-gray-700 max-w-md font-medium animate-in slide-in-from-left duration-700 delay-200">
              Experience the intersection of haute couture and artificial intelligence. Personalized styling for the modern era.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 animate-in slide-in-from-left duration-700 delay-300">
              <button 
                onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-black text-white px-10 py-5 rounded-2xl font-bold tracking-wide hover:bg-gray-800 transition-all hover:scale-105 active:scale-95"
              >
                Shop Collection
              </button>
              <button 
                onClick={() => setIsStylistOpen(true)}
                className="bg-white/80 backdrop-blur text-black border-2 border-black px-10 py-5 rounded-2xl font-bold tracking-wide hover:bg-black hover:text-white transition-all hover:scale-105 active:scale-95"
              >
                Start AI Styling
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section id="shop" className="max-w-7xl mx-auto px-4 mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-black tracking-tighter">THE COLLECTION</h2>
            <p className="text-gray-500 mt-2">Ethically sourced, AI curated essentials for your wardrobe.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat 
                  ? 'bg-black text-white shadow-lg' 
                  : 'bg-white text-gray-500 border border-gray-200 hover:border-black hover:text-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 mt-12">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-black text-white py-24 mt-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                <i className="fa-solid fa-truck-fast text-xl"></i>
              </div>
              <h3 className="text-xl font-bold">Express Global Shipping</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Door-to-door delivery in 2-4 business days worldwide. Fully tracked and insured.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                <i className="fa-solid fa-leaf text-xl"></i>
              </div>
              <h3 className="text-xl font-bold">Sustainable Luxury</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Every garment is crafted from eco-conscious materials with carbon-neutral production.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                <i className="fa-solid fa-headset text-xl"></i>
              </div>
              <h3 className="text-xl font-bold">AI Support 24/7</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Our Gemini-powered stylist is always online to help you find your perfect fit.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="bg-gray-100 rounded-[3rem] p-12 md:p-24 flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-5xl font-display tracking-tight max-w-2xl">
            STAY AHEAD OF THE <span className="italic">TREND</span>
          </h2>
          <p className="mt-6 text-gray-600 max-w-lg">
            Join the inner circle. Get early access to drops, exclusive AI styling reports, and limited edition collaborations.
          </p>
          <div className="mt-10 w-full max-w-md flex flex-col sm:flex-row gap-3">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-6 py-4 rounded-2xl border-none focus:ring-2 focus:ring-black outline-none bg-white shadow-sm"
            />
            <button className="bg-black text-white px-8 py-4 rounded-2xl font-bold hover:bg-gray-800 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="font-display text-xl font-black">VOGUE AI</p>
          <div className="flex space-x-8 text-sm text-gray-500 font-medium">
            <a href="#" className="hover:text-black transition-colors">Terms</a>
            <a href="#" className="hover:text-black transition-colors">Privacy</a>
            <a href="#" className="hover:text-black transition-colors">Accessibility</a>
          </div>
          <div className="flex space-x-6 text-xl">
            <a href="#" className="text-gray-400 hover:text-black"><i className="fa-brands fa-instagram"></i></a>
            <a href="#" className="text-gray-400 hover:text-black"><i className="fa-brands fa-tiktok"></i></a>
            <a href="#" className="text-gray-400 hover:text-black"><i className="fa-brands fa-pinterest"></i></a>
          </div>
        </div>
        <p className="text-center text-gray-400 text-[10px] mt-8 uppercase tracking-[0.3em]">
          © 2024 VOGUE AI FASHION GROUP. ALL RIGHTS RESERVED.
        </p>
      </footer>

      {/* Overlays */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onRemove={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
      />
      <AIAssistant 
        isOpen={isStylistOpen} 
        onClose={() => setIsStylistOpen(!isStylistOpen)} 
      />
    </div>
  );
};

export default App;
