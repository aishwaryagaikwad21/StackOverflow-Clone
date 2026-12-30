import axios from "axios";
import Link from "next/link";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { ResetStep } from "@/types/passwordReset";
import RequestOtp from "@/components/password-reset/RequestOtp";

const Index = () => {

    const [step, setStep] = useState<ResetStep>("email");

    const [email, setEmail] = useState<string>("");


    return (
        <>
            {step === "email" && (
                <RequestOtp
                    email={email}
                    setEmail={setEmail}
                    onSuccess={() => setStep("otp")}
                />
            )}

        </>
    )
}

export default Index