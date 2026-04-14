const mongoose = require('mongoose');

const batchSchema = new mongoose.Schema({
    coachingId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Coaching',
        required: true
    },
    batchName: { type: String, required: true }, // e.g., "Class 10th Maths - Morning"
    subject: { type: String, required: true },

    // Teacher Allocation
    teacherId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    // Flexible Timing (Isse aap shift kar paoge)
    timing: {
        startTime: { type: String, required: true }, // e.g., "09:00 AM"
        endTime: { type: String, required: true }    // e.g., "10:30 AM"
    },

    // Days selection (T.T.S ya M.W.F)
    days: [{
        type: String,
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    }],

    // Students enrolled in this batch
    students: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],

    isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Indexing for faster searching
batchSchema.index({ coachingId: 1, teacherId: 1 });

module.exports = mongoose.model('Batch', batchSchema);