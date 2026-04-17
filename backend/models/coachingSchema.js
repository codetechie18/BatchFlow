const mongoose = require('mongoose');

const coachingSchema = new mongoose.Schema({
    // Basic Info
    name: {
        type: String,
        required: [true, 'Coaching name is required'],
        trim: true
    },
    ownerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Coaching must belong to an owner']
    },
    slug: {
        type: String,
        unique: true,
        lowercase: true,
        required: true
    },

    // Contact Details (Jo UI mein dikh rahe hain)
    contact: {
        email: { type: String, lowercase: true, trim: true },
        phone: { type: String, trim: true },
        address: { type: String, trim: true }
    },

    // Courses Offered (Tags jo UI mein hain)
    courses: {
        type: [String], // Array of strings: ['NEET', 'JEE', etc.]
        default: []
    },

    // Branding (Branding object ke andar logoUrl hai)
    branding: {
        logoUrl: { type: String },
        primaryColor: { type: String, default: '#007bff' },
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
        studentLimit: { type: Number, default: 50 } 
    },

    isActive: { type: Boolean, default: true }
}, { 
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual for Student & Batch Count (Frontend stats ke liye useful hai)
// Isse DB mein save nahi karna padega, runtime par count ho jayega
coachingSchema.virtual('totalStudents', {
    ref: 'User',
    localField: '_id',
    foreignField: 'coachingId',
    count: true
});

module.exports = mongoose.model('Coaching', coachingSchema);