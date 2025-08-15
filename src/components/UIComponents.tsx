'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface FloatingIconProps {
  children: React.ReactNode;
  gradient: string;
  className?: string;
}

export function FloatingIcon({ children, gradient, className = '' }: FloatingIconProps) {
  return (
    <motion.div
      className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shadow-lg ${gradient} ${className}`}
      whileHover={{ 
        scale: 1.1,
        rotate: 360,
        boxShadow: "0 0 25px rgba(255,255,255,0.3)"
      }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  );
}

interface LanguageBadgeProps {
  code: string;
  language: string;
  gradient: string;
}

export function LanguageBadge({ code, language, gradient }: LanguageBadgeProps) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <motion.div 
        className={`w-8 h-8 rounded-lg flex items-center justify-center ${gradient}`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="text-white font-bold text-sm">{code}</span>
      </motion.div>
      <label className="text-white/90 font-semibold text-lg">
        {language}
      </label>
    </div>
  );
}

export function GlassButton({ 
  children, 
  onClick, 
  className = '',
  variant = 'primary' 
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'danger';
}) {
  const variantStyles = {
    primary: 'glass-button text-white hover:bg-white/10',
    danger: 'glass-button text-red-300 hover:text-red-200 hover:bg-red-500/20'
  };

  return (
    <motion.button
      onClick={onClick}
      className={`${variantStyles[variant]} transition-all duration-300 ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
}
