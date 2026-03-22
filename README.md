# Task Management Dashboard

A responsive full-stack task management SPA built with React, Node.js, Express, and MongoDB.

## Features

- **Authentication**: JWT-based register/login with bcrypt password hashing
- **CRUD Operations**: Create, read, update, delete tasks with validation
- **Dashboard Stats**: Real-time task count by status and priority
- **Filtering & Search**: Filter by status, priority; search by title
- **Pagination**: Server-side pagination for efficient data loading
- **Responsive Design**: CSS Flexbox/Grid layouts for mobile and desktop
- **Reusable Components**: TaskCard, FilterBar, TaskModal, Navbar

## Tech Stack

**Frontend**: React 18, React Router, Context API, Axios, CSS3 Flexbox/Grid
**Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs
**DevOps**: Docker, Docker Compose

## Quick Start
```bash
# Backend
cd server && npm install && npm run dev

# Frontend (new terminal)
cd client && npm install && npm start
```

Requires MongoDB running locally on port 27017.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get current user |
| GET | /api/tasks | Get tasks (filter, search, paginate) |
| GET | /api/tasks/stats | Get task statistics |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Author

Priyanshu Bawse — M.S. Computer Engineering, Iowa State University
