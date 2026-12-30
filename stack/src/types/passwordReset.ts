// Request OTP
export interface RequestOtpRequest {
    email: string;
}

export interface RequestOtpResponse {
    message: string;
}

// Frontend recovery stages
export type ResetStep = "email" | "otp" | "password";
