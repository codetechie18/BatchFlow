const Attendance = require('../models/attendanceSchema');
const Batch = require('../models/batchSchema');
const catchAsync = require('../utils/catchAsync'); // Import your cleaner
const AppError = require('../utils/appError');   // Import your smart error class

// 1. Get List of Students to show on Attendance Screen
exports.getBatchStudentsForAttendance = catchAsync(async (req, res, next) => {
    const { batchId } = req.params;

    const batch = await Batch.findOne({ 
        _id: batchId, 
        coachingId: req.user.coachingId 
    }).populate('students', 'name email');

    // Agar batch nahi mila, toh 'next' ko error bhej do
    if (!batch) {
        return next(new AppError('Batch not found with that ID', 404));
    }

    res.status(200).json({
        status: 'success',
        count: batch.students.length,
        students: batch.students
    });
});

// 2. Submit or Update Attendance (The "One-Click" Logic)
exports.submitAttendance = catchAsync(async (req, res, next) => {
    const { batchId, date, attendanceRecords } = req.body;

    // Validation: Agar data miss ho
    if (!batchId || !date || !attendanceRecords) {
        return next(new AppError('Please provide batchId, date and attendance records!', 400));
    }

    // Date ko clean karke sirf Date part rakhna (Time 00:00:00)
    const attendanceDate = new Date(date);
    attendanceDate.setHours(0, 0, 0, 0);

    // Find and Update if exists, else Create New (Upsert)
    const attendance = await Attendance.findOneAndUpdate(
        { batchId, date: attendanceDate },
        {
            coachingId: req.user.coachingId,
            records: attendanceRecords,
            markedBy: req.user.id,
            date: attendanceDate
        },
        {
            upsert: true,
            returnDocument: 'after',
            runValidators: true
        }
    );

    res.status(200).json({
        status: 'success',
        message: "Attendance processed successfully!",
        data: attendance
    });
});