import { Request, Response } from "express";
import { Activity } from "../models/Activity";

// For now, expose workouts as activity-based summaries
export const getWorkouts = async (_req: Request, res: Response) => {
  const activities = await Activity.find().sort({ date: -1 }).limit(50);
  res.json(activities);
};

export const getWorkoutById = async (req: Request, res: Response) => {
  const activity = await Activity.findById(req.params.id);
  if (!activity) return res.status(404).json({ message: "Workout not found" });
  res.json(activity);
};
