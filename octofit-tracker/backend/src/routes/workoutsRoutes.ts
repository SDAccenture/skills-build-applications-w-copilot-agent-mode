import { Router } from "express";
import { getWorkouts, getWorkoutById } from "../controllers/workoutsController";

const router = Router();

router.get("/", getWorkouts);
router.get("/:id", getWorkoutById);

export default router;
