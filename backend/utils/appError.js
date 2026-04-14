// utils/appError.js
class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true; // Taaki humein pata chale ye humne throw kiya hai

        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = AppError;