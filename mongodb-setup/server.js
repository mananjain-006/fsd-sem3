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

        // Delete student named Karan
        const result = await students.deleteOne({
            name: 'Karan'
        });

        console.log('Deleted records:', result.deletedCount);

    } catch (error) {
        console.log('Error:', error.message);
    } finally {
        await client.close();
    }
}

connectDB();