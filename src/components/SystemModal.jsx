import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

export default function SystemModal({ isOpen, onClose, title, message }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="bg-white rounded-lg p-8 max-w-md w-full shadow-2xl flex flex-col items-center text-center mx-4"
        >
          <div className="w-16 h-16 rounded-full border-2 border-amber-400 flex items-center justify-center text-amber-500 mb-4">
            <AlertCircle size={36} />
          </div>
          
          <h3 className="text-2xl font-bold text-gray-800 mb-1">{title}</h3>
          <p className="text-gray-500 text-sm mb-6">{message}</p>

          <button 
            onClick={onClose}
            className="w-full py-2.5 bg-[#38bdf8] hover:bg-sky-500 text-white font-semibold rounded shadow transition-colors"
          >
            OK
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}