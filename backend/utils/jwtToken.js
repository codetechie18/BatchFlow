const jwt = require('jsonwebtoken');

exports.generateToken = (id, role, coachingId) => {
    return jwt.sign({ id, role, coachingId }, process.env.JWT_SECRET, {
        expiresIn: '7d'
    });
};