import React, { useState, useEffect } from "react";
function App() {
  const API_URL = "https://taskflow-mern-ak7b.onrender.com/api/tasks";
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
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
      body: JSON.stringify({ title, description, priority })
    }).then(response => {
      if (!response.ok) throw new Error("Task creation failed");
      return response.json();
    }).then(data => {
      setTasks([data, ...tasks]); setTitle(""); setDescription(""); setPriority("Medium");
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
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || task.status === filter;
    return matchesSearch && matchesFilter;
  });
  const total = tasks.length;
  const pending = tasks.filter(task => task.status === "Pending").length;
  const completed = tasks.filter(task => task.status === "Completed").length;
  return <div className="container">
    <header className="header"><h1>TaskFlow</h1><p>Smart Task Management System</p></header>
    <section className="dashboard">
      <div className="card"><h3>Total Tasks</h3><h2>{total}</h2></div>
      <div className="card"><h3>Pending Tasks</h3><h2>{pending}</h2></div>
      <div className="card"><h3>Completed Tasks</h3><h2>{completed}</h2></div>
    </section>
    <section className="task-section">
      <h2>Create New Task</h2>
      <form onSubmit={addTask}>
        <input type="text" placeholder="Enter task title" value={title} onChange={e => setTitle(e.target.value)} />
        <textarea placeholder="Enter task description" value={description} onChange={e => setDescription(e.target.value)} />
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
        <option>All</option><option>Pending</option><option>In Progress</option><option>Completed</option>
      </select>
      {filteredTasks.length === 0 && <p>No tasks found.</p>}
      {filteredTasks.map(task => <div className="task-card" key={task._id}>
        <h3>{task.title}</h3><p>{task.description}</p>
        <p>Priority: <strong>{task.priority}</strong></p>
        <p>Status: <strong>{task.status}</strong></p>
        <button onClick={() => changeStatus(task._id)}>Change Status</button>
        <button onClick={() => deleteTask(task._id)} className="delete-button">Delete</button>
      </div>)}
    </section>
  </div>;
}
export default App;