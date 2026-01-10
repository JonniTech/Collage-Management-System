"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
    GraduationCap,
    Menu,
    X,
    Bell,
    User,
    LogOut,
    Settings,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeSwitcher } from "@/components/shared/ThemeSwitcher";
import { useAuthStore } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";

const publicNavLinks = [
    { href: "/", label: "Home" },
    { href: "/#courses", label: "Courses" },
    { href: "/#about", label: "About" },
    { href: "/#contact", label: "Contact" },
];

export function Navbar({ variant = "public" }) {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { user, isAuthenticated, logout } = useAuthStore();

    const getInitials = (name) => {
        if (!name) return "U";
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/40 shadow-sm transition-all duration-300"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <motion.div
                            whileHover={{ rotate: 10 }}
                            className="p-2 rounded-xl bg-primary/10 text-primary"
                        >
                            <GraduationCap className="h-6 w-6" />
                        </motion.div>
                        <span className="font-bold text-lg gradient-text hidden sm:block">
                            Smart Campus
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    {variant === "public" && (
                        <div className="hidden md:flex items-center gap-1">
                            {[
                                ...publicNavLinks,
                                ...(isAuthenticated ? [{ href: "/dashboard", label: "Dashboard" }] : [])
                            ].map((link) => {
                                const isAnchor = link.href.startsWith("/#");
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={(e) => {
                                            if (isAnchor && pathname === "/") {
                                                e.preventDefault();
                                                const id = link.href.split("#")[1];
                                                document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                                                setMobileMenuOpen(false);
                                            }
                                        }}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${pathname === link.href
                                            ? "bg-primary/10 text-primary"
                                            : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                );
                            })}
                        </div>
                    )}

                    {/* Right Side */}
                    <div className="flex items-center gap-2">
                        <ThemeSwitcher variant="toggle" />

                        {isAuthenticated ? (
                            <>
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
                                        <Button
                                            variant="ghost"
                                            className="relative h-9 w-9 rounded-full"
                                        >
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
                                                <p className="text-xs text-muted-foreground">
                                                    {user?.email}
                                                </p>
                                                <Badge variant="outline" className="w-fit text-xs capitalize">
                                                    {user?.role}
                                                </Badge>
                                            </div>
                                        </DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem asChild>
                                            <Link href="/dashboard">
                                                <User className="mr-2 h-4 w-4" />
                                                Dashboard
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
                            </>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link href="/login">
                                    <Button variant="ghost" size="sm">
                                        Sign in
                                    </Button>
                                </Link>
                                <Link href="/login">
                                    <Button size="sm" className="hidden sm:flex">
                                        Get Started
                                    </Button>
                                </Link>
                            </div>
                        )}

                        {/* Mobile Menu Toggle */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="md:hidden"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? (
                                <X className="h-5 w-5" />
                            ) : (
                                <Menu className="h-5 w-5" />
                            )}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && variant === "public" && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur"
                >
                    <div className="px-4 py-4 space-y-2">
                        {[
                            ...publicNavLinks,
                            ...(isAuthenticated ? [{ href: "/dashboard", label: "Dashboard" }] : [])
                        ].map((link) => {
                            const isAnchor = link.href.startsWith("/#");
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => {
                                        setMobileMenuOpen(false);
                                        if (isAnchor && pathname === "/") {
                                            e.preventDefault();
                                            const id = link.href.split("#")[1];
                                            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                                        }
                                    }}
                                    className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${pathname === link.href
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </div>
                </motion.div>
            )}
        </motion.nav>
    );
}
