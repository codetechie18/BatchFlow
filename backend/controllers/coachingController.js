const User = require('../models/userSchema');
const Batch = require('../models/batchSchema');
const Coaching = require('../models/coachingSchema'); // Coaching model zaroori hai
const catchAsync = require('../utils/catchAsync');

exports.getStats = catchAsync(async (req, res, next) => {
    const coachingId = req.user.coachingId;

    if (!coachingId) {
        return res.status(200).json({
            status: 'success',
            data: { totalStudents: 0, totalTeachers: 0, totalBatches: 0 }
        });
    }

    const [studentCount, teacherCount, batchCount] = await Promise.all([
        User.countDocuments({ coachingId, role: 'student' }),
        User.countDocuments({ coachingId, role: 'teacher' }),
        Batch.countDocuments({ coachingId })
    ]);

    res.status(200).json({
        status: 'success',
        data: {
            totalStudents: studentCount,
            totalTeachers: teacherCount,
            totalBatches: batchCount
        }
    });
});

exports.setupCoaching = catchAsync(async (req, res, next) => {
    let coaching = await Coaching.findOne({ ownerId: req.user.id });

    // Slug generation logic (e.g., "Lakshya Academy" -> "lakshya-academy-171234567")
    const generatedSlug = req.body.name 
        ? req.body.name.toLowerCase().split(' ').join('-') + '-' + Date.now() 
        : `coaching-${Date.now()}`;

    if (coaching) {
        // Update logic
        coaching = await Coaching.findOneAndUpdate(
            { ownerId: req.user.id },
            { ...req.body, slug: generatedSlug }, // Slug update mein bhi bhej rahe hain
            { new: true, runValidators: true }
        );
    } else {
        // Create logic
        coaching = await Coaching.create({
            ...req.body,
            ownerId: req.user.id,
            slug: generatedSlug // Yahan slug bhejna zaroori hai
        });

        await User.findByIdAndUpdate(req.user.id, { coachingId: coaching._id });
    }

    res.status(200).json({
        status: 'success',
        data: coaching
    });
});

exports.getMyCoaching = catchAsync(async (req, res, next) => {
    const coaching = await Coaching.findOne({ ownerId: req.user.id });

    res.status(200).json({
        status: 'success',
        data: coaching || null
    });
});

exports.deleteCoaching = catchAsync(async (req, res, next) => {
    // Note: findByIdAndDelete ya findOneAndDelete hi 'pre' hook trigger karenge
    const coaching = await Coaching.findOneAndDelete({ ownerId: req.user.id });

    if (!coaching) {
        return next(new AppError('Koi coaching profile nahi mili jise delete kiya ja sake.', 404));
    }

    // Response bhejne se pehle hook background mein students/batches saaf kar dega
    res.status(204).json({
        status: 'success',
        data: null
    });
});