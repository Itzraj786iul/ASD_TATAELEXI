// server/routes/users.js
const express = require('express');
const router = express.Router();

// Import the controller functions and middleware
const { register, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Public routes (anyone can access)
router.post('/register', register);
router.post('/login', login);

// Protected routes (must be logged in to access)
router.get('/me', protect, getMe);

module.exports = router;