
import React from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenStylist: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, onOpenStylist }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-40 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <a href="#" className="font-display text-2xl tracking-tighter font-black">VOGUE AI</a>
          <div className="hidden md:flex space-x-6 text-sm font-medium text-gray-600">
            <a href="#" className="hover:text-black transition-colors">Shop All</a>
            <a href="#" className="hover:text-black transition-colors">New Arrivals</a>
            <a href="#" className="hover:text-black transition-colors">Journal</a>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={onOpenStylist}
            className="hidden sm:flex items-center space-x-2 bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-all shadow-lg shadow-black/10"
          >
            <i className="fa-solid fa-sparkles text-xs"></i>
            <span>Ask AI Stylist</span>
          </button>
          
          <button className="p-2 text-gray-600 hover:text-black transition-colors">
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>
          
          <button 
            onClick={onOpenCart}
            className="p-2 text-gray-600 hover:text-black transition-colors relative"
          >
            <i className="fa-solid fa-bag-shopping"></i>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          
          <button className="md:hidden p-2 text-gray-600">
            <i className="fa-solid fa-bars-staggered"></i>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
