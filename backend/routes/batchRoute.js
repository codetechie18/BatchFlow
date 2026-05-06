const express = require('express');
const router = express.Router();
const batchController = require('../controllers/batchController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

// Saare routes PROTECTED hain (Sirf logged-in users ke liye)
router.use(protect);

// Sirf admin hi batch bana sakta hai ya update kar sakta hai
router.post('/create', restrictTo('admin'), batchController.createBatch);
router.patch('/update/:batchId', restrictTo('admin'), batchController.updateBatch);
router.post('/enroll', restrictTo('admin'), batchController.enrollStudent);

// TEACHER aur admin dono batches dekh sakte hain
router.get('/all', restrictTo('admin', 'TEACHER'), batchController.getAllBatches);
router.get('/:batchId', restrictTo('admin', 'TEACHER'), batchController.getBatchById);

// NEW ROUTES 
router.delete('/remove-student/:batchId/:studentId', restrictTo('admin'), batchController.removeStudentFromBatch);
router.delete('/delete/:batchId', restrictTo('admin'), batchController.deleteBatch);

module.exports = router;