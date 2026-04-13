const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET all customers (admin only)
router.get('/', verifyToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT customer_id, customer_name, customer_email, customer_phone FROM customer ORDER BY customer_id DESC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET own profile (customer only)
router.get('/me', verifyToken, authorizeRoles('customer'), async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT customer_id, customer_name, customer_email, customer_phone FROM customer WHERE customer_email = ?',
      [req.user.email]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'Customer not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT update own profile (customer only)
router.put('/me', verifyToken, authorizeRoles('customer'), async (req, res) => {
  const { customer_name, customer_phone } = req.body;
  try {
    await db.query(
      'UPDATE customer SET customer_name=?, customer_phone=? WHERE customer_email=?',
      [customer_name, customer_phone, req.user.email]
    );
    res.json({ message: 'Profile updated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE customer (admin only)
router.delete('/:id', verifyToken, authorizeRoles('admin'), async (req, res) => {
  try {
    await db.query('DELETE FROM customer WHERE customer_id=?', [req.params.id]);
    res.json({ message: 'Customer deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;