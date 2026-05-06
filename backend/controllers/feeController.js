const Fee = require('../models/feeSchema');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// 1. Admin fees charhayega (Pending entry)
exports.addFeeRecord = catchAsync(async (req, res, next) => {
    const { studentId, amount, month } = req.body;

    const fee = await Fee.create({
        studentId,
        amount,
        month,
        coachingId: req.user.coachingId
    });

    res.status(201).json({ status: 'success', message: 'Fee record created!' });
});

// 2. Admin status badlega (PAID kar dega)
exports.markAsPaid = catchAsync(async (req, res, next) => {
    const fee = await Fee.findByIdAndUpdate(req.params.feeId, {
        status: 'PAID',
        paidAt: Date.now()
    }, { new: true });

    if (!fee) return next(new AppError('No fee record found', 404));

    res.status(200).json({ status: 'success', message: 'Fees marked as PAID' });
});

// 3. Student apna status check karega
exports.getStudentFees = catchAsync(async (req, res, next) => {
    const myFees = await Fee.find({ studentId: req.user.id }).sort('-createdAt');
    
    res.status(200).json({ status: 'success', data: myFees });
});

// 4. Admin sabka status dekhega (Kaun pending hai, kaun nahi)
exports.getAllFees = catchAsync(async (req, res, next) => {
    const allFees = await Fee.find({ coachingId: req.user.coachingId }).populate('studentId', 'name email');
    res.status(200).json({ status: 'success', data: allFees });
});

// 5. Update Fee Amount or Details
exports.updateFeeAmount = catchAsync(async (req, res, next) => {
    const { feeId } = req.params;

    const updatedFee = await Fee.findOneAndUpdate(
        { _id: feeId, coachingId: req.user.coachingId },
        req.body,
        { new: true, runValidators: true }
    );

    if (!updatedFee) return next(new AppError('No fee record found', 404));

    res.status(200).json({ status: 'success', data: updatedFee });
});

// 6. Delete Fee Record
exports.deleteFeeRecord = catchAsync(async (req, res, next) => {
    const { feeId } = req.params;

    await Fee.findOneAndDelete({ _id: feeId, coachingId: req.user.coachingId });

    res.status(204).json({ status: 'success', data: null });
});