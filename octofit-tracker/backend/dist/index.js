"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const healthRoutes_1 = __importDefault(require("./routes/healthRoutes"));
const usersRoutes_1 = __importDefault(require("./routes/usersRoutes"));
const activitiesRoutes_1 = __importDefault(require("./routes/activitiesRoutes"));
const teamsRoutes_1 = __importDefault(require("./routes/teamsRoutes"));
const leaderboardRoutes_1 = __importDefault(require("./routes/leaderboardRoutes"));
const workoutsRoutes_1 = __importDefault(require("./routes/workoutsRoutes"));
const database_1 = require("./config/database");
const app = (0, express_1.default)();
const PORT = process.env.PORT || 8000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/octofit";
// Middleware
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Routes
app.get("/", (_req, res) => {
    res.json({ message: "OctoFit Tracker backend is running." });
});
app.use("/api", healthRoutes_1.default);
app.use("/api/users", usersRoutes_1.default);
app.use("/api/activities", activitiesRoutes_1.default);
app.use("/api/teams", teamsRoutes_1.default);
app.use("/api/leaderboard", leaderboardRoutes_1.default);
app.use("/api/workouts", workoutsRoutes_1.default);
// Database connection
(0, database_1.connectDatabase)()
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
