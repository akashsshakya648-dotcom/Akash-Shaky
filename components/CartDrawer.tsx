
import React from 'react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onRemove, onUpdateQuantity }) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="absolute top-0 right-0 w-full max-w-md h-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center">
            Shopping Bag
            <span className="ml-3 text-sm font-normal text-gray-400">({items.length} items)</span>
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
                <i className="fa-solid fa-bag-shopping text-gray-300 text-2xl"></i>
              </div>
              <div>
                <p className="font-semibold">Your bag is empty</p>
                <p className="text-sm text-gray-500">Looks like you haven't added anything yet.</p>
              </div>
              <button onClick={onClose} className="text-black font-bold text-sm border-b-2 border-black pb-1">Continue Shopping</button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex space-x-4 animate-in fade-in slide-in-from-bottom-2">
                <div className="w-24 h-32 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-bold text-gray-900">{item.name}</h3>
                      <button onClick={() => onRemove(item.id)} className="text-gray-400 hover:text-red-500">
                        <i className="fa-solid fa-trash-can text-xs"></i>
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider">{item.category}</p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="px-3 py-1 hover:bg-gray-50 text-gray-600"
                        disabled={item.quantity <= 1}
                      >-</button>
                      <span className="px-3 py-1 text-sm font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="px-3 py-1 hover:bg-gray-50 text-gray-600"
                      >+</button>
                    </div>
                    <span className="font-bold text-sm">${item.price * item.quantity}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 bg-gray-50 space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-bold text-lg">${subtotal}</span>
            </div>
            <p className="text-[10px] text-gray-400 text-center">Shipping and taxes calculated at checkout</p>
            <button className="w-full bg-black text-white py-4 rounded-2xl font-bold tracking-wide hover:bg-gray-800 transition-colors shadow-lg shadow-black/10">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
