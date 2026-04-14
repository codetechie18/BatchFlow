const express = require('express');
const router = express.Router();
const feeController = require('../controllers/feeController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

router.use(protect);

// Admin Routes
router.post('/add', restrictTo('OWNER'), feeController.addFeeRecord);
router.patch('/mark-paid/:feeId', restrictTo('OWNER'), feeController.markAsPaid);
router.get('/all', restrictTo('OWNER'), feeController.getAllFees);

// Student Route
router.get('/my-status', feeController.getStudentFees);

module.exports = router;