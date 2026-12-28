import mongoose from "mongoose";

const passwordResetSchema = new mongoose.Schema({
        userId:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"user",
            required: true,
            unique: true
        },
        email:{
            type: String,
            required: true,
            lowercase: true,
            trim: true,
            index: true //OTP verification API will search this collection using email
        },

        otpHash:{
            type: String,
            default: null
        },

        otpIssuedAt: {
            type: Date,
            default: null
        },

        otpExpiresAt: {
            type: Date,
            default: null
        },

        attempts:{
            type: Number,
            default: 0,
            min: 0
        },

        otpRequestCount: {
            type: Number,
            default: 0,
            min: 0
        },

        otpRequestWindowStartedAt: {
            type: Date,
            default: null
        },

        verifiedAt:{
            type: Date,
            default: null
        },

        resetTokenHash: {
            type: String,
            default: null,
        },

        resetTokenExpiresAt: {
            type: Date,
            default: null
        },
        
        completedAt: {
                type: Date,
                default: null
        },

        expiresAt: {
            type: Date,
            default: null
        },
    },
    {
        timestamps: true 
    }
)

//to prevent hash collision and also the 3rd API will search the document using reset token hash 
passwordResetSchema.index(
    { resetTokenHash: 1 },
    {
        unique: true,
        partialFilterExpression: {
            resetTokenHash: { $type: "string" }
        }
    }
);

passwordResetSchema.index( //creates a TTL index, which automatically deletes documents after a specified expiration time
    { expiresAt: 1 }, //tells MongoDB to create an index on the expiresAt field in ascending order.
    {expireAfterSeconds: 0}
)

const PasswordReset = mongoose.model(
    "PasswordReset",
    passwordResetSchema
);

export default PasswordReset;