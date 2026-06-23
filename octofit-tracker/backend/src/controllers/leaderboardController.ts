import { Request, Response } from "express";
import { Activity } from "../models/Activity";
import { User } from "../models/User";

export const getLeaderboard = async (_req: Request, res: Response) => {
  // Aggregate total calories per user
  const agg = await Activity.aggregate([
    { $group: { _id: "$userId", totalCalories: { $sum: "$caloriesBurned" } } },
    { $sort: { totalCalories: -1 } },
    { $limit: 10 },
  ]);

  // Lookup user info
  const results = await Promise.all(
    agg.map(async (row: any) => {
      const user = await User.findById(row._id).select("username firstName lastName profilePicture");
      return { user, totalCalories: row.totalCalories };
    })
  );

  res.json(results);
};
