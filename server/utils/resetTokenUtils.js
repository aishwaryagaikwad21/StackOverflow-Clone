import crypto from "node:crypto";

export const generateResetToken = () => {
    return crypto.randomBytes(32).toString("hex");
};

export const hashResetToken = (token) => {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
};

//while verifying reset token hash - we don't need compareHash.. instead we can use indexed database lookup