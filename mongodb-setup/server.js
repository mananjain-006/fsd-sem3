
const path = require('path');

require('dotenv').config({
    path: path.join(__dirname, '.env')
});

const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI;

async function connectDB() {
    const client = new MongoClient(uri);

    try {
        await client.connect();

        console.log('MongoDB connected successfully!');

        const db = client.db('studentDB');

        const students = db.collection('students');

        const studentData = [
            { name: 'Rahul', age: 21, course: 'B.Tech' },
            { name: 'Aman', age: 22, course: 'BCA' },
            { name: 'Priya', age: 20, course: 'B.Tech' },
            { name: 'Neha', age: 23, course: 'MCA' },
            { name: 'Karan', age: 19, course: 'BBA' }
        ];

        const result = await students.insertMany(studentData);

        console.log('Students inserted:', result.insertedCount);

    } catch (error) {
        console.log('Error:', error.message);
    } finally {
        await client.close();
    }
}

connectDB();
