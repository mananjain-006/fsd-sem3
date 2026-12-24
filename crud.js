
const fs = require('fs');

// CREATE operation
fs.writeFileSync('student.txt', 'Name: Manan\nCourse: B.Tech');

console.log("Student file created successfully!");

// READ operation
const data = fs.readFileSync('student.txt', 'utf8');

console.log("Student Details:");
console.log(data);
