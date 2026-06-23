import { Request, Response } from "express";
import { getApiBaseUrl } from "../utils/apiUrl";

export const getHealth = (_req: Request, res: Response) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    apiBaseUrl: getApiBaseUrl(),
  });
};
