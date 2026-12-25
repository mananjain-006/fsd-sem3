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

        // Update Rahul's age to 24
        const result = await students.updateOne(
            { name: 'Rahul' },
            { $set: { age: 24 } }
        );

        console.log('Matched records:', result.matchedCount);
        console.log('Modified records:', result.modifiedCount);

    } catch (error) {
        console.log('Error:', error.message);
    } finally {
        await client.close();
    }
}

connectDB();