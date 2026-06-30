import React from 'react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#fcfaf5] text-gray-800 overflow-hidden pb-16 md:pb-0">
      
      {/* Background Image restricted to the bottom padding area so it doesn't overlap text */}
      <div 
        className="absolute bottom-16 md:bottom-0 left-0 w-full h-[350px] md:h-[550px] bg-cover bg-bottom bg-no-repeat pointer-events-none z-0" 
        style={{ backgroundImage: "url('/Footer.png')" }}
      >
        {/* Smooth gradient fade to blend the image into the solid background above */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#fcfaf5] via-[#fcfaf5]/40 to-transparent h-32 md:h-48"></div>
      </div>

      {/* Top Newsletter Strip */}
      <div className="py-12 border-b border-gray-200 relative z-10 bg-[#fcfaf5]">
        <div className="max-w-xl mx-auto text-center px-6">
          <h3 className="text-lg font-black tracking-widest uppercase text-gray-900 mb-2">SUBSCRIBE TO OUR NEWSLETTER</h3>
          <p className="text-gray-600 mb-6 font-medium text-sm">Stay updated! Subscribe to our mailing list for news, updates, and exclusive offers.</p>
          <div className="flex gap-2 max-w-md mx-auto shadow-sm">
            <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-2.5 bg-white border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#9f2042]" />
            <button className="bg-[#9f2042] text-white font-bold px-6 py-2.5 rounded-md uppercase tracking-wider hover:bg-[#851835] transition-colors text-sm">Subscribe</button>
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="max-w-[85rem] mx-auto px-4 md:px-6 pt-12 pb-72 md:pb-[26rem] grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-10 relative z-10">
        
        {/* Column 1: Brand Info */}
        <div className="col-span-2 lg:col-span-1 pr-0 md:pr-4">
          <div className="mb-5">
            <img src="/UnionStyleLogo.png" alt="Union Style" className="h-14 object-contain" />
          </div>
          <p className="text-gray-900 font-medium text-sm leading-relaxed">
            At Union Style, we bring modern fashion trends for Men, Women, and Kids with premium quality, stylish collections, and affordable prices. Our mission is to make fashion comfortable, confident, and accessible for everyone.
          </p>
        </div>

        {/* Column 2: About */}
        <div className="col-span-1 lg:pl-4">
          <div className="border-b border-gray-200 pb-2 mb-5">
            <h4 className="font-bold text-gray-950 text-base md:text-lg">About</h4>
          </div>
          <ul className="text-gray-900 space-y-4 text-sm font-bold">
            <li className="flex items-center hover:text-[#9f2042] cursor-pointer transition-colors group">
              <svg className="w-3.5 h-3.5 mr-2.5 text-gray-600 shrink-0 group-hover:text-[#9f2042]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              About Us
            </li>
            <li className="flex items-center hover:text-[#9f2042] cursor-pointer transition-colors group">
              <svg className="w-3.5 h-3.5 mr-2.5 text-gray-600 shrink-0 group-hover:text-[#9f2042]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              Blog
            </li>
            <li className="flex items-center hover:text-[#9f2042] cursor-pointer transition-colors group">
              <svg className="w-3.5 h-3.5 mr-2.5 text-gray-600 shrink-0 group-hover:text-[#9f2042]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              Contact Us
            </li>
          </ul>
        </div>

        {/* Column 3: Help */}
        <div className="col-span-1">
          <div className="border-b border-gray-200 pb-2 mb-5">
            <h4 className="font-bold text-gray-950 text-base md:text-lg">May We Help You?</h4>
          </div>
          <ul className="text-gray-900 space-y-4 text-sm font-bold">
            <li className="flex items-center hover:text-[#9f2042] cursor-pointer transition-colors group">
              <svg className="w-3.5 h-3.5 mr-2.5 text-gray-600 shrink-0 group-hover:text-[#9f2042]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              Privacy Policy
            </li>
            <li className="flex items-center hover:text-[#9f2042] cursor-pointer transition-colors group">
              <svg className="w-3.5 h-3.5 mr-2.5 text-gray-600 shrink-0 group-hover:text-[#9f2042]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              Term & Condition
            </li>
            <li className="flex items-center hover:text-[#9f2042] cursor-pointer transition-colors group">
              <svg className="w-3.5 h-3.5 mr-2.5 text-gray-600 shrink-0 group-hover:text-[#9f2042]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              Return & Refund Policy
            </li>
            <li className="flex items-center hover:text-[#9f2042] cursor-pointer transition-colors group">
              <svg className="w-3.5 h-3.5 mr-2.5 text-gray-600 shrink-0 group-hover:text-[#9f2042]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              Shipping Policy
            </li>
          </ul>
        </div>

        {/* Column 4 & 5 Combined Wrapper for Mobile 2-Col Layout */}
        <div className="col-span-2 lg:col-span-1 grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-10">
          
          {/* Contact Us (Socials) */}
          <div className="col-span-1">
            <div className="border-b border-gray-200 pb-2 mb-5">
              <h4 className="font-bold text-gray-950 text-base md:text-lg">Contact Us</h4>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {/* Facebook */}
              <div className="w-8 h-8 rounded-full bg-[#1877F2] text-white flex items-center justify-center cursor-pointer hover:opacity-90 shadow-sm">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
              </div>
              {/* Instagram */}
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center cursor-pointer hover:opacity-90 shadow-sm">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </div>
              {/* LinkedIn */}
              <div className="w-8 h-8 rounded-full bg-[#0A66C2] text-white flex items-center justify-center cursor-pointer hover:opacity-90 shadow-sm">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </div>
              {/* YouTube */}
              <div className="w-8 h-8 rounded-full bg-[#FF0000] text-white flex items-center justify-center cursor-pointer hover:opacity-90 shadow-sm">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
              </div>
            </div>
          </div>

          {/* We Accept */}
          <div className="col-span-1">
            <div className="border-b border-gray-200 pb-2 mb-5">
              <h4 className="font-bold text-gray-950 text-base md:text-lg">We Accept</h4>
            </div>
            <div className="flex flex-col gap-2 w-full max-w-[280px]">
              {/* Top row */}
              <div className="flex justify-between items-center bg-white px-2 py-1.5 rounded shadow-sm border border-gray-200">
                 <span className="text-[#1a1f71] font-black italic text-sm md:text-lg tracking-tighter">VISA</span>
                 <span className="text-[#e26922] font-black italic text-sm md:text-lg tracking-tighter flex items-center"><span className="text-[#057654]">U</span>P<span className="text-[#057654]">I</span></span>
                 <span className="text-[#103a80] font-black italic text-sm md:text-lg tracking-tighter">Ru<span className="text-[#e26922]">Pay</span></span>
              </div>
              {/* Middle row */}
              <div className="flex flex-wrap gap-1.5">
                {["AMEX", "Diners", "Mastercard", "Maestro", "Discover", "JCB", "UnionPay"].map(method => (
                  <span key={method} className="px-1.5 py-0.5 bg-white border border-gray-200 rounded text-[9px] md:text-[10px] font-bold text-gray-700 shadow-sm">{method}</span>
                ))}
              </div>
              {/* Bottom row */}
              <div className="flex flex-wrap gap-1.5 mt-0.5">
                {["G Pay", "PhonePe", "Paytm", "BHIM", "PayPal", "amazon pay"].map(method => (
                  <span key={method} className="px-1.5 py-0.5 bg-white border border-gray-200 rounded text-[9px] md:text-[10px] font-bold text-gray-700 shadow-sm">{method}</span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll to Top Button */}
      <button 
        onClick={scrollToTop}
        className="absolute bottom-20 md:bottom-[4.5rem] right-4 md:right-10 w-11 h-11 bg-[#bc687f] hover:bg-[#9f2042] text-white rounded-full flex items-center justify-center shadow-xl transition-all z-30"
        aria-label="Scroll to top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
        </svg>
      </button>

      {/* Mobile Sticky Bottom Navigation Bar (Hidden on Desktop) */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 flex justify-between items-center px-6 py-2.5 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] pb-safe">
        <div className="flex flex-col items-center text-gray-700 hover:text-[#9f2042] cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mb-0.5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>
          <span className="text-[10px] font-semibold">Home</span>
        </div>
        <div className="flex flex-col items-center text-gray-700 hover:text-[#9f2042] cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mb-0.5"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
          <span className="text-[10px] font-semibold">Wishlist</span>
        </div>
        <div className="flex flex-col items-center text-gray-700 hover:text-[#9f2042] cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mb-0.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>
          <span className="text-[10px] font-semibold">Login</span>
        </div>
        <div className="flex flex-col items-center text-gray-700 hover:text-[#9f2042] cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mb-0.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" /></svg>
          <span className="text-[10px] font-semibold">Contact</span>
        </div>
      </div>

     
      <div className="relative z-20 text-center py-3 bg-[#bd5774] text-white text-sm md:text-base font-medium tracking-wide mb-14 md:mb-0">
        2026 Copyright By Unionstyle All Rights Reserved.
      </div>
    </footer>
  );
}