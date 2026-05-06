const User = require('../models/userSchema');
const jwt = require('jsonwebtoken');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

const signToken = (id, role) => {
    return jwt.sign(
        { id, role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
};

// 1. Simplified Admin Registration (No Coaching Creation here)
exports.signupAdmin = catchAsync(async (req, res, next) => {
    const { name, email, password, phone } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return next(new AppError('Email already registered. Please login.', 400));
    }

    const newUser = await User.create({
        name,
        email,
        password,
        phone,
        role: 'admin' // Matches the schema enum now
    });

    // Remove password from output
    newUser.password = undefined;

    res.status(201).json({
        status: 'success',
        message: "Admin account created successfully!",
        user: newUser
    });
});

// 2. Login Controller (Working with Admin Role)
exports.login = catchAsync(async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new AppError('Please provide email and password!', 400));
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.correctPassword(password, user.password))) {
        return next(new AppError('Incorrect email or password', 401));
    }

    const token = signToken(user._id, user.role);

    res.status(200).json({
        status: 'success',
        token,
        data: {
            id: user._id,
            name: user.name,
            role: user.role,
            coachingId: user.coachingId || null // Will be null if coaching not setup yet
        }
    });
});

exports.updatePassword = catchAsync(async (req, res, next) => {
    const user = await User.findById(req.user.id).select('+password');

    // 2. Check karo agar current password sahi hai
    if (!(await user.correctPassword(req.body.currentPassword, user.password))) {
        return next(new AppError('Your old password is wrong.', 401));
    }

    // 3. Naya password set karo aur save karo
    user.password = req.body.newPassword;
    user.passwordConfirm = req.body.confirmPassword;
    await user.save(); // .save() karne se password encryption hook trigger hoga

    // 4. Naya JWT token bhejo
    const token = signToken(user._id);
    res.status(200).json({
        status: 'success',
        token
    });
});