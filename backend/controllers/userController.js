const User = require('../models/userSchema');
const Attendance = require('../models/attendanceSchema');
const Marks = require('../models/marksSchema');
const Fee = require('../models/feeSchema');
const Batch = require('../models/batchSchema');
const { cloudinary } = require('../utils/cloudinary');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// 1. ADD NEW USER (Owner adds Teacher/Student)
exports.addUser = catchAsync(async (req, res, next) => {
    const { 
        name, email, password, role, phone,
        address, subject, classLevel, course, batchId, feesStatus, attendance
    } = req.body;

    // Security: Only Admin can add members
    if (req.user.role !== 'admin') {
        return next(new AppError('Only Admins can add members to the coaching.', 403));
    }

    // Create User (Password hashing schema middleware sambhal lega)
    const newUser = await User.create({
        name,
        email,
        password,
        phone,
        role, 
        coachingId: req.user.coachingId,
        address,
        subject,
        classLevel,
        course,
        batchId: batchId || undefined,
        feesStatus,
        attendance
    });

    // Password response se hata do
    newUser.password = undefined;

    res.status(201).json({
        status: 'success',
        message: `${role} added successfully!`,
        data: newUser
    });
});

// 2. UPDATE PROFILE (Self update: Name, Email, Phone, Photo)
exports.updateMe = catchAsync(async (req, res, next) => {
    // 1. Error if user tries to update password here
    if (req.body.password || req.body.passwordConfirm) {
        return next(new AppError('This route is not for password updates. Please use /updatePassword', 400));
    }

    // 2. Filter allowed fields (Sirf wahi update honge jo hum allow karenge)
    const filteredBody = {
        name: req.body.name || req.user.name,
        email: req.body.email || req.user.email,
        phone: req.body.phone || req.user.phone
    };

    // 3. Agar nayi photo upload hui hai (Multer + Cloudinary)
    if (req.file) {
        // Purani photo Cloudinary se delete karne ka logic (Optional but Good)
        if (req.user.photo && !req.user.photo.includes('default-user')) {
            const publicId = req.user.photo.split('/').pop().split('.')[0];
            await cloudinary.uploader.destroy(`smart-tuition/user-photos/${publicId}`);
        }
        filteredBody.photo = req.file.path; // Cloudinary URL
    }

    // 4. Update User Document
    const updatedUser = await User.findByIdAndUpdate(req.user.id, filteredBody, {
        new: true,
        runValidators: true
    });

    res.status(200).json({
        status: 'success',
        data: { user: updatedUser }
    });
});

// 3. DELETE USER (Master Cleanup: DB + Cloudinary)
exports.deleteUser = catchAsync(async (req, res, next) => {
    const { userId } = req.params;

    const user = await User.findById(userId);
    if (!user) return next(new AppError('No user found with that ID', 404));

    // A. Delete Photo from Cloudinary
    if (user.photo && !user.photo.includes('default-user')) {
        const publicId = user.photo.split('/').pop().split('.')[0]; 
        await cloudinary.uploader.destroy(`smart-tuition/user-photos/${publicId}`);
    }

    // B. Cascading Delete (Sari jagah se data saaf karo)
    await Promise.all([
        // 1. Attendance records se student ko hatao (Pura document mat delete karo!)
        Attendance.updateMany(
            { 'records.studentId': userId },
            { $pull: { records: { studentId: userId } } }
        ),
        // 2. Fee records delete karo (Ye student specific hain)
        Fee.deleteMany({ studentId: userId }),
        // 3. Marks array se student ka result nikalo
        Marks.updateMany(                                      
            {}, 
            { $pull: { results: { studentId: userId } } } 
        ),
        // 4. Batches se clean up (Student array se pull aur Teacher field clear)
        Batch.updateMany(
            { students: userId },
            { $pull: { students: userId } }
        ),
        Batch.updateMany(
            { teacherId: userId },
            { $set: { teacherId: null } }
        ),
        // 5. Main User delete
        User.findByIdAndDelete(userId)
    ]);

    res.status(204).json({
        status: 'success',
        message: 'User and all related data deleted successfully!'
    });
});

// 4. GET ALL USERS (Coaching specific list)
exports.getAllUsers = catchAsync(async (req, res, next) => {
    const users = await User.find({ coachingId: req.user.coachingId });

    res.status(200).json({
        status: 'success',
        results: users.length,
        data: users
    });
});

// 5. GET USER BY ID (Admin/Owner views a specific student or teacher)
exports.getUserById = catchAsync(async (req, res, next) => {
    const { userId } = req.params;

    const user = await User.findOne({ _id: userId, coachingId: req.user.coachingId });
    if (!user) return next(new AppError('No user found with that ID', 404));

    res.status(200).json({
        status: 'success',
        data: user
    });
});

// 6. UPDATE USER AS ADMIN (Admin corrects phone, name, email)
exports.updateUserAsAdmin = catchAsync(async (req, res, next) => {
    const { userId } = req.params;

    const filteredBody = {
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        address: req.body.address,
        subject: req.body.subject,
        classLevel: req.body.classLevel,
        course: req.body.course,
        batchId: req.body.batchId,
        feesStatus: req.body.feesStatus,
        attendance: req.body.attendance
    };
    
    // Remove undefined fields so we don't accidentally overwrite with null
    Object.keys(filteredBody).forEach(key => {
        if (filteredBody[key] === undefined) {
            delete filteredBody[key];
        }
    });

    const updatedUser = await User.findOneAndUpdate(
        { _id: userId, coachingId: req.user.coachingId },
        filteredBody,
        { new: true, runValidators: true }
    );

    if (!updatedUser) return next(new AppError('No user found with that ID', 404));

    res.status(200).json({
        status: 'success',
        message: 'User details updated successfully',
        data: updatedUser
    });
});

// 7. DEACTIVATE USER (Soft delete instead of hard delete)
exports.deactivateUser = catchAsync(async (req, res, next) => {
    const { userId } = req.params;

    const user = await User.findOneAndUpdate(
        { _id: userId, coachingId: req.user.coachingId },
        { isActive: false },
        { new: true }
    );

    if (!user) return next(new AppError('No user found with that ID', 404));

    res.status(200).json({
        status: 'success',
        message: 'User deactivated successfully'
    });
});

// 8. GET STUDENT DASHBOARD (Integrated view of all student metrics)
exports.getStudentDashboard = catchAsync(async (req, res, next) => {
    const { userId } = req.params;

    // 1. Get fundamental user data
    const student = await User.findOne({ _id: userId, coachingId: req.user.coachingId });
    if (!student) return next(new AppError('No student found with that ID', 404));

    // 2. Run all aggregations concurrently for optimization
    const [batch, attendanceRecords, feeRecords, markRecords] = await Promise.all([
        Batch.findOne({ coachingId: req.user.coachingId, students: userId }),
        Attendance.find({ 'records.studentId': userId, coachingId: req.user.coachingId }).sort('-date'),
        Fee.find({ studentId: userId, coachingId: req.user.coachingId }).sort('-createdAt'),
        Marks.find({ 'results.studentId': userId, coachingId: req.user.coachingId }).sort('-date')
    ]);

    // Format attendance specifically for this student
    const formattedAttendance = attendanceRecords.map(record => {
        const studentInfo = record.records.find(r => r.studentId.toString() === userId);
        return {
            date: record.date,
            status: studentInfo ? studentInfo.status : 'Unknown',
            remarks: studentInfo ? studentInfo.remarks : ''
        };
    });
    
    // Calculate Attendance Percentage safely
    const totalDays = formattedAttendance.length;
    const presentDays = formattedAttendance.filter(a => a.status === 'Present').length;
    const attendancePercentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(1) : 100;

    // Send complete payload
    res.status(200).json({
        status: 'success',
        data: {
            profile: student,
            batch: batch || null,
            attendance: {
                percentage: Number(attendancePercentage),
                history: formattedAttendance.slice(0, 30) // Only send up to last 30 entries
            },
            fees: feeRecords,
            marks: markRecords
        }
    });
});