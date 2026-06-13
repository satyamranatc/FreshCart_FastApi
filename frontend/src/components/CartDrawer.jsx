import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, X, Minus, Plus, Package } from 'lucide-react';

export default function CartDrawer({
  isCartOpen,
  setIsCartOpen,
  cart,
  updateCartQuantity,
  removeCartItem,
  getCartTotal,
  setIsCheckoutOpen
}) {
  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div 
            key="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="cart-drawer-overlay active" 
            onClick={() => setIsCartOpen(false)} 
          />
          
          <motion.div 
            key="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="cart-drawer open"
          >
            <div className="cart-drawer-header">
              <div className="cart-drawer-title">
                <ShoppingCart size={20} style={{ color: 'var(--primary)' }} /> Shopping Cart
              </div>
              <button className="close-btn" onClick={() => setIsCartOpen(false)}><X size={18} /></button>
            </div>

            <div className="cart-drawer-items">
              {cart.length === 0 ? (
                <div className="cart-empty-state">
                  <ShoppingCart size={64} style={{ color: 'var(--text-muted)', strokeWidth: 1.5 }} />
                  <p style={{ fontWeight: 700 }}>Your cart is empty</p>
                  <p style={{ fontSize: '0.85rem' }}>Add delicious products from our storefront to get started!</p>
                </div>
              ) : (
                cart.map(item => (
                  <div className="cart-item" key={item.product.id}>
                    {item.product.image_url ? (
                      <img src={item.product.image_url} alt={item.product.name} className="cart-item-image" />
                    ) : (
                      <div className="cart-item-image" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e2e8f0', color: 'var(--text-muted)' }}>
                        <Package size={20} />
                      </div>
                    )}
                    
                    <div className="cart-item-details">
                      <div className="cart-item-name">{item.product.name}</div>
                      <div className="cart-item-unit">{item.product.unit} • ${item.product.price.toFixed(2)}</div>
                      
                      <div className="cart-item-controls">
                        <div className="cart-item-quantity">
                          <button className="card-quantity-btn" onClick={() => updateCartQuantity(item.product.id, -1)}><Minus size={10} /></button>
                          <span className="card-quantity-value">{item.quantity}</span>
                          <button className="card-quantity-btn" onClick={() => updateCartQuantity(item.product.id, 1)}><Plus size={10} /></button>
                        </div>
                        <span className="cart-item-price">${(item.product.price * item.quantity).toFixed(2)}</span>
                      </div>
                      <button className="cart-item-remove-btn" onClick={() => removeCartItem(item.product.id)}>Remove</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-drawer-footer">
                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <span style={{ fontWeight: 700 }}>${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="cart-summary-row">
                  <span>Delivery</span>
                  <span style={{ color: '#10b981', fontWeight: 700 }}>FREE</span>
                </div>
                <div className="cart-summary-row total">
                  <span>Estimated Total</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
                <button
                  className="checkout-btn"
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
