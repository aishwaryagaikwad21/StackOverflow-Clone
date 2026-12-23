import "dotenv/config";
import mongoose from "mongoose";
import { requestOtp } from "../services/PasswordReset/requestOtp.js";

const testConcurrentOtp = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);

        console.log("MongoDB connected successfully");

        const email = "aishwaryagaikwad21@gmail.com";

        console.log("Starting two concurrent requests");

        const results = await Promise.allSettled([
            requestOtp(email),
            requestOtp(email)
        ]);

        console.log("Results:", results);

    } catch (error) {
        console.error("Test failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

testConcurrentOtp();