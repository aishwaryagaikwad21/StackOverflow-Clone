// Request OTP
export interface RequestOtpRequest {
    email: string;
}

export interface RequestOtpResponse {
    message: string;
}

// Frontend recovery stages
export type ResetStep = "email" | "otp" | "password";

export interface VerifyOtpRequest {
    email: string;
    otp: string;
}

export interface VerifyOtpResponse {
    message: string;
    resetToken: string;
}

export interface ResetPasswordRequest {
    resetToken: string;
    newPassword: string;
}

export interface ResetPasswordResponse {
    message: string;
}
