const multer = require('multer');
const { storage } = require('../utils/cloudinary');
const AppError = require('../utils/appError');

// Filter: Sirf images allow karne ke liye
const multerFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image')) {
        cb(null, true);
    } else {
        cb(new Error('Not an image! Please upload only images.'), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: multerFilter
});

// Hum sirf ek single photo upload karenge
exports.uploadUserPhoto = upload.single('photo');