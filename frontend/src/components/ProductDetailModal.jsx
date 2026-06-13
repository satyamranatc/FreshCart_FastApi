import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Package } from 'lucide-react';

export default function ProductDetailModal({
  selectedProduct,
  setSelectedProduct,
  categories,
  addToCart,
  setIsCartOpen
}) {
  return (
    <AnimatePresence>
      {selectedProduct && (
        <div className="modal-overlay active" onClick={() => setSelectedProduct(null)}>
          <motion.div 
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="modal-content product-detail-modal" 
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn modal-close-absolute" onClick={() => setSelectedProduct(null)}><X size={18} /></button>
            
            <div className="product-detail-image-wrapper">
              {selectedProduct.image_url ? (
                <img src={selectedProduct.image_url} alt={selectedProduct.name} className="product-detail-image" />
              ) : (
                <div className="product-detail-image" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e2e8f0', color: 'var(--text-muted)' }}>
                  <Package size={64} />
                </div>
              )}
            </div>

            <div className="product-detail-body">
              <span className="product-card-category">
                {categories.find(c => c.id === selectedProduct.category_id)?.name}
              </span>
              <h2 className="product-detail-name">{selectedProduct.name}</h2>
              <div style={{ fontSize: '1.5rem', fontWeight: 850, color: 'var(--text)', marginBottom: '1rem' }}>
                ${selectedProduct.price.toFixed(2)}
              </div>
              
              <p className="product-detail-desc">{selectedProduct.description || 'No detailed description available for this item. Sourced fresh from local producers.'}</p>
              
              <div className="product-detail-info-row">
                <div className="product-detail-info-item">
                  <span className="product-detail-info-label">Selling Unit</span>
                  <span className="product-detail-info-value">{selectedProduct.unit}</span>
                </div>
                <div className="product-detail-info-item">
                  <span className="product-detail-info-label">Inventory</span>
                  <span className="product-detail-info-value">{selectedProduct.stock} units available</span>
                </div>
              </div>

              <div style={{ marginTop: 'auto' }}>
                {selectedProduct.stock > 0 ? (
                  <button
                    className="checkout-btn"
                    onClick={() => {
                      addToCart(selectedProduct);
                      setSelectedProduct(null);
                      setIsCartOpen(true);
                    }}
                  >
                    <ShoppingCart size={18} style={{ marginRight: '0.5rem', display: 'inline', verticalAlign: 'middle' }} /> Add to Basket
                  </button>
                ) : (
                  <button className="checkout-btn" style={{ backgroundColor: '#cbd5e1', cursor: 'not-allowed' }} disabled>
                    Out of Stock
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
