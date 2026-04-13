const { verifyToken } = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();
const db = require("../config/db");
const {
  adminLogin,
  shopOwnerRegister,
  shopOwnerLogin,
  customerRegister,
  customerLogin,
} = require("../controllers/authController");

router.post("/admin/login", adminLogin);
router.post("/shopowner/register", shopOwnerRegister);
router.post("/shopowner/login", shopOwnerLogin);
router.post("/customer/register", customerRegister);
router.post("/customer/login", customerLogin);
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, "admin_" + Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// Get admin profile
router.get("/admin/profile", verifyToken, async (req, res) => {
  try {
    console.log("req.user is:", req.user); // ADD THIS LINE
   console.log('searching by email:', req.user.email);
    const [rows] = await db.query(
   "SELECT admin_name, admin_email, admin_phone, profile_photo FROM admin WHERE admin_email = ?",
      [req.user.email],
    );
    if (rows.length === 0)
      return res.status(404).json({ message: "Admin not found" });
    res.json(rows[0]);
 } catch (err) {
    console.log('PROFILE ERROR:', err.message); // ADD THIS
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Upload admin profile photo
router.post(
  "/admin/upload-photo",
  verifyToken,
  upload.single("photo"),
  async (req, res) => {
    try {
      if (!req.file)
        return res.status(400).json({ message: "No file uploaded" });
      const filename = req.file.filename;
      await db.query(
        "UPDATE admin SET profile_photo = ? WHERE admin_email = ?",
        [filename, req.user.email]
      );
      res.json({ message: "Photo updated!", photo: filename });
    } catch (err) {
      console.log("UPLOAD ERROR:", err.message);
      res.status(500).json({ message: "Server error", error: err.message });
    }
  }
);
// Update admin profile
router.put("/admin/profile", verifyToken, async (req, res) => {
  try {
    const { admin_name, admin_phone } = req.body;
    await db.query(
      "UPDATE admin SET admin_name = ?, admin_phone = ? WHERE admin_email = ?",
      [admin_name, admin_phone, req.user.email],
    );
    res.json({ message: "Profile updated!" });
 } catch (err) {
    console.log('PROFILE ERROR:', err.message); // ADD THIS
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});
// Get shopowner profile
router.get('/shopowner/profile', verifyToken, async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT owner_id, owner_name, owner_email, owner_phone FROM shop_owner WHERE owner_email = ?',
      [req.user.email]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'Shop owner not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});
// Update shopowner profile
router.put('/shopowner/profile', verifyToken, async (req, res) => {
  try {
    const { owner_name, owner_phone } = req.body;
    await db.query(
      'UPDATE shop_owner SET owner_name = ?, owner_phone = ? WHERE owner_email = ?',
      [owner_name, owner_phone, req.user.email]
    );
    res.json({ message: 'Profile updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Change shopowner password
router.put('/shopowner/change-password', verifyToken, async (req, res) => {
  try {
    const { old_password, new_password } = req.body;
    const [rows] = await db.query(
      'SELECT * FROM shop_owner WHERE owner_email = ?',
      [req.user.email]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'Owner not found' });
    const owner = rows[0];
    const bcrypt = require('bcryptjs');
    const isMatch = await bcrypt.compare(old_password, owner.owner_password);
    if (!isMatch) return res.status(401).json({ message: 'Current password is incorrect' });
    const hashed = await bcrypt.hash(new_password, 10);
    await db.query(
      'UPDATE shop_owner SET owner_password = ? WHERE owner_email = ?',
      [hashed, req.user.email]
    );
    res.json({ message: 'Password changed successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
