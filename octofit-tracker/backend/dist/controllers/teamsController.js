"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTeam = exports.getTeamById = exports.getTeams = void 0;
const Team_1 = require("../models/Team");
const getTeams = async (_req, res) => {
    const teams = await Team_1.Team.find().populate("members", "username firstName lastName");
    res.json(teams);
};
exports.getTeams = getTeams;
const getTeamById = async (req, res) => {
    const team = await Team_1.Team.findById(req.params.id).populate("members", "username firstName lastName");
    if (!team)
        return res.status(404).json({ message: "Team not found" });
    res.json(team);
};
exports.getTeamById = getTeamById;
const createTeam = async (req, res) => {
    const { name, description, createdBy, members } = req.body;
    const team = await Team_1.Team.create({ name, description, createdBy, members });
    res.status(201).json(team);
};
exports.createTeam = createTeam;
