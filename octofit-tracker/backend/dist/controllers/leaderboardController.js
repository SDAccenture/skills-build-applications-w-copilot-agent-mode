"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLeaderboard = void 0;
const Activity_1 = require("../models/Activity");
const User_1 = require("../models/User");
const getLeaderboard = async (_req, res) => {
    // Aggregate total calories per user
    const agg = await Activity_1.Activity.aggregate([
        { $group: { _id: "$userId", totalCalories: { $sum: "$caloriesBurned" } } },
        { $sort: { totalCalories: -1 } },
        { $limit: 10 },
    ]);
    // Lookup user info
    const results = await Promise.all(agg.map(async (row) => {
        const user = await User_1.User.findById(row._id).select("username firstName lastName profilePicture");
        return { user, totalCalories: row.totalCalories };
    }));
    res.json(results);
};
exports.getLeaderboard = getLeaderboard;
