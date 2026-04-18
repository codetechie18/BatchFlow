const express = require('express');
const router = express.Router();
const feeController = require('../controllers/feeController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

router.use(protect);

// Admin Routes
router.post('/add', restrictTo('admin'), feeController.addFeeRecord);
router.patch('/mark-paid/:feeId', restrictTo('admin'), feeController.markAsPaid);
router.get('/all', restrictTo('admin'), feeController.getAllFees);
router.patch('/update-fee/:feeId', restrictTo('admin'), feeController.updateFeeAmount);
router.delete('/delete-fee/:feeId', restrictTo('admin'), feeController.deleteFeeRecord);

// Student Route
router.get('/my-status', feeController.getStudentFees);

module.exports = router;