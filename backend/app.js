const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const batchRoutes = require('./routes/batchRoute');
const attendanceRoutes = require('./routes/attendanceRoute');
const marksRoutes = require('./routes/marksRoute');
const coachingRoutes = require('./routes/coachingRoutes');
const feeRoutes = require('./routes/feeRoute');
const noticeRoutes = require('./routes/noticeRoute');
const globalErrorHandler = require('./controllers/errorController');
const AppError = require('./utils/appError');

dotenv.config();
const app = express();

// --- Middlewares ---
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// --- Routes ---
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/batches', batchRoutes);
app.use('/api/v1/attendance', attendanceRoutes);
app.use('/api/v1/marks', marksRoutes);
app.use('/api/v1/coaching', coachingRoutes);
app.use('/api/v1/fees', feeRoutes);
app.use('/api/v1/notices', noticeRoutes);

// --- 404 Handler ---
app.use((req, res, next) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// ✅ ONLY ONE Global Error Handler (LAST ME)
app.use(globalErrorHandler);

module.exports = app;