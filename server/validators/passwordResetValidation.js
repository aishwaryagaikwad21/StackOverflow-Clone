import { z } from "zod";

export const passwordSchema = z.string()
    .min(8, "Password must contain at least 8 characters")
    .max(72, "Password must not exceed 72 characters")
    .regex(/^[A-Za-z]+$/, "Password must contain only letters");

export const resetTokenSchema = z.string()
    .length(64, "Invalid reset token length")
    .regex(/^[a-f0-9]+$/, "Invalid reset token format");


//combine above functions into a single zod object schema to validate the entire request body at once
export const resetPasswordSchema = z.object({
    resetToken: resetTokenSchema,
    newPassword: passwordSchema
}).strict();

export const requestOtpSchema = z.object({
    email: z.string()
        .trim()
        .email("Invalid email address")
        .toLowerCase()
}).strict();