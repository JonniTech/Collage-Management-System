"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff, GraduationCap, Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/lib/auth";
import { triggerCelebration } from "@/lib/celebrations";
import ParticlesBackground from "@/components/shared/ParticlesBackground";
import { ThemeSwitcher } from "@/components/shared/ThemeSwitcher";

export default function LoginPage() {
    const router = useRouter();
    const { login, isLoading, error, clearError } = useAuthStore();
    const [showPassword, setShowPassword] = useState(false);

    // Clear any previous auth errors on mount
    useEffect(() => {
        clearError();
    }, [clearError]);
    const [formData, setFormData] = useState({
        credentialId: "",
        password: "",
    });
    const [formErrors, setFormErrors] = useState({});
    const buttonRef = useRef(null);

    const validateForm = () => {
        const errors = {};
        if (!formData.credentialId.trim()) {
            errors.credentialId = "Student/Staff ID is required";
        }
        if (!formData.password) {
            errors.password = "Password is required";
        } else if (formData.password.length < 6) {
            errors.password = "Password must be at least 6 characters";
        }
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        clearError();

        if (!validateForm()) return;

        const result = await login(formData.credentialId, formData.password);

        if (result.success) {
            triggerCelebration("celebrate", buttonRef);
            setTimeout(() => {
                router.push("/dashboard");
            }, 500);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (formErrors[name]) {
            setFormErrors((prev) => ({ ...prev, [name]: "" }));
        }
        if (error) clearError();
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
            <ParticlesBackground variant="auth" />

            {/* Theme Switcher */}
            <div className="absolute top-4 right-4 z-20">
                <ThemeSwitcher variant="toggle" />
            </div>

            {/* Back to Home */}
            <div className="absolute top-4 left-4 z-20">
                <Link href="/">
                    <Button variant="ghost" size="sm" className="gap-2">
                        <GraduationCap className="h-4 w-4" />
                        <span className="hidden sm:inline">Smart Campus</span>
                    </Button>
                </Link>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md relative z-10"
            >
                <Card className="border-border/50 shadow-2xl backdrop-blur-sm bg-card/95">
                    <CardHeader className="text-center pb-2">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                            className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4"
                        >
                            <GraduationCap className="h-8 w-8 text-primary" />
                        </motion.div>
                        <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
                        <CardDescription>
                            Sign in to access your campus portal
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* API Error Message */}
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm text-center"
                                >
                                    {error}
                                </motion.div>
                            )}

                            {/* Credential ID Field */}
                            <div className="space-y-2">
                                <Label htmlFor="credentialId">Student/Staff ID</Label>
                                <Input
                                    id="credentialId"
                                    name="credentialId"
                                    type="text"
                                    placeholder="Enter your ID (e.g., STU001)"
                                    value={formData.credentialId}
                                    onChange={handleInputChange}
                                    className={formErrors.credentialId ? "border-destructive" : ""}
                                    disabled={isLoading}
                                />
                                {formErrors.credentialId && (
                                    <p className="text-xs text-destructive">{formErrors.credentialId}</p>
                                )}
                            </div>

                            {/* Password Field */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password">Password</Label>
                                    <Link
                                        href="/forgot-password"
                                        className="text-xs text-primary hover:underline"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>
                                <div className="relative">
                                    <Input
                                        id="password"
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        className={formErrors.password ? "border-destructive pr-10" : "pr-10"}
                                        disabled={isLoading}
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                                        onClick={() => setShowPassword(!showPassword)}
                                        disabled={isLoading}
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4 text-muted-foreground" />
                                        ) : (
                                            <Eye className="h-4 w-4 text-muted-foreground" />
                                        )}
                                    </Button>
                                </div>
                                {formErrors.password && (
                                    <p className="text-xs text-destructive">{formErrors.password}</p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <Button
                                ref={buttonRef}
                                type="submit"
                                className="w-full"
                                variant="gradient"
                                size="lg"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Signing in...
                                    </>
                                ) : (
                                    <>
                                        Sign In
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </>
                                )}
                            </Button>
                        </form>

                        {/* Demo Credentials */}
                        <div className="mt-6 p-4 rounded-lg bg-muted/50 border border-border/50">
                            <p className="text-xs text-muted-foreground text-center mb-2">
                                Demo Credentials
                            </p>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="p-2 rounded bg-background">
                                    <p className="font-medium">Student</p>
                                    <p className="text-muted-foreground">REG/2024/001</p>
                                    <p className="text-muted-foreground opacity-70">student123</p>
                                </div>
                                <div className="p-2 rounded bg-background">
                                    <p className="font-medium">Faculty</p>
                                    <p className="text-muted-foreground">STAFF/001</p>
                                    <p className="text-muted-foreground opacity-70">password123</p>
                                </div>
                            </div>
                        </div>

                        {/* Footer Links */}
                        <div className="mt-6 text-center text-sm text-muted-foreground">
                            <p>
                                Need help?{" "}
                                <Link href="/#contact" className="text-primary hover:underline">
                                    Contact Support
                                </Link>
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Background decoration */}
                <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl" />
            </motion.div>
        </div>
    );
}
