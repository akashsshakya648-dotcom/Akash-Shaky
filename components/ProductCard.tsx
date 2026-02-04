
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group relative">
      <div className="aspect-[3/4] overflow-hidden bg-gray-100 rounded-2xl relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        
        {product.inStock ? (
          <button 
            onClick={() => onAddToCart(product)}
            className="absolute bottom-4 left-4 right-4 bg-white text-black py-3 rounded-xl font-semibold text-sm shadow-xl translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 active:scale-95"
          >
            Add to Bag
          </button>
        ) : (
          <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            Sold Out
          </div>
        )}
      </div>
      
      <div className="mt-4 flex justify-between items-start">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 leading-tight">{product.name}</h3>
          <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">{product.category}</p>
        </div>
        <p className="text-sm font-bold">${product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
