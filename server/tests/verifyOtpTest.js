import mongoose from "mongoose";
import dotenv from "dotenv";
import PasswordReset from "../models/passwordReset.js";

import { verifyOtp } from "../services/PasswordReset/verifyOtp.js";

dotenv.config();

try {

    await mongoose.connect(process.env.MONGODB_URL);

    console.log("MongoDB connected successfully");


    // await PasswordReset.createIndexes();

    // console.log(await PasswordReset.collection.indexes());

    const email = "aishwaryagaikwad21@gmail.com";
    const otp = "552264";

    const result = await verifyOtp(email, otp);

    //console.log(result);

} catch (error) {

    console.error(error);

} finally {

    await mongoose.disconnect();

}

//INDEX MIGRATION CODE

// // Remove the old non-unique index
    // await PasswordReset.collection.dropIndex("resetTokenHash_1");

    // // Create the indexes defined in the schema
    // await PasswordReset.createIndexes();

    // // Verify the new indexes
    // console.log(await PasswordReset.collection.indexes());