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



// Coaching delete hone se pehle uske students aur teachers ko delete karna
coachingSchema.pre('findOneAndDelete', async function(next) {
    // 1. Pehle us document ko dhoondo jo delete hone wala hai
    const docToDelete = await this.model.findOne(this.getQuery());
    
    if (docToDelete) {
        const User = mongoose.model('User');
        const Batch = mongoose.model('Batch');
        
        // 2. Parallel mein delete karo taaki speed fast rahe
        await Promise.all([
            User.deleteMany({ coachingId: docToDelete._id }),
            Batch.deleteMany({ coachingId: docToDelete._id })
        ]);
        
        console.log(`✅ Success: Coaching ${docToDelete.name} uda di gayi aur uske saare students/batches saaf ho gaye.`);
    }
    next();
});

module.exports = mongoose.model('Coaching', coachingSchema);