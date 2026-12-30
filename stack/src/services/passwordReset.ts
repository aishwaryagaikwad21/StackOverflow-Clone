import axiosInstance from "@/lib/axiosinstance";
import type {
    RequestOtpRequest,
    RequestOtpResponse,
    VerifyOtpRequest,
    VerifyOtpResponse,
    ResetPasswordRequest,
    ResetPasswordResponse
} from "@/types/passwordReset";

export const requestOtp = async (data: RequestOtpRequest) //defines what the function accepts
    : Promise<RequestOtpResponse> => { //defines what the asynchronous function returns
    const response = await axiosInstance.post<RequestOtpResponse>( //Tells TypeScript the expected structure of the backend response body.
        "/password-reset/request-otp",
        data
    );

    return response.data;
};


export const verifyOtp = async (data: VerifyOtpRequest):Promise<VerifyOtpResponse> => {

    const response = await axiosInstance.post<VerifyOtpResponse>(
        "/password-reset/verify-otp",
        data
    );

    return response.data;
};

export const resetPassword = async (
    data: ResetPasswordRequest
): Promise<ResetPasswordResponse> => {

    const response = await axiosInstance.post<ResetPasswordResponse>(
        "/password-reset/new-password",
        data
    );

    return response.data;
};