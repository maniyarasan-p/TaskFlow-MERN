# TaskFlow MERN

Smart Task Management System built with React, Node.js, Express, and MongoDB.

## Features
- Create tasks
- Edit tasks through the REST API
- Delete tasks
- Update task status
- Search and filter tasks
- Dashboard task counts

## Project structure
- `backend/` — Express API and MongoDB models/routes
- `frondend/` — React + Vite user interface

## Run locally

### Backend
1. Open a terminal in `backend/`.
2. Run `npm install`.
3. Create a `.env` file containing `MONGODB_URI=your_mongodb_connection_string` and optionally `PORT=5000`.
4. Run `npm start`.

### Frontend
1. Open another terminal in `frondend/`.
2. Run `npm install`.
3. Run `npm run dev`.

The frontend currently uses `http://localhost:5000/api/tasks` as its API URL. Update this value in `frondend/src/App.jsx` when deploying the backend.
