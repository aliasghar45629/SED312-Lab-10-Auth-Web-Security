const express = require('express');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Any logged-in user
router.get('/profile', authenticate, (req, res) => {
  res.json({ message: `Hello user ${req.user.userId}`, role: req.user.role });
});

// Admins only
router.get('/admin', authenticate, authorize(['admin']), (req, res) => {
  res.json({ message: 'Welcome Admin' });
});

// Assessment Task 1: managers only
router.get('/manager', authenticate, authorize(['manager']), (req, res) => {
  res.json({ message: 'Welcome Manager' });
});

module.exports = router;
