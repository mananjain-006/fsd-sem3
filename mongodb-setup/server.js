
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

        // Find students older than 20
        const result = await students.find({
            age: { $gt: 20 }
        }).toArray();

        console.log('Students older than 20:');
        console.log(result);

        console.log('Total students found:', result.length);

    } catch (error) {
        console.log('Error:', error.message);
    } finally {
        await client.close();
    }
}

connectDB();
