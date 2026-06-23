import { Request, Response } from "express";
import { Team } from "../models/Team";

export const getTeams = async (_req: Request, res: Response) => {
  const teams = await Team.find().populate("members", "username firstName lastName");
  res.json(teams);
};

export const getTeamById = async (req: Request, res: Response) => {
  const team = await Team.findById(req.params.id).populate("members", "username firstName lastName");
  if (!team) return res.status(404).json({ message: "Team not found" });
  res.json(team);
};

export const createTeam = async (req: Request, res: Response) => {
  const { name, description, createdBy, members } = req.body;
  const team = await Team.create({ name, description, createdBy, members });
  res.status(201).json(team);
};
