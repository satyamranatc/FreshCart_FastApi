import React from 'react';
import { motion } from 'framer-motion';

export default function HeroBanner() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="hero-banner"
    >
      <h1 className="hero-title">Fresh Groceries Delivered Daily</h1>
      <p className="hero-subtitle">
        Sourced directly from local farms. Clean, organic, and hand-selected for your dinner table.
      </p>
    </motion.div>
  );
}
