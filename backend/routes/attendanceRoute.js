const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

// Sabse pehle 'protect' chalega (Token check karne ke liye)
router.use(protect);

// 1. Batch ke saare students fetch karne ke liye (Frontend pe list dikhane ke liye)
router.get('/batch-students/:batchId', restrictTo('admin', 'TEACHER'), attendanceController.getBatchStudentsForAttendance);

// 2. Attendance submit ya update karne ke liye (P/A button click par)
router.post('/submit', restrictTo('admin', 'TEACHER'), attendanceController.submitAttendance);

// 3. New routes
router.get('/student/:studentId', attendanceController.getStudentAttendance);
router.get('/batch-date/:batchId/:date', restrictTo('admin', 'TEACHER'), attendanceController.getBatchAttendanceByDate);

module.exports = router;