import axiosInstance from "@/lib/axiosinstance";
import type {
    RequestOtpRequest,
    RequestOtpResponse
} from "@/types/passwordReset";

export const requestOtp = async (data: RequestOtpRequest) //defines what the function accepts
    : Promise<RequestOtpResponse> => { //defines what the asynchronous function returns
    const response = await axiosInstance.post<RequestOtpResponse>( //Tells TypeScript the expected structure of the backend response body.
        "/password-reset/request-otp",
        data
    );

    return response.data;
};