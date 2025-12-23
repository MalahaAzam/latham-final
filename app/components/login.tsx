"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

// Types
interface LoginForm {
    email: string;
    password: string;
}

// Validation schema
const loginSchema = z.object({
    email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
    password: z.string().min(1, "Password is required").min(6, "Password must be at least 6 characters long"),
});

export default function Login() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const router = useRouter();
    const [formData, setFormData] = useState<LoginForm>({ email: "", password: "" });
    const [errors, setErrors] = useState<Partial<LoginForm>>({});
    const [generalError, setGeneralError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [attempts, setAttempts] = useState(0);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play().catch((error) => {
                console.error("Video autoplay failed:", error);
            });
        }
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors({});
        setGeneralError("");

        // Rate limiting
        if (attempts >= 5) {
            setGeneralError("Too many failed attempts. Please try again later.");
            return;
        }

        const result = loginSchema.safeParse(formData);
        if (!result.success) {
            const fieldErrors: Partial<LoginForm> = {};
            result.error.issues.forEach((issue) => {
                if (issue.path[0] === 'email') fieldErrors.email = issue.message;
                if (issue.path[0] === 'password') fieldErrors.password = issue.message;
            });
            setErrors(fieldErrors);
            return;
        }

        setIsLoading(true);
        try {
            // Simulate API call with delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Mock authentication - replace with real API call
            if (formData.email === "test@example.com" && formData.password === "password123") {
                router.push("/userdb");
            } else {
                setAttempts(prev => prev + 1);
                setGeneralError("Invalid email or password");
            }
        } catch (error: unknown) {
            console.error("Login error:", error);
            setGeneralError("An error occurred during login. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleInputChange = (field: keyof LoginForm) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        // Basic input sanitization
        const sanitizedValue = value.replace(/[<>\"'&]/g, '');
        setFormData(prev => ({ ...prev, [field]: sanitizedValue }));
        // Clear field error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: undefined }));
        }
    };



    return (
        <main className="relative h-screen w-full overflow-hidden">
            {/* Video Background */}
            <video
                ref={videoRef}
                className="absolute top-0 left-0 w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
                suppressHydrationWarning
            >
                <source src="/background.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>

            {/* Centered Content */}
            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen py-8 px-4 sm:px-6 lg:px-8">
                {/* Title Image */}
                <div className="mb-6 sm:mb-8 w-full max-w-xs sm:max-w-sm md:max-w-md">
                    <Image
                        src="/title.png"
                        alt="Application Title"
                        width={400}
                        height={100}
                        className="w-full h-auto"
                        priority
                    />
                </div>

                {/* Translucent Login Form */}
                <div className="bg-white bg-opacity-90 backdrop-blur-md rounded-lg p-4 sm:p-6 md:p-8 shadow-lg w-full max-w-sm sm:max-w-md">
                    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6" role="form" aria-labelledby="login-heading">
                        <h2 id="login-heading" className="sr-only">Login Form</h2>

                        {generalError && (
                            <div
                                className="text-red-600 text-sm text-center p-3 bg-red-50 border border-red-200 rounded-md"
                                role="alert"
                                aria-live="polite"
                            >
                                {generalError}
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="email" className="block text-gray-700 text-sm font-medium">
                                Email Address
                            </Label>
                            <Input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange('email')}
                                className={`w-full ${errors.email ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                                placeholder="Enter your email address"
                                required
                                aria-describedby={errors.email ? "email-error" : undefined}
                                aria-invalid={!!errors.email}
                                autoComplete="email"
                            />
                            {errors.email && (
                                <p id="email-error" className="text-red-600 text-xs mt-1" role="alert">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password" className="block text-gray-700 text-sm font-medium">
                                Password
                            </Label>
                            <Input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange('password')}
                                className={`w-full ${errors.password ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                                placeholder="Enter your password"
                                required
                                aria-describedby={errors.password ? "password-error" : undefined}
                                aria-invalid={!!errors.password}
                                autoComplete="current-password"
                            />
                            {errors.password && (
                                <p id="password-error" className="text-red-600 text-xs mt-1" role="alert">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-md transition duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={isLoading}
                            aria-describedby={isLoading ? "loading-status" : undefined}
                        >
                            {isLoading ? "Logging in..." : "Login"}
                        </Button>

                        {isLoading && (
                            <div id="loading-status" className="sr-only" aria-live="polite">
                                Processing login request
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </main>
    );
}
