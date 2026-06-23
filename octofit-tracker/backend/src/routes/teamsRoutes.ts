import { Router } from "express";
import { getTeams, getTeamById, createTeam } from "../controllers/teamsController";

const router = Router();

router.get("/", getTeams);
router.get("/:id", getTeamById);
router.post("/", createTeam);

export default router;
