# 📋 Task Management Dashboard

> Full-stack task management application with React frontend, Node.js/Express API, MongoDB database, JWT authentication, and Docker containerization.

![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)

---

## Overview

A production-style task management application demonstrating full-stack development practices: RESTful API design, component-based frontend architecture, token-based authentication, and containerized deployment.

---

## Features

- **User Authentication** — JWT-based signup/login with protected routes
- **Task CRUD** — Create, read, update, delete tasks with status tracking
- **Dashboard UI** — Clean React interface with task filtering and sorting
- **Status Management** — Track tasks as Todo / In Progress / Done
- **Responsive Design** — Works across desktop and mobile viewports
- **Dockerized** — Full Docker Compose setup for one-command deployment

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ODM) |
| Auth | JWT (jsonwebtoken + bcrypt) |
| DevOps | Docker, Docker Compose |

---

## Quick Start

### With Docker (recommended)

```bash
git clone https://github.com/priyanshubawse13/TaskManagementDashboard.git
cd TaskManagementDashboard
docker-compose up --build
# Frontend: http://localhost:3000
# Backend:  http://localhost:5000
```

### Without Docker

```bash
# Backend
cd server
npm install
# Set MONGO_URI and JWT_SECRET in .env
npm start

# Frontend (new terminal)
cd client
npm install
npm start
```

---

## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register user | No |
| POST | `/api/auth/login` | Login | No |
| GET | `/api/tasks` | Get all user tasks | Yes |
| POST | `/api/tasks` | Create task | Yes |
| PUT | `/api/tasks/:id` | Update task | Yes |
| DELETE | `/api/tasks/:id` | Delete task | Yes |

---

## Project Structure

```
TaskManagementDashboard/
├── client/             # React frontend
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Route-level pages
│   │   ├── services/   # API client layer
│   │   └── App.js
│   └── package.json
├── server/             # Express backend
│   ├── controllers/    # Route handlers
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API routes
│   ├── middleware/      # Auth middleware
│   └── server.js
├── docker-compose.yml
└── README.md
```

---

## Author

**Priyanshu Bawse** — M.S. Computer Engineering @ Iowa State University

## License

MIT
