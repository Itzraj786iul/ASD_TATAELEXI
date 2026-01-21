const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check route
app.get("/", (req, res) => {
  res.send("ASD Care Platform API is running");
});

// Import Routes (placeholders for now)
const authRoutes = require("./routes/users");        // auth / users
const patientRoutes = require("./routes/patients");
const screeningRoutes = require("./routes/screenings");
const therapyPlanRoutes = require("./routes/therapyPlans");
const reportRoutes = require("./routes/reports");
const progressRoutes = require("./routes/progress");

// Mount Routes
app.use("/api/users", authRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/screenings", screeningRoutes);
app.use("/api/therapy-plans", therapyPlanRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/progress", progressRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
