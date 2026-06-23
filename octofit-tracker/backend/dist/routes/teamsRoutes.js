"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const teamsController_1 = require("../controllers/teamsController");
const router = (0, express_1.Router)();
router.get("/", teamsController_1.getTeams);
router.get("/:id", teamsController_1.getTeamById);
router.post("/", teamsController_1.createTeam);
exports.default = router;
