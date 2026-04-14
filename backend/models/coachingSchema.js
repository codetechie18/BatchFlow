const mongoose = require('mongoose');

const coachingSchema = new mongoose.Schema({
    // Coaching ka Basic Info
    name: {
        type: String,
        required: [true, 'Coaching name is required'],
        trim: true
    },
    ownerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Maalak ki details userSchema se aayengi
        // required: true
    },
    slug: {
        type: String,
        unique: true,
        lowercase: true,
        required: true
    }, // URL ke liye: e.g., "sharma-tuition"

    // White-Labeling & Branding (Sabse Important)
    branding: {
        logoUrl: { type: String },
        primaryColor: { type: String, default: '#007bff' }, // Coaching ka theme color
        secondaryColor: { type: String, default: '#6c757d' },
        websiteUrl: { type: String }
    },

    // SaaS Business Logic
    subscription: {
        plan: {
            type: String,
            enum: ['FREE', 'BASIC', 'PREMIUM'],
            default: 'FREE'
        },
        status: {
            type: String,
            enum: ['ACTIVE', 'INACTIVE', 'SUSPENDED'],
            default: 'ACTIVE'
        },
        expiresAt: { type: Date },
        studentLimit: { type: Number, default: 50 } // Kitne bache add kar sakte hain
    },

    isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Indexing for faster lookup

module.exports = mongoose.model('Coaching', coachingSchema);