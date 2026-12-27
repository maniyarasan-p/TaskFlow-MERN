const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => res.send("TaskFlow Backend is Running!"));
const taskRoutes = require("./routes/taskRoutes");
app.use("/api/tasks", taskRoutes);
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");
    app.listen(process.env.PORT || 5000, () => console.log("TaskFlow server running on port 5000"));
  })
  .catch(error => {
    console.log("MongoDB connection failed:");
    console.log(error.message);
  });