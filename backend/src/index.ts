import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database
const pool = new Pool({
  user: process.env.DB_USER || 'dropship',
  password: process.env.DB_PASSWORD || 'dropship_password',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'dropship_platform',
});

// Auth Middleware
const auth = async (req: any, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Token not provided' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_key') as any;
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Routes

// Auth Routes
app.post('/api/v1/auth/register', async (req: Request, res: Response) => {
  try {
    const { email, password, firstName, lastName } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const id = uuidv4();

    await pool.query(
      'INSERT INTO users (id, email, password, first_name, last_name) VALUES ($1, $2, $3, $4, $5)',
      [id, email, hashedPassword, firstName, lastName]
    );

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

app.post('/api/v1/auth/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = result.rows[0];
    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'secret_key',
      { expiresIn: '7d' }
    );

    res.json({ token, user: { id: user.id, email: user.email, firstName: user.first_name } });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

app.get('/api/v1/auth/me', auth, async (req: any, res: Response) => {
  try {
    const result = await pool.query('SELECT id, email, first_name, last_name FROM users WHERE id = $1', [req.user.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Stores Routes
app.post('/api/v1/stores', auth, async (req: any, res: Response) => {
  try {
    const { name, description, domain, category } = req.body;
    const id = uuidv4();

    await pool.query(
      'INSERT INTO stores (id, user_id, name, description, domain, category) VALUES ($1, $2, $3, $4, $5, $6)',
      [id, req.user.id, name, description, domain, category]
    );

    res.status(201).json({ id, name, description, domain, category });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create store' });
  }
});

app.get('/api/v1/stores', auth, async (req: any, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM stores WHERE user_id = $1', [req.user.id]);
    res.json({ data: result.rows });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stores' });
  }
});

app.get('/api/v1/stores/:id', auth, async (req: any, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT * FROM stores WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Store not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch store' });
  }
});

// Products Routes
app.post('/api/v1/stores/:storeId/products', auth, async (req: any, res: Response) => {
  try {
    const { storeId } = req.params;
    const { name, description, price, cost, sku, category } = req.body;
    const id = uuidv4();

    await pool.query(
      'INSERT INTO products (id, store_id, name, description, price, cost, sku, category) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)',
      [id, storeId, name, description, price, cost, sku, category]
    );

    res.status(201).json({ id, name, description, price, cost, sku, category });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create product' });
  }
});

app.get('/api/v1/stores/:storeId/products', auth, async (req: any, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT * FROM products WHERE store_id = $1',
      [req.params.storeId]
    );
    res.json({ data: result.rows });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Orders Routes
app.post('/api/v1/stores/:storeId/orders', auth, async (req: any, res: Response) => {
  try {
    const { storeId } = req.params;
    const { items, shippingAddress, paymentMethod } = req.body;
    const id = uuidv4();

    await pool.query(
      'INSERT INTO orders (id, store_id, user_id, items, shipping_address, payment_method, status) VALUES ($1, $2, $3, $4, $5, $6, $7)',
      [id, storeId, req.user.id, JSON.stringify(items), JSON.stringify(shippingAddress), paymentMethod, 'pending']
    );

    res.status(201).json({ id, status: 'pending' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create order' });
  }
});

app.get('/api/v1/stores/:storeId/orders', auth, async (req: any, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT * FROM orders WHERE store_id = $1',
      [req.params.storeId]
    );
    res.json({ data: result.rows });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Health Check
app.get('/api/v1/health', (req: Request, res: Response) => {
  res.json({ status: 'OK' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

export default app;
