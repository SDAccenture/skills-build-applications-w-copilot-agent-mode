import { Request, Response } from "express";
import { User } from "../models/User";

export const getUsers = async (_req: Request, res: Response) => {
  const users = await User.find().select("-password");
  res.json(users);
};

export const getUserById = async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

export const createUser = async (req: Request, res: Response) => {
  const { username, email, password, firstName, lastName, profilePicture } = req.body;
  const exists = await User.findOne({ $or: [{ username }, { email }] });
  if (exists) return res.status(409).json({ message: "User exists" });
  const user = await User.create({ username, email, password, firstName, lastName, profilePicture });
  const safe = user.toObject();
  // remove password before returning
  // @ts-ignore
  delete safe.password;
  res.status(201).json(safe);
};
