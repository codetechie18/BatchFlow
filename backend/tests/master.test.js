const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');
const User = require('../models/userSchema');
const Coaching = require('../models/coachingSchema');

jest.setTimeout(60000);

describe('🚀 Smart-Tuition Final Integration Test', () => {
    let token, studentId;

   const check = (res, expectedStatus, stepName) => {
    if (res.statusCode !== expectedStatus) {
        console.log(`❌ FAILED AT: ${stepName}`);
        console.log(`👉 Backend Message:`, res.body.message); // res.body.message important hai
        console.log('-----------------------------------');
    }
    expect(res.statusCode).toBe(expectedStatus);
};

    beforeAll(async () => {
        const DB = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/smart-tuition-test";
        if (mongoose.connection.readyState === 0) await mongoose.connect(DB);

        // Ye do lines hamesha honi chahiye taaki duplicate error na aaye
        await mongoose.connection.collections['users'].drop().catch(() => { });
        await mongoose.connection.collections['coachings'].drop().catch(() => { });

        console.log('✅ Test DB Cleaned and Connected!');
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });

    test('1. Auth Flow (Signup & Login)', async () => {
        const reg = await request(app).post('/api/v1/auth/signup-owner').send({
            name: "Owner Test",
            email: "owner@test.com",
            password: "password123",
            phone: "9999999999", // Phone is mandatory now
            coachingName: "Test Coaching"
        });
        check(reg, 201, 'Registration');

        const log = await request(app).post('/api/v1/auth/login').send({
            email: "owner@test.com",
            password: "password123"
        });
        check(log, 200, 'Login');
        token = log.body.token;
    });

    test('2. User Management (Add & Delete Member)', async () => {
        if (!token) return; // Skip if no token

        const add = await request(app)
            .post('/api/v1/users/add-member')
            .set('Authorization', `Bearer ${token}`)
            .send({
                name: "Student Test",
                email: "student@test.com",
                password: "password123",
                phone: "8888888888",
                role: "STUDENT"
            });
        check(add, 201, 'Add Member');
        studentId = add.body.data?._id || add.body.data?.user?._id;

        if (studentId) {
            const del = await request(app)
                .delete(`/api/v1/users/delete-user/${studentId}`)
                .set('Authorization', `Bearer ${token}`);
            check(del, 204, 'Delete Member');
        }
    });
});