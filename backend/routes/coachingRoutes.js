const express = require('express');
const router = express.Router();
const coachingController = require('../controllers/coachingController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

router.use(protect);

// Stats sirf OWNER dekh sakta hai
router.get('/stats', restrictTo('OWNER'), coachingController.getStats);

module.exports = router;