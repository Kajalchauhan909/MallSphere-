const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');
const multer = require('multer');
const path = require('path');

// ─── FILE UPLOAD SETUP ────────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// GET all applications (admin only)
router.get('/', verifyToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT a.*, so.owner_name, so.owner_email 
      FROM application a
      LEFT JOIN shop_owner so ON a.owner_id = so.owner_id
      ORDER BY a.application_id DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET own applications (shopowner only)
router.get('/my', verifyToken, authorizeRoles('shopowner'), async (req, res) => {
  try {
    const [ownerRows] = await db.query(
      'SELECT owner_id FROM shop_owner WHERE owner_email = ?',
      [req.user.email]
    );
    if (ownerRows.length === 0) return res.json([]);
    const owner_id = ownerRows[0].owner_id;
    const [rows] = await db.query(
      'SELECT * FROM application WHERE owner_id=?',
      [owner_id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single application
router.get('/:id', verifyToken, authorizeRoles('admin', 'shopowner'), async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM application WHERE application_id=?',
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'Application not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST submit application (shopowner only)
router.post('/', verifyToken, authorizeRoles('shopowner'), upload.single('document'), async (req, res) => {
  const { shop_name, category, preferred_floor, preferred_size, business_description } = req.body;
  const document = req.file ? req.file.filename : null;
  try {
    const [ownerRows] = await db.query(
      'SELECT owner_id FROM shop_owner WHERE owner_email = ?',
      [req.user.email]
    );
    if (ownerRows.length === 0) return res.status(404).json({ message: 'Owner not found' });
    const owner_id = ownerRows[0].owner_id;
    await db.query(
      'INSERT INTO application (shop_name, category, preferred_floor, preferred_size, business_description, document, owner_id) VALUES (?,?,?,?,?,?,?)',
      [shop_name, category, preferred_floor, preferred_size, business_description, document, owner_id]
    );
    res.status(201).json({ message: 'Application submitted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT approve or reject application (admin only)
router.put('/:id/status', verifyToken, authorizeRoles('admin'), async (req, res) => {
  const { status } = req.body; // 'approved' or 'rejected'
  try {
    await db.query(
      'UPDATE application SET status=? WHERE application_id=?',
      [status, req.params.id]
    );
    res.json({ message: `Application ${status} successfully` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE application (admin only)
router.delete('/:id', verifyToken, authorizeRoles('admin'), async (req, res) => {
  try {
    await db.query('DELETE FROM application WHERE application_id=?', [req.params.id]);
    res.json({ message: 'Application deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;