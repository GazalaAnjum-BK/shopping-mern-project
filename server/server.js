const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// MongoDB Connection
mongoose
  .connect("mongodb+srv://gazalaanjumbk058_db_user:Gazala058@cluster0.2nkuxvo.mongodb.net/shoppingDB?retryWrites=true&w=majority")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Routes
const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});