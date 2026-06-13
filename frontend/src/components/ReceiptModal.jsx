import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function ReceiptModal({ placedOrder, setPlacedOrder }) {
  return (
    <AnimatePresence>
      {placedOrder && (
        <div className="modal-overlay active" onClick={() => setPlacedOrder(null)}>
          <motion.div 
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="modal-content" 
            style={{ maxWidth: '500px' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="receipt-container">
              <div className="receipt-header">
                <div className="success-icon" style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.5rem' }}>
                  <CheckCircle2 size={56} style={{ color: '#10b981' }} />
                </div>
                <h2 className="receipt-title">Order Confirmed!</h2>
                <p className="receipt-subtitle">Thank you for shopping at FreshCart</p>
              </div>

              <div className="receipt-paper">
                <div className="receipt-paper-row bold">
                  <span>Order Number</span>
                  <span>#FC-{placedOrder.id}</span>
                </div>
                <div className="receipt-paper-row">
                  <span>Date & Time</span>
                  <span>{new Date(placedOrder.created_at).toLocaleString()}</span>
                </div>
                <div className="receipt-paper-row">
                  <span>Customer Name</span>
                  <span>{placedOrder.customer_name}</span>
                </div>
                <div className="receipt-paper-row">
                  <span>Email</span>
                  <span>{placedOrder.customer_email}</span>
                </div>
                
                <div className="receipt-paper-divider" />
                
                <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.5rem' }}>ITEMS ORDERED</div>
                <div className="receipt-items-list">
                  {placedOrder.items.map(item => (
                    <div className="receipt-item-row" key={item.id}>
                      <span>{item.product.name} (x{item.quantity})</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="receipt-paper-divider" />

                <div className="receipt-paper-row" style={{ fontSize: '0.85rem' }}>
                  <span>Delivery Address</span>
                  <span style={{ maxWidth: '200px', textAlign: 'right' }}>{placedOrder.customer_address}</span>
                </div>
                <div className="receipt-paper-row bold" style={{ fontSize: '1.1rem', marginTop: '0.75rem' }}>
                  <span>Total Paid</span>
                  <span>${placedOrder.total_price.toFixed(2)}</span>
                </div>
              </div>

              <div className="receipt-actions">
                <button
                  className="checkout-btn"
                  onClick={() => setPlacedOrder(null)}
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
