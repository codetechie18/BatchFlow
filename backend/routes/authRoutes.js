const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Public Routes
router.post('/signup-owner', authController.registerCoaching);
router.post('/login', authController.login);

// Protected Routes Example (Sirf testing ke liye)
// router.get('/me', protect, authController.getMe);

module.exports = router;