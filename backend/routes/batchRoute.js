const express = require('express');
const router = express.Router();
const batchController = require('../controllers/batchController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

// Saare routes PROTECTED hain (Sirf logged-in users ke liye)
router.use(protect);

// Sirf OWNER hi batch bana sakta hai ya update kar sakta hai
router.post('/create', restrictTo('OWNER'), batchController.createBatch);
router.patch('/update/:batchId', restrictTo('OWNER'), batchController.updateBatch);
router.post('/enroll', restrictTo('OWNER'), batchController.enrollStudent);

// TEACHER aur OWNER dono batches dekh sakte hain
router.get('/all', restrictTo('OWNER', 'TEACHER'), batchController.getAllBatches);

module.exports = router;