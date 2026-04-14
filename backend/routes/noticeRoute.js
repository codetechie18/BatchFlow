const express = require('express');
const router = express.Router();
const noticeController = require('../controllers/noticeController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

router.use(protect);

router.post('/create', restrictTo('OWNER', 'TEACHER'), noticeController.createNotice);
router.get('/my-notices', noticeController.getNotices);

module.exports = router;