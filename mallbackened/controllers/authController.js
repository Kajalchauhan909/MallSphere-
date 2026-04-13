const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const generateToken = (id, role, email) => {
  return jwt.sign({ id, role, email }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN
  });
};

// ─── ADMIN LOGIN ─────────────────────────────────────────
// ─── ADMIN LOGIN ─────────────────────────────────────────
exports.adminLogin = async (req, res) => {
  console.log('Admin login hit');
  const admin_email = req.body.admin_email;
  const admin_password = req.body.admin_password;

  if (!admin_email || !admin_password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }
  try {
    const [rows] = await db.query('SELECT * FROM admin WHERE admin_email = ?', [admin_email]);
    if (rows.length === 0) return res.status(404).json({ message: 'Admin not found' });

    const admin = rows[0];

    // Simple plain text password check
    if (admin_password !== admin.admin_password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(admin.admin_id, 'admin', admin.admin_email);
    res.json({ token, role: 'admin', name: admin.admin_name });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// ─── SHOP OWNER REGISTER ─────────────────────────────────
exports.shopOwnerRegister = async (req, res) => {
  console.log('Register body:', req.body);
  const { owner_name, owner_email, owner_phone, owner_password } = req.body;
  try {
    const [existing] = await db.query('SELECT * FROM shop_owner WHERE owner_email = ?', [owner_email]);
    if (existing.length > 0) return res.status(400).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(owner_password, 10);
    console.log('Hashed password:', hashed);
    await db.query(
      'INSERT INTO shop_owner (owner_name, owner_email, owner_phone, owner_password) VALUES (?,?,?,?)',
      [owner_name, owner_email, owner_phone, hashed]
    );
    res.status(201).json({ message: 'Shop owner registered successfully' });
  } catch (err) {
    console.log('REGISTER ERROR:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// ─── SHOP OWNER LOGIN ─────────────────────────────────────
exports.shopOwnerLogin = async (req, res) => {
  const { owner_email, owner_password } = req.body;
  try {
    const [rows] = await db.query('SELECT * FROM shop_owner WHERE owner_email = ?', [owner_email]);
    if (rows.length === 0) return res.status(404).json({ message: 'Shop owner not found' });

    const owner = rows[0];
    const isMatch = await bcrypt.compare(owner_password, owner.owner_password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const token = generateToken(owner.owner_id, 'shopowner', owner.owner_email);
    res.json({ token, role: 'shopowner', name: owner.owner_name });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// ─── CUSTOMER REGISTER ───────────────────────────────────
exports.customerRegister = async (req, res) => {
  const { customer_name, customer_email, customer_phone } = req.body;
  try {
    const [existing] = await db.query('SELECT * FROM customer WHERE customer_email = ?', [customer_email]);
    if (existing.length > 0) return res.status(400).json({ message: 'Email already registered' });

    await db.query(
      'INSERT INTO customer (customer_name, customer_email, customer_phone) VALUES (?,?,?)',
      [customer_name, customer_email, customer_phone]
    );
    res.status(201).json({ message: 'Customer registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// ─── CUSTOMER LOGIN ───────────────────────────────────────
exports.customerLogin = async (req, res) => {
  const { customer_email } = req.body;
  try {
    const [rows] = await db.query('SELECT * FROM customer WHERE customer_email = ?', [customer_email]);
    if (rows.length === 0) return res.status(404).json({ message: 'Customer not found' });

    const customer = rows[0];
    const token = generateToken(customer.customer_id, 'customer', customer.customer_email);
    res.json({ token, role: 'customer', name: customer.customer_name });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};