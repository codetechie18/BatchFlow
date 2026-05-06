const mongoose = require('mongoose');

const marksSchema = new mongoose.Schema({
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
    testName: { type: String, required: true }, // e.g., "Unit Test 1" or "Physics Quiz"
    subject: { type: String, required: true },
    totalMarks: { type: Number, required: true },
    testDate: { type: Date, default: Date.now },
    
    // Har student ke marks yahan store honge
    results: [{
        studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        marksObtained: { type: Number, default: 0 },
        remarks: { type: String, default: '' } // Good, Poor, etc.
    }],
    
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Teacher ID
}, { timestamps: true });

module.exports = mongoose.model('Marks', marksSchema);