const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET all active offers (public)
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT o.*, s.shop_name FROM offer o
      LEFT JOIN shops s ON o.shop_id = s.shop_id
      WHERE o.status = 'active'
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET all offers (admin only)
router.get('/all', verifyToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT o.*, s.shop_name FROM offer o
      LEFT JOIN shops s ON o.shop_id = s.shop_id
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET my offers (shopowner)
router.get('/my', verifyToken, async (req, res) => {
  try {
    const [ownerRows] = await db.query(
      'SELECT owner_id FROM shop_owner WHERE owner_email = ?',
      [req.user.email]
    );
    if (ownerRows.length === 0) return res.json([]);
    const owner_id = ownerRows[0].owner_id;
    const [shopRows] = await db.query(
      'SELECT shop_id FROM shops WHERE owner_id = ?',
      [owner_id]
    );
    if (shopRows.length === 0) return res.json([]);
    const shop_id = shopRows[0].shop_id;
    const [rows] = await db.query(
      'SELECT * FROM offer WHERE shop_id = ? ORDER BY offer_id DESC',
      [shop_id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create offer (shopowner only)
router.post('/', verifyToken, authorizeRoles('shopowner'), async (req, res) => {
  const { title, discount_percent, start_date, end_date, shop_id } = req.body;
  try {
    await db.query(
      'INSERT INTO offer (title, discount_percent, start_date, end_date, shop_id) VALUES (?,?,?,?,?)',
      [title, discount_percent, start_date, end_date, shop_id]
    );
    res.status(201).json({ message: 'Offer created successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT update offer (shopowner or admin)
router.put('/:id', verifyToken, authorizeRoles('shopowner', 'admin'), async (req, res) => {
  const { title, discount_percent, start_date, end_date, status } = req.body;
  try {
    await db.query(
      'UPDATE offer SET title=?, discount_percent=?, start_date=?, end_date=?, status=? WHERE offer_id=?',
      [title, discount_percent, start_date, end_date, status, req.params.id]
    );
    res.json({ message: 'Offer updated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE offer (shopowner or admin)
router.delete('/:id', verifyToken, authorizeRoles('shopowner', 'admin'), async (req, res) => {
  try {
    await db.query('DELETE FROM offer WHERE offer_id=?', [req.params.id]);
    res.json({ message: 'Offer deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;