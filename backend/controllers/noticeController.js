const Notice = require('../models/noticeSchema');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// 1. Create Notice (Owner/Teacher only)
exports.createNotice = catchAsync(async (req, res, next) => {
    const { title, content, targetBatch } = req.body;

    const notice = await Notice.create({
        title,
        content,
        targetBatch: targetBatch || null,
        coachingId: req.user.coachingId,
        createdBy: req.user.id
    });

    res.status(201).json({ status: 'success', data: notice });
});

// 2. Get Notices (Sabke liye - Student apne batch ke notices dekhega)
exports.getNotices = catchAsync(async (req, res, next) => {
    const query = {
        coachingId: req.user.coachingId,
        $or: [
            { targetBatch: null }, 
            { targetBatch: req.query.batchId } 
        ]
    };

    const notices = await Notice.find(query).sort('-createdAt');

    res.status(200).json({ status: 'success', data: notices });
});