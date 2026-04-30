// models/userSchema.js
const mongoose = require('mongoose');
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true, select: false }, // select: false taaki query mein password na dikhe
    phone: {
        type: String,
        required: [true, 'Please provide your phone number'],
        trim: true,
        validate: {
            validator: function (v) {
                return /^\d{10}$/.test(v);
            },
            message: props => `${props.value} is not a valid 10-digit phone number!`
        }
    },
    photo: {
        type: String,
        default: 'default-user.jpg' 
    },
    role: {
        type: String,
        // Yahan 'admin' add kar diya hai taaki validation pass ho jaye
        enum: ['admin', 'teacher', 'student'], 
        default: 'student',
        required: true,
        lowercase: true // Taaki 'Admin' ya 'ADMIN' bhi 'admin' ban jaye
    },
    coachingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Coaching' },
    isActive: { type: Boolean, default: true },
    
    // Role-specific and additional fields
    address: { type: String },
    subject: { type: String }, // For teachers
    classLevel: { type: String }, // For students
    course: { type: String }, // For students
    batchId: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch' },
    feesStatus: { 
        type: String, 
        enum: ['Paid', 'Pending', 'Overdue'], 
        default: 'Pending' 
    },
    attendance: { type: Number, default: 100 }
}, { timestamps: true });

// Hashing Password
userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 12);
});

// Method to compare password
userSchema.methods.correctPassword = async function (candidatePassword, userPassword) {
    return await bcrypt.compare(candidatePassword, userPassword);
};

module.exports = mongoose.model('User', userSchema);