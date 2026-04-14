const User = require('../models/userSchema');
const Attendance = require('../models/attendanceSchema');
const Marks = require('../models/marksSchema');
const Fee = require('../models/feeSchema');
const { cloudinary } = require('../utils/cloudinary');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// 1. ADD NEW USER (Owner adds Teacher/Student)
exports.addUser = catchAsync(async (req, res, next) => {
    const { name, email, password, role, phone } = req.body;

    // Security: Only Owner can add members
    if (req.user.role !== 'OWNER') {
        return next(new AppError('Only Owners can add members to the coaching.', 403));
    }

    // Create User (Password hashing schema middleware sambhal lega)
    const newUser = await User.create({
        name,
        email,
        password,
        phone,
        role, 
        coachingId: req.user.coachingId 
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
        Attendance.deleteMany({ 'records.studentId': userId }), // Attendance records
        Fee.deleteMany({ studentId: userId }),                 // Fee records
        Marks.updateMany(                                      // Marks array se delete
            {}, 
            { $pull: { results: { studentId: userId } } } 
        ),
        User.findByIdAndDelete(userId)                        // Main User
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