import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Package } from 'lucide-react';
import Card3D from './Card3D';

export default function ProductGrid({ 
  products, 
  categories, 
  cart, 
  addToCart, 
  updateCartQuantity, 
  setSelectedProduct 
}) {
  return (
    <motion.div layout className="product-grid">
      <AnimatePresence mode="popLayout">
        {products.map(product => {
          const inCart = cart.find(item => item.product.id === product.id);
          const qty = inCart ? inCart.quantity : 0;
          
          return (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              key={product.id}
            >
              <Card3D>
                {/* 3D Parallax Image Layer */}
                <div className="product-card-image-wrapper translate-z-image" style={{ transformStyle: 'preserve-3d' }}>
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="product-card-image"
                    />
                  ) : (
                    <div className="product-card-image" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e2e8f0', color: 'var(--text-muted)' }}>
                      <Package size={40} />
                    </div>
                  )}
                  <span className="product-card-tag">
                    {categories.find(c => c.id === product.category_id)?.name}
                  </span>
                </div>
                
                {/* 3D Parallax Body Layer */}
                <div className="product-card-body" style={{ transformStyle: 'preserve-3d', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 className="product-card-title translate-z-title" onClick={() => setSelectedProduct(product)}>
                    {product.name}
                  </h3>
                  <p className="product-card-unit translate-z-desc">{product.unit}</p>
                  
                  <div className="product-card-footer translate-z-footer" style={{ transformStyle: 'preserve-3d', marginTop: 'auto' }}>
                    <div className="product-card-price-container">
                      <span className="product-card-price">${product.price.toFixed(2)}</span>
                      {product.stock === 0 ? (
                        <span className="product-card-stock out-of-stock">Out of Stock</span>
                      ) : product.stock <= 5 ? (
                        <span className="product-card-stock low-stock">Only {product.stock} left!</span>
                      ) : (
                        <span className="product-card-stock in-stock">In Stock</span>
                      )}
                    </div>

                    {product.stock > 0 && (
                      qty > 0 ? (
                        <div className="card-quantity-controls">
                          <button className="card-quantity-btn" onClick={() => updateCartQuantity(product.id, -1)}><Minus size={12} /></button>
                          <span className="card-quantity-value">{qty}</span>
                          <button className="card-quantity-btn" onClick={() => updateCartQuantity(product.id, 1)}><Plus size={12} /></button>
                        </div>
                      ) : (
                        <button className="add-to-cart-btn" onClick={() => addToCart(product)}><Plus size={18} /></button>
                      )
                    )}
                    
                    {product.stock === 0 && (
                      <button className="add-to-cart-btn" disabled><Plus size={18} /></button>
                    )}
                  </div>
                </div>
              </Card3D>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </motion.div>
  );
}
