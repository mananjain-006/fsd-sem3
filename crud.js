
const fs = require('fs');

// CREATE operation
fs.writeFileSync('student.txt', 'Name: Manan\nCourse: B.Tech');
console.log("File created successfully!");

// READ operation
let data = fs.readFileSync('student.txt', 'utf8');
console.log("\nOriginal Content:");
console.log(data);

// UPDATE operation
fs.appendFileSync('student.txt', '\nCollege: ABES Engineering College');
console.log("\nFile updated successfully!");

// Read updated content
data = fs.readFileSync('student.txt', 'utf8');
console.log("\nUpdated Content:");
console.log(data);
