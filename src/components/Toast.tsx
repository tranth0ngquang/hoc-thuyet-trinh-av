'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircleIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { useEffect } from 'react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  isVisible: boolean;
  onClose: () => void;
  duration?: number;
}

export default function Toast({ message, type, isVisible, onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose, duration]);

  const typeStyles = {
    success: 'border-green-400/30 bg-green-500/10',
    error: 'border-red-400/30 bg-red-500/10',
    info: 'border-blue-400/30 bg-blue-500/10'
  };

  const iconStyles = {
    success: 'text-green-300',
    error: 'text-red-300',
    info: 'text-blue-300'
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed top-6 right-6 z-50"
          initial={{ opacity: 0, x: 300, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 300, scale: 0.8 }}
          transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
        >
          <div className={`glass-card p-4 rounded-2xl border-2 ${typeStyles[type]} max-w-sm`}>
            <div className="flex items-center gap-3">
              <CheckCircleIcon className={`w-6 h-6 ${iconStyles[type]}`} />
              <span className="text-white font-medium flex-1">{message}</span>
              <button
                onClick={onClose}
                className="text-white/60 hover:text-white transition-colors"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
