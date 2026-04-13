const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET all slots
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM slots');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET available slots only
router.get('/available', async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM slots WHERE status='available'");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create slot (admin only)
router.post('/', verifyToken, authorizeRoles('admin'), async (req, res) => {
  const { slot_no, floor_no, size, rent_amount } = req.body;
  try {
    await db.query(
      'INSERT INTO slots (slot_no, floor_no, size, rent_amount) VALUES (?,?,?,?)',
      [slot_no, floor_no, size, rent_amount]
    );
    res.status(201).json({ message: 'Slot created successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT update slot (admin only)
router.put('/:id', verifyToken, authorizeRoles('admin'), async (req, res) => {
  const { slot_no, floor_no, size, rent_amount, status } = req.body;
  try {
    await db.query(
      'UPDATE slots SET slot_no=?, floor_no=?, size=?, rent_amount=?, status=? WHERE slot_id=?',
      [slot_no, floor_no, size, rent_amount, status, req.params.id]
    );
    res.json({ message: 'Slot updated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE slot (admin only)
router.delete('/:id', verifyToken, authorizeRoles('admin'), async (req, res) => {
  try {
    await db.query('DELETE FROM slots WHERE slot_id=?', [req.params.id]);
    res.json({ message: 'Slot deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;