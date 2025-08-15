'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function BentoCard({ children, className = '', delay = 0 }: BentoCardProps) {
  return (
    <motion.div
      className={`glass-card rounded-3xl p-6 relative overflow-hidden group ${className}`}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6,
        delay,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ y: -4, scale: 1.02 }}
    >
      {/* Hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />
      
      <div className="relative z-10">
        {children}
      </div>
      
      {/* Subtle border glow on hover */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-pink-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
    </motion.div>
  );
}
