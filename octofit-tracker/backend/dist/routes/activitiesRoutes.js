"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const activitiesController_1 = require("../controllers/activitiesController");
const router = (0, express_1.Router)();
router.get("/", activitiesController_1.getActivities);
router.get("/:id", activitiesController_1.getActivityById);
router.post("/", activitiesController_1.createActivity);
exports.default = router;
