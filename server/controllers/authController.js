// server/controllers/authController.js
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Helper function to generate a JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d', // Token expires in 30 days
  });
};

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { firstName, lastName, email, password, role } = req.body;

    // 1. Check if user already exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists with that email' });
    }

    // 2. Create the user
    // The password will be automatically hashed by the 'pre-save' hook in our User model
    const user = await User.create({
      firstName,
      lastName,
      email,
      password,
      role,
    });

    // 3. If user is created, send back a response with the token
    if (user) {
      res.status(201).json({
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        token: generateToken(user._id), // Generate and send the token
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Login a user
// @route   POST /api/users/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Check for user by email
    const user = await User.findOne({ email }).select('+password');

    // 2. Check if user exists AND if the password matches
    if (user && (await user.comparePassword(password))) {
      res.json({
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        token: generateToken(user._id), // Generate and send the token
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
// Add this to the end of server/controllers/authController.js

// @desc    Get current logged-in user data
// @route   GET /api/users/me
// @access  Private
exports.getMe = async (req, res) => {
  // The user object is already attached to the request by the 'protect' middleware
  // We don't need to query the database again
  res.status(200).json(req.user);
};