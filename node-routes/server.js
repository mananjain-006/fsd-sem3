
const http = require('http');

let students = [
    { id: 1, name: "Rahul", age: 21 },
    { id: 2, name: "Priya", age: 20 }
];

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

// GET: Fetch all students
if (req.method === 'GET' && req.url === '/students') {
    res.statusCode = 200;
    res.end(JSON.stringify(students));
}

// GET: Fetch student by ID
else if (req.method === 'GET' && req.url.startsWith('/students/')) {
    const id = Number(req.url.split('/')[2]);

    const student = students.find(s => s.id === id);

    if (student) {
        res.statusCode = 200;
        res.end(JSON.stringify(student));
    } else {
        res.statusCode = 404;
        res.end(JSON.stringify({
            message: 'Student not found'
        }));
    }
}
    // POST
    else if (req.method === 'POST' && req.url === '/students') {
        let body = '';

        req.on('data', chunk => body += chunk);

        req.on('end', () => {
            try {
                const newStudent = JSON.parse(body);

                if (!newStudent.id || !newStudent.name || !newStudent.age) {
                    res.statusCode = 400;
                    return res.end(JSON.stringify({
                        message: 'Missing student details'
                    }));
                }

                if (students.some(s => s.id === newStudent.id)) {
                    res.statusCode = 409;
                    return res.end(JSON.stringify({
                        message: 'Student ID already exists'
                    }));
                }

                students.push(newStudent);
                res.statusCode = 201;
                res.end(JSON.stringify({
                    message: 'Student added successfully',
                    student: newStudent
                }));
            } catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({
                    message: 'Invalid JSON data'
                }));
            }
        });
    }

    // PUT
    else if (req.method === 'PUT' && req.url.startsWith('/students/')) {
        const id = Number(req.url.split('/')[2]);
        let body = '';

        req.on('data', chunk => body += chunk);

        req.on('end', () => {
            try {
                const student = students.find(s => s.id === id);

                if (!student) {
                    res.statusCode = 404;
                    return res.end(JSON.stringify({
                        message: 'Student not found'
                    }));
                }

                Object.assign(student, JSON.parse(body));
                res.statusCode = 200;
                res.end(JSON.stringify({
                    message: 'Student updated successfully',
                    student
                }));
            } catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({
                    message: 'Invalid JSON data'
                }));
            }
        });
    }

    // DELETE
    else if (req.method === 'DELETE' && req.url.startsWith('/students/')) {
        const id = Number(req.url.split('/')[2]);
        const oldLength = students.length;

        students = students.filter(s => s.id !== id);

        if (students.length === oldLength) {
            res.statusCode = 404;
            return res.end(JSON.stringify({
                message: 'Student not found'
            }));
        }

        res.statusCode = 200;
        res.end(JSON.stringify({
            message: 'Student deleted successfully'
        }));
    }

    else {
        res.statusCode = 404;
        res.end(JSON.stringify({
            message: 'Route not found'
        }));
    }
});

server.listen(5000, () => {
    console.log('Server running at http://localhost:5000');
});

function validateStudent(student) {
    if (!student.name || typeof student.name !== 'string') {
        return 'Name must be a valid string';
    }

    if (!Number.isInteger(student.age) || student.age <= 0) {
        return 'Age must be a positive integer';
    }

    return null;
}
