const Marks = require('../models/marksSchema');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// 1. Create a Test and Add Marks (Bulk)
exports.uploadMarks = catchAsync(async (req, res, next) => {
    const { batchId, testName, subject, totalMarks, testDate, results } = req.body;

    // Validation: Check if basic info is missing
    if (!batchId || !testName) {
        return next(new AppError('Please provide batchId and testName!', 400));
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

// 1.5 Get Exams (Scheduled and Past)
exports.getExams = catchAsync(async (req, res, next) => {
    const { batchId } = req.query;
    let query = { coachingId: req.user.coachingId };
    
    if (batchId) {
        query.batchId = batchId;
    }

    // Only fetch metadata, exclude the heavy results array unless requested otherwise
    const exams = await Marks.find(query)
        .select('testName subject totalMarks testDate batchId')
        .sort('testDate');

    res.status(200).json({ status: 'success', data: exams });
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

// 3. Get Test Leaderboard
exports.getTestLeaderboard = catchAsync(async (req, res, next) => {
    const { testId } = req.params;

    const test = await Marks.findOne({ _id: testId, coachingId: req.user.coachingId })
        .populate('results.studentId', 'name email');

    if (!test) return next(new AppError('No test found', 404));

    test.results.sort((a, b) => b.marksObtained - a.marksObtained);

    res.status(200).json({ status: 'success', data: test });
});

// 4. Update Marks
exports.updateMarks = catchAsync(async (req, res, next) => {
    const { testId } = req.params;
    const { results } = req.body;

    const updatedTest = await Marks.findOneAndUpdate(
        { _id: testId, coachingId: req.user.coachingId },
        { results },
        { new: true, runValidators: true }
    );

    if (!updatedTest) return next(new AppError('No test found', 404));

    res.status(200).json({ status: 'success', data: updatedTest });
});

// 5. Delete Test
exports.deleteTest = catchAsync(async (req, res, next) => {
    const { testId } = req.params;

    await Marks.findOneAndDelete({ _id: testId, coachingId: req.user.coachingId });

    res.status(204).json({ status: 'success', data: null });
});