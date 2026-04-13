const express = require("express");
const router = express.Router();
const db = require("../config/db");
const multer = require("multer");
const path = require("path");
const { verifyToken } = require("../middleware/authMiddleware");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, "shop_" + Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// GET all shops
router.get("/", verifyToken, async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT s.*, sl.slot_no, sl.floor_no, sl.rent_amount, o.owner_name
      FROM shops s
      LEFT JOIN slots sl ON s.slot_id = sl.slot_id
      LEFT JOIN shop_owner o ON s.owner_id = o.owner_id
      ORDER BY s.shop_id DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});
// GET shop for logged in shop owner
router.get("/myshop", verifyToken, async (req, res) => {
  try {
    const [ownerRows] = await db.query(
      "SELECT owner_id FROM shop_owner WHERE owner_email = ?",
      [req.user.email],
    );
    if (ownerRows.length === 0)
      return res.status(404).json({ message: "Owner not found" });
    const owner_id = ownerRows[0].owner_id;
    const [rows] = await db.query(
      `
      SELECT s.*, sl.slot_no, sl.floor_no, sl.rent_amount, o.owner_name
      FROM shops s
      LEFT JOIN slots sl ON s.slot_id = sl.slot_id
      LEFT JOIN shop_owner o ON s.owner_id = o.owner_id
      WHERE s.owner_id = ?
    `,
      [owner_id],
    );
    if (rows.length === 0) return res.json(null);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// GET shop owners who have approved applications
router.get('/owners', verifyToken, async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT DISTINCT so.owner_id, so.owner_name, so.owner_email,
      a.shop_name as app_shop_name, a.category as app_category,
      a.application_id, a.preferred_floor, a.preferred_size
      FROM shop_owner so
      INNER JOIN application a ON so.owner_id = a.owner_id
      WHERE a.status = 'approved'
      ORDER BY so.owner_name
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});
// POST add shop
router.post("/", verifyToken, upload.single("logo"), async (req, res) => {
  try {
    const {
      shop_name,
      category,
      description,
      slot_id,
      owner_id,
      agreement_date,
      end_agreement_date,
      status,
      opening_time,
      closing_time,
    } = req.body;
    const logo = req.file ? req.file.filename : null;
    await db.query(
      "INSERT INTO shops (shop_name, category, description, slot_id, owner_id, agreement_date, end_agreement_date, status, logo, opening_time, closing_time) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
      [
        shop_name,
        category,
        description,
        slot_id,
        owner_id,
        agreement_date,
        end_agreement_date,
        status || "active",
        logo,
        opening_time,
        closing_time,
      ],
    );
    if (slot_id) {
      await db.query("UPDATE slots SET status = ? WHERE slot_id = ?", [
        "occupied",
        slot_id,
      ]);
    }
    res.status(201).json({ message: "Shop added successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// PUT update shop
router.put("/:id", verifyToken, upload.single("logo"), async (req, res) => {
  try {
    const {
      shop_name,
      category,
      description,
      slot_id,
      owner_id,
      agreement_date,
      end_agreement_date,
      status,
      opening_time,
      closing_time,
    } = req.body;
    const logo = req.file ? req.file.filename : null;
    if (logo) {
      await db.query(
        "UPDATE shops SET shop_name=?, category=?, description=?, slot_id=?, owner_id=?, agreement_date=?, end_agreement_date=?, status=?, logo=?, opening_time=?, closing_time=? WHERE shop_id=?",
        [
          shop_name,
          category,
          description,
          slot_id,
          owner_id,
          agreement_date,
          end_agreement_date,
          status,
          logo,
          opening_time,
          closing_time,
          req.params.id,
        ],
      );
    } else {
      await db.query(
        "UPDATE shops SET shop_name=?, category=?, description=?, slot_id=?, owner_id=?, agreement_date=?, end_agreement_date=?, status=?, opening_time=?, closing_time=? WHERE shop_id=?",
        [
          shop_name,
          category,
          description,
          slot_id,
          owner_id,
          agreement_date,
          end_agreement_date,
          status,
          opening_time,
          closing_time,
          req.params.id,
        ],
      );
    }
    res.json({ message: "Shop updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// DELETE shop
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const [shop] = await db.query(
      "SELECT slot_id FROM shops WHERE shop_id = ?",
      [req.params.id],
    );
    if (shop.length > 0 && shop[0].slot_id) {
      await db.query("UPDATE slots SET status = ? WHERE slot_id = ?", [
        "available",
        shop[0].slot_id,
      ]);
    }
    await db.query("DELETE FROM shops WHERE shop_id = ?", [req.params.id]);
    res.json({ message: "Shop deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});
// GET all active shops (public - for customers)
router.get('/public', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT s.*, sl.slot_no, sl.floor_no, sl.rent_amount, o.owner_name
      FROM shops s
      LEFT JOIN slots sl ON s.slot_id = sl.slot_id
      LEFT JOIN shop_owner o ON s.owner_id = o.owner_id
      WHERE s.status = 'active'
      ORDER BY s.shop_id DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});
module.exports = router;
