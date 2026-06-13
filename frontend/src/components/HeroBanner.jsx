import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, Truck, Leaf } from 'lucide-react';

export default function HeroBanner({ setIsChatOpen }) {
  const scrollToCatalog = () => {
    const catalogElement = document.querySelector('.categories-slider');
    if (catalogElement) {
      catalogElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="hero-banner-premium"
    >
      {/* Decorative Glow Elements */}
      <div className="hero-glow-1" />
      <div className="hero-glow-2" />

      {/* Core Typography */}
      <h1 className="hero-title-premium">
        Handpicked Farm Freshness, <br />
        <span>Delivered Directly To Your Table</span>
      </h1>
      
      <p className="hero-subtitle-premium">
        Experience organic agriculture at its finest. Sourced from trusted local farms, 
        curated for elite quality, and verified for freshness by our nutrition experts.
      </p>

      {/* Call-to-Actions (CTAs) */}
      <div className="hero-cta-group">
        <button className="hero-cta-btn primary" onClick={scrollToCatalog}>
          Explore Catalog <ArrowRight size={16} />
        </button>
        <button className="hero-cta-btn secondary" onClick={() => setIsChatOpen(true)}>
          Consult AI Chef <Leaf size={16} />
        </button>
      </div>

      {/* MNC Value Props Strip */}
      <div className="hero-value-props-strip">
        <div className="hero-prop-item">
          <ShieldCheck size={18} className="hero-prop-icon" />
          <span>100% Certified Organic</span>
        </div>
        <div className="hero-prop-item">
          <Truck size={18} className="hero-prop-icon" />
          <span>Same-Day Zero-Emission Delivery</span>
        </div>
        <div className="hero-prop-item">
          <Leaf size={18} className="hero-prop-icon" />
          <span>Farmer-Direct Sourcing</span>
        </div>
      </div>
    </motion.div>
  );
}
