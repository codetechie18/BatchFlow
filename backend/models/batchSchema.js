const mongoose = require('mongoose');

const batchSchema = new mongoose.Schema({
    coachingId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Coaching',
        required: true
    },
    batchName: { type: String, required: true },
    subject: { type: String, required: true },
    teacherId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    timing: {
        startTime: { type: String, required: true },
        endTime: { type: String, required: true }
    },
    days: [{
        type: String,
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    }],
    students: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

batchSchema.index({ coachingId: 1, isActive: 1 });

module.exports = mongoose.model('Batch', batchSchema);