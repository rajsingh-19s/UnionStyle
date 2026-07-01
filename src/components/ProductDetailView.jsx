import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Truck, Headset, RotateCcw, ShieldCheck, ShoppingCart } from 'lucide-react';

export default function ProductDetailView({ product, onBack, onAddToCart }) {
  const [qty, setQty] = useState(1);
  
 
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : "M");

  const increment = () => setQty(prev => prev + 1);
  const decrement = () => setQty(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="max-w-[1300px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
      
      <div className="text-sm text-gray-500 mb-8 cursor-pointer hover:text-gray-900 transition-colors" onClick={onBack}>
        Home / {product.category || "Women"} / <span className="text-gray-900 line-clamp-1 sm:inline">{product.name}</span>
      </div>

      <div className="flex flex-col md:flex-row gap-10 md:gap-16">
        
        {/* Left Side: Product Image Carousel */}
        <div className="w-full md:w-[45%] relative group">
          <div className="aspect-[3/4] sm:aspect-[4/5] bg-gray-100 rounded-lg overflow-hidden relative">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover object-top" />
            <button className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow hover:bg-white text-gray-800 transition-colors cursor-pointer">
              <ChevronLeft size={24} />
            </button>
            <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow hover:bg-white text-gray-800 transition-colors cursor-pointer">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Right Side: Product Details */}
        <div className="w-full md:w-[55%] flex flex-col pt-2">
          <span className="bg-gray-100 text-gray-600 text-[11px] font-bold uppercase tracking-wider px-2 py-1 rounded inline-block w-fit mb-3">
            {product.category || "Women"}
          </span>
          
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 uppercase leading-snug">
            {product.name}
          </h1>
          
          <div className="flex items-center gap-2 mb-6">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className={i < Math.floor(product.rating || 5) ? "fill-amber-400" : "text-gray-300"} />
              ))}
            </div>
            <span className="text-sm text-gray-500 font-medium">({product.reviews || 0} Reviews)</span>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <span className="text-2xl font-bold text-gray-900">₹{product.price}</span>
            <span className="text-lg text-gray-400 line-through">₹{product.originalPrice}</span>
            <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded">
              {product.discount}
            </span>
          </div>

          {/* Size Selector */}
          <div className="mb-8">
            <p className="text-sm font-medium text-gray-900 mb-3">Size: <span className="font-bold">{selectedSize}</span></p>
            <div className="flex flex-wrap gap-3 ">
              {(product.sizes || ["M", "L", "XL", "XXL"]).map(size => (
                <button 
                  key={size} 
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 cursor-pointer rounded-full border flex items-center justify-center text-sm font-medium transition-all ${
                    selectedSize === size 
                      ? "border-gray-900 text-gray-900 bg-gray-50 shadow-sm" 
                      : "border-gray-200 text-gray-500 hover:border-gray-400"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="mb-10">
            <p className="text-sm font-medium text-gray-900 mb-3 ">Quantity:</p>
            <div className="flex items-center w-36 border border-gray-200 rounded-full h-12 bg-white">
              <button onClick={decrement}  className="cursor-pointer flex-1 flex justify-center text-gray-500 hover:text-gray-900 text-lg transition-colors">-</button>
              <span className="font-bold text-gray-900 w-8 text-center">{qty}</span>
              <button onClick={increment}   className="cursor-pointer flex-1 flex justify-center text-gray-500 hover:text-gray-900 text-lg transition-colors">+</button>
            </div>
          </div>

          {/* Call To Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button className="flex-1 bg-[#facc15] hover:bg-[#eab308] cursor-pointer text-gray-900 font-bold uppercase tracking-wider text-[13px] py-4 rounded-md transition-colors shadow-sm">
              Buy Now
            </button>
            <button 
              onClick={() => onAddToCart({ ...product, qty, selectedSize })} 
              className="flex-1 bg-[#a83b5d] hover:bg-[#851835] cursor-pointer text-white font-bold uppercase tracking-wider text-[13px] py-4 rounded-md transition-colors shadow-sm flex items-center justify-center gap-2.5"
            >
              <ShoppingCart size={18} /> Add to Cart
            </button>
          </div>

          {/* Product Feature Information Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-2 pt-8 border-t border-gray-100">
            <div className="flex flex-col items-center text-center group">
              <div className="w-12 h-12 rounded-full bg-yellow-50 flex items-center justify-center mb-3 text-gray-800 group-hover:scale-110 transition-transform">
                <Truck size={20} strokeWidth={1.5} />
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-gray-900">Free Shipping</span>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="w-12 h-12 rounded-full bg-yellow-50 flex items-center justify-center mb-3 text-gray-800 group-hover:scale-110 transition-transform">
                <Headset size={20} strokeWidth={1.5} />
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-gray-900">24x7 Support</span>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="w-12 h-12 rounded-full bg-yellow-50 flex items-center justify-center mb-3 text-gray-800 group-hover:scale-110 transition-transform">
                <RotateCcw size={20} strokeWidth={1.5} />
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-gray-900">7 Days Return</span>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="w-12 h-12 rounded-full bg-yellow-50 flex items-center justify-center mb-3 text-gray-800 group-hover:scale-110 transition-transform">
                <ShieldCheck size={20} strokeWidth={1.5} />
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-gray-900">Secure Payment</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}