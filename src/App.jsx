import React, { useState, useRef, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import SystemModal from './components/SystemModal';
import ProductDetailView from './components/ProductDetailView';
import ProductListingView from './components/ProductListingView';
import CartDrawer from './components/CartDrawer';
import CartView from './components/CartView';
import Footer from './components/Footer';
import AboutUs from './components/Aboutus'; 
import ContactUsView from './components/ContactUsView';
import PrivacyPolicy from './components/PrivacyPolicy'; 
import TermsAndConditions from './components/TermsAndConditions';
import ReturnPolicy from './components/ReturnPolicy';
import ShippingPolicy from './components/ShippingPolicy';
import ScrollToTop from './components/ScrollToTop'; // NEW: Imported the global scroll fixer
import { CATEGORIES, DESIGNERS_SPOTLIGHT, PRODUCTS, WATCH_AND_SHOP, CUSTOMER_VIDEOS, BLOGS, REVIEWS } from './data/storeData';
import { Star, ChevronLeft, ChevronRight, Play, User, Truck, Headset, RotateCcw, ShieldCheck } from 'lucide-react';

const headerVariant = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } };
const gridVariant = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } } };
const itemVariant = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } };

const heroImages = [
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1600&auto=format&fit=crop&q=80"
];

const reviewColors = ["bg-amber-50", "bg-blue-50", "bg-stone-50", "bg-green-50", "bg-rose-50"];

const HoverVideo = ({ src, isVertical }) => {
  const videoRef = useRef(null);
  return (
    <div className={`relative rounded-xl overflow-hidden shadow-md group cursor-pointer bg-gray-100 ${isVertical ? 'aspect-[9/16]' : 'aspect-video'}`} onMouseEnter={() => videoRef.current?.play()} onMouseLeave={() => videoRef.current?.pause()} onTouchStart={() => videoRef.current?.play()}>
      <video ref={videoRef} src={src} muted loop playsInline preload="auto" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500 cursor-pointer" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition-opacity duration-300">
        <div className="w-12 h-12 rounded-full bg-white/40 backdrop-blur-md flex items-center justify-center text-white shadow-lg cursor-pointer"><Play size={22} className="fill-white ml-1"/></div>
      </div>
    </div>
  );
};

const BlogPage = () => {
  return (
    <div className="bg-[#fcfaf5] min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.h2 variants={headerVariant} initial="hidden" animate="visible" className="text-center font-bold tracking-widest text-2xl sm:text-3xl md:text-4xl uppercase mb-12 text-gray-900">Our Style Blog</motion.h2>
        <motion.div variants={gridVariant} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOGS.map(blog => (
            <motion.div variants={itemVariant} key={blog.title} className="flex flex-col bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer">
              <div className="aspect-[16/9] overflow-hidden"><img src={blog.img} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/></div>
              <div className="p-6 flex flex-col flex-1">
                <span className="text-xs text-[#a83b5d] font-bold mb-2 tracking-widest uppercase">{blog.date}</span>
                <h4 className="font-serif text-xl font-bold text-gray-900 mb-3">{blog.title}</h4>
                <p className="text-sm text-gray-600 line-clamp-3 mb-6 font-light leading-relaxed">{blog.desc}</p>
                <button className="mt-auto self-start bg-[#a83b5d] hover:bg-[#851835] text-white text-[11px] font-bold px-5 py-2.5 rounded-md uppercase tracking-wider cursor-pointer transition-colors shadow-sm">Read Article</button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState("Home");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoggedIn] = useState(false); 
  const [modalConfig, setModalConfig] = useState({ open: false, title: "", msg: "" });
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const categoryRef = useRef(null);
  const reviewRef = useRef(null);

  const triggerAlert = (title, msg) => setModalConfig({ open: true, title, msg });
  const scrollCategories = (dir) => { if (categoryRef.current) categoryRef.current.scrollBy({ left: dir === 'left' ? -300 : 300, behavior: 'smooth' }); };
  const scrollReviews = (dir) => { if (reviewRef.current) { const scrollAmount = window.innerWidth < 768 ? window.innerWidth * 0.85 : 384; reviewRef.current.scrollBy({ left: dir === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' }); } };

  const handleWishlistClick = () => { if (!isLoggedIn) triggerAlert("WishList", "Please Login First to add items in wishlist."); };
  
  const handleAddToCart = (productToAdd) => {
    const qtyToAdd = productToAdd.qty || 1;
    const sizeToAdd = productToAdd.selectedSize || (productToAdd.sizes ? productToAdd.sizes[0] : "M");
    const existingIndex = cart.findIndex(item => item.id === productToAdd.id && item.selectedSize === sizeToAdd);
    
    if (existingIndex >= 0) {
      const newCart = [...cart];
      newCart[existingIndex].qty += qtyToAdd;
      setCart(newCart);
    } else {
      setCart([...cart, { ...productToAdd, qty: qtyToAdd, selectedSize: sizeToAdd }]);
    }
    setIsCartOpen(true);
  };

  const updateCartItemQty = (index, delta) => {
    const newCart = [...cart];
    if (newCart[index].qty + delta > 0) { newCart[index].qty += delta; setCart(newCart); }
  };

  useEffect(() => {
    const interval = setInterval(() => { setCurrentImageIndex((prevIndex) => prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1); }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const reviewInterval = setInterval(() => {
      if (reviewRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = reviewRef.current;
        if (scrollLeft >= scrollWidth - clientWidth - 10) { reviewRef.current.scrollTo({ left: 0, behavior: 'smooth' }); } 
        else { scrollReviews('right'); }
      }
    }, 4000); 
    return () => clearInterval(reviewInterval);
  }, []);

  const nextSlide = () => setCurrentImageIndex((prev) => (prev === heroImages.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentImageIndex((prev) => (prev === 0 ? heroImages.length - 1 : prev - 1));

  // FULLY UPDATED handleNavClick to ensure seamless navigation & scrolling
  const handleNavClick = (tabName) => {
    setSelectedProduct(null);
    setActiveTab(tabName);
    
    if (tabName === "Contact Us") {
      navigate("/contact");
    } else if (location.pathname !== "/") {
      navigate("/"); // Ensure we navigate back to the main view for product listings
    }
  };

  const renderProductGrid = (title, sectionFilter) => {
    const items = PRODUCTS.filter(p => sectionFilter ? p.section === sectionFilter : true).slice(0, 4);
    return (
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 border-b border-gray-100 overflow-hidden">
        {title && (<motion.h3 variants={headerVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="text-center font-bold tracking-widest text-xl sm:text-2xl md:text-3xl uppercase mb-10 text-gray-900">{title}</motion.h3>)}
        <motion.div variants={gridVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8">
          {items.map(prod => (
            <motion.div variants={itemVariant} key={prod.id} className="flex flex-col group bg-white border border-gray-50 rounded-lg pb-3 shadow-sm hover:shadow-md transition-shadow">
              <div onClick={() => setSelectedProduct(prod)} className="relative aspect-[3/4] rounded-t-lg bg-gray-100 overflow-hidden mb-3 cursor-pointer">
                <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                <span className="absolute top-2.5 left-2.5 bg-white/95 text-[#a83b5d] text-[10px] font-bold px-2 py-0.5 rounded shadow-2xs">{prod.discount}</span>
              </div>
              <div className="px-3 flex flex-col flex-1">
                <h4 onClick={() => setSelectedProduct(prod)} className="font-medium text-xs sm:text-sm text-gray-800 line-clamp-1 group-hover:text-[#a83b5d] cursor-pointer">{prod.name}</h4>
                <div className="flex items-center gap-1 my-1">{[...Array(5)].map((_, i) => (<Star key={i} size={11} className={i < Math.floor(prod.rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"} />))}</div>
                <div className="flex items-baseline gap-2 mb-3.5 mt-auto"><span className="font-bold text-sm text-gray-950">₹{prod.price}</span><span className="text-xs text-gray-400 line-through">₹{prod.originalPrice}</span></div>
                <button onClick={() => handleAddToCart(prod)} className="w-full py-2 bg-[#a83b5d] hover:bg-[#851835] text-white text-[11px] sm:text-xs uppercase font-semibold rounded shadow-sm transition-colors cursor-pointer">Quick Add</button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    );
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 flex flex-col relative">
      
      {/* NEW: Global Scroll listener to instantly snap to top on route change */}
      <ScrollToTop />

      <Navbar cartCount={cart.reduce((total, item) => total + (item.qty || 1), 0)} onSearch={setSearchQuery} onWishlistClick={handleWishlistClick} onCartClick={() => setIsCartOpen(true)} activeTab={activeTab} setActiveTab={handleNavClick} />

      <div className="flex-1 w-full">
        <Routes>
          <Route path="/" element={
            selectedProduct ? (
              <ProductDetailView product={selectedProduct} onBack={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} onWishlistClick={handleWishlistClick} />
            ) : activeTab === "Cart" ? (
              <CartView cart={cart} updateCartItemQty={updateCartItemQty} onRemoveItem={(i) => setCart(cart.filter((_, idx) => idx !== i))} onContinueShopping={() => handleNavClick("Home")} />
            ) : activeTab === "Home" && !searchQuery ? (
              <>
                <div className="relative w-full max-w-[98%] mx-auto mt-4 h-[380px] sm:h-[480px] md:h-[550px] bg-stone-900 rounded-3xl overflow-hidden flex items-center group cursor-pointer">
                  <AnimatePresence mode="popLayout">
                    <motion.img key={currentImageIndex} src={heroImages[currentImageIndex]} alt={`Hero ${currentImageIndex + 1}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="absolute inset-0 w-full h-full object-cover opacity-70" />
                  </AnimatePresence>
                  <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 text-white w-full flex flex-col items-end text-right pointer-events-none">
                    <span className="tracking-widest text-sm font-light block mb-1">27th - 28th April</span>
                    <h2 className="text-4xl sm:text-6xl font-serif mb-2">Courtyard By Ab...</h2>
                    <p className="text-2xl sm:text-4xl font-light mb-6">Flat <span className="font-bold">30% off</span></p>
                    <button className="border border-white px-7 py-2.5 tracking-widest text-xs uppercase hover:bg-white hover:text-black transition-all pointer-events-auto cursor-pointer">Shop Now &gt;</button>
                  </div>
                  <button onClick={prevSlide} className="absolute left-4 sm:left-8 w-10 h-10 bg-black/80 hover:bg-black text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 cursor-pointer"><ChevronLeft size={20} /></button>
                  <button onClick={nextSlide} className="absolute right-4 sm:right-8 w-10 h-10 bg-black/80 hover:bg-black text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 cursor-pointer"><ChevronRight size={20} /></button>
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center space-x-2 z-20">
                    {heroImages.map((_, index) => (<button key={index} onClick={() => setCurrentImageIndex(index)} className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${currentImageIndex === index ? "w-8 bg-black opacity-80" : "w-2.5 bg-white opacity-70 hover:opacity-100"}`} />))}
                  </div>
                </div>
                
                <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 border-b border-gray-100 text-center overflow-hidden">
                  <motion.h3 variants={headerVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center font-bold tracking-widest text-xl sm:text-2xl md:text-3xl uppercase mb-10 text-gray-900">SHOP BY CATEGORY</motion.h3>
                  <motion.div variants={gridVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} ref={categoryRef} className="flex justify-start sm:justify-between items-center gap-6 overflow-x-auto pb-6 scrollbar-none scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    {CATEGORIES.map(cat => (
                      <motion.div variants={itemVariant} key={cat.name} onClick={() => handleNavClick(cat.name)} className="flex flex-col items-center gap-2.5 shrink-0 cursor-pointer group w-28">
                        <div className="w-24 h-24 rounded-full overflow-hidden border border-gray-200 group-hover:border-[#a83b5d] transition-all shadow-xs"><img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/></div>
                        <span className="text-[11px] font-medium text-gray-700 group-hover:text-[#a83b5d] truncate w-full">{cat.name}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                  <div className="flex justify-center gap-3 mt-2">
                    <button onClick={() => scrollCategories('left')} className="p-2 rounded-full border border-gray-200 hover:bg-gray-50 text-gray-600 cursor-pointer"><ChevronLeft size={16}/></button>
                    <button onClick={() => scrollCategories('right')} className="p-2 rounded-full border border-gray-200 hover:bg-gray-50 text-gray-600 cursor-pointer"><ChevronRight size={16}/></button>
                  </div>
                </section>

                <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 border-b border-gray-100 overflow-hidden">
                  <motion.h3 variants={headerVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="text-center font-bold tracking-widest text-xl sm:text-2xl md:text-3xl uppercase mb-10 text-gray-900">DESIGNERS IN THE SPOTLIGHT</motion.h3>
                  <motion.div variants={gridVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {DESIGNERS_SPOTLIGHT.map(spot => (
                      <motion.div variants={itemVariant} key={spot.title} className="relative aspect-[3/4] rounded-lg overflow-hidden group cursor-pointer shadow-md">
                        <img src={spot.img} alt={spot.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6"><h4 className="text-white font-serif text-xl sm:text-2xl tracking-wide">{spot.title}</h4></div>
                      </motion.div>
                    ))}
                  </motion.div>
                </section>

                {renderProductGrid("NEW ARRIVALS", "New Arrivals")}
                {renderProductGrid("BEST SELLER", "Best Seller")}
                <div className="text-center pt-10 pb-2"><h3 className="text-center font-bold tracking-widest text-xl sm:text-2xl md:text-3xl uppercase text-gray-900">FLASH FASHION DEAL</h3><span className="text-xs text-gray-500 border-b-2 border-gray-800 pb-1 font-medium inline-block mt-2 uppercase">Women</span></div>
                {renderProductGrid("", "Flash Deals")}

                <section className="py-14 bg-gray-50 border-t border-b border-gray-100 overflow-hidden">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <motion.h3 variants={headerVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center font-bold tracking-widest text-xl sm:text-2xl md:text-3xl uppercase mb-10 text-gray-900">WATCH AND SHOP</motion.h3>
                    <motion.div variants={gridVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                      {WATCH_AND_SHOP.map((videoSrc, idx) => (<motion.div variants={itemVariant} key={idx}><HoverVideo src={videoSrc} isVertical={true} /></motion.div>))}
                    </motion.div>
                  </div>
                </section>

                <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 text-center border-b border-gray-100 overflow-hidden">
                  <motion.h3 variants={headerVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center font-bold tracking-widest text-xl sm:text-2xl md:text-3xl uppercase mb-8 text-gray-900">SHOP BY BRANDS</motion.h3>
                  <motion.div variants={itemVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex justify-center">
                    <div className="w-48 h-32 bg-white border border-gray-200 rounded-xl shadow-sm flex items-center justify-center p-6 hover:shadow-md transition-shadow cursor-pointer"><img src="/UnionStyleLogo.png" alt="Brand" className="w-full h-full object-contain" /></div>
                  </motion.div>
                </section>

                <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 border-b border-gray-100 overflow-hidden">
                  <motion.h3 variants={headerVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center font-bold tracking-widest text-xl sm:text-2xl md:text-3xl uppercase mb-10 text-gray-900">CUSTOMER REVIEW VIDEOS</motion.h3>
                  <motion.div variants={gridVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                    {CUSTOMER_VIDEOS.map((videoSrc, idx) => (<motion.div variants={itemVariant} key={idx}><HoverVideo src={videoSrc} isVertical={false} /></motion.div>))}
                  </motion.div>
                </section>

                <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 overflow-hidden">
                  <motion.h3 variants={headerVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center font-bold tracking-widest text-xl sm:text-2xl md:text-3xl uppercase mb-10 text-gray-900">LATEST BLOG</motion.h3>
                  <motion.div variants={gridVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {BLOGS.map(blog => (
                      <motion.div variants={itemVariant} key={blog.title} className="flex flex-col border border-gray-100 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-shadow cursor-pointer">
                        <div className="aspect-[16/9] overflow-hidden"><img src={blog.img} alt={blog.title} className="w-full h-full object-cover"/></div>
                        <div className="p-6 flex flex-col flex-1">
                          <span className="text-xs text-gray-400 mb-2">{blog.date}</span>
                          <h4 className="font-serif text-lg font-bold text-gray-900 mb-2.5">{blog.title}</h4>
                          <p className="text-xs text-gray-600 line-clamp-2 mb-6 font-light">{blog.desc}</p>
                          <button onClick={() => { navigate('/blog'); window.scrollTo(0, 0); }} className="mt-auto self-start bg-[#a83b5d] hover:bg-[#851835] text-white text-[10px] font-bold px-4 py-2 rounded-full uppercase tracking-wider cursor-pointer transition-colors">Read More &gt;</button>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </section>

                <section className="py-20 bg-[url('/Footer.png')] bg-cover bg-center bg-no-repeat relative overflow-hidden">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                    <motion.h3 variants={headerVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center font-bold tracking-widest text-xl sm:text-2xl md:text-3xl uppercase mb-12 text-gray-900">OUR CUSTOMERS REVIEWS</motion.h3>
                    <motion.div variants={gridVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} ref={reviewRef} className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                      {REVIEWS.map((rev, idx) => (
                        <motion.div variants={itemVariant} key={idx} className={`min-w-[85vw] sm:min-w-[360px] max-w-[360px] snap-center shrink-0 p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start text-left ${reviewColors[idx % reviewColors.length]}`}>
                          <div className="flex items-center gap-3 mb-4"><div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center shadow-sm"><User size={24} /></div><h5 className="font-bold text-[15px] text-gray-900">{rev.name}</h5></div>
                          <div className="flex items-center gap-2 mb-4"><div className="flex text-amber-400">{[...Array(rev.rating)].map((_, i) => (<Star key={i} size={16} className="fill-amber-400" />))}</div><span className="text-sm font-bold text-gray-700">{rev.rating}.0</span></div>
                          <p className="text-[14px] text-gray-700 font-medium leading-relaxed mb-6 flex-1">"{rev.text}"</p>
                          <span className="text-[13px] text-gray-400 font-medium mt-auto">{rev.date || "22 May, 2026"}</span>
                        </motion.div>
                      ))}
                    </motion.div>
                    <div className="flex justify-center items-center gap-4 mt-8">
                      <button onClick={() => scrollReviews('left')} className="w-10 h-10 rounded-full bg-[#a83b5d] hover:bg-[#851835] text-white flex items-center justify-center transition-colors shadow-md focus:outline-none cursor-pointer"><ChevronLeft size={20} /></button>
                      <button onClick={() => scrollReviews('right')} className="w-10 h-10 rounded-full bg-[#a83b5d] hover:bg-[#851835] text-white flex items-center justify-center transition-colors shadow-md focus:outline-none cursor-pointer"><ChevronRight size={20} /></button>
                    </div>
                  </div>
                </section>
              </>
            ) : (
              <ProductListingView activeTab={activeTab} searchQuery={searchQuery} onProductClick={setSelectedProduct} onQuickAdd={handleAddToCart} />
            )
          } />
          
          <Route path="/about" element={<AboutUs />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactUsView onNavigate={handleNavClick} />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsAndConditions />} />
          <Route path="/return-policy" element={<ReturnPolicy />} />
          <Route path="/shipping-policy" element={<ShippingPolicy />} />
        </Routes>
      </div>

      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cart={cart} onRemoveItem={(i) => setCart(cart.filter((_, idx) => idx !== i))} onViewCart={() => { setIsCartOpen(false); setActiveTab("Cart"); setSelectedProduct(null); navigate("/"); }} />
      <SystemModal isOpen={modalConfig.open} title={modalConfig.title} message={modalConfig.msg} onClose={() => setModalConfig({ ...modalConfig, open: false })} />
    </div>
  );
}