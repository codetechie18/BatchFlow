const Batch = require('../models/batchSchema');
const User = require('../models/userSchema');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

exports.createBatch = catchAsync(async (req, res, next) => {
    const { batchName, subject, teacherId, startTime, endTime, days } = req.body;

    if (teacherId) {
        const teacher = await User.findOne({
            _id: teacherId,
            coachingId: req.user.coachingId,
            role: { $in: ['teacher', 'TEACHER'] }
        });
        if (!teacher) return next(new AppError('Teacher not found.', 404));
    }

    const newBatch = await Batch.create({
        batchName,
        subject,
        coachingId: req.user.coachingId,
        teacherId: teacherId || null,
        timing: { startTime, endTime },
        days: days || []
    });

    if (teacherId) {
        await User.findByIdAndUpdate(teacherId, { batchId: newBatch._id });
    }

    res.status(201).json({
        status: 'success',
        data: newBatch // Provider expects this
    });
});

exports.getAllBatches = catchAsync(async (req, res, next) => {
    // Only fetch active batches
    const batches = await Batch.find({ coachingId: req.user.coachingId, isActive: true })
        .populate('teacherId', 'name email')
        .populate('students', 'name email');

    res.status(200).json({ 
        status: 'success', 
        data: batches // Changed from data: { batches } to match frontend
    });
});

exports.enrollStudent = catchAsync(async (req, res, next) => {
    const { batchId, studentId } = req.body;

    const student = await User.findOne({
        _id: studentId,
        coachingId: req.user.coachingId
    });

    if (!student) return next(new AppError('Student not found.', 404));

    const batch = await Batch.findOneAndUpdate(
        { _id: batchId, coachingId: req.user.coachingId },
        { $addToSet: { students: studentId } },
        { returnDocument: 'after' }
    );

    if (batch) {
        await User.findByIdAndUpdate(studentId, { batchId: batch._id });
    }

    res.status(200).json({ status: 'success', data: batch });
});

exports.updateBatch = catchAsync(async (req, res, next) => {
    const updatedBatch = await Batch.findOneAndUpdate(
        { _id: req.params.batchId, coachingId: req.user.coachingId },
        req.body,
        { returnDocument: 'after', runValidators: true }
    );

    if (!updatedBatch) return next(new AppError('Batch not found.', 404));

    if (req.body.teacherId) {
        // Also update the teacher's batchId
        await User.findByIdAndUpdate(req.body.teacherId, { batchId: updatedBatch._id });
    }

    res.status(200).json({ status: 'success', data: updatedBatch });
});


// 5. Get Batch By ID
exports.getBatchById = catchAsync(async (req, res, next) => {
    const { batchId } = req.params;
    const batch = await Batch.findOne({ _id: batchId, coachingId: req.user.coachingId })
        .populate('teacherId', 'name email phone')
        .populate('students', 'name email phone photo');

    if (!batch) {
        return next(new AppError('Batch not found.', 404));
    }

    res.status(200).json({ status: 'success', data: batch });
});

// 6. Remove Student
exports.removeStudentFromBatch = catchAsync(async (req, res, next) => {
    const { batchId, studentId } = req.params;

    const batch = await Batch.findOneAndUpdate(
        { _id: batchId, coachingId: req.user.coachingId },
        { $pull: { students: studentId } },
        { returnDocument: 'after' }
    );

    if (!batch) {
        return next(new AppError('Batch not found.', 404));
    }

    await User.findByIdAndUpdate(studentId, { $unset: { batchId: "" } });

    res.status(200).json({ status: 'success', message: 'Student removed from batch.', data: batch });
});

// 7. Delete Batch (Soft Delete)
exports.deleteBatch = catchAsync(async (req, res, next) => {
    const { batchId } = req.params;

    const batch = await Batch.findOneAndUpdate(
        { _id: batchId, coachingId: req.user.coachingId },
        { isActive: false },
        { new: true }
    );

    if (!batch) {
        return next(new AppError('Batch not found.', 404));
    }

    res.status(200).json({ status: 'success', message: 'Batch deactivated successfully.' });
});