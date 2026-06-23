"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const workoutsController_1 = require("../controllers/workoutsController");
const router = (0, express_1.Router)();
router.get("/", workoutsController_1.getWorkouts);
router.get("/:id", workoutsController_1.getWorkoutById);
exports.default = router;
