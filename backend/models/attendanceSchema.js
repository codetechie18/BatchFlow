const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
    batchId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Batch', 
        required: true 
    },
    coachingId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Coaching', 
        required: true 
    },
    date: { 
        type: Date, 
        required: true 
    }, 
    records: [{
        studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        status: { 
            type: String, 
            enum: ['Present', 'Absent', 'Late'], 
            default: 'Present' 
        }
    }],
    markedBy: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User' 
    }
}, { timestamps: true });

// IMPORTANT: Ek batch ki ek date par ek hi attendance entry allow hogi
attendanceSchema.index({ batchId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);