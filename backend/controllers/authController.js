const User = require('../models/userSchema');
const Coaching = require('../models/coachingSchema');
const jwt = require('jsonwebtoken');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// Helper function to sign Token
const signToken = (id, role, coachingId) => {
    return jwt.sign(
        { id, role, coachingId },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
};

// 1. Register New Coaching (Owner)
exports.registerCoaching = catchAsync(async (req, res, next) => {
    const { name, email, password, coachingName } = req.body;

    // 1. Check if coachingName is provided
    if (!coachingName) {
        return next(new AppError('Please provide a coaching name!', 400));
    }

    // 2. Create Coaching Entry
    const newCoaching = await Coaching.create({
        name: coachingName,
        slug: coachingName.toLowerCase().split(' ').join('-') + '-' + Date.now(),
    });

    // 3. Create Owner User (Password hashing schema mein handle hoga)
    const owner = await User.create({
        name,
        email,
        password,
        phone: req.body.phone, // <--- YE LINE HONI HI CHAHIYE
        role: 'OWNER',
        coachingId: newCoaching._id
    });

    // 4. Update Coaching with Owner ID
    newCoaching.ownerId = owner._id;
    await newCoaching.save();

    res.status(201).json({
        status: 'success',
        message: "Coaching Registered Successfully!"
    });
});

// 2. Login Controller
exports.login = catchAsync(async (req, res, next) => {
    const { email, password } = req.body;

    // 1. Check if email & password exist
    if (!email || !password) {
        return next(new AppError('Please provide email and password!', 400));
    }

    // 2. Check if user exists & password is correct
    // Humne Schema mein method banaya hoga 'correctPassword'
    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.correctPassword(password, user.password))) {
        return next(new AppError('Incorrect email or password', 401));
    }

    // 3. Generate JWT Token
    const token = signToken(user._id, user.role, user.coachingId);

    // 4. Send Response
    res.status(200).json({
        status: 'success',
        token,
        data: {
            id: user._id,
            name: user.name,
            role: user.role,
            coachingId: user.coachingId
        }
    });
});