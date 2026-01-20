# Fullstack Task Management Dashboard

A complete MERN stack application with authentication and task management.

## Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)

## Features

✅ User Authentication (Login & Register)  
✅ JWT-based Protected Routes  
✅ Create, Read, Update, Delete Tasks  
✅ Task Status Management (Todo / In Progress / Done)  
✅ Task Priority Levels (Low / Medium / High)  
✅ Due Date Tracking  
✅ Dashboard with Statistics  
✅ Filter Tasks by Status  
✅ Responsive UI

## Project Structure

```
fullstack-dashboard/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── .env
```

## Setup Instructions

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Environment Variables

The `.env` file in the root directory contains:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 3. Run the Application

**Start Backend (from backend folder):**
```bash
npm run dev
```
Backend runs on http://localhost:5000

**Start Frontend (from frontend folder):**
```bash
npm run dev
```
Frontend runs on http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Tasks
- `GET /api/tasks` - Get all tasks for user (Protected)
- `GET /api/tasks/:id` - Get single task (Protected)
- `POST /api/tasks` - Create new task (Protected)
- `PUT /api/tasks/:id` - Update task (Protected)
- `DELETE /api/tasks/:id` - Delete task (Protected)

## Skills Demonstrated

✅ **React**: Hooks (useState, useEffect, useContext), React Router, Component Architecture  
✅ **Node.js + Express**: RESTful API, Middleware, Error Handling  
✅ **MongoDB**: Schema Design, Mongoose ODM, Database Operations  
✅ **Authentication**: JWT, Password Hashing (bcrypt), Protected Routes  
✅ **State Management**: Context API for Global State  
✅ **API Integration**: Axios, HTTP Requests, Error Handling  
✅ **Frontend Routing**: React Router, Protected Routes  
✅ **Modern CSS**: Flexbox, Grid, Responsive Design

## Usage

1. Register a new account
2. Login with your credentials
3. Create tasks with title, description, priority, and due date
4. Update task status by dragging or using the dropdown
5. Edit or delete tasks as needed
6. Filter tasks by status
7. View statistics on your dashboard

## License

MIT
