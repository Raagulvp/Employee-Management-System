# Employee Management System

A Full Stack Employee Management System built using React, Node.js, Express.js, and MongoDB.

## Project Overview

The Employee Management System is a web application that allows administrators to manage employee records efficiently through a user-friendly dashboard.

## Features

- Add new employees
- View all employee records
- Update employee details
- Delete employee records
- Search employees by name, email, or job role
- Dashboard with employee statistics
- Form validation
- Loading and error handling
- Responsive user interface

## Technologies Used

**Frontend**
- React.js
- CSS
- Axios
- Vite

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB
- Mongoose

**Tools**
- Visual Studio Code
- Git
- GitHub
- Postman

## Project Structure

```text
employee-management-system/
├── backend/
│   ├── models/
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
node server.js
```

Backend runs on:

`http://localhost:5000`

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /employees | Get all employees |
| POST | /employees | Add employee |
| PUT | /employees/:id | Update employee |
| DELETE | /employees/:id | Delete employee |

## Author

**Raagul P**

B.Tech – Artificial Intelligence and Data Science

GitHub: https://github.com/Raagulvp
