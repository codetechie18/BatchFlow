const express = require('express');
const router = express.Router();
const marksController = require('../controllers/marksController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

router.use(protect);

// Marks upload sirf Teacher/admin kar sakte hain
router.post('/upload', restrictTo('admin', 'TEACHER'), marksController.uploadMarks);

// Student ki performance dekhne ke liye
router.get('/student-report/:studentId', marksController.getStudentPerformance);

// Fetch all exams
router.get('/', marksController.getExams);

// NEW ROUTES
router.get('/leaderboard/:testId', restrictTo('admin', 'TEACHER'), marksController.getTestLeaderboard);
router.patch('/update/:testId', restrictTo('admin', 'TEACHER'), marksController.updateMarks);
router.delete('/delete/:testId', restrictTo('admin'), marksController.deleteTest);

module.exports = router;