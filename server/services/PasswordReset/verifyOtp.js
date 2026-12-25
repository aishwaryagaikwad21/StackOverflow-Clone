import compareHashes from "../../utils/compareHashes";
import PasswordReset from "../../models/passwordReset";

const MAX_OTP_VERIFICATION_ATTEMPTS = 5;

//1. Recieve email and OTP from the frontend
const verifyOtp = async (email, otp) => {
    
    //2. Normalise and validate input format - treat OTP as a string to preserve leading zeros 
    const normalizedEmail = email.trim().toLowerCase()

    //3. Find the creds in PasswordReset Document
    const getUser = await PasswordReset.findOne({email:normalizedEmail})
    if(!getUser){
        console.log('User not found')
        return {
            success: false,
            message: 'Invalid or expired OTP'
        }
    }

    //4. 3 checks to make (have to handle race conditions if 2 concurrent requests are send containing correct OTP)
    
        // 4a.) Check if OTP exists
        if(!getUser.otpHash){
            console.log('Resend OTP request')
            return{
                success: false,
                message: 'Invalid or expired OTP'
            }
        }
        // 4b.) Check whether OTP has expired 
        const now = new Date()
       if(!getUser.otpExpiresAt || now.getTime() >= getUser.otpExpiresAt.getTime()){
        console.log('OTP expired')
        return{
            success: false,
            message: 'Invalid or expired OTP'
        }
       }

        // 4c.) Check whether the 5 failed attempts have been exhausted or not
        if(getUser.attempts >= MAX_OTP_VERIFICATION_ATTEMPTS){
            console.log('Try again later')
            return{
                success: false,
                message: 'Invalid or expired OTP'
            }
        }
    }

//5. After successful checks - hash the OTP and compare it with the stored hash

//6. If OTP is incorrect - increase the "attempt" by 1 for the same active OTP and reject the verification - update should be atomic - DB should make necessary checks through filters
    //atomic updates should check the following
    //6a.) target correct reset document
    //6b.) same OTP issuance identity
    //6c.) OTP hash still exists - ensure OTP has not been consumed
    //6d.) attempts are below 5 - after 5th attempt explicitly invalidate OTP by setting 'otpHash' to null and block further verification by setting 1 hour limit

//7. If OTP is correct - inactivate the OTP which was successfully verified and set the "attempt" back to 0 and there should be proper state transition
    //7a.) Generate secure random resetToken
    //7b.) Hash the resetToken
    //7c.) Calculate the resetToken expiry
    //7d.) atomically update PasswordReset document - set otpHash to null, otpExpires to null, set attempts to 0, set verifiedAt to current timestamp and resetToken related details

//8. Return the raw reset token only if database update succeeds 