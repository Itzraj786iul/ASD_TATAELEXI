// server/routes/screenings.js
const express = require('express');
const router = express.Router();

// Import the controller functions and middleware
const { submitScreening, getMyScreenings } = require('../controllers/screeningController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// All routes in this file are protected
router.use(protect);

// @route   POST /api/screenings
// @desc    Submit a new screening with video upload
// @access  Private
// The 'upload.single('video')' middleware will handle the file upload from the 'video' field
router.post('/', upload.single('video'), submitScreening);

// @route   GET /api/screenings
// @desc    Get all screenings for the logged-in user
// @access  Private
router.get('/', getMyScreenings);

module.exports = router;