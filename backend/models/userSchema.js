// models/userSchema.js
const mongoose = require('mongoose');
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    phone: {
        type: String,
        required: [true, 'Please provide your phone number'],
        trim: true,
        validate: {
            validator: function (v) {
                // Sirf 10 digit ka number allow karega
                return /^\d{10}$/.test(v);
            },
            message: props => `${props.value} is not a valid 10-digit phone number!`
        }
    },
    photo: {
        type: String,
        default: 'default-user.jpg' //
    },
    role: {
        type: String,
        enum: ['OWNER', 'TEACHER', 'STUDENT'],
        required: true
    },
    coachingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Coaching' },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });


// Hashing Password before saving
// NOTE: Mongoose 7+ async hooks should NOT use next() - just return or throw
userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 12);
});

// Method to compare password
userSchema.methods.correctPassword = async function (candidatePassword, userPassword) {
    return await bcrypt.compare(candidatePassword, userPassword);
};


module.exports = mongoose.model('User', userSchema);