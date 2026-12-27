# Activity 3 – Bug Analysis

**Tool:** Code0 VS Code Extension

**Objective:** Identify why the task due date is not updated when editing a task.

**Bug Identified:**

The frontend edit function does not include the due date in the PUT request.

**Files Reviewed:**
- `frondend/src/App.jsx`
- `backend/routes/taskRoutes.js`
- `backend/models/Task.js`

**Findings:**
- The `saveEdit()` function sends title, description and priority only.
- The due date is missing from the request.
- The edit form uses shared date state.
- The backend already supports the due date field.

**Suggested Improvements:**
- Create a separate edit-date state.
- Load the existing task date when editing.
- Include `dueDate` in the PUT request.
- Reset the edit date when cancelling.

**Outcome:**

Code0 helped identify the root cause and suggested improvements to fix the due-date editing issue.

**Note:** Analysis only. No code changes were made.s