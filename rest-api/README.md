# Student REST API

## Project Description
This project is a Student REST API developed using Node.js, Express.js and MongoDB. It performs CRUD operations on student records.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- JavaScript

## Database
- Database Name: `studentDB`
- Collection Name: `students`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/students` | Get all students |
| POST | `/students` | Add a new student |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |

## How to Run

1. Install dependencies using `npm install`.
2. Configure `MONGODB_URI` in the `.env` file.
3. Start the server using:

```bash
node rest-api/server.js
```

4. Open `http://localhost:3000/students` in your browser.

## Author
Manan Jain