"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = exports.getUserById = exports.getUsers = void 0;
const User_1 = require("../models/User");
const getUsers = async (_req, res) => {
    const users = await User_1.User.find().select("-password");
    res.json(users);
};
exports.getUsers = getUsers;
const getUserById = async (req, res) => {
    const user = await User_1.User.findById(req.params.id).select("-password");
    if (!user)
        return res.status(404).json({ message: "User not found" });
    res.json(user);
};
exports.getUserById = getUserById;
const createUser = async (req, res) => {
    const { username, email, password, firstName, lastName, profilePicture } = req.body;
    const exists = await User_1.User.findOne({ $or: [{ username }, { email }] });
    if (exists)
        return res.status(409).json({ message: "User exists" });
    const user = await User_1.User.create({ username, email, password, firstName, lastName, profilePicture });
    const safe = user.toObject();
    // remove password before returning
    // @ts-ignore
    delete safe.password;
    res.status(201).json(safe);
};
exports.createUser = createUser;
