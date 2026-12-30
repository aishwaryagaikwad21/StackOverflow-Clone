import { requestOtp } from "../services/PasswordReset/requestOtp.js";
import { verifyOtp } from "../services/PasswordReset/verifyOtp.js";
import { resetPassword } from "../services/PasswordReset/resetPassword.js";

const MIN_RESPONSE_TIME_MS = 1500;

const delay = (ms) => { //prevent timing-based account enumeration attack
    return new Promise(resolve => setTimeout(resolve, ms));
};

export const requestOtpController = async(req, res, next) => {

    const startTime = performance.now();

    try{
        
        const { email } = req.body ?? {};

        const result = await requestOtp(email);

        if (result?.code === "INVALID_EMAIL") {
            return res.status(400).json({
                message: result.message
            });
        }

        if(!result.success){
            return res.status(400).json({
                message: result.message
            })
        }

        const elapsedTime = performance.now() - startTime;

        const remainingTime = Math.max(
            0,
            MIN_RESPONSE_TIME_MS - elapsedTime
        );

        await delay(remainingTime);

        return res.status(200).json({
            message: "If the account exists, an OTP will be sent."
        });
    }
    catch(error){
        next(error);
    }
}

export const verifyOtpController = async(req, res, next) => {
    
    try{
        const {email, otp} = req.body ?? {};

        const result = await verifyOtp(email, otp)

        if(!result.success){
            return res.status(400).json({
                message: result.message
            })
        }

        return res.status(200).json({
            message: result.message,
            resetToken: result.resetToken
        })
    }
    catch(error){
        next(error)
    }
}

export const resetPasswordController = async (req, res, next) => {
    try {
        const { resetToken, newPassword } = req.body ?? {};

        const result = await resetPassword(resetToken, newPassword);

        if (!result.success) {
            return res.status(400).json({
                message: result.message
            });
        }

        return res.status(200).json({
            message: result.message
        });
    }
    catch (error) {
        next(error);
    }
};