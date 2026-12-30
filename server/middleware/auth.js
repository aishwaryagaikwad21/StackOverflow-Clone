import jwt from "jsonwebtoken";
import user from "../models/auth.js";

const auth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        const token = authHeader.split(" ")[1];

        const decodedata = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const authenticatedUser = await user
            .findById(decodedata.id)
            .select("_id name email tokenVersion");

        if (!authenticatedUser) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        if (
            !Number.isSafeInteger(decodedata.tokenVersion) ||
            decodedata.tokenVersion !== authenticatedUser.tokenVersion
        ) {
            return res.status(401).json({
                message: "Session expired. Please log in again."
            });
        }

        req.user = authenticatedUser;

        // Maintain compatibility with existing controllers
        req.userid = decodedata.id;

        next();

    } catch (error) {
        if (
            error.name === "JsonWebTokenError" ||
            error.name === "TokenExpiredError" ||
            error.name === "NotBeforeError"
        ) {
            return res.status(401).json({
                message: "Invalid or expired token"
            });
        }

        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

export default auth;