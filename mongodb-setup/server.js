
const path = require('path');

require('dotenv').config({
    path: path.join(__dirname, '.env')
});

const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI;

async function connectDB() {
    if (!uri) {
        console.log('MongoDB URI is missing. Check your .env file.');
        return;
    }

    const client = new MongoClient(uri);

    try {
        await client.connect();

        console.log('MongoDB connected successfully!');

        const db = client.db('studentDB');

        console.log('Database selected:', db.databaseName);

    } catch (error) {
        console.log('MongoDB connection failed:', error.message);

    } finally {
        await client.close();
    }
}

connectDB();
