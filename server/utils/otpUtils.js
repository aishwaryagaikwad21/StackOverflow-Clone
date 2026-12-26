import crypto from "node:crypto"

//generate a cryptographically secure 6-digit OTP
export const generateOTP = () => {
    const otp = crypto.randomInt(0, 1000000)
    return otp.toString().padStart(6, "0") //js can generate only 2/3/4 etc digits which is not 6 digits, padstart method adds characters to the beginning of a string until it reaches the specified length
}

//hash the 6-digit otp 
export const hashOTP = (otp, userId) => {
    const secret = process.env.OTP_SECRET

    if(!secret){
        throw new Error('OTP_SECRET is not configured')
    }

    if(!otp || !userId){
        throw new Error('otp or userId is missing')
    }

    return crypto
        .createHmac("sha256", secret)
        .update(`${userId}:${otp}`)
        .digest("hex")
}

