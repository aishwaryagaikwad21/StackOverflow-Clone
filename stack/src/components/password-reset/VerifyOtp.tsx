import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { requestOtp, verifyOtp } from "@/services/passwordReset";
import axios from "axios";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";


interface VerifyOtpProps {
    email: string;
    onSuccess: (resetToken: string) => void;
    onBack: () => void;
}

const VerifyOtp = ({
    email,
    onSuccess,
    onBack
}: VerifyOtpProps) => {

    const [otp, setOtp] = useState<string>("");
    const [loading, setLoading] = useState(false);
    const [resending, setResending] = useState(false);

    const [resendAvailableAt, setResendAvailableAt] =
        useState(() => Date.now() + 60_000);

    const [countdown, setCountdown] = useState(60);

    // Resend OTP countdown
    useEffect(() => {
        const updateCountdown = () => {
            const remaining = Math.max(
                0,
                Math.ceil(
                    (resendAvailableAt - Date.now()) / 1000
                )
            );

            setCountdown(remaining);
        };

        updateCountdown();

        const timer = setInterval(updateCountdown, 1000);

        return () => clearInterval(timer);

    }, [resendAvailableAt]);

    // Handle OTP input
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setOtp(
            e.target.value.replace(/\D/g, "").slice(0, 6)
        );
    };

    // Verify OTP
    const handlesubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (loading || resending) return;

        if (!/^\d{6}$/.test(otp)) {
            toast.error("Enter a valid 6-digit OTP");
            return;
        }

        setLoading(true);

        try {
            const response = await verifyOtp({email,otp});

            if (!response.resetToken) {
                toast.error("Unable to verify OTP");
                return;
            }

            toast.success(response.message);
            onSuccess(response.resetToken);

        } catch (error) {

            const message = axios.isAxiosError(error)
                ? error.response?.data?.message ||
                "OTP verification failed"
                : "Something went wrong";

            toast.error(message);

        } finally {
            setLoading(false);
        }
    };

    // Resend OTP
    const handleResend = async () => {

        if (Date.now() < resendAvailableAt ||resending ||loading
        ) return;

        setResending(true);

        try { //request otp after 60 seconds
            const response = await requestOtp({ email });

            toast.success(response.message);

            setOtp("");
            setCountdown(60);
            setResendAvailableAt(Date.now() + 60_000);

        } catch (error) {

            const message = axios.isAxiosError(error)
                ? error.response?.data?.message ||
                "Unable to request another OTP"
                : "Something went wrong";

            toast.error(message);

        } finally {
            setResending(false);
        }
    };

    return (
        <form onSubmit={handlesubmit}>
            <Card>

                <CardHeader className="space-y-1 text-center">

                    <CardTitle className="text-xl lg:text-2xl">
                        Verify your email
                    </CardTitle>

                    <CardDescription>
                        Enter the 6-digit verification code
                        sent to your registered email.
                    </CardDescription>

                    <p className="text-sm font-medium break-all">
                        {email}
                    </p>

                </CardHeader>

                <CardContent className="space-y-4">

                    {/* Separator */}
                    <div className="relative">

                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>

                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-2 text-muted-foreground">
                                Enter verification code
                            </span>
                        </div>

                    </div>

                    {/* OTP input */}
                    <div className="space-y-2">

                        <Label htmlFor="otp" className="text-sm">
                            Verification code
                        </Label>

                        <Input
                            id="otp"
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            placeholder="000000"
                            maxLength={6}
                            required
                            value={otp}
                            onChange={handleChange}
                            disabled={loading || resending}
                            className="text-center tracking-[0.5em]"
                        />

                    </div>

                    {/* Verify button */}
                    <Button
                        type="submit"
                        disabled={
                            loading ||
                            resending ||
                            otp.length !== 6
                        }
                        className="w-full bg-blue-600 hover:bg-blue-700 text-sm"
                    >
                        {loading ? "Verifying..." : "Verify OTP"}
                    </Button>

                    {/* Resend OTP */}
                    <div className="text-center text-sm space-y-1">

                        <p className="text-muted-foreground">
                            Didn't receive the code?
                        </p>

                        <button
                            type="button"
                            onClick={handleResend}
                            disabled={
                                countdown > 0 ||
                                resending ||
                                loading
                            }
                            className="text-blue-600 hover:underline disabled:text-gray-400 disabled:cursor-not-allowed disabled:no-underline"
                        >
                            {resending
                                ? "Requesting OTP..."
                                : countdown > 0
                                    ? `Resend OTP in ${countdown}s`
                                    : "Resend OTP"
                            }
                        </button>

                    </div>

                    {/* Change email */}
                    <div className="text-center text-sm">

                        <button
                            type="button"
                            onClick={onBack}
                            disabled={loading || resending}
                            className="text-blue-600 hover:underline disabled:opacity-50"
                        >
                            Change email address
                        </button>

                    </div>

                    {/* Back to login */}
                    <div className="text-center text-sm">

                        <Link
                            href="/auth"
                            className="text-blue-600 hover:underline"
                        >
                            Back to login
                        </Link>

                    </div>

                </CardContent>

            </Card>
        </form>
    );
};

export default VerifyOtp;