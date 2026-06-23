import { Request, Response } from "express";
import { Activity } from "../models/Activity";

export const getActivities = async (_req: Request, res: Response) => {
  const activities = await Activity.find().sort({ date: -1 });
  res.json(activities);
};

export const getActivityById = async (req: Request, res: Response) => {
  const activity = await Activity.findById(req.params.id);
  if (!activity) return res.status(404).json({ message: "Activity not found" });
  res.json(activity);
};

export const createActivity = async (req: Request, res: Response) => {
  const { userId, activityType, duration, distance, caloriesBurned, notes, date } = req.body;
  const activity = await Activity.create({ userId, activityType, duration, distance, caloriesBurned, notes, date });
  res.status(201).json(activity);
};
