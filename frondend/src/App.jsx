import React, { useState, useEffect } from "react";
function App() {
  const API_URL = "https://taskflow-mern-ak7b.onrender.com/api/tasks";
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPriority, setEditPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  useEffect(() => { fetchTasks(); }, []);
  function fetchTasks() {
    fetch(API_URL).then(response => {
      if (!response.ok) throw new Error("Failed to load tasks");
      return response.json();
    }).then(setTasks).catch(error => {
      alert("Cannot connect to backend. Check whether server is running.");
      console.log(error);
    });
  }
  function addTask(e) {
    e.preventDefault();
    if (!title.trim()) { alert("Please enter a task title!"); return; }
    fetch(API_URL, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
  title,
  description,
  priority,
  dueDate: dueDate || null
})
    }).then(response => {
      if (!response.ok) throw new Error("Task creation failed");
      return response.json();
    }).then(data => {
      setTasks([data, ...tasks]);
setTitle("");
setDescription("");
setPriority("Medium");
setDueDate("");
      alert("Task added successfully!");
    }).catch(error => { alert("Unable to add task."); console.log(error); });
  }
  function deleteTask(id) {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    fetch(API_URL + "/" + id, { method: "DELETE" }).then(response => {
      if (!response.ok) throw new Error("Delete failed");
      return response.json();
    }).then(() => {
      setTasks(current => current.filter(task => task._id !== id));
      alert("Task deleted successfully!");
    }).catch(error => { alert("Unable to delete task."); console.log(error); });
  }
  function changeStatus(id) {
    const task = tasks.find(item => item._id === id);
    if (!task) return;
    let nextStatus = "Pending";
    if (task.status === "Pending") nextStatus = "In Progress";
    else if (task.status === "In Progress") nextStatus = "Completed";
    fetch(API_URL + "/" + id, {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus })
    }).then(response => {
      if (!response.ok) throw new Error("Status update failed");
      return response.json();
    }).then(updated => setTasks(current => current.map(item => item._id === id ? updated : item)))
      .catch(error => { alert("Unable to update task status."); console.log(error); });
  }
  function startEdit(task) {
  setEditingTaskId(task._id);
  setEditTitle(task.title);
  setEditDescription(task.description || "");
  setEditPriority(task.priority);
}

function cancelEdit() {
  setEditingTaskId(null);
  setEditTitle("");
  setEditDescription("");
  setEditPriority("Medium");
}

function saveEdit(id) {
  if (!editTitle.trim()) {
    alert("Task title is required!");
    return;
  }

  fetch(API_URL + "/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: editTitle.trim(),
      description: editDescription.trim(),
      priority: editPriority
    })
  })
    .then(response => {
      if (!response.ok) throw new Error("Update failed");
      return response.json();
    })
    .then(updatedTask => {
      setTasks(current =>
        current.map(task =>
          task._id === id ? updatedTask : task
        )
      );
      cancelEdit();
      alert("Task updated successfully!");
    })
    .catch(error => {
      alert("Unable to update task.");
      console.log(error);
    });
}
 const filteredTasks = tasks.filter(task => {
  const matchesSearch = task.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesStatus =
    filter === "All" || task.status === filter;

  const matchesPriority =
    priorityFilter === "All" || task.priority === priorityFilter;

  return matchesSearch && matchesStatus && matchesPriority;
});
  const total = tasks.length;
  const pending = tasks.filter(task => task.status === "Pending").length;
  const completed = tasks.filter(task => task.status === "Completed").length;
  const overdue = tasks.filter(task =>
  task.dueDate &&
  new Date(task.dueDate) < new Date() &&
  task.status !== "Completed"
).length;
  return <div className="container">
    <header className="header"><h1>TaskFlow</h1><p>Smart Task Management System</p></header>
    <section className="dashboard">
      <div className="card"><h3>Total Tasks</h3><h2>{total}</h2></div>
      <div className="card"><h3>Pending Tasks</h3><h2>{pending}</h2></div>
      <div className="card"><h3>Completed Tasks</h3><h2>{completed}</h2></div>
      <div className="card">
  <h3>Overdue Tasks</h3>
  <h2>{overdue}</h2>
</div>
    </section>
    <section className="task-section">
      <h2>Create New Task</h2>
      <form onSubmit={addTask}>
        <input type="text" placeholder="Enter task title" value={title} onChange={e => setTitle(e.target.value)} />
        <textarea placeholder="Enter task description" value={description} onChange={e => setDescription(e.target.value)} />
         <input
  type="date"
  value={dueDate}
  onChange={e => setDueDate(e.target.value)}
/>
        <select value={priority} onChange={e => setPriority(e.target.value)}>
       
          <option>Low</option><option>Medium</option><option>High</option>
        </select>
        <button type="submit">Add Task</button>
      </form>
    </section>
    <section className="task-section">
      <h2>My Tasks</h2>
      <input type="text" placeholder="Search tasks..." value={search} onChange={e => setSearch(e.target.value)} />
      <select value={filter} onChange={e => setFilter(e.target.value)}>
  <option>All</option>
  <option>Pending</option>
  <option>In Progress</option>
  <option>Completed</option>
</select>

{/* Priority Filter */}
<select
  value={priorityFilter}
  onChange={e => setPriorityFilter(e.target.value)}
>
  <option value="All">All Priorities</option>
  <option value="Low">Low</option>
  <option value="Medium">Medium</option>
  <option value="High">High</option>
</select>
      {filteredTasks.length === 0 && <p>No tasks found.</p>}
      {filteredTasks.map(task => (
  <div className="task-card" key={task._id}>

    {editingTaskId === task._id ? (
      <>
        <h3>Edit Task</h3>

        <input
          type="text"
          value={editTitle}
          onChange={e => setEditTitle(e.target.value)}
          placeholder="Task title"
        />

        <textarea
          value={editDescription}
          onChange={e => setEditDescription(e.target.value)}
          placeholder="Task description"
        />
        <input
  type="date"
  value={dueDate}
  onChange={e => setDueDate(e.target.value)}
/>

        <select
          value={editPriority}
          onChange={e => setEditPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button onClick={() => saveEdit(task._id)}>
          Save Changes
        </button>

        <button onClick={cancelEdit}>
          Cancel
        </button>
      </>
    ) : (
      <>
        <h3>{task.title}</h3>
        <p>{task.description}</p>

        <p>Priority: <strong>{task.priority}</strong></p>

{task.dueDate && (
  <p>
    Due Date: <strong>
      {new Date(task.dueDate).toLocaleDateString()}
    </strong>
  </p>
)}

<p>Status: <strong>{task.status}</strong></p>

        <button onClick={() => startEdit(task)}>
          Edit
        </button>

        <button onClick={() => changeStatus(task._id)}>
          Change Status
        </button>

        <button
          onClick={() => deleteTask(task._id)}
          className="delete-button"
        >
          Delete
        </button>
      </>
    )}

  </div>
))}
    </section>
  </div>;
}
export default App;