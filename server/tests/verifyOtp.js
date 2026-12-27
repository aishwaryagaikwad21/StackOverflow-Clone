import mongoose from "mongoose";
import dotenv from "dotenv";

import { verifyOtp } from "../services/PasswordReset/verifyOtp.js";

dotenv.config();

try {

    await mongoose.connect(process.env.MONGODB_URL);

    console.log("MongoDB connected successfully");

    const email = "aishwaryagaikwad21@gmail.com";
    const otp = "943915";

    const result = await verifyOtp(email, otp);

    console.log(result);

} catch (error) {

    console.error(error);

} finally {

    await mongoose.disconnect();

}