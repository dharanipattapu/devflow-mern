# DevFlow — Engineering Task & Bug Tracker (MERN Stack)

DevFlow is a full-stack task and bug tracking web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js). It helps engineering teams create, categorize, prioritize, filter, and track development tasks from `Todo` to `Done` with real-time dashboard statistics.

## Features
- **Full CRUD Operations:** Create, read, update, and delete engineering tasks.
- **Dashboard Summary Stats:** Live counts for Total, Todo, In Progress, and Done tasks.
- **Search & Multi-Filter:** Search by title/description and filter by Status (`Todo`, `In Progress`, `Done`) and Priority (`Low`, `Medium`, `High`).
- **Validation & Error Handling:** Mongoose schema validation on the backend and centralized Express error-handling middleware (`CastError`, `ValidationError`, 404 fallback).
- **Responsive Dark UI:** Built with React (Vite), Axios, and Lucide icons.

## Tech Stack
- **Frontend:** React.js (Vite), Axios, Lucide React, CSS3
- **Backend:** Node.js, Express.js, Mongoose, CORS, Dotenv
- **Database:** MongoDB (Atlas / Local)

## Application Architecture
```text
devflow-mern/
├── backend/
│   ├── middleware/errorHandler.js   # Centralized Express error handler
│   ├── models/Task.js               # Mongoose Task schema & validation
│   ├── routes/taskRoutes.js         # REST API endpoints (/api/tasks)
│   ├── .env                         # Environment variables (ignored in Git)
│   └── server.js                    # Express app & MongoDB connection
├── frontend/
│   ├── src/
│   │   ├── api.js                   # Axios API client
│   │   ├── App.jsx                  # Main dashboard & CRUD UI
│   │   └── App.css                  # Dark-theme responsive styles
│   └── .env                         # VITE_API_URL (ignored in Git)
├── screenshots/
│   ├── dashboard.png
        task.png
        codezeroreview2.png
│   └── code0-review.png
└── README.md
