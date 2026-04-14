const Batch = require('../models/batchSchema');
const User = require('../models/userSchema');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// 1. Create New Batch
exports.createBatch = catchAsync(async (req, res, next) => {
    const { batchName, subject, teacherId, startTime, endTime, days } = req.body;

    // Check if teacher exists and belongs to the same coaching
    const teacher = await User.findOne({
        _id: teacherId,
        coachingId: req.user.coachingId,
        role: 'TEACHER'
    });

    if (!teacher) {
        return next(new AppError('Teacher not found in your coaching.', 404));
    }

    const newBatch = await Batch.create({
        batchName,
        subject,
        teacherId,
        coachingId: req.user.coachingId,
        timing: { startTime, endTime },
        days
    });

    res.status(201).json({ 
        status: 'success', 
        data: newBatch 
    });
});

// 2. Update/Shift Batch (Modern Syntax)
exports.updateBatch = catchAsync(async (req, res, next) => {
    const { batchId } = req.params;
    const updates = req.body;

    const updatedBatch = await Batch.findOneAndUpdate(
        { _id: batchId, coachingId: req.user.coachingId },
        updates,
        {
            returnDocument: 'after', // "new: true" ka replacement
            runValidators: true
        }
    );

    if (!updatedBatch) {
        return next(new AppError('Batch not found with that ID.', 404));
    }

    res.status(200).json({ 
        status: 'success', 
        message: "Batch updated!", 
        data: updatedBatch 
    });
});

// 3. Enroll Student
exports.enrollStudent = catchAsync(async (req, res, next) => {
    const { batchId, studentId } = req.body;

    // 1. Check if student exists
    const student = await User.findOne({
        _id: studentId,
        coachingId: req.user.coachingId,
        role: 'STUDENT'
    });

    if (!student) {
        return next(new AppError('Student not found in your coaching.', 404));
    }

    // 2. Add student to batch
    const batch = await Batch.findOneAndUpdate(
        { _id: batchId, coachingId: req.user.coachingId },
        { $addToSet: { students: studentId } },
        { returnDocument: 'after' }
    );

    if (!batch) {
        return next(new AppError('Batch not found.', 404));
    }

    res.status(200).json({ 
        status: 'success', 
        message: "Student enrolled!", 
        data: batch 
    });
});

// 4. Get All Batches
exports.getAllBatches = catchAsync(async (req, res, next) => {
    const batches = await Batch.find({ coachingId: req.user.coachingId })
        .populate('teacherId', 'name email')
        .populate('students', 'name email');

    res.status(200).json({ 
        status: 'success', 
        results: batches.length, 
        data: batches 
    });
});