const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/chandelierDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes); // ⭐ THIS WAS MISSING

// Test route
app.get("/", (req, res) => {
  res.send("API Running");
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});