import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from 'react-icons/fa';

// Toast types configuration
const toastTypes = {
  success: {
    icon: FaCheckCircle,
    bgColor: 'bg-green-500',
    textColor: 'text-white',
  },
  error: {
    icon: FaExclamationCircle,
    bgColor: 'bg-red-500',
    textColor: 'text-white',
  },
  info: {
    icon: FaInfoCircle,
    bgColor: 'bg-blue-500',
    textColor: 'text-white',
  },
};

// Individual Toast component
const ToastItem = ({ id, message, type = 'info', onClose }) => {
  const { icon: Icon, bgColor, textColor } = toastTypes[type];
  
  // Auto close toast after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, [id, onClose]);
  
  return (
    <motion.div
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 300 }}
      className={`${bgColor} ${textColor} rounded-lg shadow-lg mb-3 p-4 min-w-[300px] flex items-center justify-between`}
    >
      <div className="flex items-center space-x-3">
        <Icon className="w-5 h-5" />
        <span className="font-medium">{message}</span>
      </div>
      <button onClick={() => onClose(id)} className="hover:opacity-70 transition-opacity">
        <FaTimes className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

// Toast Container component
const ToastContainer = ({ toasts, removeToast }) => {
  return (
    <div className="fixed top-4 right-4 z-50">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            id={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={removeToast}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;