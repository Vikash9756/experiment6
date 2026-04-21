const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Routes
const studentRoutes = require("./routes/studentRoutes");
app.use("/", studentRoutes);

// ✅ TEST ROUTE (MOVE HERE)
app.get("/test", (req, res) => {
  res.send("Test OK ✅");
});

// ✅ START SERVER (LAST)
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});