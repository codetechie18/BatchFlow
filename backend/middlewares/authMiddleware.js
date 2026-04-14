const jwt = require('jsonwebtoken');

// 1. Check if user is authenticated
exports.protect = (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return res.status(401).json({ message: "Aap logged in nahi hain. Please login karein." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid Token. Dobara login karein." });
    }
};

// 2. Check Role (Owner, Teacher, ya Student)
exports.restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "Aapke paas is kaam ki permission nahi hai." });
        }
        next();
    };
};