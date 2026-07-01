import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, ShoppingCart, User, ChevronDown, Phone, Menu, X, Heart } from 'lucide-react';
import { TOP_BAR_TEXT } from '../data/storeData';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ cartCount, onSearch, onWishlistClick, onCartClick, activeTab, setActiveTab }) {
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
 
  const [showWomenMenu, setShowWomenMenu] = useState(false);
  
  const location = useLocation(); 

  const navLinks = ["Home", "Women", "Men", "Kids", "New Arrivals", "Best Seller", "All Products", "Contact Us"];

  const handleMobileNavClick = (link) => {
    setActiveTab(link);
    setMobileMenuOpen(false);
  };

  const isLinkActive = (link) => {
    if (link === "Contact Us" && location.pathname === "/contact") return true;
    if (link !== "Contact Us" && location.pathname === "/" && activeTab === link) return true;
    return false;
  };

 
  const handleWomenMenuClick = (tabName) => {
    setActiveTab(tabName);
    setShowWomenMenu(false); 
  };

  return (
    <>
      <header className="w-full bg-white relative z-40">
        <div className="bg-[#a83b5d] text-white text-[10px] sm:text-xs px-3 sm:px-6 py-2 flex justify-between items-center font-light">
          <div className="hidden sm:flex gap-4 cursor-pointer">
            <span className="hover:underline" onClick={() => setActiveTab("Women")}>Women</span>
            <span className="hover:underline" onClick={() => setActiveTab("Men")}>Men</span>
            <span className="hover:underline" onClick={() => setActiveTab("Kids")}>Kids</span>
          </div>
          <p className="truncate max-w-[220px] sm:max-w-xl text-center flex-1">
            {TOP_BAR_TEXT || "For styling assistance & customization"}
          </p>
          <div className="flex items-center gap-1.5 cursor-pointer hover:underline shrink-0">
            <Phone size={12} />
            <span className="hidden sm:inline">Call Now Whatsapp +91-8840210470</span>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4 sm:gap-8">
          <div className="flex items-center gap-4 shrink-0">
            <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden text-gray-700 p-1 cursor-pointer">
              <Menu size={24} />
            </button>
            <div onClick={() => setActiveTab("Home")} className="cursor-pointer flex items-center justify-center">
              <img src="/UnionStyleLogo.png" alt="Union Style" className="h-12 sm:h-14 w-auto object-contain" />
            </div>
          </div>

          <div className="hidden md:block flex-1 max-w-2xl relative mx-auto">
            <input 
              type="text" value={query} onChange={(e) => { setQuery(e.target.value); onSearch(e.target.value); }}
              placeholder="Search for the items" 
              className="w-full pl-6 pr-12 py-2.5 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:border-[#a83b5d] transition-colors shadow-sm"
            />
            <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>

          <div className="flex items-center gap-6 sm:gap-8 text-[13px] font-medium text-gray-700 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 cursor-pointer hover:text-[#a83b5d] transition-colors">
              <User size={18} strokeWidth={1.5} />
              <span>Account</span>
              <ChevronDown size={14} strokeWidth={1.5} />
            </div>
            <div onClick={onCartClick} className="flex items-center gap-1.5 cursor-pointer hover:text-[#a83b5d] transition-colors">
              <ShoppingCart size={18} strokeWidth={1.5} />
              <span><span className="hidden sm:inline">Cart</span>({cartCount})</span>
            </div>
            <div onClick={onWishlistClick} className="flex items-center gap-1.5 cursor-pointer hover:text-[#a83b5d] transition-colors">
              <Heart size={18} strokeWidth={1.5} />
              <span className="hidden sm:inline">Wishlist</span>
            </div>
          </div>
        </div>
      </header>

      <nav className="hidden lg:flex justify-center gap-10 py-3 text-[14px] font-semibold text-gray-800 sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm w-full">
        {navLinks.map((link) => (
          link === "Women" ? (
            
            <div 
              key={link} 
              className="cursor-pointer"
              onMouseEnter={() => setShowWomenMenu(true)}
              onMouseLeave={() => setShowWomenMenu(false)}
            >
              <button 
                onClick={() => handleWomenMenuClick(link)} 
                className={`flex items-center gap-1 hover:text-[#a83b5d] py-1 transition-colors cursor-pointer ${isLinkActive(link) ? "text-[#a83b5d]" : ""}`}
              >
                {link} <ChevronDown size={14} className={`${showWomenMenu ? "rotate-180" : ""} transition-transform duration-200`} />
              </button>
              
              <div className={`absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-10 transition-all duration-300 z-50 rounded-b-xl cursor-default ${showWomenMenu ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}>
                <div className="max-w-[1400px] mx-auto px-6 flex gap-32">
                  <div className="text-left w-64">
                    <h3 className="text-xs font-bold text-gray-900 mb-5 uppercase tracking-wider">Indian & Fusion Wear</h3>
                    <ul className="flex flex-col gap-3.5 text-[14px] text-gray-600 font-normal">
                      {["Dress Materials", "Ethnic Wear", "Gown", "Jackets", "Kurta Sets & Suits", "Kurtis", "Leggings", "Lehenga", "Skirts"].map(sub => (
                        <li key={sub} onClick={() => handleWomenMenuClick(sub)} className="hover:text-[#a83b5d] cursor-pointer transition-colors">{sub}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-left w-64">
                    <h3 className="text-xs font-bold text-gray-900 mb-5 uppercase tracking-wider">Western Wear</h3>
                    <ul className="flex flex-col gap-3.5 text-[14px] text-gray-600 font-normal">
                      {["Dresses", "Jeans", "Tops", "Tshirts"].map(sub => (
                        <li key={sub} onClick={() => handleWomenMenuClick(sub)} className="hover:text-[#a83b5d] cursor-pointer transition-colors">{sub}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <button key={link} onClick={() => setActiveTab(link)} className={`hover:text-[#a83b5d] py-1 transition-colors cursor-pointer ${isLinkActive(link) ? "text-[#a83b5d]" : ""}`}>
              {link}
            </button>
          )
        ))}
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 bg-black/50 z-50 lg:hidden cursor-pointer" />
            <motion.div initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="fixed left-0 top-0 bottom-0 w-[80%] max-w-[300px] bg-white z-50 shadow-2xl flex flex-col lg:hidden">
              <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <span className="font-bold text-gray-900 tracking-widest uppercase">Menu</span>
                <button onClick={() => setMobileMenuOpen(false)} className="p-1 text-gray-500 hover:text-gray-900 cursor-pointer">
                  <X size={24} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto py-2">
                {navLinks.map((link) => (
                  <button key={link} onClick={() => handleMobileNavClick(link)} className={`w-full text-left px-6 py-4 border-b border-gray-50 font-medium cursor-pointer transition-colors ${isLinkActive(link) ? "text-[#a83b5d] bg-rose-50/50" : "text-gray-700 hover:bg-gray-50"}`}>
                    {link}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}