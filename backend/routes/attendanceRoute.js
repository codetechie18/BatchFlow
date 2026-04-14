const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

// Sabse pehle 'protect' chalega (Token check karne ke liye)
router.use(protect);

// Sirf OWNER aur TEACHER hi attendance mark kar sakte hain
// STUDENT ko ye access nahi hona chahiye
router.use(restrictTo('OWNER', 'TEACHER'));

// 1. Batch ke saare students fetch karne ke liye (Frontend pe list dikhane ke liye)
router.get('/batch-students/:batchId', attendanceController.getBatchStudentsForAttendance);

// 2. Attendance submit ya update karne ke liye (P/A button click par)
router.post('/submit', attendanceController.submitAttendance);

module.exports = router;