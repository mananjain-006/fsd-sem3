# FSD Semester 3 – Practical Repository

**Student:** Manan Jain  
**GitHub:** [mananjain-006](https://github.com/mananjain-006)  
**Repository:** [fsd-sem3](https://github.com/mananjain-006/fsd-sem3)

## About This Repository

This repository contains my Semester 3 Full Stack Development (FSD) practical work, assignments, experiments, and a Student Management System developed using the MERN stack.

The purpose of this repository is to maintain practical implementations, demonstrate development progress, and showcase my understanding of backend and frontend technologies.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MongoDB
- React.js
- Vite
- Docker

## Repository Structure

```text
fsd-sem3/
│
├── assignment 1/
├── assignment 2/
├── assignment 3/
├── assignment 4/
├── assignment 5/
├── event module/
├── express-html/
├── graphql/
├── mongodb-setup/
├── node-routes/
├── rest-api/
│
├── student-management/
│   ├── frontend/
│   └── Backend/
│
├── README.md
├── package.json
├── server.js
└── other practical files
```

## Assignments and Experiments

This repository includes:

- Assignment 1 to Assignment 5
- Event Module
- Express.js practicals
- GraphQL implementation
- MongoDB setup and database experiments
- Node.js routing
- REST API implementation
- CRUD operations
- Additional JavaScript practical exercises

## Major Project – EduManage

**EduManage – Student Management System** is a MERN stack web application designed to manage student records.

### Features

- Admin Login
- Student Dashboard
- Add Student
- Edit Student Details
- Delete Student
- Search Student Records
- MongoDB Database Integration

### Technologies

- Frontend: React.js and CSS
- Backend: Node.js and Express.js
- Database: MongoDB Atlas
- Frontend Deployment: Vercel
- Backend Deployment: Render

### Live Project

**Website:** https://fsd-sem3.vercel.app/

**GitHub Repository:** https://github.com/mananjain-006/fsd-sem3

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/mananjain-006/fsd-sem3.git
cd fsd-sem3
```

### 2. Setup Backend

```bash
cd student-management/Backend
npm install
```

Create a `.env` file inside the Backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
node server.js
```

Backend runs locally at:

`http://localhost:5000`

### 3. Setup Frontend

Open another terminal:

```bash
cd student-management/frontend
npm install
npm run dev
```

Frontend runs locally at:

`http://localhost:5173`

## Environment Variables

The backend requires the following environment variables:

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret key used for JWT authentication |

**Important:** Never upload your actual `.env` file, database password, or JWT secret to GitHub.

## Deployment

The project is deployed using:

- Vercel – Frontend hosting
- Render – Backend hosting
- MongoDB Atlas – Cloud database

Live URL: https://fsd-sem3.vercel.app/

## Development History

This repository maintains the development history of assignments, experiments, and project improvements through meaningful Git commits.

## Author

**Manan Jain**

B.Tech Student – ABES Engineering College

GitHub: [mananjain-006](https://github.com/mananjain-006)

---


## Prerequisites

Before running this project, install:

- Node.js (LTS version)
- npm
- MongoDB Atlas account
- Git

## Live Deployment Links

- Frontend: https://fsd-sem3.vercel.app/
- Backend: https://student-management-backend-rusa.onrender.com
- GitHub: https://github.com/mananjain-006/fsd-sem3

