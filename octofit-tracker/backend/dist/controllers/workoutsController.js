"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getWorkoutById = exports.getWorkouts = void 0;
const Activity_1 = require("../models/Activity");
// For now, expose workouts as activity-based summaries
const getWorkouts = async (_req, res) => {
    const activities = await Activity_1.Activity.find().sort({ date: -1 }).limit(50);
    res.json(activities);
};
exports.getWorkouts = getWorkouts;
const getWorkoutById = async (req, res) => {
    const activity = await Activity_1.Activity.findById(req.params.id);
    if (!activity)
        return res.status(404).json({ message: "Workout not found" });
    res.json(activity);
};
exports.getWorkoutById = getWorkoutById;
