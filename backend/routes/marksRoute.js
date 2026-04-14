const express = require('express');
const router = express.Router();
const marksController = require('../controllers/marksController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

router.use(protect);

// Marks upload sirf Teacher/Owner kar sakte hain
router.post('/upload', restrictTo('OWNER', 'TEACHER'), marksController.uploadMarks);

// Student ki performance dekhne ke liye
router.get('/student-report/:studentId', marksController.getStudentPerformance);

module.exports = router;