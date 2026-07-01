import React from 'react';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ReturnPolicy() {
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
        <Home size={16} /> <span>Home</span> <span className="text-gray-400">•</span> <span className="text-gray-900">Return Policy</span>
      </div>

      <h1 className="text-3xl font-bold mb-6 uppercase tracking-widest">Return Policy</h1>
      <p className="text-gray-600 mb-6">At Union Style, customer satisfaction is our priority. If you are not completely satisfied with your purchase, we are here to help.</p>
      
      <div className="space-y-6 text-gray-800">
        <h2 className="text-xl font-bold">Return Eligibility</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>Products may be eligible for return if:</li>
          <li>Return request is made within 7 days of delivery</li>
          <li>Item is unused, unwashed, and undamaged</li>
          <li>Original tags and packaging are intact</li>
          <li>Product is returned in original condition</li>
        </ul>
        
        <h2 className="text-xl font-bold">Non-Returnable Items</h2>
        <p>The following items may not be eligible for return or exchange:</p>
        <ul className="list-disc ml-6 space-y-2">
          <li>Innerwear and lingerie products</li>
          <li>Accessories and jewelry</li>
          <li>Sale or clearance items</li>
          <li>Customized or altered products</li>
        </ul>

        <h2 className="text-xl font-bold">Return Process</h2>
        <p>To request a return, contact our customer support team with your order details and reason for return. Our team will review and approve the request. After approval, return instructions will be provided.</p>

        <h2 className="text-xl font-bold">Exchange Policy</h2>
        <p>Eligible products can be exchanged based on size or availability.</p>
      </div>
    </motion.div>
  );
}