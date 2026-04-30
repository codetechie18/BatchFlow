require('dotenv').config();
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://sj0855530_db_user:XQeW5Z5aobiQnKe3@smart.nvhld3g.mongodb.net/?appName=smart";

const coachingId = new mongoose.Types.ObjectId("69e485da6562039e7e629fbb");
const hashedPasswordTeacher = "$2b$12$XlItpenqb1T6DEM5cOgu1eIxqcy12QBezzE1UcjGW8JPsi0lSO7je"; // from Sakshi example
const hashedPasswordStudent = "$2b$12$d3aVVbQIl9AbNplPitfCoeZNpLI5s4I4p6zvPGbZVcMYNKOUDyx2u"; // from Shagun example

async function seedUsers() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("Connected to MongoDB...");

        const users = [];

        // Generate 50 Teachers
        for (let i = 1; i <= 50; i++) {
            users.push({
                name: `Teacher ${i}`,
                email: `teacher${i}_coaching@gmail.com`,
                password: hashedPasswordTeacher,
                phone: `999000${(i).toString().padStart(4, '0')}`,
                photo: "default-user.jpg",
                role: "teacher",
                coachingId: coachingId,
                isActive: true,
                createdAt: new Date(),
                updatedAt: new Date()
            });
        }

        // Generate 50 Students
        for (let i = 1; i <= 50; i++) {
            users.push({
                name: `Student ${i}`,
                email: `student${i}_coaching@gmail.com`,
                password: hashedPasswordStudent,
                phone: `888000${(i).toString().padStart(4, '0')}`,
                photo: "default-user.jpg",
                role: "student",
                coachingId: coachingId,
                isActive: true,
                createdAt: new Date(),
                updatedAt: new Date()
            });
        }

        // Using direct collection insert to bypass mongoose schema validations and hooks (specifically the pre-save password hash)
        const db = mongoose.connection.collection('users');
        const result = await db.insertMany(users);

        console.log(`Successfully inserted ${result.insertedCount} users!`);

        mongoose.connection.close();
    } catch (err) {
        console.error("Error seeding users:", err);
        mongoose.connection.close();
    }
}

seedUsers();
