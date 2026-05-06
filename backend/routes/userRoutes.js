const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');
const { uploadUserPhoto } = require('../middlewares/uploadMiddleware');


// Sabse pehle 'protect' chalega jo Token check karega
router.post('/add-member', protect, userController.addUser);
router.patch('/updateMe', protect, uploadUserPhoto, userController.updateMe);
router.delete('/delete-user/:userId', protect, restrictTo('admin'), userController.deleteUser);

// NEW ROUTES
router.get('/all', protect, restrictTo('admin'), userController.getAllUsers);
router.get('/:userId', protect, restrictTo('admin'), userController.getUserById);
router.patch('/admin-update/:userId', protect, restrictTo('admin'), userController.updateUserAsAdmin);
router.patch('/deactivate/:userId', protect, restrictTo('admin'), userController.deactivateUser);
router.get('/:userId/dashboard', protect, restrictTo('admin', 'teacher'), userController.getStudentDashboard);

module.exports = router;