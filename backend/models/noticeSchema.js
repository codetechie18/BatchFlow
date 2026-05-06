const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    coachingId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Coaching', 
        required: true 
    },
    targetBatch: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Batch',
        default: null // Null matlab sabke liye, varna specific batch
    },
    attachmentUrl: { type: String },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Notice', noticeSchema);