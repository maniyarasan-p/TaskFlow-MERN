# TaskFlow – MERN Task Management Application

TaskFlow is a full-stack task management application built with the MERN stack. It lets users organize tasks, set priorities, track task status, and manage their work through a simple dashboard.

## Live Demo

- **Live application:** https://taskflow-mern-1-34ui.onrender.com
- **Backend service:** https://taskflow-mern-ak7b.onrender.com
- **GitHub repository:** https://github.com/maniyarasan-p/TaskFlow-MERN

> Note: The free hosting service may take a short time to wake up after a period of inactivity.

## Features

- Create new tasks
- View saved tasks
- Edit existing tasks
- Delete tasks
- Set task priorities
- Update task status
- Search and filter tasks
- View task counts on the dashboard
- Store task data in MongoDB Atlas

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| API | REST API |
| Hosting | Render |

## Project Structure

```text
TaskFlow-MERN/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
├── frondend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
```

The folder is named `frondend` in this repository; keep that spelling when following the commands below.

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/maniyarasan-p/TaskFlow-MERN.git
cd TaskFlow-MERN
```

### 2. Configure and start the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder with your own MongoDB connection string:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

Then start the API:

```bash
npm start
```

### 3. Configure and start the frontend

Open a second terminal:

```bash
cd TaskFlow-MERN/frondend
npm install
npm run dev
```

The frontend is configured to use the deployed backend API. For local development, change the API URL in `frondend/src/App.jsx` to:

```js
const API_URL = "http://localhost:5000/api/tasks";
```

## Deployment

The application is deployed on Render:

- Backend: Web Service using the `backend` root directory.
- Frontend: Static Site using the `frondend` root directory and `dist` as the publish directory.
- Database: MongoDB Atlas.

## Security

- Do not commit your real `.env` file, MongoDB connection string, or database password.
- Use your own MongoDB Atlas connection string in your local environment.
- Keep credentials out of screenshots and public documentation.

## Author

**Maniyarasan P.**  
B.E. Electronics and Communication Engineering  
KPR Institute of Engineering and Technology
