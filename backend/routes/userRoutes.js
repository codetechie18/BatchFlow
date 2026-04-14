const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');
const { uploadUserPhoto } = require('../middlewares/uploadMiddleware');


// Sabse pehle 'protect' chalega jo Token check karega
router.post('/add-member', protect, userController.addUser);
router.patch('/updateMe', protect, uploadUserPhoto, userController.updateMe);
router.delete('/delete-user/:userId', protect, restrictTo('OWNER'), userController.deleteUser);

module.exports = router;