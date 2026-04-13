const express = require('express');
const router = express.Router();
const db = require('../config/db');
const multer = require('multer');
const path = require('path');
const { verifyToken } = require('../middleware/authMiddleware');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, 'emp_' + Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// GET all employees
router.get('/', verifyToken, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM employee ORDER BY employee_id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST add employee
router.post('/', verifyToken, upload.single('photo'), async (req, res) => {
  try {
    const { employee_name, employee_role, employee_phone, employee_email, salary, DOB, joining_date } = req.body;
    const photo = req.file ? req.file.filename : null;
    await db.query(
      'INSERT INTO employee (employee_name, employee_role, employee_phone, employee_email, salary, DOB, joining_date, photo) VALUES (?,?,?,?,?,?,?,?)',
      [employee_name, employee_role, employee_phone, employee_email, salary, DOB, joining_date, photo]
    );
    res.status(201).json({ message: 'Employee added successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// PUT update employee
router.put('/:id', verifyToken, upload.single('photo'), async (req, res) => {
  try {
    const { employee_name, employee_role, employee_phone, employee_email, salary, DOB, joining_date } = req.body;
    const photo = req.file ? req.file.filename : null;
    if (photo) {
      await db.query(
        'UPDATE employee SET employee_name=?, employee_role=?, employee_phone=?, employee_email=?, salary=?, DOB=?, joining_date=?, photo=? WHERE employee_id=?',
        [employee_name, employee_role, employee_phone, employee_email, salary, DOB, joining_date, photo, req.params.id]
      );
    } else {
      await db.query(
        'UPDATE employee SET employee_name=?, employee_role=?, employee_phone=?, employee_email=?, salary=?, DOB=?, joining_date=? WHERE employee_id=?',
        [employee_name, employee_role, employee_phone, employee_email, salary, DOB, joining_date, req.params.id]
      );
    }
    res.json({ message: 'Employee updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// DELETE employee
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    await db.query('DELETE FROM employee WHERE employee_id = ?', [req.params.id]);
    res.json({ message: 'Employee deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;