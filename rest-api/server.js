const express = require('express');
const path = require('path');
const { MongoClient } = require('mongodb');

require('dotenv').config({
    path: path.join(__dirname, '../mongodb-setup/.env')
});

const app = express();
app.use(express.json());

const uri = process.env.MONGODB_URI;

async function startServer() {
    const client = new MongoClient(uri);

    try {
        await client.connect();

        console.log('MongoDB connected successfully!');

        const db = client.db('studentDB');
        const students = db.collection('students');

        // GET all students
        app.get('/students', async (req, res) => {
            const result = await students.find({}).toArray();
            res.json(result);
        });

        app.listen(3000, () => {
            console.log('REST API running on port 3000');
        });

    } catch (error) {
        console.log('Error:', error.message);
    }
}

startServer();