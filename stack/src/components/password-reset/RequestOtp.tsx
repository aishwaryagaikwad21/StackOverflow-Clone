import { useState } from "react";
import { toast } from "react-toastify";
import { requestOtp } from "@/services/passwordReset";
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

interface RequestOtpProps {
    email: string;
    setEmail: (email: string) => void;
    onSuccess: () => void;
}

const RequestOtp = ({
    email,
    setEmail,
    onSuccess
}: RequestOtpProps) => {

    const [loading, setLoading] = useState(false);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => { //instead of 'any', specify the actual React event type
        setEmail(e.target.value)
    };

    const handlesubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const normalizedEmail = email.trim().toLowerCase();

        if (!normalizedEmail) {
            toast.error("Email is required");
            return;
        }
        setLoading(true);
        try {
            const response = await requestOtp({
                email: normalizedEmail
            });

            toast.success(response.message);

            setEmail(normalizedEmail);

            onSuccess()
        } catch (error) {
            const message = axios.isAxiosError(error)
                ? error.response?.data?.message || "Something went wrong"
                : "Something went wrong";

            toast.error(message);
        } finally{
            setLoading(false)
        }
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
                    <form onSubmit={handlesubmit}>
                        <Card>
                            <CardHeader className="space-y-1 text-center">
                                <CardTitle className="text-xl lg:text-2xl">
                                    Forgot your password?
                                </CardTitle>
                                <CardDescription>
                                    Enter your registered email to receive a verification code.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <span className="w-full border-t" />
                                    </div>
                                    <div className="relative flex justify-center text-xs uppercase">
                                        <span className="bg-white px-2 text-muted-foreground">
                                            Enter details
                                        </span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-sm">
                                        Email
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="m@example.com"
                                        required
                                        onChange={handleChange}
                                        value={email}
                                        disabled={loading}
                                        autoComplete="email"
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-sm"
                                >
                                    {loading ? "Sending..." : "Send OTP"}
                                </Button>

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
                </div>
            </div>
        </>
    )
}

export default RequestOtp