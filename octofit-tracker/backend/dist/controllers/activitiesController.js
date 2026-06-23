"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createActivity = exports.getActivityById = exports.getActivities = void 0;
const Activity_1 = require("../models/Activity");
const getActivities = async (_req, res) => {
    const activities = await Activity_1.Activity.find().sort({ date: -1 });
    res.json(activities);
};
exports.getActivities = getActivities;
const getActivityById = async (req, res) => {
    const activity = await Activity_1.Activity.findById(req.params.id);
    if (!activity)
        return res.status(404).json({ message: "Activity not found" });
    res.json(activity);
};
exports.getActivityById = getActivityById;
const createActivity = async (req, res) => {
    const { userId, activityType, duration, distance, caloriesBurned, notes, date } = req.body;
    const activity = await Activity_1.Activity.create({ userId, activityType, duration, distance, caloriesBurned, notes, date });
    res.status(201).json(activity);
};
exports.createActivity = createActivity;
