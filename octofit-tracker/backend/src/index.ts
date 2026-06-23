import express from "express";
import healthRoutes from "./routes/healthRoutes";
import usersRoutes from "./routes/usersRoutes";
import activitiesRoutes from "./routes/activitiesRoutes";
import teamsRoutes from "./routes/teamsRoutes";
import leaderboardRoutes from "./routes/leaderboardRoutes";
import workoutsRoutes from "./routes/workoutsRoutes";
import { connectDatabase } from "./config/database";

const app = express();
const PORT = process.env.PORT || 8000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/octofit";

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (_req, res) => {
  res.json({ message: "OctoFit Tracker backend is running." });
});

app.use("/api", healthRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/activities", activitiesRoutes);
app.use("/api/teams", teamsRoutes);
app.use("/api/leaderboard", leaderboardRoutes);
app.use("/api/workouts", workoutsRoutes);

// Database connection
connectDatabase()
  .then(() => {
    console.log("Connected to MongoDB (octofit_db)");
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  });
