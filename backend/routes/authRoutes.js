const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect } = require("../middlewares/authMiddleware");

// Public Routes
router.post('/signup-owner', authController.signupAdmin);
router.post('/login', authController.login);
router.patch('/update-password', protect, authController.updatePassword);


// Protected Routes Example (Sirf testing ke liye)
// router.get('/me', protect, authController.getMe);

module.exports = router;