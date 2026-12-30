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

import Link from "next/link";
import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";

import { resetPassword } from "@/services/passwordReset";

interface ResetPasswordProps {
    resetToken: string;
    onSuccess: () => void;
}

const ResetPassword = ({
    resetToken,
    onSuccess
}: ResetPasswordProps) => {

    const [newPassword, setNewPassword] = useState<string>("");
    const [confirmPassword, setConfirmPassword] = useState<string>("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);

    // Form submission
    const handlesubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (loading) return;

        // Required fields validation
        if (!newPassword || !confirmPassword) {
            toast.error("All fields are required");
            return;
        }

        // Password length validation
        if (
            newPassword.length < 8 ||
            newPassword.length > 72
        ) {
            toast.error(
                "Password must contain between 8 and 72 characters"
            );
            return;
        }

        // Password character validation
        if (!/^[A-Za-z]+$/.test(newPassword)) {
            toast.error("Password must contain only letters");
            return;
        }

        // Confirm password validation
        if (newPassword !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        // Reset token validation
        if (!resetToken) {
            toast.error(
                "Invalid reset session. Please restart password recovery."
            );
            return;
        }

        setLoading(true);

        try {
            const response = await resetPassword({
                resetToken,
                newPassword
            });

            toast.success(response.message);

            // Clear sensitive form state
            setNewPassword("");
            setConfirmPassword("");

            // Notify parent component
            onSuccess();

        } catch (error) {

            const message = axios.isAxiosError(error)
                ? error.response?.data?.message ||
                  "Password reset failed"
                : "Something went wrong";

            toast.error(message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handlesubmit}>
            <Card>

                <CardHeader className="space-y-1 text-center">

                    <CardTitle className="text-xl lg:text-2xl">
                        Reset your password
                    </CardTitle>

                    <CardDescription>
                        Create a new password for your account.
                    </CardDescription>

                </CardHeader>

                <CardContent className="space-y-4">

                    {/* Separator */}
                    <div className="relative">

                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>

                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-2 text-muted-foreground">
                                Enter new password
                            </span>
                        </div>

                    </div>

                    {/* New password */}
                    <div className="space-y-2">

                        <Label
                            htmlFor="newPassword"
                            className="text-sm"
                        >
                            New password
                        </Label>

                        <div className="relative">

                            <Input
                                id="newPassword"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter new password"
                                value={newPassword}
                                onChange={(e) =>
                                    setNewPassword(e.target.value)
                                }
                                autoComplete="new-password"
                                minLength={8}
                                maxLength={72}
                                required
                                disabled={loading}
                                className="pr-10"
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                aria-label={
                                    showPassword
                                        ? "Hide password"
                                        : "Show password"
                                }
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                            >
                                {showPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />
                                }
                            </button>

                        </div>

                        <p className="text-xs text-muted-foreground">
                            Password must contain 8–72 characters
                            and only letters.
                        </p>

                    </div>

                    {/* Confirm password */}
                    <div className="space-y-2">

                        <Label
                            htmlFor="confirmPassword"
                            className="text-sm"
                        >
                            Confirm password
                        </Label>

                        <div className="relative">

                            <Input
                                id="confirmPassword"
                                type={
                                    showConfirmPassword
                                        ? "text"
                                        : "password"
                                }
                                placeholder="Confirm new password"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
                                autoComplete="new-password"
                                maxLength={72}
                                required
                                disabled={loading}
                                className="pr-10"
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowConfirmPassword(
                                        !showConfirmPassword
                                    )
                                }
                                aria-label={
                                    showConfirmPassword
                                        ? "Hide confirm password"
                                        : "Show confirm password"
                                }
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                            >
                                {showConfirmPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />
                                }
                            </button>

                        </div>

                        {confirmPassword &&
                            newPassword !== confirmPassword && (
                                <p className="text-xs text-red-500">
                                    Passwords do not match
                                </p>
                            )
                        }

                    </div>

                    {/* Reset password button */}
                    <Button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-sm"
                    >
                        {loading
                            ? "Resetting password..."
                            : "Reset Password"
                        }
                    </Button>

                    {/* Session invalidation information */}
                    <p className="text-xs text-center text-muted-foreground">
                        Resetting your password will sign you out
                        of all existing sessions.
                    </p>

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

export default ResetPassword;
