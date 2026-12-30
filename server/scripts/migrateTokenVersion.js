import "dotenv/config";
import mongoose from "mongoose";
import user from "../models/auth.js";

const migrateTokenVersion = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);

        console.log("MongoDB connected");
        console.log("Database:", mongoose.connection.name);

        const result = await user.updateMany(
            {
                tokenVersion: { $exists: false }
            },
            {
                $set: {
                    tokenVersion: 0
                }
            }
        );

        console.log("Matched documents:", result.matchedCount);
        console.log("Modified documents:", result.modifiedCount);

        console.log("Migration completed successfully");

    } catch (error) {
        console.error("Migration failed:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

migrateTokenVersion();