import { useState, useEffect } from 'react';

// Custom inline SVG icons as small helper components to avoid package configuration issues
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '1.2rem', height: '1.2rem' }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.602 10.602Z" />
  </svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '1.1rem', height: '1.1rem' }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
  </svg>
);

const EditIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '1.1rem', height: '1.1rem' }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
  </svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '1.1rem', height: '1.1rem' }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '1.2rem', height: '1.2rem' }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
  </svg>
);

const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '1.2rem', height: '1.2rem' }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21m8.94-8.94h-2.25M4.27 12h-2.25m17.94 5.636-1.591-1.591M6.343 6.343l-1.59 1.59m12.728 0 1.59-1.59m-12.728 12.728 1.59 1.59M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z" />
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '1.2rem', height: '1.2rem' }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25c0 5.385 4.365 9.75 9.75 9.75 4.365 0 8.014-2.617 9.502-6.048Z" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" style={{ width: '1.5rem', height: '1.5rem' }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '1.2rem', height: '1.2rem' }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
  </svg>
);

function App() {
  // Navigation tabs: 'shop' | 'admin' | 'checkout'
  const [currentTab, setCurrentTab] = useState('shop');
  
  // Theme state
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  
  // Catalog items & filtering states
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  
  // Cart states
  const [cart, setCart] = useState(() => {
    const cached = localStorage.getItem('cart');
    return cached ? JSON.parse(cached) : [];
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [detailModalProduct, setDetailModalProduct] = useState(null);

  // Checkout states
  const [checkoutStep, setCheckoutStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success Confirmation
  const [shippingForm, setShippingForm] = useState({
    name: '',
    email: '',
    address: '',
    zip: '',
    city: ''
  });
  const [placedOrder, setPlacedOrder] = useState(null);

  // Admin section states
  const [adminTab, setAdminTab] = useState('products'); // 'products' | 'orders' | 'analytics'
  const [adminProducts, setAdminProducts] = useState([]);
  const [adminOrders, setAdminOrders] = useState([]);
  const [adminStats, setAdminStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    lowStockAlerts: 0,
    salesByCategory: {}
  });
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productFormState, setProductFormState] = useState({
    name: '',
    category: 'Vegetables',
    price: '',
    unit: '',
    image: '🥬',
    description: '',
    stock: '',
    featured: false
  });

  const categories = ['All', 'Vegetables', 'Fruits', 'Bakery', 'Dairy', 'Snacks', 'Beverages'];

  // Handle Theme switching
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Persist cart
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Fetch shop catalog products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      let url = `/api/products?category=${selectedCategory}`;
      if (searchQuery) url += `&q=${encodeURIComponent(searchQuery)}`;
      if (sortBy !== 'default') url += `&sort=${sortBy}`;
      
      const res = await fetch(url);
      const data = await res.json();
      setProducts(data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching catalog products:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, searchQuery, sortBy]);

  // Fetch admin products, orders, stats when tab switches to admin
  const fetchAdminData = async () => {
    try {
      const prodRes = await fetch('/api/products');
      const prodData = await prodRes.json();
      setAdminProducts(prodData);

      const ordRes = await fetch('/api/orders');
      const ordData = await ordRes.json();
      setAdminOrders(ordData);

      const statRes = await fetch('/api/stats');
      const statData = await statRes.json();
      setAdminStats(statData);
    } catch (err) {
      console.error('Error fetching admin details:', err);
    }
  };

  useEffect(() => {
    if (currentTab === 'admin') {
      fetchAdminData();
    }
  }, [currentTab, adminTab]);

  // Cart operations
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.productId === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          alert(`Cannot add more. Only ${product.stock} items left in stock.`);
          return prevCart;
        }
        return prevCart.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { productId: product.id, name: product.name, price: product.price, quantity: 1, image: product.image, unit: product.unit, maxStock: product.stock }];
    });
  };

  const updateCartQty = (productId, amount) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.productId === productId) {
            const nextQty = item.quantity + amount;
            if (nextQty > item.maxStock) {
              alert(`Cannot add more. Only ${item.maxStock} items left in stock.`);
              return item;
            }
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.productId !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Helper calculations for Cart
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeShippingLimit = 35.00;
  const shippingFee = cartSubtotal >= freeShippingLimit || cartSubtotal === 0 ? 0.00 : 4.99;
  const cartTotal = cartSubtotal + shippingFee;

  // Checkout submission
  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!shippingForm.name || !shippingForm.email || !shippingForm.address) {
      alert('Please fill out all shipping details.');
      return;
    }

    try {
      const orderPayload = {
        customerName: shippingForm.name,
        customerEmail: shippingForm.email,
        address: `${shippingForm.address}, ${shippingForm.city}, ${shippingForm.zip}`,
        items: cart.map(item => ({
          productId: item.productId,
          name: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        total: cartTotal
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      const data = await res.json();
      
      if (res.ok) {
        setPlacedOrder(data);
        clearCart();
        setCheckoutStep(3); // Success Screen
      } else {
        alert(data.error || 'Failed to submit order.');
      }
    } catch (err) {
      console.error('Checkout error:', err);
      alert('Network error placing order.');
    }
  };

  // Admin Product CRUD handlers
  const handleOpenProductForm = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setProductFormState({
        name: product.name,
        category: product.category,
        price: product.price,
        unit: product.unit,
        image: product.image,
        description: product.description,
        stock: product.stock,
        featured: product.featured
      });
    } else {
      setEditingProduct(null);
      setProductFormState({
        name: '',
        category: 'Vegetables',
        price: '',
        unit: '1 unit',
        image: '🥬',
        description: '',
        stock: '10',
        featured: false
      });
    }
    setShowProductForm(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const { name, category, price, unit, image, description, stock } = productFormState;
    if (!name || !price || !stock) {
      alert('Please fill out all fields.');
      return;
    }

    try {
      const url = editingProduct ? `/api/products/${editingProduct.id}` : '/api/products';
      const method = editingProduct ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productFormState)
      });

      if (res.ok) {
        setShowProductForm(false);
        fetchAdminData();
        fetchProducts(); // Refresh catalog too
      } else {
        const err = await res.json();
        alert(err.error || 'Failed to save product.');
      }
    } catch (err) {
      console.error('Error saving product:', err);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!confirm('Are you sure you want to delete this product from the inventory?')) return;

    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        fetchAdminData();
        fetchProducts(); // Refresh catalog too
      } else {
        alert('Failed to delete product.');
      }
    } catch (err) {
      console.error('Error deleting product:', err);
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        fetchAdminData();
      } else {
        alert('Failed to update status.');
      }
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  return (
    <div className="app-container">
      {/* Navigation Header */}
      <header className="main-header">
        <div className="nav-container">
          <div className="logo" onClick={() => { setCurrentTab('shop'); setSelectedCategory('All'); }}>
            <span>🌱</span> GreenSprout
          </div>

          <div className="nav-menu">
            <div 
              className={`nav-item ${currentTab === 'shop' ? 'active' : ''}`}
              onClick={() => setCurrentTab('shop')}
            >
              Shop Catalog
            </div>
            <div 
              className={`nav-item ${currentTab === 'admin' ? 'active' : ''}`}
              onClick={() => setCurrentTab('admin')}
            >
              Dashboard Panel
            </div>
          </div>

          {currentTab === 'shop' && (
            <div className="search-bar">
              <SearchIcon />
              <input 
                type="text" 
                placeholder="Search fresh organic foods..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          )}

          <div className="nav-actions">
            <button 
              className="theme-toggle" 
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>

            <button className="cart-trigger" onClick={() => setCartOpen(true)}>
              <CartIcon />
              <span className="cart-text">Cart</span>
              {cart.length > 0 && (
                <span className="cart-count">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="main-content">
        
        {/* --- SHOP TAB --- */}
        {currentTab === 'shop' && (
          <div className="animate-fade-in">
            {/* Hero Section */}
            <div className="hero-section">
              <div className="hero-text">
                <span className="hero-badge">SUMMER PROMO</span>
                <h1 className="hero-title">100% Organic & Local Farm Products</h1>
                <p className="hero-subtitle">
                  We supply handpicked local, non-GMO produce, bakery pastries, and grass-fed dairy products. 
                  Get free shipment on orders above $35.00.
                </p>
                <button className="hero-cta" onClick={() => setSelectedCategory('All')}>
                  Shop Best Sellers &nbsp; →
                </button>
              </div>
              <div className="hero-image-container">
                🍎
              </div>
            </div>

            {/* Filter Section */}
            <div className="categories-container">
              <div className="category-chips">
                {categories.map((cat) => (
                  <div 
                    key={cat} 
                    className={`category-chip ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat === 'All' ? '🌐' : cat === 'Vegetables' ? '🥬' : cat === 'Fruits' ? '🍎' : cat === 'Bakery' ? '🍞' : cat === 'Dairy' ? '🥛' : cat === 'Snacks' ? '🥣' : '☕'}
                    &nbsp;{cat}
                  </div>
                ))}
              </div>

              <div className="sort-select-wrapper">
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="default">Sort: Recommended</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Rating: Highest First</option>
                </select>
              </div>
            </div>

            {/* Catalog Grid */}
            {loading ? (
              <div style={{ textAlign: 'center', padding: '3rem', fontSize: '1.2rem', color: 'var(--text-muted)' }}>
                Loading fresh inventory catalog...
              </div>
            ) : products.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '5rem 0' }}>
                <span style={{ fontSize: '3rem' }}>🔍</span>
                <h3 style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>No items found matching your search.</h3>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Try clearing filters or checking spelling.</p>
              </div>
            ) : (
              <div className="products-grid">
                {products.map((product) => {
                  const cartItem = cart.find(item => item.productId === product.id);
                  return (
                    <div key={product.id} className="product-card animate-slide-up">
                      {product.featured && <span className="product-badge featured">Best Seller</span>}
                      {product.stock <= 5 && product.stock > 0 && <span className="product-badge" style={{ backgroundColor: 'var(--color-danger-bg)', color: 'var(--color-danger)' }}>Low Stock</span>}
                      {product.stock === 0 && <span className="product-badge" style={{ backgroundColor: 'var(--border-color)', color: 'var(--text-muted)' }}>Sold Out</span>}
                      
                      <div className="product-image" onClick={() => setDetailModalProduct(product)} style={{ cursor: 'pointer' }}>
                        {product.image}
                      </div>

                      <div className="product-info">
                        <div className="product-meta">
                          <span className="product-category">{product.category}</span>
                          <span className="product-rating">★ {product.rating.toFixed(1)}</span>
                        </div>
                        <h3 className="product-name" onClick={() => setDetailModalProduct(product)}>
                          {product.name}
                        </h3>
                        <p className="product-desc">{product.description}</p>
                        
                        <div className="product-footer">
                          <div className="product-price-block">
                            <span className="product-price">${product.price.toFixed(2)}</span>
                            <span className="product-unit">per {product.unit}</span>
                          </div>

                          {product.stock === 0 ? (
                            <button className="add-btn" style={{ opacity: 0.5, cursor: 'not-allowed' }} disabled>
                              Out of Stock
                            </button>
                          ) : cartItem ? (
                            <div className="qty-control">
                              <button className="qty-btn" onClick={() => updateCartQty(product.id, -1)}>-</button>
                              <span className="qty-val">{cartItem.quantity}</span>
                              <button className="qty-btn" onClick={() => updateCartQty(product.id, 1)}>+</button>
                            </div>
                          ) : (
                            <button className="add-btn" onClick={() => addToCart(product)}>
                              <PlusIcon /> Add to Cart
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* --- CHECKOUT TAB --- */}
        {currentTab === 'checkout' && (
          <div className="animate-fade-in">
            <h1 className="checkout-title" style={{ marginBottom: '2rem' }}>
              Secure checkout flow
            </h1>

            <div className="checkout-container">
              {/* Checkout steps form */}
              <div className="checkout-card">
                <div className="checkout-steps">
                  <div className={`step-indicator ${checkoutStep >= 1 ? 'completed' : ''} ${checkoutStep === 1 ? 'active' : ''}`}>1</div>
                  <div className={`step-indicator ${checkoutStep >= 2 ? 'completed' : ''} ${checkoutStep === 2 ? 'active' : ''}`}>2</div>
                  <div className={`step-indicator ${checkoutStep === 3 ? 'completed' : ''}`}>3</div>
                </div>

                {checkoutStep === 1 && (
                  <form onSubmit={(e) => { e.preventDefault(); setCheckoutStep(2); }}>
                    <h2 style={{ marginBottom: '1.25rem' }}>Shipping Details</h2>
                    <div className="form-group">
                      <label>Full Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="John Doe" 
                        value={shippingForm.name}
                        onChange={(e) => setShippingForm({ ...shippingForm, name: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Email Address</label>
                      <input 
                        type="email" 
                        required 
                        placeholder="john@example.com" 
                        value={shippingForm.email}
                        onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Delivery Address</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="123 Orchard Ave" 
                        value={shippingForm.address}
                        onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                      />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>City</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="Seattle" 
                          value={shippingForm.city}
                          onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Zip Code</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="98101" 
                          value={shippingForm.zip}
                          onChange={(e) => setShippingForm({ ...shippingForm, zip: e.target.value })}
                        />
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                      <button type="button" className="btn-secondary" onClick={() => setCurrentTab('shop')}>
                        Return to Catalog
                      </button>
                      <button type="submit" className="btn-primary" style={{ flex: 1, padding: '0.8rem' }}>
                        Proceed to Payment
                      </button>
                    </div>
                  </form>
                )}

                {checkoutStep === 2 && (
                  <form onSubmit={handlePlaceOrder}>
                    <h2 style={{ marginBottom: '1.25rem' }}>Simulated Payment Info</h2>
                    <div className="form-group">
                      <label>Credit Card Number</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="4111 2222 3333 4444" 
                        maxLength="19"
                      />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Expiry Date</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="MM/YY" 
                          maxLength="5"
                        />
                      </div>
                      <div className="form-group">
                        <label>CVV</label>
                        <input 
                          type="password" 
                          required 
                          placeholder="***" 
                          maxLength="4"
                        />
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                      <button type="button" className="btn-secondary" onClick={() => setCheckoutStep(1)}>
                        Back
                      </button>
                      <button type="submit" className="btn-primary" style={{ flex: 1, padding: '0.8rem' }}>
                        Confirm and Place Order (${cartTotal.toFixed(2)})
                      </button>
                    </div>
                  </form>
                )}

                {checkoutStep === 3 && placedOrder && (
                  <div className="success-screen animate-scale-in">
                    <div className="success-icon">🎉</div>
                    <h2 className="success-title">Order Placed Successfully!</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                      Thank you for shopping at GreenSprout Market, <strong>{placedOrder.customerName}</strong>! Your order reference is <strong>{placedOrder.id}</strong>.
                    </p>
                    <div style={{ backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', padding: '1.25rem', marginBottom: '2rem', textAlign: 'left' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ fontWeight: 600 }}>Delivery Target:</span>
                        <span>{placedOrder.address}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ fontWeight: 600 }}>Expected arrival:</span>
                        <span style={{ color: 'var(--accent)', fontWeight: 600 }}>In 45 minutes</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '0.5rem', fontWeight: 700 }}>
                        <span>Paid Total:</span>
                        <span>${placedOrder.total.toFixed(2)}</span>
                      </div>
                    </div>
                    
                    <button 
                      className="btn-primary" 
                      style={{ margin: '0 auto', display: 'flex' }}
                      onClick={() => {
                        setCheckoutStep(1);
                        setCurrentTab('shop');
                      }}
                    >
                      Continue Shopping
                    </button>
                  </div>
                )}
              </div>

              {/* Order summary sidebar */}
              {checkoutStep < 3 && (
                <div className="checkout-card" style={{ padding: '1.5rem' }}>
                  <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>Order Summary</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '250px', overflowY: 'auto', marginBottom: '1.5rem' }}>
                    {cart.map(item => (
                      <div key={item.productId} style={{ display: 'flex', justifyItems: 'center', gap: '0.75rem' }}>
                        <span style={{ fontSize: '1.75rem' }}>{item.image}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{item.name}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            Qty: {item.quantity} × ${item.price.toFixed(2)}
                          </div>
                        </div>
                        <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div style={{ borderTop: '1px dashed var(--border-color)', paddingTop: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                      <span>Subtotal:</span>
                      <span>${cartSubtotal.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                      <span>Shipping:</span>
                      <span>{shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem', marginTop: '0.75rem', color: 'var(--text-primary)' }}>
                      <span>Grand Total:</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- ADMIN DASHBOARD TAB --- */}
        {currentTab === 'admin' && (
          <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
              <div>
                <h1 style={{ fontSize: '2.2rem' }}>Store Administration</h1>
                <p style={{ color: 'var(--text-muted)' }}>Manage inventory products, view customer orders, and read store stats.</p>
              </div>
              
              {adminTab === 'products' && (
                <button className="btn-primary" onClick={() => handleOpenProductForm()}>
                  <PlusIcon /> Add Product
                </button>
              )}
            </div>

            {/* Admin subtabs */}
            <div className="admin-tabs">
              <div 
                className={`admin-tab ${adminTab === 'products' ? 'active' : ''}`}
                onClick={() => setAdminTab('products')}
              >
                📦 Products Catalog ({adminProducts.length})
              </div>
              <div 
                className={`admin-tab ${adminTab === 'orders' ? 'active' : ''}`}
                onClick={() => setAdminTab('orders')}
              >
                🧾 Customer Orders ({adminOrders.length})
              </div>
              <div 
                className={`admin-tab ${adminTab === 'analytics' ? 'active' : ''}`}
                onClick={() => setAdminTab('analytics')}
              >
                📊 Store Analytics
              </div>
            </div>

            {/* 1. Admin Products List */}
            {adminTab === 'products' && (
              <div className="table-container animate-fade-in">
                <table>
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Product Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {adminProducts.map((prod) => (
                      <tr key={prod.id}>
                        <td style={{ fontSize: '2rem', padding: '0.5rem 1rem' }}>{prod.image}</td>
                        <td>
                          <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{prod.name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: {prod.id}</div>
                        </td>
                        <td>{prod.category}</td>
                        <td style={{ fontWeight: 600 }}>${prod.price.toFixed(2)} / {prod.unit}</td>
                        <td>
                          {prod.stock <= 5 ? (
                            <span className="status-badge pending" style={{ display: 'inline-flex', gap: '0.2rem' }}>
                              ⚠️ Only {prod.stock} left
                            </span>
                          ) : (
                            <span className="status-badge delivered">
                              ✅ {prod.stock} in stock
                            </span>
                          )}
                        </td>
                        <td>
                          <div className="table-actions">
                            <button className="action-btn" onClick={() => handleOpenProductForm(prod)} title="Edit product">
                              <EditIcon />
                            </button>
                            <button className="action-btn delete" onClick={() => handleDeleteProduct(prod.id)} title="Delete product">
                              <TrashIcon />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* 2. Admin Orders List */}
            {adminTab === 'orders' && (
              <div className="table-container animate-fade-in">
                <table>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer Details</th>
                      <th>Items Purchased</th>
                      <th>Paid Total</th>
                      <th>Status</th>
                      <th>Update Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {adminOrders.map((order) => (
                      <tr key={order.id}>
                        <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{order.id}</td>
                        <td>
                          <div style={{ fontWeight: 600 }}>{order.customerName}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{order.customerEmail}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>{order.address}</div>
                        </td>
                        <td>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                            {order.items.map((item, idx) => (
                              <div key={idx} style={{ fontSize: '0.85rem' }}>
                                • {item.name} ({item.quantity})
                              </div>
                            ))}
                          </div>
                        </td>
                        <td style={{ fontWeight: 700, color: 'var(--accent)' }}>${order.total.toFixed(2)}</td>
                        <td>
                          <span className={`status-badge ${order.status.toLowerCase()}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>
                          <select 
                            value={order.status}
                            onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                            style={{ 
                              padding: '0.3rem 0.5rem', 
                              borderRadius: 'var(--radius-sm)', 
                              border: '1px solid var(--border-color)',
                              backgroundColor: 'var(--bg-secondary)',
                              cursor: 'pointer'
                            }}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* 3. Analytics Dashboard */}
            {adminTab === 'analytics' && (
              <div className="animate-fade-in">
                {/* Metrics Cards */}
                <div className="admin-stats-grid">
                  <div className="stat-card revenue">
                    <div className="stat-icon">💰</div>
                    <div className="stat-info">
                      <span className="stat-value">${adminStats.totalRevenue.toFixed(2)}</span>
                      <span className="stat-label">Total Revenue</span>
                    </div>
                  </div>
                  <div className="stat-card orders">
                    <div className="stat-icon">🧾</div>
                    <div className="stat-info">
                      <span className="stat-value">{adminStats.totalOrders}</span>
                      <span className="stat-label">Total Orders</span>
                    </div>
                  </div>
                  <div className="stat-card products">
                    <div className="stat-icon">📦</div>
                    <div className="stat-info">
                      <span className="stat-value">{adminStats.totalProducts}</span>
                      <span className="stat-label">Products Stocked</span>
                    </div>
                  </div>
                  <div className="stat-card alerts">
                    <div className="stat-icon">⚠️</div>
                    <div className="stat-info">
                      <span className="stat-value">{adminStats.lowStockAlerts}</span>
                      <span className="stat-label">Low Stock items</span>
                    </div>
                  </div>
                </div>

                {/* Sales report graphs */}
                <div className="checkout-card" style={{ padding: '2rem' }}>
                  <h3 style={{ marginBottom: '1.5rem' }}>Sales Distribution by Category</h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {Object.entries(adminStats.salesByCategory || {}).length === 0 ? (
                      <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
                        No orders recorded yet to calculate category metrics.
                      </div>
                    ) : (
                      Object.entries(adminStats.salesByCategory).map(([category, amount]) => {
                        const maxVal = Math.max(...Object.values(adminStats.salesByCategory));
                        const pct = (amount / maxVal) * 100;
                        return (
                          <div key={category}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontWeight: 600 }}>
                              <span>{category}</span>
                              <span style={{ color: 'var(--accent)' }}>${amount.toFixed(2)}</span>
                            </div>
                            <div style={{ height: '20px', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                              <div 
                                style={{ 
                                  height: '100%', 
                                  width: `${pct}%`, 
                                  background: 'linear-gradient(90deg, var(--accent), #34d399)',
                                  borderRadius: 'var(--radius-sm)',
                                  transition: 'width 0.5s ease-in-out'
                                }}
                              />
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* --- SIDEBAR CART OVERLAY --- */}
      {cartOpen && (
        <>
          <div className="cart-sidebar-backdrop" onClick={() => setCartOpen(false)} />
          <div className="cart-sidebar">
            <div className="cart-header">
              <h2>Shopping Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})</h2>
              <button className="cart-close" onClick={() => setCartOpen(false)}>✕</button>
            </div>

            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="empty-cart-view">
                  <div className="empty-cart-icon">🛒</div>
                  <h3>Your grocery cart is empty.</h3>
                  <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                    Add delicious fresh produce and organic snacks from our inventory!
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.productId} className="cart-item">
                    <div className="cart-item-img">{item.image}</div>
                    
                    <div className="cart-item-details">
                      <h4 className="cart-item-name">{item.name}</h4>
                      <div className="cart-item-price-block">
                        <span className="cart-item-price">${item.price.toFixed(2)}</span>
                        <span className="cart-item-unit">/ {item.unit}</span>
                      </div>
                      
                      <div style={{ display: 'flex', alignContent: 'center', justifyItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                        <div className="qty-control" style={{ padding: '0.1rem' }}>
                          <button className="qty-btn" style={{ width: '22px', height: '22px' }} onClick={() => updateCartQty(item.productId, -1)}>-</button>
                          <span className="qty-val" style={{ minWidth: '24px', fontSize: '0.8rem' }}>{item.quantity}</span>
                          <button className="qty-btn" style={{ width: '22px', height: '22px' }} onClick={() => updateCartQty(item.productId, 1)}>+</button>
                        </div>
                        
                        <button className="cart-item-remove" onClick={() => removeFromCart(item.productId)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-summary">
                {/* Progress bar for free shipping */}
                <div className="cart-progress-wrapper">
                  <div className="cart-progress-text">
                    {cartSubtotal >= freeShippingLimit ? (
                      <span>🎉 You unlocked <strong>FREE SHIPPING!</strong></span>
                    ) : (
                      <span>Spend <strong>${(freeShippingLimit - cartSubtotal).toFixed(2)}</strong> more for free delivery</span>
                    )}
                    <span>${cartSubtotal.toFixed(2)} / ${freeShippingLimit}</span>
                  </div>
                  <div className="cart-progress-bar">
                    <div 
                      className="cart-progress-fill" 
                      style={{ width: `${Math.min((cartSubtotal / freeShippingLimit) * 100, 100)}%` }}
                    />
                  </div>
                </div>

                <div className="summary-row">
                  <span>Cart Subtotal</span>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>${cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Estimated Delivery</span>
                  <span>{shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}</span>
                </div>
                <div className="summary-row total">
                  <span>Total Due</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>

                <button 
                  className="checkout-btn"
                  onClick={() => {
                    setCartOpen(false);
                    setCheckoutStep(1);
                    setCurrentTab('checkout');
                  }}
                >
                  Checkout Delivery &nbsp; →
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* --- DETAIL MODAL OVERLAY --- */}
      {detailModalProduct && (
        <div className="product-modal-backdrop" onClick={() => setDetailModalProduct(null)}>
          <div className="product-modal animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setDetailModalProduct(null)}>✕</button>
            <div className="modal-content">
              <div className="modal-layout">
                <div className="modal-img-section">
                  {detailModalProduct.image}
                </div>
                <div className="modal-info-section">
                  <span className="modal-category">{detailModalProduct.category}</span>
                  <h2>{detailModalProduct.name}</h2>
                  <p className="modal-desc">{detailModalProduct.description}</p>
                  
                  <div style={{ display: 'flex', justifyItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: '1rem' }}>
                    <div>
                      <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>${detailModalProduct.price.toFixed(2)}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}> per {detailModalProduct.unit}</span>
                    </div>

                    {detailModalProduct.stock === 0 ? (
                      <button className="add-btn" style={{ opacity: 0.5 }} disabled>Sold Out</button>
                    ) : (
                      <button 
                        className="add-btn" 
                        onClick={() => {
                          addToCart(detailModalProduct);
                          setDetailModalProduct(null);
                        }}
                      >
                        <PlusIcon /> Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- ADMIN CRUD PRODUCT MODAL FORM --- */}
      {showProductForm && (
        <div className="product-modal-backdrop" onClick={() => setShowProductForm(false)}>
          <div className="product-modal animate-scale-in" style={{ maxWidth: '500px' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowProductForm(false)}>✕</button>
            
            <form onSubmit={handleSaveProduct} style={{ padding: '2rem' }}>
              <h2 style={{ marginBottom: '1.5rem' }}>{editingProduct ? 'Modify Catalog Item' : 'New Catalog Product'}</h2>
              
              <div className="form-group">
                <label>Product Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Organic Honey" 
                  value={productFormState.name}
                  onChange={(e) => setProductFormState({ ...productFormState, name: e.target.value })}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Category</label>
                  <select 
                    value={productFormState.category} 
                    onChange={(e) => setProductFormState({ ...productFormState, category: e.target.value })}
                  >
                    <option value="Vegetables">Vegetables</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Bakery">Bakery</option>
                    <option value="Dairy">Dairy</option>
                    <option value="Snacks">Snacks</option>
                    <option value="Beverages">Beverages</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Emoji Badge (as image)</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="🍯" 
                    value={productFormState.image}
                    onChange={(e) => setProductFormState({ ...productFormState, image: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Price ($)</label>
                  <input 
                    type="number" 
                    required 
                    step="0.01" 
                    min="0.01" 
                    placeholder="5.99" 
                    value={productFormState.price}
                    onChange={(e) => setProductFormState({ ...productFormState, price: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Unit</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="12 oz jar" 
                    value={productFormState.unit}
                    onChange={(e) => setProductFormState({ ...productFormState, unit: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Stock Count</label>
                  <input 
                    type="number" 
                    required 
                    min="0" 
                    placeholder="30" 
                    value={productFormState.stock}
                    onChange={(e) => setProductFormState({ ...productFormState, stock: e.target.value })}
                  />
                </div>
                <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1.8rem' }}>
                  <input 
                    type="checkbox" 
                    id="featured" 
                    style={{ width: 'auto' }}
                    checked={productFormState.featured}
                    onChange={(e) => setProductFormState({ ...productFormState, featured: e.target.checked })}
                  />
                  <label htmlFor="featured" style={{ margin: 0, cursor: 'pointer' }}>Featured Item</label>
                </div>
              </div>

              <div className="form-group">
                <label>Description Details</label>
                <textarea 
                  rows="3" 
                  placeholder="Tell customers about the organic source, ingredients, or nutritional value..."
                  value={productFormState.description}
                  onChange={(e) => setProductFormState({ ...productFormState, description: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn-secondary" style={{ flex: 1 }} onClick={() => setShowProductForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary" style={{ flex: 1, justifyItems: 'center', justifyContent: 'center' }}>
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="main-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>🌱 GreenSprout Market</h3>
            <p>Your local source for premium, high-quality, 100% organic certified grocery products, delivered fast and fresh.</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentTab('shop'); }}>Shop Catalog</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentTab('admin'); }}>Admin Dashboard</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCartOpen(true); }}>View Cart</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Categories</h4>
            <ul className="footer-links">
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentTab('shop'); setSelectedCategory('Vegetables'); }}>Vegetables</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentTab('shop'); setSelectedCategory('Fruits'); }}>Fruits</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentTab('shop'); setSelectedCategory('Dairy'); }}>Dairy & Eggs</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact & Help</h4>
            <ul className="footer-links">
              <li>Support: support@greensprout.com</li>
              <li>Phone: +1 (800) 555-SPROUT</li>
              <li>Location: Seattle, WA</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} GreenSprout Market Inc. All rights reserved. Sourced from local sustainable farms.
        </div>
      </footer>
    </div>
  );
}

export default App;
