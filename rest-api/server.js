
const express = require('express');
const path = require('path');
const { MongoClient, ObjectId } = require('mongodb');

require('dotenv').config({
    path: path.join(__dirname, '../mongodb-setup/.env')
});

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';

const app = express();
app.use(express.json());
// Health check route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Student REST API is running successfully!',
        status: 'OK'
    });
});
const uri = process.env.MONGODB_URI;

async function startServer() {
    const client = new MongoClient(uri);

    try {
        await client.connect();

        console.log('MongoDB connected successfully!');

        const db = client.db('studentDB');
        const students = db.collection('students');

        // GET - Get all students
        app.get('/students', async (req, res) => {
            try {
                const result = await students.find({}).toArray();
                res.json(result);
            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        });

        // POST - Add student with validation
        app.post('/students', async (req, res) => {
            try {
                const { name, age, course } = req.body;

                if (
                    typeof name !== 'string' || !name.trim() ||
                    age === undefined || age === null ||
                    typeof course !== 'string' || !course.trim()
                ) {
                    return res.status(400).json({
                        message: 'All fields are required'
                    });
                }

                if (!Number.isInteger(Number(age)) || Number(age) <= 0) {
                    return res.status(400).json({
                        message: 'Age must be a positive integer'
                    });
                }

                const result = await students.insertOne({
                    name: name.trim(),
                    age: Number(age),
                    course: course.trim()
                });

                res.status(201).json({
                    message: 'Student added successfully!',
                    insertedId: result.insertedId
                });

            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        });

        // PUT - Update student by ID
        app.put('/students/:id', async (req, res) => {
            try {
                if (!ObjectId.isValid(req.params.id)) {
                    return res.status(400).json({
                        message: 'Invalid student ID'
                    });
                }

                const { name, age, course } = req.body;
                const updateData = {};

                if (name !== undefined) {
                    if (typeof name !== 'string' || !name.trim()) {
                        return res.status(400).json({
                            message: 'Invalid name'
                        });
                    }
                    updateData.name = name.trim();
                }

                if (age !== undefined) {
                    if (!Number.isInteger(Number(age)) || Number(age) <= 0) {
                        return res.status(400).json({
                            message: 'Invalid age'
                        });
                    }
                    updateData.age = Number(age);
                }

                if (course !== undefined) {
                    if (typeof course !== 'string' || !course.trim()) {
                        return res.status(400).json({
                            message: 'Invalid course'
                        });
                    }
                    updateData.course = course.trim();
                }

                if (Object.keys(updateData).length === 0) {
                    return res.status(400).json({
                        message: 'Provide at least one field to update'
                    });
                }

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
                res.status(500).json({ message: error.message });
            }
        });

        // DELETE - Delete student by ID
        app.delete('/students/:id', async (req, res) => {
            try {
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
                res.status(500).json({ message: error.message });
            }
        });

        app.listen(3000, () => {
            console.log('REST API running on port 3000');
        });

    } catch (error) {
        console.log('Error:', error.message);
        await client.close();
    }
}

startServer();
