const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();


const requiredEnvs = ['MONGO_URI', 'JWT_SECRET', 'FRONTEND_BASE_URL', 'EMAIL_USER', 'EMAIL_PASS'];
const missing = requiredEnvs.filter((k) => !process.env[k]);

if (missing.length) {
  console.error('❌ Missing required environment variables:', missing.join(', '));
  console.error('Please create a .env (locally) from server/.env.example and fill in the values.');
  process.exit(1);
}


const campaignRoutes = require("./routes/campaignRoutes");
const userRoutes = require("./routes/userRoutes");
const engagementRoutes = require("./routes/engagementRoutes");

const app = express();

// 🔧 Middleware
app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.path}`);
  next();
});

// 🔌 Routes
app.use("/api/campaigns", campaignRoutes);
app.use("/api/users", userRoutes);
app.use("/api/engagement", engagementRoutes);

// 🔗 Default API route
app.get("/api", (req, res) => {
  res.send("📡 API is running");
});

// 🚀 Connect to MongoDB and start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => console.log("❌ DB Error:", err));

// Authentication routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);
