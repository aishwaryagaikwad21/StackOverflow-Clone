import axios from "axios";
import { useAuth } from "@/lib/AuthContext";

import Link from "next/link";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { ResetStep } from "@/types/passwordReset";
import RequestOtp from "@/components/password-reset/RequestOtp";
import VerifyOtp from "@/components/password-reset/VerifyOtp";
import ResetPassword from "@/components/password-reset/ResetPassword";

const Index = () => {

    const { Logout } = useAuth();

    const [step, setStep] = useState<ResetStep>("email");
    const [email, setEmail] = useState<string>("");
    const [resetToken, setResetToken] = useState<string>("");

    const handlePasswordResetSuccess = () => {

        setResetToken("");
        setEmail("");

        Logout("Please log in with your new password.");
    };


    return (
        <>
            <div className="min-h-screen bg-gray-50 flex items-start justify-center px-4 pt-16 lg:pt-24 pb-8"> {/* Entire screen */}
                <div className="w-full max-w-md"> {/* entire stackoverflow + form container */}
                    <div className="text-center mb-6 lg:mb-8"> {/* stackoverflow header container */}
                        <Link href="/" className="flex items-center justify-center mb-4">
                            <div className="w-6 h-6 lg:w-8 lg:h-8 bg-orange-500 rounded mr-2 flex items-center justify-center">
                                <div className="w-4 h-4 lg:w-6 lg:h-6 bg-white rounded-sm flex items-center justify-center">
                                    <div className="w-3 h-3 lg:w-4 lg:h-4 bg-orange-500 rounded-sm"></div>
                                </div>
                            </div>
                            <span className="text-lg lg:text-xl font-bold text-gray-800">
                                stack<span className="font-normal">overflow</span>
                            </span>
                        </Link>
                    </div>
                    {step === "email" && (
                        <RequestOtp
                            email={email}
                            setEmail={setEmail}
                            onSuccess={() => setStep("otp")}
                        />
                    )}
                    {step === "otp" && (
                        <VerifyOtp
                            email={email}
                            onSuccess={(token) => {
                                setResetToken(token);
                                setStep("password");
                            }}
                            onBack={() => setStep("email")}
                        />
                    )}

                    {step === "password" && (
                        <ResetPassword
                            resetToken={resetToken}
                            onSuccess={handlePasswordResetSuccess}
                        />
                    )}
                </div>
            </div>

        </>
    )
}

export default Index