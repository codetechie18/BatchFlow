const express = require('express');
const router = express.Router();
const coachingController = require('../controllers/coachingController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

// 1. Pehle protect middleware lagao taaki sirf logged-in users hi access kar sakein
router.use(protect);

router.get('/stats', restrictTo('admin'), coachingController.getStats);

router.post('/setup', restrictTo('admin'), coachingController.setupCoaching);

router.get('/my-coaching', restrictTo('admin'), coachingController.getMyCoaching);

module.exports = router;