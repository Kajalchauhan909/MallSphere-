const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ─── MIDDLEWARE ──────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use('/uploads', express.static('uploads'));

// ─── TEST ROUTE ───────────────────────────────────────────
app.post('/test', (req, res) => {
  console.log('Body received:', req.body);
  res.json({ received: req.body });
});

// ─── ROUTES ──────────────────────────────────────────────
app.use('/api/auth',require('./routes/authRoutes'));
app.use('/api/shops', require('./routes/shopRoutes'));
app.use('/api/slots',require('./routes/slotRoutes'));
app.use('/api/employees',require('./routes/employeeRoutes'));
app.use('/api/offers',require('./routes/offerRoutes'));
app.use('/api/applications', require('./routes/applicationRoutes'));
app.use('/api/feedback',require('./routes/feedbackRoutes'));
app.use('/api/customers',require('./routes/customerRoutes'));

// ─── HEALTH CHECK ─────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: ' MallSphere API is running' });
});

// ─── START SERVER ─────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});