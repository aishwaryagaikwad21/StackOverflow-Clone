import "dotenv/config";
import mongoose from "mongoose";
import { requestOtp } from "../services/PasswordReset/requestOtp.js";

const testRequestOtp = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);

        console.log("MongoDB connected successfully");

        const result = await requestOtp("aishwaryagaikwad21@gmail.com");

        //console.log("Result:", result);

    } catch (error) {
        console.error("Test failed:", error.message);

    } finally {
        await mongoose.disconnect();
    }
};

testRequestOtp();