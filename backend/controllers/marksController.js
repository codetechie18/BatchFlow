const Marks = require('../models/marksSchema');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// 1. Create a Test and Add Marks (Bulk)
exports.uploadMarks = catchAsync(async (req, res, next) => {
    const { batchId, testName, subject, totalMarks, testDate, results } = req.body;

    // Validation: Check if basic info is missing
    if (!batchId || !testName || !results || results.length === 0) {
        return next(new AppError('Please provide batchId, testName and student results!', 400));
    }

    const newTest = await Marks.create({
        batchId,
        coachingId: req.user.coachingId,
        testName,
        subject,
        totalMarks,
        testDate,
        results,
        createdBy: req.user.id
    });

    res.status(201).json({
        status: 'success',
        message: "Marks uploaded successfully!",
        data: newTest
    });
});

// 2. Get Performance of a Student (Report Card logic)
exports.getStudentPerformance = catchAsync(async (req, res, next) => {
    const { studentId } = req.params;

    // Student ke saare tests ke marks nikal lo
    // 'results.$' ensures we only get the marks of THIS specific student from the array
    const performance = await Marks.find({
        "results.studentId": studentId,
        coachingId: req.user.coachingId
    }).select('testName subject totalMarks results.$');

    if (!performance || performance.length === 0) {
        return next(new AppError('No marks records found for this student.', 404));
    }

    res.status(200).json({ 
        status: 'success', 
        data: performance 
    });
});