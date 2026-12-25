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

        // POST a new student
        app.post('/students', async (req, res) => {
            try {
                const { name, age, course } = req.body;

                if (!name || !age || !course) {
                    return res.status(400).json({
                        message: 'Please provide name, age and course'
                    });
                }

                const result = await students.insertOne({
                    name,
                    age: Number(age),
                    course
                });

                res.status(201).json({
                    message: 'Student added successfully!',
                    insertedId: result.insertedId
                });

            } catch (error) {
                res.status(500).json({
                    message: error.message
                });
            }
        });
        // PUT - Update student by ID
app.put('/students/:id', async (req, res) => {
    try {
        const { ObjectId } = require('mongodb');
        const { name, age, course } = req.body;

        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid student ID'
            });
        }

        const updateData = {};

        if (name !== undefined) updateData.name = name;
        if (age !== undefined) updateData.age = Number(age);
        if (course !== undefined) updateData.course = course;

        const result = await students.updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: updateData }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json({
            message: 'Student updated successfully!'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
// DELETE - Delete student by ID
app.delete('/students/:id', async (req, res) => {
    try {
        const { ObjectId } = require('mongodb');

        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid student ID'
            });
        }

        const result = await students.deleteOne({
            _id: new ObjectId(req.params.id)
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json({
            message: 'Student deleted successfully!'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
        app.listen(3000, () => {
            console.log('REST API running on port 3000');
        });

    } catch (error) {
        console.log('Error:', error.message);
    }
}

startServer();