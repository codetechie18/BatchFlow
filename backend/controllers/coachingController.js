const User = require('../models/userSchema');
const Batch = require('../models/batchSchema');
const catchAsync = require('../utils/catchAsync'); // Import your cleaner

exports.getStats = catchAsync(async (req, res, next) => {
    const coachingId = req.user.coachingId;

    // Parallel calls for speed
    const [studentCount, teacherCount, batchCount] = await Promise.all([
        User.countDocuments({ coachingId, role: 'STUDENT' }),
        User.countDocuments({ coachingId, role: 'TEACHER' }),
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