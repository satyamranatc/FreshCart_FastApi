import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, ClipboardList, Plus, Edit2, Trash2, X } from 'lucide-react';

export default function AdminDashboard({
  products,
  categories,
  orders,
  adminTab,
  setAdminTab,
  isAdminFormOpen,
  setIsAdminFormOpen,
  editingProduct,
  setEditingProduct,
  adminProductForm,
  setAdminProductForm,
  handleAdminFormSubmit,
  handleEditProduct,
  handleDeleteProduct,
  handleUpdateOrderStatus
}) {
  return (
    <div className="admin-container">
      {/* Admin Sidebar */}
      <aside className="admin-sidebar">
        <h2 className="admin-sidebar-title">Management</h2>
        <button
          className={`admin-tab-btn ${adminTab === 'products' ? 'active' : ''}`}
          onClick={() => setAdminTab('products')}
        >
          <Package size={18} /> Inventory Stock
        </button>
        <button
          className={`admin-tab-btn ${adminTab === 'orders' ? 'active' : ''}`}
          onClick={() => setAdminTab('orders')}
        >
          <ClipboardList size={18} /> Customer Orders
        </button>
      </aside>

      {/* Admin Content Area */}
      <div className="admin-main">
        {adminTab === 'products' ? (
          <div>
            <div className="admin-view-header">
              <h2 className="admin-view-title">Inventory Stock</h2>
              <button
                className="nav-btn primary"
                onClick={() => {
                  setEditingProduct(null);
                  setAdminProductForm({
                    name: '',
                    description: '',
                    price: '',
                    unit: '',
                    image_url: '',
                    stock: 10,
                    category_id: categories[0]?.id || ''
                  });
                  setIsAdminFormOpen(true);
                }}
              >
                <Plus size={16} /> Add Grocery Item
              </button>
            </div>

            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(prod => (
                    <tr key={prod.id}>
                      <td>
                        {prod.image_url ? (
                          <img src={prod.image_url} alt={prod.name} className="admin-table-image" />
                        ) : (
                          <div className="admin-table-image" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e2e8f0', color: 'var(--text-muted)' }}>
                            <Package size={20} />
                          </div>
                        )}
                      </td>
                      <td>
                        <div style={{ fontWeight: 700 }}>{prod.name}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{prod.unit}</div>
                      </td>
                      <td>{categories.find(c => c.id === prod.category_id)?.name || 'Unknown'}</td>
                      <td style={{ fontWeight: 700 }}>${prod.price.toFixed(2)}</td>
                      <td>
                        <span className={`status-badge ${prod.stock === 0 ? 'cancelled' : prod.stock <= 5 ? 'pending' : 'completed'}`}>
                          {prod.stock} unit{prod.stock !== 1 && 's'}
                        </span>
                      </td>
                      <td>
                        <button className="action-btn edit" style={{ marginRight: '0.5rem' }} onClick={() => handleEditProduct(prod)}>
                          <Edit2 size={16} />
                        </button>
                        <button className="action-btn delete" onClick={() => handleDeleteProduct(prod.id)}>
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Customer Orders List */
          <div>
            <div className="admin-view-header">
              <h2 className="admin-view-title">Customer Orders</h2>
            </div>

            {orders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
                No orders have been placed yet.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer Info</th>
                      <th>Address</th>
                      <th>Total Price</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id}>
                        <td style={{ fontWeight: 800 }}>#FC-{order.id}</td>
                        <td>
                          <div style={{ fontWeight: 700 }}>{order.customer_name}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{order.customer_email}</div>
                        </td>
                        <td style={{ fontSize: '0.85rem' }}>{order.customer_address}</td>
                        <td style={{ fontWeight: 800 }}>${order.total_price.toFixed(2)}</td>
                        <td>
                          <span className={`status-badge ${order.status}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>
                          <select
                            className="form-control"
                            style={{ padding: '0.25rem 0.5rem', width: 'auto', fontSize: '0.8rem', fontWeight: 600 }}
                            value={order.status}
                            onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Admin Add/Edit Product Modal */}
      <AnimatePresence>
        {isAdminFormOpen && (
          <div className="modal-overlay active" onClick={() => setIsAdminFormOpen(false)}>
            <motion.div 
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="modal-content" 
              style={{ maxWidth: '500px' }} 
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-btn modal-close-absolute" onClick={() => setIsAdminFormOpen(false)}><X size={18} /></button>
              
              <div className="checkout-modal-body">
                <h2 className="checkout-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {editingProduct ? <Edit2 size={24} style={{ color: 'var(--primary)' }} /> : <Plus size={24} style={{ color: 'var(--primary)' }} />}
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h2>
                
                <form onSubmit={handleAdminFormSubmit} className="admin-form-container">
                  <div className="form-group">
                    <label className="form-label">Product Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Organic Strawberries"
                      className="form-control"
                      value={adminProductForm.name}
                      onChange={(e) => setAdminProductForm({ ...adminProductForm, name: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <select
                      className="form-control"
                      value={adminProductForm.category_id}
                      onChange={(e) => setAdminProductForm({ ...adminProductForm, category_id: e.target.value })}
                    >
                      {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Price ($)</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0.01"
                        required
                        placeholder="2.99"
                        className="form-control"
                        value={adminProductForm.price}
                        onChange={(e) => setAdminProductForm({ ...adminProductForm, price: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Selling Unit</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 500g pack"
                        className="form-control"
                        value={adminProductForm.unit}
                        onChange={(e) => setAdminProductForm({ ...adminProductForm, unit: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Stock Level</label>
                      <input
                        type="number"
                        min="0"
                        required
                        placeholder="50"
                        className="form-control"
                        value={adminProductForm.stock}
                        onChange={(e) => setAdminProductForm({ ...adminProductForm, stock: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Image URL</label>
                      <input
                        type="url"
                        placeholder="Unsplash / Pexels Image URL"
                        className="form-control"
                        value={adminProductForm.image_url}
                        onChange={(e) => setAdminProductForm({ ...adminProductForm, image_url: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea
                      rows="3"
                      placeholder="Describe health benefits, sourcing..."
                      className="form-control"
                      value={adminProductForm.description}
                      onChange={(e) => setAdminProductForm({ ...adminProductForm, description: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="checkout-btn">
                    Save Product
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
