const express = require("express");
const router = express.Router();
const db = require("../config/db");
const { verifyToken, authorizeRoles } = require("../middleware/authMiddleware");

// GET all feedback (admin only)
router.get("/", verifyToken, authorizeRoles("admin"), async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT f.*, c.customer_name, c.customer_email 
      FROM feedback f
      LEFT JOIN customer c ON f.customer_id = c.customer_id
      ORDER BY f.fdate DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET own feedback (customer only)
router.get("/my", verifyToken, authorizeRoles("customer"), async (req, res) => {
  try {
    const [custRows] = await db.query(
      "SELECT customer_id FROM customer WHERE customer_email = ?",
      [req.user.email]
    );
    if (custRows.length === 0) return res.json([]);
    const customer_id = custRows[0].customer_id;
    const [rows] = await db.query(
      "SELECT * FROM feedback WHERE customer_id=? ORDER BY fdate DESC",
      [customer_id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST submit feedback (customer only)
router.post("/", verifyToken, authorizeRoles("customer"), async (req, res) => {
  const { rating, comment } = req.body;
  try {
    const [custRows] = await db.query(
      "SELECT customer_id FROM customer WHERE customer_email = ?",
      [req.user.email]
    );
    if (custRows.length === 0) return res.status(404).json({ message: 'Customer not found' });
    const customer_id = custRows[0].customer_id;
    await db.query(
      "INSERT INTO feedback (rating, comment, customer_id, fdate) VALUES (?,?,?,NOW())",
      [rating, comment, customer_id]
    );
    res.status(201).json({ message: "Feedback submitted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE feedback (admin only)
router.delete(
  "/:id",
  verifyToken,
  authorizeRoles("admin"),
  async (req, res) => {
    try {
      await db.query("DELETE FROM feedback WHERE feedback_id=?", [
        req.params.id,
      ]);
      res.json({ message: "Feedback deleted successfully" });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
);

module.exports = router;
