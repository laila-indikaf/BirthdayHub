require("dotenv").config();
require("./scheduler");

console.log(
  "VAPID Public Key Loaded:",
  !!process.env.VAPID_PUBLIC_KEY
);

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const employeeRoutes = require("./routes/employeeRoutes");
const pushRoutes = require("./routes/pushRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/employees", employeeRoutes);
app.use("/api/push", pushRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("BirthdayHub Backend Running 🎂");
});

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });

// Server Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});