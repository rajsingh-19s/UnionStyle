import React from 'react';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TermsAndConditions() {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, y: -200 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 1.7 }}
      className="max-w-4xl mx-auto px-6 py-10"
    >
     
      <div 
        className="flex items-center gap-2 text-sm text-gray-500 cursor-pointer w-fit hover:text-gray-800 mb-8" 
        onClick={() => navigate("/")}
      >
        <Home size={16} /> <span>Home</span> <span className="text-gray-400">•</span> <span className="text-gray-900">Terms & Conditions</span>
      </div>

      <h1 className="text-3xl font-bold mb-6 uppercase tracking-widest">Terms & Conditions</h1>
      <p className="text-gray-600 mb-6">Welcome to Union Style. By accessing and using our website, you agree to comply with the following Terms & Conditions. Please read them carefully.</p>
      
      <div className="space-y-6 text-gray-800">
        <h2 className="text-xl font-bold">1. General</h2>
        <p>Union Style is an online fashion store offering clothing and fashion products for Men, Women, and Kids. By using this website, you confirm that you are legally eligible to enter into this agreement.</p>
        
        <h2 className="text-xl font-bold">2. Products & Pricing</h2>
        <p>We strive to ensure all product details, images, descriptions, sizes, and pricing are accurate. However, product colors may slightly vary due to screen settings. Prices may change without prior notice.</p>
        
        <h2 className="text-xl font-bold">3. Orders & Payments</h2>
        <p>Orders are confirmed only after successful payment verification. We reserve the right to cancel suspicious or fraudulent orders.</p>
        
        <h2 className="text-xl font-bold">4. User Accounts</h2>
        <p>Users are responsible for maintaining the confidentiality of their account credentials.</p>
      </div>
    </motion.div>
  );
}