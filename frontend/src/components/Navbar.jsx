import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Leaf, Search, Briefcase } from 'lucide-react';

export default function Navbar({ 
  view, 
  setView, 
  searchQuery, 
  handleSearchChange, 
  handleCategorySelect, 
  setIsCartOpen, 
  cartCount 
}) {
  return (
    <nav className="navbar">
      <div className="logo-section" onClick={() => { setView('store'); handleCategorySelect(null); }}>
        <span className="logo-icon">
          <Leaf size={28} style={{ color: 'var(--primary)', strokeWidth: 2.5 }} />
        </span>
        <span className="logo-text">FreshCart</span>
      </div>

      {view === 'store' && (
        <div className="search-bar-container">
          <span className="search-icon"><Search size={18} /></span>
          <input
            type="text"
            placeholder="Search fresh groceries..."
            className="search-bar"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
      )}

      <div className="nav-actions">
        {view === 'store' ? (
          <>
            <button className="nav-btn secondary" onClick={() => setView('admin')}>
              <Briefcase size={16} /> Admin Portal
            </button>
            <button className="nav-btn primary" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart size={16} /> Cart
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span 
                    key="badge"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    className="cart-badge"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </>
        ) : (
          <button className="nav-btn secondary" onClick={() => setView('store')}>
            <ShoppingCart size={16} /> Back to Store
          </button>
        )}
      </div>
    </nav>
  );
}
