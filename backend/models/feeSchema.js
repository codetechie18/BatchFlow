const mongoose = require('mongoose');

const feeSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    coachingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Coaching', required: true },
    amount: { type: Number, required: true },
    month: { type: String, required: true }, // Example: "May 2024"
    status: { 
        type: String, 
        enum: ['PENDING', 'PAID'], 
        default: 'PENDING' 
    },
    paymentMode: {
        type: String,
        enum: ['CASH', 'UPI', 'CARD', 'BANK_TRANSFER'],
        default: 'CASH'
    },
    paidAt: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Fee', feeSchema);