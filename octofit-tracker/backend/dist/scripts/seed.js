"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Seed script for OctoFit database
 * Run with: `npm run seed` (uses ts-node-dev)
 */
const database_1 = require("../config/database");
const User_1 = require("../models/User");
const Activity_1 = require("../models/Activity");
const Team_1 = require("../models/Team");
const seedDatabase = async () => {
    try {
        await (0, database_1.connectDatabase)();
        console.log("✓ Connected to MongoDB (octofit_db)");
        // Clear existing data
        await User_1.User.deleteMany({});
        await Activity_1.Activity.deleteMany({});
        await Team_1.Team.deleteMany({});
        console.log("✓ Cleared existing data");
        // Create sample users
        const users = await User_1.User.insertMany([
            {
                username: "alice_runner",
                email: "alice@octofit.com",
                password: "hashed_password_1",
                firstName: "Alice",
                lastName: "Runner",
                profilePicture: "https://i.pravatar.cc/150?img=1",
            },
            {
                username: "bob_cyclist",
                email: "bob@octofit.com",
                password: "hashed_password_2",
                firstName: "Bob",
                lastName: "Cyclist",
                profilePicture: "https://i.pravatar.cc/150?img=2",
            },
            {
                username: "charlie_swimmer",
                email: "charlie@octofit.com",
                password: "hashed_password_3",
                firstName: "Charlie",
                lastName: "Swimmer",
                profilePicture: "https://i.pravatar.cc/150?img=3",
            },
            {
                username: "diana_gym",
                email: "diana@octofit.com",
                password: "hashed_password_4",
                firstName: "Diana",
                lastName: "Gym",
                profilePicture: "https://i.pravatar.cc/150?img=4",
            },
            {
                username: "evan_walker",
                email: "evan@octofit.com",
                password: "hashed_password_5",
                firstName: "Evan",
                lastName: "Walker",
                profilePicture: "https://i.pravatar.cc/150?img=5",
            },
        ]);
        console.log(`✓ Created ${users.length} sample users`);
        // Create sample activities
        const now = new Date();
        const activities = await Activity_1.Activity.insertMany([
            {
                userId: users[0]._id,
                activityType: "running",
                duration: 45,
                distance: 7.5,
                caloriesBurned: 650,
                notes: "Morning run in the park",
                date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
            },
            {
                userId: users[0]._id,
                activityType: "running",
                duration: 50,
                distance: 8.2,
                caloriesBurned: 720,
                notes: "Evening run with faster pace",
                date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
            },
            {
                userId: users[1]._id,
                activityType: "cycling",
                duration: 60,
                distance: 25,
                caloriesBurned: 800,
                notes: "Bike ride around the lake",
                date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
            },
            {
                userId: users[1]._id,
                activityType: "cycling",
                duration: 90,
                distance: 35,
                caloriesBurned: 1100,
                notes: "Long distance cycling",
                date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
            },
            {
                userId: users[2]._id,
                activityType: "swimming",
                duration: 40,
                distance: 2,
                caloriesBurned: 580,
                notes: "Pool swimming session",
                date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
            },
            {
                userId: users[2]._id,
                activityType: "swimming",
                duration: 55,
                distance: 2.5,
                caloriesBurned: 750,
                notes: "Ocean swimming",
                date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
            },
            {
                userId: users[3]._id,
                activityType: "gym",
                duration: 75,
                caloriesBurned: 650,
                notes: "Weight training - upper body",
                date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
            },
            {
                userId: users[3]._id,
                activityType: "gym",
                duration: 60,
                caloriesBurned: 550,
                notes: "Cardio and core workout",
                date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
            },
            {
                userId: users[4]._id,
                activityType: "walking",
                duration: 30,
                distance: 3,
                caloriesBurned: 200,
                notes: "Morning walk",
                date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
            },
            {
                userId: users[4]._id,
                activityType: "walking",
                duration: 45,
                distance: 4.5,
                caloriesBurned: 320,
                notes: "Evening stroll",
                date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
            },
        ]);
        console.log(`✓ Created ${activities.length} sample activities`);
        // Create sample teams
        const teams = await Team_1.Team.insertMany([
            {
                name: "Fitness Warriors",
                description: "A team for dedicated fitness enthusiasts",
                createdBy: users[0]._id,
                members: [users[0]._id, users[1]._id, users[2]._id],
            },
            {
                name: "Weekend Warriors",
                description: "Team for weekend activities",
                createdBy: users[1]._id,
                members: [users[1]._id, users[3]._id, users[4]._id],
            },
            {
                name: "Morning Runners",
                description: "For all the early bird runners",
                createdBy: users[0]._id,
                members: [users[0]._id, users[4]._id],
            },
        ]);
        console.log(`✓ Created ${teams.length} sample teams`);
        console.log("\n✅ Database initialization complete!");
        console.log(`\nSummary:`);
        console.log(`  - Users: ${users.length}`);
        console.log(`  - Activities: ${activities.length}`);
        console.log(`  - Teams: ${teams.length}`);
        await (0, database_1.disconnectDatabase)();
        console.log("\n✓ Disconnected from MongoDB");
        process.exit(0);
    }
    catch (error) {
        console.error("❌ Error seeding database:", error);
        process.exit(1);
    }
};
seedDatabase();
