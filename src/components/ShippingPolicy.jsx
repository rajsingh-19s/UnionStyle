import React, { useEffect } from 'react';
import { Mail, MapPin, Headset } from 'lucide-react';
import { motion } from 'framer-motion';


const headerVariant = { 
  hidden: { opacity: 0, y: 30 }, 
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } 
};
const gridVariant = { 
  hidden: { opacity: 0 }, 
  visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.1 } } 
};
const itemVariant = { 
  hidden: { opacity: 0, y: 40 }, 
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } 
};

export default function ContactUsView({ onNavigate }) {
 
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    setTimeout(() => {
      document.documentElement.style.scrollBehavior = 'smooth';
    }, 50);
  }, []);

  return (
    <div className="w-full bg-white flex flex-col overflow-hidden">
      
    
      <div className="w-full bg-gray-50 border-b border-gray-100 py-3.5 sm:py-4">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex items-center text-sm text-gray-500">
          <button onClick={() => onNavigate("Home")} className="hover:text-[#a83b5d] transition-colors cursor-pointer">
            Home
          </button>
          <span className="mx-2 font-medium">&gt;</span>
          <span className="text-gray-900">Contact Us</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 md:py-16 text-center w-full">
        <motion.div 
          variants={headerVariant} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 uppercase tracking-widest mb-2">
            WE ARE HAPPY TO ASSIST YOU
          </h2>
          <p className="text-gray-500 text-sm md:text-base mb-12">
            Here to help, anytime you need us.
          </p>
        </motion.div>

        <motion.div 
          variants={gridVariant} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto"
        >
          <motion.div variants={itemVariant} className="border border-gray-200 rounded-xl p-8 flex flex-col items-start text-left hover:shadow-md transition-shadow bg-white">
            <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center mb-6">
              <Mail size={20} className="text-gray-700" strokeWidth={1.5} />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Email</h4>
            <p className="text-sm text-gray-600">info@unionstylefashion.com</p>
          </motion.div>

          <motion.div variants={itemVariant} className="border border-gray-200 rounded-xl p-8 flex flex-col items-start text-left hover:shadow-md transition-shadow bg-white">
            <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center mb-6">
              <MapPin size={20} className="text-gray-700" strokeWidth={1.5} />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Address</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              B- 206 TRIDENT EMBASSY SEC - 1 GREATER NOIDA WEST PIN - 201306
            </p>
          </motion.div>

          <motion.div variants={itemVariant} className="border border-gray-200 rounded-xl p-8 flex flex-col items-start text-left hover:shadow-md transition-shadow bg-white">
            <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center mb-6">
              <Headset size={20} className="text-gray-700" strokeWidth={1.5} />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Phone</h4>
            <p className="text-sm text-gray-600">+91-8840210470</p>
          </motion.div>
        </motion.div>
      </div>

      <div className="bg-[#1c1c1c] w-full py-16 md:py-24 relative mt-4 flex-1">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 relative z-10">
          <motion.div 
            variants={headerVariant} 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white uppercase tracking-widest mb-3">
              CONTACT US
            </h2>
            <p className="text-gray-400 text-sm md:text-base">We'd love to hear from you!</p>
          </motion.div>

          {/* Form Container Reveal */}
          <motion.div 
            variants={itemVariant} 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-100px" }}
            className="bg-white rounded-2xl p-6 sm:p-10 shadow-2xl"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  className="w-full border border-gray-200 rounded-full px-6 py-3.5 text-sm focus:outline-none focus:border-[#a83b5d] transition-colors" 
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full border border-gray-200 rounded-full px-6 py-3.5 text-sm focus:outline-none focus:border-[#a83b5d] transition-colors" 
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input 
                  type="tel" 
                  placeholder="Phone Number" 
                  className="w-full border border-gray-200 rounded-full px-6 py-3.5 text-sm focus:outline-none focus:border-[#a83b5d] transition-colors" 
                />
                <input 
                  type="text" 
                  placeholder="Subject" 
                  className="w-full border border-gray-200 rounded-full px-6 py-3.5 text-sm focus:outline-none focus:border-[#a83b5d] transition-colors" 
                />
              </div>
              <textarea 
                placeholder="Write your message" 
                rows="5" 
                className="w-full border border-gray-200 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-[#a83b5d] transition-colors resize-none"
              ></textarea>
              <div className="flex justify-end mt-4">
                <button 
                  type="submit" 
                  className="bg-[#a83b5d] hover:bg-[#851835] text-white font-bold py-3.5 px-8 rounded-full text-sm transition-colors cursor-pointer shadow-md"
                >
                  Send Your Message
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}