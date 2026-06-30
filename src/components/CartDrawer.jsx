import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2 } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cart, onRemoveItem, onViewCart }) {
  // Calculate total respecting item quantity
  const subtotal = cart.reduce((acc, item) => acc + (item.price * (item.qty || 1)), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            onClick={onClose} 
            className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm cursor-pointer" 
          />
          <motion.div 
            initial={{ x: "100%" }} 
            animate={{ x: 0 }} 
            exit={{ x: "100%" }} 
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-[400px] bg-white z-50 shadow-2xl flex flex-col"
          >
            {/* Header section matching video layout */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-start">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-1">Cart Products</h2>
                <p className="text-sm text-gray-500">{cart.length} Item(s) in Cart</p>
              </div>
              <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded text-gray-400 transition-colors cursor-pointer">
                <X size={24} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-2">
                  <p>Your shopping bag is empty.</p>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div key={item.id + index} className="flex gap-4 items-start relative pb-6 border-b border-gray-50 last:border-0 last:pb-0">
                    {/* Item Image */}
                    <img src={item.image} alt={item.name} className="w-20 h-28 object-cover rounded-md bg-gray-100" />
                    
                    {/* Item Details */}
                    <div className="flex-1 text-sm pt-1">
                      <h4 className="font-semibold text-gray-800 line-clamp-2 mb-2 pr-6 leading-relaxed cursor-pointer hover:text-[#a83b5d]">
                        {item.name}
                      </h4>
                      <p className="text-gray-500 mb-1">Size : {item.selectedSize || "M"}</p>
                      
                      {/* Price specific formatting */}
                      <span className="font-bold text-gray-900 block mb-1">
                        ₹{(item.price * (item.qty || 1)).toFixed(2)}
                      </span>
                      <span className="text-gray-400 text-xs">
                        {item.qty || 1} x ₹{item.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Delete Item Button */}
                    <button 
                      onClick={() => onRemoveItem(index)} 
                      className="absolute right-0 top-1 text-gray-300 hover:text-rose-600 p-1 transition-colors cursor-pointer"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Sticky Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-gray-100 bg-white space-y-5">
                <div className="space-y-2.5">
                  <div className="flex justify-between text-[14px] text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-bold text-gray-900">₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[14px] text-gray-600">
                    <span>Coupon Discount</span>
                    <span className="font-bold text-gray-900">₹0.00</span>
                  </div>
                  <div className="flex justify-between text-[15px] font-bold text-gray-900 pt-3 border-t border-gray-100 mt-2">
                    <span>Total</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                </div>
                
                {/* Cart Action Buttons */}
                <div className="flex gap-3 pt-2">
                  <button 
                    onClick={onViewCart}
                    className="flex-1 py-3.5 bg-white border border-gray-200 text-gray-900 font-bold uppercase tracking-wider text-xs rounded hover:bg-gray-50 transition-colors text-center cursor-pointer"
                  >
                    View Cart
                  </button>
                  <button className="flex-1 py-3.5 bg-[#a83b5d] hover:bg-[#851835] text-white font-bold uppercase tracking-wider text-xs rounded transition-colors text-center cursor-pointer shadow-sm">
                    Checkout
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}