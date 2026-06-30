import React from 'react';
import { Trash2, ArrowRight, Home, Minus, Plus } from 'lucide-react';

export default function CartView({ cart, updateCartItemQty, onRemoveItem, onContinueShopping }) {
  const subtotal = cart.reduce((acc, item) => acc + (item.price * (item.qty || 1)), 0);

  return (
    <div className="max-w-[1300px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 cursor-pointer w-fit hover:text-gray-800 transition-colors" onClick={onContinueShopping}>
        <Home size={16} /> <span>Home</span> <span className="text-gray-400">•</span> <span className="text-gray-900">Cart</span>
      </div>

      <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
        Cart <span className="text-gray-500 font-normal text-lg">({cart.length} items)</span>
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Side - Cart Items Table */}
        <div className="flex-1">
          {cart.length === 0 ? (
            <div className="text-center py-16 bg-gray-50 rounded-xl border border-gray-100">
              <p className="text-gray-500 mb-6 text-lg">Your cart is currently empty.</p>
              <button onClick={onContinueShopping} className="px-8 py-3 bg-[#a83b5d] text-white rounded-md text-sm font-bold tracking-wide cursor-pointer hover:bg-[#851835] transition-colors shadow-sm">
                Return to Shop
              </button>
            </div>
          ) : (
            <div className="border border-gray-100 rounded-xl overflow-hidden shadow-sm bg-white">
              {/* Desktop Table Header */}
              <div className="hidden md:grid grid-cols-12 gap-4 bg-gray-50 p-4 text-sm font-bold text-gray-700 border-b border-gray-100">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-1 text-center">Total Price</div>
                <div className="col-span-1 text-center">Action</div>
              </div>

              {/* Cart Items List */}
              <div className="divide-y divide-gray-100">
                {cart.map((item, index) => (
                  <div key={item.id + index} className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 md:p-6 items-center relative">
                    
                    {/* Product Info */}
                    <div className="col-span-1 md:col-span-6 flex gap-4 md:gap-6">
                      <img src={item.image} alt={item.name} className="w-20 h-24 sm:w-24 sm:h-32 object-cover rounded-md border border-gray-100 bg-gray-50 shrink-0" />
                      <div className="flex flex-col justify-center">
                        <h4 className="font-bold text-gray-800 text-[13px] sm:text-sm line-clamp-2 hover:text-[#a83b5d] cursor-pointer mb-2 pr-6 md:pr-4">
                          {item.name}
                        </h4>
                        <p className="text-gray-500 text-xs sm:text-sm mb-1">Size: {item.selectedSize || "M"}</p>
                        <p className="text-gray-400 text-xs">{item.qty || 1} x ₹{item.price.toFixed(2)}</p>
                      </div>
                    </div>

                    {/* Desktop Price */}
                    <div className="hidden md:block col-span-2 text-center font-bold text-gray-900 text-sm">
                      ₹{item.price.toFixed(2)}
                    </div>

                    {/* Quantity Controls */}
                    <div className="col-span-1 md:col-span-2 flex justify-start md:justify-center items-center mt-2 md:mt-0">
                      <div className="flex items-center border border-gray-200 rounded-full h-9 bg-white w-28">
                        <button onClick={() => updateCartItemQty(index, -1)} className="flex-1 flex justify-center text-gray-500 hover:text-gray-900 cursor-pointer transition-colors">
                          <Minus size={14} />
                        </button>
                        <span className="font-bold text-gray-900 text-sm w-8 text-center">{item.qty || 1}</span>
                        <button onClick={() => updateCartItemQty(index, 1)} className="flex-1 flex justify-center text-gray-500 hover:text-gray-900 cursor-pointer transition-colors">
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Desktop Total Price */}
                    <div className="hidden md:block col-span-1 text-center font-bold text-gray-900 text-sm">
                      ₹{(item.price * (item.qty || 1)).toFixed(2)}
                    </div>

                    {/* Delete Action */}
                    <div className="absolute top-4 right-4 md:static md:col-span-1 flex justify-end md:justify-center">
                      <button onClick={() => onRemoveItem(index)} className="text-gray-400 hover:text-rose-600 p-2 cursor-pointer transition-colors rounded-full hover:bg-rose-50">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Side - Order Summary */}
        {cart.length > 0 && (
          <div className="w-full lg:w-[380px] shrink-0">
            <div className="border border-gray-100 rounded-xl p-6 sm:p-8 shadow-sm bg-white sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h3>
              
              <div className="flex rounded-md overflow-hidden border border-gray-200 mb-6 bg-gray-50 focus-within:border-gray-300 transition-colors">
                <input type="text" placeholder="Coupon Code" className="flex-1 px-4 py-2.5 text-sm outline-none bg-transparent" />
                <button className="bg-[#b35e72] hover:bg-[#a83b5d] text-white px-6 py-2.5 text-sm font-bold transition-colors cursor-pointer">
                  Apply
                </button>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Sub-Total</span>
                  <span className="font-bold text-gray-900">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[15px] font-bold text-gray-900 pt-5 border-t border-gray-100">
                  <span>Total</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button className="w-full py-3.5 bg-[#b35e72] hover:bg-[#a83b5d] text-white font-bold tracking-wide text-sm rounded-md transition-colors cursor-pointer shadow-sm">
                  Proceed to checkout
                </button>
                <button onClick={onContinueShopping} className="w-full py-3.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-800 font-bold tracking-wide text-sm rounded-md flex items-center justify-center gap-2 transition-colors cursor-pointer">
                  Continue Shopping <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}