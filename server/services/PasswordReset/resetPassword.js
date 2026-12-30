import { resetPasswordSchema } from "../../validators/passwordResetValidation.js";
import { hashResetToken } from "../../utils/resetTokenUtils.js";
import PasswordReset from '../../models/passwordReset.js'
import User from '../../models/auth.js'

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const RESET_COOLDOWN_MS = 24 * 60 * 60 * 1000;

//failure response helpre
const resetFailure = () => ({
    success: false,
    message: "Invalid or expired reset token"
});

const resetPassword = async (resetToken, newPassword) => {

    //1. Validate input format and password policy
    const result = resetPasswordSchema.safeParse({
        resetToken,
        newPassword
    })

    if(!result.success){
        return{
            success: false,
            message: 'Invalid resetToken or password format'
        }
    }

     const { resetToken: validatedToken, newPassword: validatedPassword } = result.data;

     //2. Hash the received reset Token
    const hashedToken = hashResetToken(validatedToken)

    //3. Retrieve password reset document
    const resetRecord = await PasswordReset.findOne({
        resetTokenHash: hashedToken
    })

    const now = new Date();

    //4. Preliminary checks - whether token exists, otp verified, unexpired and unconsumed token
    // Check whether the reset token exists
if (!resetRecord) {
    return resetFailure();
}

// Check reset token validity
        if (
            !resetRecord.resetTokenExpiresAt ||
            now.getTime() >= resetRecord.resetTokenExpiresAt.getTime() ||
            !resetRecord.resetTokenHash
        ) {
            return resetFailure();
        }

        // Check OTP verification status
        if (!resetRecord.verifiedAt) {
            return resetFailure();
        }

        // Check whether password reset is already completed
        if (resetRecord.completedAt != null) {
            return resetFailure();
        }

    //5. Hash the new password
    const hashedPassword = await bcrypt.hash(validatedPassword, 12);

    //6. Database Transaction 
    const session = await mongoose.startSession();

    try {

        await session.withTransaction(async () => {

            const completedAt = new Date()

            const expiresAt = new Date(completedAt.getTime() + RESET_COOLDOWN_MS) //cooldown should begin when the password reset occurs, not when the server starts.

            // Database operations will go here
            const filter = {
                _id: resetRecord._id,
                userId: resetRecord.userId,
                verifiedAt: resetRecord.verifiedAt,
                resetTokenHash: hashedToken,
                resetTokenExpiresAt: { $gt: new Date() },
                completedAt: null,
                otpHash: null
            }

            const resetUpdate = {
                $set: {
                    resetTokenHash: null,
                    resetTokenExpiresAt: null,
                    completedAt,
                    expiresAt
                }
            };

            const resetResult = await PasswordReset.updateOne(
                    filter,
                    resetUpdate,
                    { session }
            );

            if (resetResult.modifiedCount !== 1) {
                throw new Error("Invalid or expired reset token");
            }

            // TEMPORARY: Transaction rollback testing
            //throw new Error("Simulated password update failure");

            //USER collection update
            //construct user filter
            const userFilter = {
                _id: resetRecord.userId
            };

            //construct the update object
            const userUpdate = {
                $set: {
                    password: hashedPassword
                },
                $inc: {
                    tokenVersion: 1
                }
            };

            //execute the update
            const userResult = await User.updateOne(
                userFilter,
                userUpdate,
                { session }
            );

            if (userResult.matchedCount !== 1) {
                throw new Error("Password update failed");
            }

        });

         return {
            success: true,
            message: "Password reset successfully"
        };

    } finally {

        await session.endSession();

    }
}

export { resetPassword }
