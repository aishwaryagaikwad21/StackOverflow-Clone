import compareHashes from "../../utils/compareHashes.js";
import { hashOTP } from "../../utils/otpUtils.js";
import PasswordReset from "../../models/passwordReset.js";
import { generateResetToken, hashResetToken } from "../../utils/resetTokenUtils.js";

const RESET_TOKEN_EXPIRY_MS = 10 * 60 * 1000;

const MAX_OTP_VERIFICATION_ATTEMPTS = 5;

//Helper Function
const verificationFailure = () => { //DRY principle
    return {
        success: false,
        message: 'Invalid or expired OTP'
    };
};

//1. Recieve email and OTP from the frontend
export const verifyOtp = async (email, otp) => {

    if(!email || !otp){
        return{
            success: false,
            message: 'enter the required fields'
        }
    }
    
    //2. Normalise and validate input format - treat OTP as a string to preserve leading zeros 
    const normalizedEmail = email.trim().toLowerCase()

    //3. Find the creds in PasswordReset Document
    const getUser = await PasswordReset.findOne({email:normalizedEmail})
    if(!getUser){
        console.log('User not found')
        return verificationFailure();
    }

    //4. 3 checks to make (have to handle race conditions if 2 concurrent requests are send containing correct OTP)
    
        // 4a.) Check if OTP exists
        if(!getUser.otpHash){
            console.log('Resend OTP request')
            return verificationFailure()
        }
        // 4b.) Check whether OTP has expired 
        const now = new Date()
       if(!getUser.otpExpiresAt || now.getTime() >= getUser.otpExpiresAt.getTime()){
        console.log('OTP expired')
        return verificationFailure()
       }

        // 4c.) Check whether the 5 failed attempts have been exhausted or not
        if(getUser.attempts >= MAX_OTP_VERIFICATION_ATTEMPTS){
            console.log('Try again later')
            return verificationFailure()
        }
    

//5. After successful checks of existing otp - hash the OTP and compare it with the stored hash
const recievedOtpHash = hashOTP(otp, getUser.userId)
const isHashMatching = compareHashes(recievedOtpHash, getUser.otpHash)

//6. If OTP entered by the user is incorrect - increase the "attempt" by 1 for the same active OTP and reject the verification - update should be atomic - DB should make necessary checks through filters
    //atomic updates should check the following
    
/* must first atomically increment the failed-attempt 
counter for the same active OTP issuance. 
Otherwise, an attacker could submit unlimited incorrect OTPs
because attempts would never increase.
*/

if(!isHashMatching){
    //1. construct conditional update filter
    const filter = {
        _id: getUser._id,
        otpHash: getUser.otpHash,
        otpIssuedAt: getUser.otpIssuedAt,
        otpExpiresAt: {$gt: new Date()}, //means OTP is still valid
        attempts: {$lt: MAX_OTP_VERIFICATION_ATTEMPTS},
        verifiedAt: null
    }

    //2. Atomically increment attempts
    const result = await PasswordReset.updateOne(
        filter,
        {
            $inc: { attempts: 1 }
        }
    );

    //3. Return verification failure
    if (result.modifiedCount === 0) {
        console.log('OTP is no longer eligible for verification');
    } else {
        console.log('Incorrect OTP. Failed attempts incremented');
    }

    return verificationFailure();
}


//7. If OTP is correct - inactivate the OTP which was successfully verified and set the "attempt" back to 0 and there should be proper state transition
    //7a.) Generate secure random resetToken
    const resetToken = generateResetToken()
    
    //7b.) Hash the resetToken
    const resetTokenHash = hashResetToken(resetToken)
    
    //7c.) Calculate the resetToken expiry
    const verifiedAt = new Date()
    const resetTokenExpiresAt = new Date(verifiedAt.getTime() + RESET_TOKEN_EXPIRY_MS);
    
    //7d.) atomically update PasswordReset document - set otpHash to null, otpExpires to null, set attempts to 0, set verifiedAt to current timestamp and resetToken related details
    const filter = {
        _id: getUser._id,
        otpHash: getUser.otpHash,
        otpIssuedAt: getUser.otpIssuedAt,
        otpExpiresAt: { $gt: new Date() },
        attempts: { $lt: MAX_OTP_VERIFICATION_ATTEMPTS },
        verifiedAt: null
    };

    // Atomically consume OTP and activate reset token
    const result = await PasswordReset.updateOne(
        filter,
        {
            $set: {
                otpHash: null,
                otpExpiresAt: null,
                attempts: 0,
                verifiedAt: verifiedAt,
                resetTokenHash: resetTokenHash,
                resetTokenExpiresAt: resetTokenExpiresAt
            }
        }
    );

//8. Return the raw reset token only if database update succeeds 
    if (result.modifiedCount !== 1) {
        console.log("OTP is no longer eligible for verification");
        return verificationFailure();
    }

    //console.log('OTP successfuly verified', resetToken)
    return {
        success: true,
        message: "OTP verified successfully",
        resetToken: resetToken
    };
}