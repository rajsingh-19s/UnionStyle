import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
  return (
     <motion.div 
        initial={{ opacity: 0, y: -200 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 1.7 }}
        className="max-w-4xl mx-auto px-6 py-10"
      >
     
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:text-gray-900 transition-colors cursor-pointer">Home</Link>
        <span className="mx-1">/</span>
        <span className="text-gray-900 font-medium">Privacy Policy</span>
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold mb-8 uppercase tracking-wider text-gray-900">Privacy Policy</h1>
      
      <div className="space-y-8 text-sm md:text-base leading-relaxed text-gray-700 max-w-4xl">
        <p>At Union Style, your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your information when you use our website and services.</p>
        
        <div>
          <h2 className="text-xl font-bold mb-3 text-gray-900">Information We Collect</h2>
          <p className="mb-2">We collect the following information when you use our website:</p>
          <ul className="list-disc ml-6 space-y-1">
            <li>Full Name</li>
            <li>Email Address</li>
            <li>Shipping address</li>
            <li>Payment details</li>
            <li>Browsing/Device information</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3 text-gray-900">How We Use Your Information</h2>
          <p className="mb-2">We use your information to:</p>
          <ul className="list-disc ml-6 space-y-1">
            <li>Create and manage your account</li>
            <li>Provide customer support</li>
            <li>Enhance your website experience</li>
            <li>Send order updates and promotional offers</li>
            <li>Keep your data secure and maintain security</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3 text-gray-900">Payment Security</h2>
          <p>All online payments are processed through secure payment gateways. We do not store your card details on our servers.</p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3 text-gray-900">Cookies</h2>
          <p>Our website uses cookies to improve browsing experience, remember preferences, and analyze website traffic.</p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3 text-gray-900">Sharing of Information</h2>
          <p className="mb-2">We do not sell or rent your personal information. Information may only be shared with:</p>
          <ul className="list-disc ml-6 space-y-1">
            <li>Service partners</li>
            <li>Payment gateways</li>
            <li>Legal authorities when required by law</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3 text-gray-900">Data Protection</h2>
          <p>We implement appropriate security measures to protect your personal information from unauthorized access, misuse, or disclosure.</p>
        </div>
        
        <div>
          <h2 className="text-xl font-bold mb-3 text-gray-900">Your Rights</h2>
          <p>You have the right to request access to your personal information, request account deletion, or opt-out from marketing emails anytime.</p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3 text-gray-900">Children's Privacy</h2>
          <p>Our website offers kids' fashion products, but purchases must be made by adults or guardians.</p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3 text-gray-900">Changes to Privacy Policy</h2>
          <p>We may update this Privacy Policy at any time. Updated policies will be posted on this page.</p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3 text-gray-900">Contact Us</h2>
          <p>If you have any questions regarding this Privacy Policy, contact us through our website support page.</p>
        </div>
      </div>
    </motion.div>
  );
}