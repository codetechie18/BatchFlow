const express = require('express');
const router = express.Router();
const noticeController = require('../controllers/noticeController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

router.use(protect);

router.post('/create', restrictTo('admin', 'TEACHER'), noticeController.createNotice);
router.get('/my-notices', noticeController.getNotices);

// NEW ROUTES
router.patch('/update/:noticeId', restrictTo('admin', 'TEACHER'), noticeController.updateNotice);
router.delete('/delete/:noticeId', restrictTo('admin', 'TEACHER'), noticeController.deleteNotice);

module.exports = router;