import crypto from "node:crypto";

//generate raw token
export const generateResetToken = () => {
    return crypto.randomBytes(32).toString("hex");
};

//generate hash of the resetToken
export const hashResetToken = (token) => {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
};

//while verifying reset token hash - we don't need compareHash.. instead we can use indexed database lookup