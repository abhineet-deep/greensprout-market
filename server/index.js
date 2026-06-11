import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'db.json');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Helper function to read database
function readDb() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      return { products: [], orders: [] };
    }
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database file:', error);
    return { products: [], orders: [] };
  }
}

// Helper function to write database
function writeDb(data) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing to database file:', error);
    return false;
  }
}

// --- API ENDPOINTS ---

// 1. Get products (with optional search and category filters)
app.get('/api/products', (req, res) => {
  const db = readDb();
  let result = [...db.products];
  
  const { category, q, sort } = req.query;
  
  if (category && category !== 'All') {
    result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }
  
  if (q) {
    const query = q.toLowerCase().trim();
    result = result.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.description.toLowerCase().includes(query)
    );
  }

  if (sort) {
    if (sort === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }
  }
  
  res.json(result);
});

// 2. Add product (Admin)
app.post('/api/products', (req, res) => {
  const db = readDb();
  const { name, category, price, unit, image, description, stock, featured } = req.body;
  
  if (!name || !category || price === undefined || stock === undefined) {
    return res.status(400).json({ error: 'Missing required fields (name, category, price, stock).' });
  }

  const newProduct = {
    id: `prod_${Date.now()}`,
    name,
    category,
    price: parseFloat(price),
    unit: unit || '1 unit',
    image: image || '📦',
    description: description || '',
    stock: parseInt(stock),
    rating: 5.0,
    featured: !!featured
  };

  db.products.push(newProduct);
  writeDb(db);
  
  res.status(201).json(newProduct);
});

// 3. Edit product (Admin)
app.put('/api/products/:id', (req, res) => {
  const db = readDb();
  const { id } = req.params;
  const productIndex = db.products.findIndex(p => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  const existingProduct = db.products[productIndex];
  const updatedProduct = {
    ...existingProduct,
    ...req.body,
    // Keep the original ID, enforce data types for edited variables
    id: existingProduct.id,
    price: req.body.price !== undefined ? parseFloat(req.body.price) : existingProduct.price,
    stock: req.body.stock !== undefined ? parseInt(req.body.stock) : existingProduct.stock,
    featured: req.body.featured !== undefined ? !!req.body.featured : existingProduct.featured
  };

  db.products[productIndex] = updatedProduct;
  writeDb(db);

  res.json(updatedProduct);
});

// 4. Delete product (Admin)
app.delete('/api/products/:id', (req, res) => {
  const db = readDb();
  const { id } = req.params;
  const updatedProducts = db.products.filter(p => p.id !== id);

  if (db.products.length === updatedProducts.length) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  db.products = updatedProducts;
  writeDb(db);

  res.json({ success: true, message: `Product ${id} has been deleted.` });
});

// 5. Get all orders (Admin)
app.get('/api/orders', (req, res) => {
  const db = readDb();
  // Sort by date descending (newest first)
  const sortedOrders = [...db.orders].sort((a, b) => new Date(b.date) - new Date(a.date));
  res.json(sortedOrders);
});

// 6. Place a new order
app.post('/api/orders', (req, res) => {
  const db = readDb();
  const { customerName, customerEmail, address, items, total } = req.body;

  if (!customerName || !customerEmail || !address || !items || !items.length) {
    return res.status(400).json({ error: 'Missing order information. Customer details and cart items are required.' });
  }

  // Deduct stocks and verify availability
  for (const item of items) {
    const product = db.products.find(p => p.id === item.productId);
    if (!product) {
      return res.status(400).json({ error: `Product ${item.name} not found in inventory.` });
    }
    if (product.stock < item.quantity) {
      return res.status(400).json({ error: `Insufficient stock for ${item.name}. Available: ${product.stock}` });
    }
    product.stock -= item.quantity;
  }

  const newOrder = {
    id: `ord_${Math.floor(10000 + Math.random() * 90000)}`,
    customerName,
    customerEmail,
    address,
    items,
    total: parseFloat(total),
    status: 'Pending',
    date: new Date().toISOString()
  };

  db.orders.push(newOrder);
  writeDb(db);

  res.status(201).json(newOrder);
});

// 7. Update order status (Admin)
app.put('/api/orders/:id', (req, res) => {
  const db = readDb();
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ error: 'Status is required.' });
  }

  const orderIndex = db.orders.findIndex(o => o.id === id);
  if (orderIndex === -1) {
    return res.status(404).json({ error: 'Order not found.' });
  }

  db.orders[orderIndex].status = status;
  writeDb(db);

  res.json(db.orders[orderIndex]);
});

// 8. Stats summary (Admin Dashboard)
app.get('/api/stats', (req, res) => {
  const db = readDb();
  
  // Calculate total revenue from all orders
  const totalRevenue = db.orders.reduce((sum, order) => sum + order.total, 0);
  
  // Count low stock products (less than 20 left)
  const lowStockCount = db.products.filter(p => p.stock < 15).length;
  
  // Sales grouped by category for dashboard analytics chart representation
  const salesByCategory = {};
  db.orders.forEach(order => {
    order.items.forEach(item => {
      // Find category of product
      const product = db.products.find(p => p.id === item.productId);
      const category = product ? product.category : 'Unknown';
      salesByCategory[category] = (salesByCategory[category] || 0) + (item.price * item.quantity);
    });
  });

  res.json({
    totalRevenue: parseFloat(totalRevenue.toFixed(2)),
    totalOrders: db.orders.length,
    totalProducts: db.products.length,
    lowStockAlerts: lowStockCount,
    salesByCategory
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
