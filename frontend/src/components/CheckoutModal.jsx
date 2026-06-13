import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Receipt, CreditCard, Coins } from 'lucide-react';

export default function CheckoutModal({
  isCheckoutOpen,
  setIsCheckoutOpen,
  checkoutForm,
  setCheckoutForm,
  getCartTotal,
  isOrderProcessing,
  checkoutError,
  handleCheckoutSubmit
}) {
  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <div className="modal-overlay active" onClick={() => setIsCheckoutOpen(false)}>
          <motion.div 
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="modal-content" 
            style={{ maxWidth: '500px' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn modal-close-absolute" onClick={() => setIsCheckoutOpen(false)}><X size={18} /></button>
            
            <div className="checkout-modal-body">
              <h2 className="checkout-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Receipt size={24} style={{ color: 'var(--primary)' }} /> Checkout Details
              </h2>
              
              {checkoutError && (
                <div style={{ backgroundColor: '#fee2e2', border: '1px solid #fca5a5', color: '#b91c1c', padding: '0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
                  ⚠️ {checkoutError}
                </div>
              )}

              <form onSubmit={handleCheckoutSubmit}>
                <div className="form-group">
                  <label className="form-label">Customer Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Satyam Rana"
                    className="form-control"
                    value={checkoutForm.customer_name}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, customer_name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. satyam@example.com"
                    className="form-control"
                    value={checkoutForm.customer_email}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, customer_email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Delivery Address</label>
                  <textarea
                    required
                    rows="3"
                    placeholder="Street name, City, Postcode"
                    className="form-control"
                    value={checkoutForm.customer_address}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, customer_address: e.target.value })}
                  />
                </div>

                <label className="form-label">Payment Method</label>
                <div className="payment-selector">
                  <div
                    className={`payment-option-card ${checkoutForm.payment_method === 'card' ? 'selected' : ''}`}
                    onClick={() => setCheckoutForm({ ...checkoutForm, payment_method: 'card' })}
                  >
                    <span className="payment-option-title" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><CreditCard size={16} /> Card / Wallet</span>
                    <span className="payment-option-desc">Pay instantly online</span>
                  </div>
                  <div
                    className={`payment-option-card ${checkoutForm.payment_method === 'cod' ? 'selected' : ''}`}
                    onClick={() => setCheckoutForm({ ...checkoutForm, payment_method: 'cod' })}
                  >
                    <span className="payment-option-title" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Coins size={16} /> Cash on Delivery</span>
                    <span className="payment-option-desc">Pay cash when arriving</span>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.25rem', marginTop: '1.5rem' }}>
                  <div className="cart-summary-row" style={{ marginBottom: '1rem', fontSize: '1.1rem', fontWeight: 800 }}>
                    <span>Total Amount</span>
                    <span>${getCartTotal().toFixed(2)}</span>
                  </div>

                  {isOrderProcessing ? (
                    <div style={{ textAlign: 'center' }}>
                      <div className="spinner" />
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Processing transaction security checking...</p>
                    </div>
                  ) : (
                    <button type="submit" className="checkout-btn">
                      Place Grocery Order
                    </button>
                  )}
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
