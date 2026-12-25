
const http = require('http');

let students = [
    { id: 1, name: "Rahul", age: 21 },
    { id: 2, name: "Priya", age: 20 }
];

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    // GET: Fetch all students
    if (req.method === 'GET' && req.url === '/students') {
        res.end(JSON.stringify(students));
    }

    // POST: Add a student
    else if (req.method === 'POST' && req.url === '/students') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            const newStudent = JSON.parse(body);
            students.push(newStudent);

            res.end(JSON.stringify({
                message: 'Student added successfully',
                student: newStudent
            }));
        });
    }

    // PUT: Update a student
    else if (req.method === 'PUT' && req.url.startsWith('/students/')) {
        const id = Number(req.url.split('/')[2]);
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            const student = students.find(s => s.id === id);

            if (student) {
                Object.assign(student, JSON.parse(body));
                res.end(JSON.stringify({
                    message: 'Student updated successfully',
                    student
                }));
            } else {
                res.statusCode = 404;
                res.end(JSON.stringify({ message: 'Student not found' }));
            }
        });
    }

    // DELETE: Remove a student
    else if (req.method === 'DELETE' && req.url.startsWith('/students/')) {
        const id = Number(req.url.split('/')[2]);
        students = students.filter(s => s.id !== id);

        res.end(JSON.stringify({
            message: 'Student deleted successfully'
        }));
    }

    else {
        res.statusCode = 404;
        res.end(JSON.stringify({ message: 'Route not found' }));
    }
});

server.listen(5000, () => {
    console.log('Server running at http://localhost:5000');
});
