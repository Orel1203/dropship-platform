const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// CORS configuration for Replit
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.REPLIT_DOMAIN 
    : '*',
  credentials: true
}));

app.use(express.json());

// Health check
app.get('/api/v1/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Mock auth endpoints for Replit demo
app.post('/api/v1/auth/register', (req, res) => {
  const { email, password, firstName, lastName } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }
  
  res.status(201).json({
    message: 'User registered successfully',
    user: { email, firstName, lastName }
  });
});

app.post('/api/v1/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }
  
  // Mock JWT token
  const mockToken = 'mock_jwt_token_' + Date.now();
  
  res.json({
    token: mockToken,
    user: {
      id: 'mock-user-id',
      email: email,
      firstName: 'Demo'
    }
  });
});

app.get('/api/v1/auth/me', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'Token not provided' });
  }
  
  res.json({
    id: 'mock-user-id',
    email: 'demo@example.com',
    first_name: 'Demo',
    last_name: 'User'
  });
});

// Mock stores endpoints
app.post('/api/v1/stores', (req, res) => {
  const { name, description, domain, category } = req.body;
  
  res.status(201).json({
    id: 'store-' + Date.now(),
    name,
    description,
    domain,
    category,
    created_at: new Date().toISOString()
  });
});

app.get('/api/v1/stores', (req, res) => {
  res.json({
    data: [
      {
        id: '1',
        name: 'חנות דמו',
        description: 'זו חנות דמו בReplit',
        domain: 'demo-store',
        category: 'electronics',
        productCount: 5,
        orderCount: 3
      }
    ]
  });
});

app.get('/api/v1/stores/:id', (req, res) => {
  res.json({
    id: req.params.id,
    name: 'חנות דמו',
    description: 'זו חנות דמו בReplit',
    domain: 'demo-store',
    category: 'electronics',
    productCount: 5,
    orderCount: 3
  });
});

// Mock products endpoints
app.post('/api/v1/stores/:storeId/products', (req, res) => {
  const { name, description, price, category } = req.body;
  
  res.status(201).json({
    id: 'product-' + Date.now(),
    name,
    description,
    price,
    category,
    created_at: new Date().toISOString()
  });
});

app.get('/api/v1/stores/:storeId/products', (req, res) => {
  res.json({
    data: [
      {
        id: '1',
        name: 'מוצר דמו 1',
        description: 'תיאור מוצר דמו',
        price: 99.99,
        category: 'electronics'
      },
      {
        id: '2',
        name: 'מוצר דמו 2',
        description: 'תיאור מוצר דמו',
        price: 199.99,
        category: 'electronics'
      }
    ]
  });
});

// Mock orders endpoints
app.post('/api/v1/stores/:storeId/orders', (req, res) => {
  res.status(201).json({
    id: 'order-' + Date.now(),
    status: 'pending',
    created_at: new Date().toISOString()
  });
});

app.get('/api/v1/stores/:storeId/orders', (req, res) => {
  res.json({
    data: [
      {
        id: '1',
        status: 'pending',
        total_amount: 299.98,
        created_at: new Date().toISOString()
      }
    ]
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/api/v1/health`);
});

module.exports = app;
