"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { useAuthStore } from "@/lib/auth";
import { ThemeSwitcher } from "@/components/shared/ThemeSwitcher";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell, LogOut, Settings, User, GraduationCap, Menu } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import Link from "next/link";

export function DashboardLayout({ children }) {
    const router = useRouter();
    const { user, isAuthenticated, isLoading, logout, fetchUser } = useAuthStore();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        const initAuth = async () => {
            if (isAuthenticated) {
                setIsChecking(false); // Render immediately if we think we are logged in
            }
            await fetchUser();
            setIsChecking(false); // Ensure we stop checking after fetch completes (for cold start)
        };
        initAuth();
    }, [fetchUser, isAuthenticated]);

    useEffect(() => {
        if (!isChecking && !isLoading && !isAuthenticated) {
            router.push("/login");
        }
    }, [isChecking, isLoading, isAuthenticated, router]);

    const getInitials = (name) => {
        if (!name) return "U";
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    if (isLoading || isChecking) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    <p className="text-muted-foreground">Verifying secure session...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return null; // Will redirect via useEffect
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Top Navbar */}
            <header className="fixed top-0 left-0 right-0 h-16 bg-background/95 backdrop-blur border-b border-border z-50">
                <div className="flex items-center justify-between h-full px-4">
                    {/* Left Section */}
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="lg:hidden"
                        >
                            <Menu className="h-5 w-5" />
                        </Button>
                        <Link href="/dashboard" className="flex items-center gap-2">
                            <div className="p-2 rounded-xl bg-primary/10 text-primary">
                                <GraduationCap className="h-5 w-5" />
                            </div>
                            <span className="font-bold text-lg gradient-text hidden sm:block">
                                Smart Campus
                            </span>
                        </Link>
                    </div>

                    {/* Right Section */}
                    <div className="flex items-center gap-2">
                        <ThemeSwitcher variant="toggle" />

                        {/* Notifications */}
                        <Button variant="ghost" size="icon" className="relative">
                            <Bell className="h-4 w-4" />
                            <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px]">
                                3
                            </Badge>
                        </Button>

                        {/* User Menu */}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                                    <Avatar className="h-9 w-9">
                                        <AvatarImage src={user?.avatar} alt={user?.full_name} />
                                        <AvatarFallback className="bg-primary/10 text-primary">
                                            {getInitials(user?.full_name)}
                                        </AvatarFallback>
                                    </Avatar>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="end">
                                <DropdownMenuLabel className="font-normal">
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium">{user?.full_name}</p>
                                        <p className="text-xs text-muted-foreground">{user?.email}</p>
                                        <Badge variant="outline" className="w-fit text-xs capitalize">
                                            {user?.role}
                                        </Badge>
                                    </div>
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem asChild>
                                    <Link href="/dashboard/profile">
                                        <User className="mr-2 h-4 w-4" />
                                        Profile
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/dashboard/settings">
                                        <Settings className="mr-2 h-4 w-4" />
                                        Settings
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    onClick={logout}
                                    className="text-destructive focus:text-destructive"
                                >
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Log out
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </header>



            {/* Sidebar */}
            <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />

            {/* Main Content */}
            <motion.main
                initial={{ opacity: 0, y: 20 }}
                animate={{
                    opacity: 1,
                    y: 0,
                    paddingLeft: sidebarCollapsed ? "72px" : "256px"
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="pt-16 min-h-screen hidden lg:block"
            >
                <div className="p-6">{children}</div>
            </motion.main>

            {/* Mobile Main Content (Simple padding) */}
            <div className="pt-16 lg:hidden min-h-screen">
                <div className="p-6">{children}</div>
            </div>
        </div>
    );
}
