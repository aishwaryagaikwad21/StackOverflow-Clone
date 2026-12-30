import user from '../../models/auth.js'
import PasswordReset from '../../models/passwordReset.js'
import { generateOTP, hashOTP } from '../../utils/otpUtils.js'
import { sendEmail } from '../email.service.js'
import { requestOtpSchema } from '../../validators/passwordResetValidation.js'

const OTP_EXPIRY_MS = 5 * 60 * 1000; //5 min limit on otp validity

const RESET_COOLDOWN_MS = 24 * 60 * 60 * 1000; //24 hours restriction post-successful password-reset process

const OTP_RESEND_INTERVAL_MS = 60 * 1000; //resend OTP after 1 min

const MAX_OTP_REQUESTS = 5; //5 attempts to enter OTP properly

const OTP_REQUEST_WINDOW_MS = 60 * 60 * 1000; //1 hour window after 5 unsuccessful attempts at OTP verification 

export const requestOtp = async (email) => {

    if(!email){
        return{
            success: false,
            message: 'enter the required fields'
        }
    }

    //1. Normalize email
    //const normalizedEmail = email.replace(/\s/g, "").toLowerCase(); //trim only removes whitespaces from start and the end hence use regex
    //console.log(normalizedEmail)

    const result = requestOtpSchema.safeParse({email})

    if (!result.success) {
        return {
            success: false,
            code: "INVALID_EMAIL",
            message: "Invalid email address"
        };
    }

    const normalizedEmail = result.data.email;
    
    //2. Find registered user
    const findUser = await user.findOne({
        email: normalizedEmail
    }).select("_id email");

    //3. return if user doesn not exist
    if (!findUser) {
        //console.log('User NOT found')
        return {
            success: false,
            message: 'User not found!'
        };
    }

    //return findUser

    //4. retrieve password reset document
    const passwordReset = await PasswordReset.findOne({
        userId: findUser._id
    });
    //console.log(passwordReset)

    //5. If doc does NOT exist - skip cooldown and resend checks, go to step 7

    //6. If doc does exist - check for the 24 hour cooldown and 60-second resend restriction and check hourly OTP issuance limit
    
                
    //                               ---PRELIMINARY CHECKS---
    //check 24-hour cooldown
    if(passwordReset){ //doc exists
        const now = Date.now();
        
        //24 hours cooldown check
        if(passwordReset.completedAt){
            
            //console.log("Completed at:", passwordReset.completedAt);
            const elapsedTime = now - passwordReset.completedAt.getTime()
            //console.log("Elapsed hours:", elapsedTime / (60 * 60 * 1000));
            if (elapsedTime < RESET_COOLDOWN_MS) {
                //console.log("Remaining hours:", Math.max(0, RESET_COOLDOWN_MS - elapsedTime) / (60 * 60 * 1000)); //no need to round - keep the comparison in milliseconds to maintain precision 
                console.log('Reset NOT allowed. Wait for 24hours after previous reset')
                return{
                    success: false,
                    code: "RESET_COOLDOWN_ACTIVE",
                    message: "Password reset is not allowed within 24 hours of the previous reset."
                }
            }
        }

        //check 60-second OTP resend restriction
        if (passwordReset.otpIssuedAt) {

            const elapsedSinceOtp = now - passwordReset.otpIssuedAt.getTime();

            if (elapsedSinceOtp < OTP_RESEND_INTERVAL_MS) {
                console.log("OTP resend NOT allowed yet");
                return{
                    success: false,
                    code: "OTP_RESEND_TOO_SOON",
                    message: "Please wait at least 60 seconds before requesting another OTP."
                }
            }
        }

        //check hourly OTP issuance limit or more than 5 failed attempts
        // Check hourly OTP issuance limit
        if (passwordReset.otpRequestWindowStartedAt) {

            const elapsedSinceWindowStart = now - passwordReset.otpRequestWindowStartedAt.getTime();

            const isWindowActive = elapsedSinceWindowStart < OTP_REQUEST_WINDOW_MS;

            const isLimitReached = passwordReset.otpRequestCount >= MAX_OTP_REQUESTS;

            if (isWindowActive && isLimitReached) {
                console.log("Hourly OTP request limit reached");
                return{
                    success: false,
                    code: "OTP_REQUEST_LIMIT_REACHED",
                    message: "Maximum of 5 OTP requests per hour reached. Please try again after the current window expires.",
                    retryAfter: Math.ceil((OTP_REQUEST_WINDOW_MS - elapsedSinceWindowStart) / 1000)
                }
            }
        }
    }
    
    console.log('User can reset the password');

    //console.log("Eligibility checks passed"); //when simultaneous requests are send

    // Temporary delay for concurrency testing
    //await new Promise(resolve => setTimeout(resolve, 3000));

    return await issueOtp(findUser);

};

const issueOtp = async (findUser) => {
    
    //7. generate OTP
    const rawOtp = generateOTP()
    //console.log(rawOtp)

    //8. Hash OTP
    const hashedOtp = hashOTP(rawOtp, findUser._id)
    //console.log(hashedOtp)

    //9. Calculate issuance and OTP expiration timestamp
    const otpIssuedAt = new Date()
    const otpExpiresAt = new Date(otpIssuedAt.getTime() + OTP_EXPIRY_MS);


    console.log("Validity in minutes:",(otpExpiresAt.getTime() - otpIssuedAt.getTime()) / 60000);

    //10.A.)Prepare doc data 
        const resetData = {
            userId: findUser._id,
            email: findUser.email,
            otpHash: hashedOtp,
            otpIssuedAt: otpIssuedAt,
            otpExpiresAt: otpExpiresAt,
            attempts: 0,
            verifiedAt: null,
            resetTokenHash: null,
            resetTokenExpiresAt: null,
            completedAt: null,
            expiresAt: null
        };

    //10.B) create doc if absent OR update doc if present
    const cooldownCutoff = new Date(otpIssuedAt.getTime() - RESET_COOLDOWN_MS);
    const resendCutoff = new Date(otpIssuedAt.getTime() - OTP_RESEND_INTERVAL_MS); 
    const requestWindowCutoff = new Date(otpIssuedAt.getTime() - OTP_REQUEST_WINDOW_MS); //to compare with windowStartedAt or not

    const isNewWindowRequired = {
        $or: [
            {
                $eq: [  //condition 1: No previous window exists (null or missing).
                    { $ifNull: ["$otpRequestWindowStartedAt", null] },
                    null
                ]
            },
            {
                $lte: [   //condition 2: The previous window has expired (windowStartedAt <= requestWindowCutoff).
                    "$otpRequestWindowStartedAt",
                    requestWindowCutoff
                ]
            }
        ]
    }
     
    const filter = {
        userId: findUser._id,

        $and: [
            // 1. Check 24-hour password reset cooldown
            {
                $or: [
                    { completedAt: null },
                    { completedAt: { $lte: cooldownCutoff } }
                ]
            },

            // 2. Check 60-second OTP resend restriction
            {
                $or: [
                    { otpIssuedAt: null },
                    { otpIssuedAt: { $lte: resendCutoff } }
                ]
            },

            // 3. Check hourly OTP issuance restriction
            {
                $or: [
                    { otpRequestWindowStartedAt: null },

                    {
                        otpRequestWindowStartedAt: {
                            $lte: requestWindowCutoff
                        }
                    },

                    {
                        otpRequestCount: {
                            $lt: MAX_OTP_REQUESTS
                        }
                    },

                    { otpRequestCount: { $exists: false } }
                ]
            }
        ]
    };

        try {
            const updatedReset = await PasswordReset.findOneAndUpdate(
                filter,
                [
                    {
                        $set: {
                            ...resetData,

                            email: { $literal: findUser.email }, //to treat email as a string and not as an expression

                            otpRequestCount: {
                                $cond: [
                                    isNewWindowRequired,
                                    1,
                                    {
                                        $add: [
                                            { $ifNull: ["$otpRequestCount", 0] },
                                            1
                                        ]
                                    }
                                ]
                            },

                            otpRequestWindowStartedAt: {
                                $cond: [ //similar to JS ternary operator
                                    isNewWindowRequired,
                                    otpIssuedAt,
                                    "$otpRequestWindowStartedAt"
                                ]
                            }
                        }
                    }
                ],
                {
                    upsert: true,
                    new: true
                }
            );
            //console.log(updatedReset)

            // Step 11: Send OTP only after successful persistence

        } catch (error) {

            if (error.code === 11000 && error.keyPattern?.userId) {
                console.log("OTP request blocked by concurrent request or restriction");
                return{
                    success: false,
                    code: "OTP_REQUEST_BLOCKED",
                    message: "OTP request blocked due to a concurrent request or an active restriction."
                }
            }

            throw error;
        }

    //12. send OTP through mail
        try{
            const result = await sendEmail({
                to: findUser.email,

                subject: "CodeQuest - Password Reset Request",

                text: `Your password reset OTP is ${rawOtp}.
                This OTP is valid for 5 minutes.
                If you did not request a password reset, ignore this email.`,

                html: `
                    <h2>Password Reset Request</h2>

                    <p>We received a request to reset your password.</p>

                    <p>Your verification code is:</p>

                    <h1>${rawOtp}</h1>

                    <p>This OTP is valid for <strong>5 minutes</strong>.</p>

                    <p>If you did not request a password reset,
                    you can safely ignore this email.</p>

                    <p>Do not share this OTP with anyone.</p>

                    <p>Regards,<br>CodeQuest Team</p>
                `
            });

            return{
                success: true,
                code: 'EMAIL_SUCCESS',
                message: 'submitted otp to the email successfully'
            }

        }
        catch(error){
            console.error("OTP email submission failed", error)
            return{
                message: error.message, //simulated email delivery failure
                code: error.code,
                responseCode: error.responseCode
            }
        }

}
