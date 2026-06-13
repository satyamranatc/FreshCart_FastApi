import React, { useState, useEffect, useRef } from 'react';
import { Apple, Milk, Croissant, Coffee, Cookie, Fish, Package } from 'lucide-react';

// Import Modular Components
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import CategorySlider from './components/CategorySlider';
import ProductGrid from './components/ProductGrid';
import CartDrawer from './components/CartDrawer';
import ProductDetailModal from './components/ProductDetailModal';
import CheckoutModal from './components/CheckoutModal';
import ReceiptModal from './components/ReceiptModal';
import AdminDashboard from './components/AdminDashboard';
import AiAssistant from './components/AiAssistant';
import MouseFollower from './components/MouseFollower';

const API_BASE = 'http://localhost:8000/api';

// Helper to get category SVG icon
const getCategoryIcon = (name) => {
  switch (name) {
    case 'Fruits & Vegetables': return <Apple size={18} />;
    case 'Dairy & Eggs': return <Milk size={18} />;
    case 'Bakery & Bread': return <Croissant size={18} />;
    case 'Beverages': return <Coffee size={18} />;
    case 'Snacks & Sweets': return <Cookie size={18} />;
    case 'Meat & Seafood': return <Fish size={18} />;
    default: return <Package size={18} />;
  }
};

export default function App() {
  // State variables
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('freshcart_cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // UI states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderProcessing, setIsOrderProcessing] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [view, setView] = useState('store'); // 'store' | 'admin'
  const [adminTab, setAdminTab] = useState('products'); // 'products' | 'orders'
  
  // AI Bot states
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { 
      role: 'assistant', 
      content: "Hello! I am **FreshCart AI Assistant** 🌿.\n\nI can suggest recipes, diet plans, and check what items you have in your cart. How can I help you today?" 
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [isChatSettingsOpen, setIsChatSettingsOpen] = useState(false);
  const [openRouterKey, setOpenRouterKey] = useState(() => {
    return localStorage.getItem('freshcart_openrouter_key') || import.meta.env.VITE_OPENROUTER_API_KEY || '';
  });
  const [tempApiKey, setTempApiKey] = useState(() => {
    return localStorage.getItem('freshcart_openrouter_key') || import.meta.env.VITE_OPENROUTER_API_KEY || '';
  });

  // Chat container ref for scrolling
  const chatEndRef = useRef(null);
  
  // Admin Form states
  const [isAdminFormOpen, setIsAdminFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [adminProductForm, setAdminProductForm] = useState({
    name: '',
    description: '',
    price: '',
    unit: '',
    image_url: '',
    stock: 10,
    category_id: ''
  });

  // Checkout Form states
  const [checkoutForm, setCheckoutForm] = useState({
    customer_name: '',
    customer_email: '',
    customer_address: '',
    payment_method: 'card'
  });
  const [checkoutError, setCheckoutError] = useState('');

  // Persist cart to localStorage
  useEffect(() => {
    localStorage.setItem('freshcart_cart', JSON.stringify(cart));
  }, [cart]);

  // Fetch initial data
  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  // Fetch orders when admin view opens
  useEffect(() => {
    if (view === 'admin' && adminTab === 'orders') {
      fetchOrders();
    }
  }, [view, adminTab]);

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_BASE}/categories`);
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
        if (data.length > 0 && !adminProductForm.category_id) {
          setAdminProductForm(prev => ({ ...prev, category_id: data[0].id }));
        }
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const fetchProducts = async (catId = selectedCategory, search = searchQuery) => {
    try {
      let url = `${API_BASE}/products`;
      const params = [];
      if (catId) params.push(`category_id=${catId}`);
      if (search) params.push(`search=${encodeURIComponent(search)}`);
      if (params.length > 0) {
        url += `?${params.join('&')}`;
      }
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (err) {
      console.error('Error fetching products:', err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API_BASE}/orders`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  };

  const handleCategorySelect = (id) => {
    setSelectedCategory(id);
    fetchProducts(id, searchQuery);
  };

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    fetchProducts(selectedCategory, query);
  };

  // Cart Operations
  const addToCart = (product) => {
    const existing = cart.find(item => item.product.id === product.id);
    const currentQty = existing ? existing.quantity : 0;

    if (product.stock <= currentQty) {
      alert(`Sorry, only ${product.stock} units of ${product.name} are available in stock.`);
      return;
    }

    if (existing) {
      setCart(cart.map(item => 
        item.product.id === product.id 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      ));
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
  };

  const updateCartQuantity = (productId, change) => {
    const item = cart.find(item => item.product.id === productId);
    if (!item) return;

    const newQty = item.quantity + change;
    if (newQty <= 0) {
      removeCartItem(productId);
      return;
    }

    if (change > 0 && item.product.stock <= item.quantity) {
      alert(`Sorry, only ${item.product.stock} units of ${item.product.name} are available.`);
      return;
    }

    setCart(cart.map(item =>
      item.product.id === productId ? { ...item, quantity: newQty } : item
    ));
  };

  const removeCartItem = (productId) => {
    setCart(cart.filter(item => item.product.id !== productId));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  // Checkout Operations
  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setCheckoutError('');
    setIsOrderProcessing(true);

    const orderPayload = {
      customer_name: checkoutForm.customer_name,
      customer_email: checkoutForm.customer_email,
      customer_address: checkoutForm.customer_address,
      items: cart.map(item => ({
        product_id: item.product.id,
        quantity: item.quantity
      }))
    };

    try {
      const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      const data = await res.json();
      if (res.ok) {
        setPlacedOrder(data);
        setCart([]);
        setIsCheckoutOpen(false);
        fetchProducts();
      } else {
        setCheckoutError(data.detail || 'An error occurred during checkout. Please try again.');
      }
    } catch (err) {
      setCheckoutError('Network error. Is the server running?');
    } finally {
      setIsOrderProcessing(false);
    }
  };

  // AI Chat Bot Send message
  const handleSendMessage = async (textToSend = chatInput) => {
    if (!textToSend.trim()) return;

    const newMessages = [...chatMessages, { role: 'user', content: textToSend }];
    setChatMessages(newMessages);
    setChatInput('');
    setIsChatLoading(true);

    if (!openRouterKey.trim()) {
      setTimeout(() => {
        let reply = "⚠️ **OpenRouter API Key Not Set**\nTo unlock detailed LLM recipe reasoning, please paste an OpenRouter API key in settings (click the gear ⚙️ icon above).\n\nHere is a quick local recipe recommendation based on your inquiry:\n\n";
        
        const query = textToSend.toLowerCase();
        if (query.includes('salad') || query.includes('diet') || query.includes('weight')) {
          reply += "🥗 **Fresh Greens Salad**:\n- **Ingredients**: Baby Spinach, organic apples, butter dressing.\n- **Preparation**: Toss fresh baby spinach with thin apple slices. Add a dollop of Greek yogurt mixed with lightly melted salted butter and lemon juice as dressing. Simple, calorie-conscious, and delicious!";
        } else if (query.includes('broccoli') || query.includes('vegetable')) {
          reply += "🥦 **Broccoli Stir Fry**:\n- **Ingredients**: Broccoli crowns, sliced garlic, butter.\n- **Preparation**: Sauté broccoli crowns in a hot pan with a small pat of creamery butter and fresh sliced garlic. Season with sea salt. Sourced fresh and rich in vitamin C!";
        } else if (query.includes('breakfast') || query.includes('egg') || query.includes('morning')) {
          reply += "🍳 **Sourdough Scramble**:\n- **Ingredients**: 2 Free-range brown eggs, 1 slice artisanal sourdough, butter.\n- **Preparation**: Whisk eggs and scramble in butter. Serve on toasted sourdough bread with a side of spinach. A perfect protein-heavy start to your day.";
        } else if (query.includes('cart') || query.includes('cook') || query.includes('have')) {
          if (cart.length === 0) {
            reply += "Your shopping cart is currently empty! Add some ingredients like fresh salmon, spinach, or milk, and I'll suggest recipes using them.";
          } else {
            reply += `I see you have **${cart.map(i => i.product.name).join(', ')}** in your basket. \n\n*Idea*: Combine these ingredients for a custom meal! For example, you can prepare them as a fresh bowl.`;
          }
        } else {
          reply += "I can help with healthy eating tips! Try asking me:\n- *'Suggest a recipe with Spinach'*\n- *'Give me a breakfast idea'*\n- *'What can I cook with items in my cart?'*";
        }
        
        setChatMessages(prev => [...prev, { role: 'assistant', content: reply }]);
        setIsChatLoading(false);
      }, 1000);
      return;
    }

    const cartContext = cart.length > 0
      ? `The user's current shopping cart contains: ${cart.map(i => `${i.product.name} (${i.product.unit})`).join(', ')}.`
      : `The user's cart is empty.`;

    const systemPrompt = `You are FreshCart AI, a friendly nutritionist and chef. 
Help users by recommending delicious recipes, healthy diets, and meal plans. 
Here is context about the shop:
- Categories available: Fruits & Vegetables, Dairy & Eggs, Bakery & Bread, Beverages, Snacks & Sweets, Meat & Seafood.
- ${cartContext}
If the user asks for recipes using their cart items, please prioritize using those ingredients.
Provide structured responses using bullet points and bold headers. Keep it concise.`;

    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${openRouterKey}`,
          "HTTP-Referer": "http://localhost:5173",
          "X-Title": "FreshCart AI"
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash",
          messages: [
            { role: "system", content: systemPrompt },
            ...newMessages.map(m => ({ role: m.role, content: m.content }))
          ]
        })
      });

      const data = await response.json();
      if (response.ok && data.choices && data.choices[0]) {
        const reply = data.choices[0].message.content;
        setChatMessages(prev => [...prev, { role: 'assistant', content: reply }]);
      } else {
        const errDetail = data.error?.message || "Verify your API Key and billing status.";
        setChatMessages(prev => [...prev, { role: 'assistant', content: `Sorry, there was an issue communicating with the AI. Details: ${errDetail}` }]);
      }
    } catch (err) {
      setChatMessages(prev => [...prev, { role: 'assistant', content: "Network error. Failed to reach OpenRouter API." }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleSaveApiKey = () => {
    localStorage.setItem('freshcart_openrouter_key', tempApiKey);
    setOpenRouterKey(tempApiKey);
    setIsChatSettingsOpen(false);
    alert('API Key updated successfully!');
  };

  // Admin Operations
  const handleAdminFormSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...adminProductForm,
      price: parseFloat(adminProductForm.price),
      stock: parseInt(adminProductForm.stock),
      category_id: parseInt(adminProductForm.category_id)
    };

    try {
      let res;
      if (editingProduct) {
        res = await fetch(`${API_BASE}/products/${editingProduct.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch(`${API_BASE}/products`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      if (res.ok) {
        setIsAdminFormOpen(false);
        fetchProducts();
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
      } else {
        const data = await res.json();
        alert(data.detail || 'Failed to save product details.');
      }
    } catch (err) {
      alert('Network error while saving product details.');
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setAdminProductForm({
      name: product.name,
      description: product.description || '',
      price: product.price.toString(),
      unit: product.unit,
      image_url: product.image_url || '',
      stock: product.stock,
      category_id: product.category_id.toString()
    });
    setIsAdminFormOpen(true);
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Are you sure you want to delete this product from inventory?')) return;

    try {
      const res = await fetch(`${API_BASE}/products/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        fetchProducts();
      } else {
        alert('Failed to delete product.');
      }
    } catch (err) {
      alert('Network error while deleting product.');
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`${API_BASE}/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        fetchOrders();
      } else {
        alert('Failed to update status.');
      }
    } catch (err) {
      alert('Network error while updating order status.');
    }
  };

  return (
    <div className="app-container">
      {/* Navigation Component */}
      <Navbar 
        view={view}
        setView={setView}
        searchQuery={searchQuery}
        handleSearchChange={handleSearchChange}
        handleCategorySelect={handleCategorySelect}
        setIsCartOpen={setIsCartOpen}
        cartCount={cart.reduce((total, item) => total + item.quantity, 0)}
      />

      {/* Main Workspace Router */}
      {view === 'store' ? (
        <>
          <HeroBanner setIsChatOpen={setIsChatOpen} />
          
          <CategorySlider 
            categories={categories}
            selectedCategory={selectedCategory}
            handleCategorySelect={handleCategorySelect}
            getCategoryIcon={getCategoryIcon}
          />

          <main className="main-content">
            <ProductGrid 
              products={products}
              categories={categories}
              cart={cart}
              addToCart={addToCart}
              updateCartQuantity={updateCartQuantity}
              setSelectedProduct={setSelectedProduct}
            />
          </main>
        </>
      ) : (
        <main className="main-content">
          <AdminDashboard 
            products={products}
            categories={categories}
            orders={orders}
            adminTab={adminTab}
            setAdminTab={setAdminTab}
            isAdminFormOpen={isAdminFormOpen}
            setIsAdminFormOpen={setIsAdminFormOpen}
            editingProduct={editingProduct}
            setEditingProduct={setEditingProduct}
            adminProductForm={adminProductForm}
            setAdminProductForm={setAdminProductForm}
            handleAdminFormSubmit={handleAdminFormSubmit}
            handleEditProduct={handleEditProduct}
            handleDeleteProduct={handleDeleteProduct}
            handleUpdateOrderStatus={handleUpdateOrderStatus}
          />
        </main>
      )}

      {/* Slide-Over Cart Drawer */}
      <CartDrawer 
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
        cart={cart}
        updateCartQuantity={updateCartQuantity}
        removeCartItem={removeCartItem}
        getCartTotal={getCartTotal}
        setIsCheckoutOpen={setIsCheckoutOpen}
      />

      {/* Product Information Detail Modal */}
      <ProductDetailModal 
        selectedProduct={selectedProduct}
        setSelectedProduct={setSelectedProduct}
        categories={categories}
        addToCart={addToCart}
        setIsCartOpen={setIsCartOpen}
      />

      {/* Checkout Processing Modal */}
      <CheckoutModal 
        isCheckoutOpen={isCheckoutOpen}
        setIsCheckoutOpen={setIsCheckoutOpen}
        checkoutForm={checkoutForm}
        setCheckoutForm={setCheckoutForm}
        getCartTotal={getCartTotal}
        isOrderProcessing={isOrderProcessing}
        checkoutError={checkoutError}
        handleCheckoutSubmit={handleCheckoutSubmit}
      />

      {/* Order Confirmed Receipt Modal */}
      <ReceiptModal 
        placedOrder={placedOrder}
        setPlacedOrder={setPlacedOrder}
      />

      {/* Floating AI Assistant Chat panel */}
      <AiAssistant 
        isChatOpen={isChatOpen}
        setIsChatOpen={setIsChatOpen}
        chatMessages={chatMessages}
        chatInput={chatInput}
        setChatInput={setChatInput}
        isChatLoading={isChatLoading}
        isChatSettingsOpen={isChatSettingsOpen}
        setIsChatSettingsOpen={setIsChatSettingsOpen}
        tempApiKey={tempApiKey}
        setTempApiKey={setTempApiKey}
        handleSendMessage={handleSendMessage}
        handleSaveApiKey={handleSaveApiKey}
        chatEndRef={chatEndRef}
      />

      {/* Trailing food bubble cursor follower */}
      <MouseFollower />
    </div>
  );
}
