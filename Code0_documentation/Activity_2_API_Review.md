# Activity 2 – API Route Review

**Tool:** Code0 VS Code Extension

**Objective:** Review the backend API routes and understand their functionality and error handling.

**APIs Reviewed:**
- GET `/api/tasks` – Retrieve all tasks.
- POST `/api/tasks` – Create a new task.
- PUT `/api/tasks/:id` – Update an existing task.
- DELETE `/api/tasks/:id` – Delete a task.

**Findings:**
- GET handles database errors but may expose internal error messages.
- POST validates task input, but server errors may return the wrong status code.
- PUT updates tasks but accepts arbitrary fields.
- DELETE handles missing tasks, but server errors may return the wrong status code.

**Outcome:**

Code0 helped me understand the four API operations and identify improvements in error handling and input validation.

**Note:** Review only. No code changes were made.