// controllers/errorController.js
module.exports = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    res.status(err.statusCode).json({
        status: err.status,
        message: err.message,
        // Development mein debugging ke liye stack bhi bhej sakte hain
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined 
    });
};