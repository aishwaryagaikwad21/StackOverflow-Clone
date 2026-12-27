import mongoose from "mongoose";
import dotenv from "dotenv";
import { resetPassword } from "../services/PasswordReset/resetPassword.js";
dotenv.config();
const testResetPassword = async () => {

    try {

        await mongoose.connect(process.env.MONGODB_URL);


        console.log("MongoDB connected successfully");

        const resetToken = "a5d0d7cbb42fedc3fca1d9119a327fa496c583acecee89f4512dd4def75e768f";
        const newPassword = "AishwaryA";

        const result = await resetPassword(
            resetToken,
            newPassword
        );

        console.log(result);

    } catch (error) {

        console.error(error.message);

    } finally {

        await mongoose.disconnect();

    }
};

testResetPassword();

/* 
Temporary Diagnostic code

console.log("Database:", mongoose.connection.name);
        console.log("Host:", mongoose.connection.host);

        const topology = await mongoose.connection.db
            .admin()
            .command({ hello: 1 });

        console.log("Replica set:", topology.setName);
        console.log("Server type:", topology.msg);

        return;
*/