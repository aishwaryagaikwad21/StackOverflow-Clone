import mongoose from "mongoose";
import dotenv from "dotenv";
import { resetPassword } from "../services/PasswordReset/resetPassword.js";
dotenv.config();
const testResetPassword = async () => {

    try {

        await mongoose.connect(process.env.MONGODB_URL);


        console.log("MongoDB connected successfully");

        const resetToken = "a538bc9345c5a61b237501082f9bddbe23489bc832ccd11387c8a362cd0e0e7a";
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