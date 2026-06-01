"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    LayoutDashboard,
    BookOpen,
    Calendar,
    ClipboardCheck,
    GraduationCap,
    Megaphone,
    MessageSquare,
    Building2,
    Users,
    FileBarChart,
    Settings,
    ChevronLeft,
    ChevronRight,
    Home,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useAuthStore } from "@/lib/auth";

const studentLinks = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/courses", label: "My Courses", icon: BookOpen },
    { href: "/schedule", label: "Schedule", icon: Calendar },
    { href: "/attendance", label: "Attendance", icon: ClipboardCheck },
    { href: "/grades", label: "Grades", icon: GraduationCap },
    { href: "/announcements", label: "Announcements", icon: Megaphone, badge: 3 },
    { href: "/messages", label: "Messages", icon: MessageSquare, badge: 5 },
    { href: "/resources", label: "Resources", icon: Building2 },
];

const teacherLinks = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/courses", label: "My Courses", icon: BookOpen },
    { href: "/schedule", label: "Schedule", icon: Calendar },
    { href: "/attendance", label: "Attendance", icon: ClipboardCheck },
    { href: "/grades", label: "Grades", icon: GraduationCap },
    { href: "/announcements", label: "Announcements", icon: Megaphone },
    { href: "/messages", label: "Messages", icon: MessageSquare },
    { href: "/resources", label: "Resources", icon: Building2 },
];

const adminLinks = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/users", label: "Users", icon: Users },
    { href: "/courses", label: "Courses", icon: BookOpen },
    { href: "/departments", label: "Departments", icon: Building2 },
    { href: "/schedule", label: "Schedules", icon: Calendar },
    { href: "/announcements", label: "Announcements", icon: Megaphone },
    { href: "/resources", label: "Resources", icon: Building2 },
    { href: "/reports", label: "Reports", icon: FileBarChart },
];

const parentLinks = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/grades", label: "Grades", icon: GraduationCap },
    { href: "/attendance", label: "Attendance", icon: ClipboardCheck },
    { href: "/announcements", label: "Announcements", icon: Megaphone },
    { href: "/messages", label: "Messages", icon: MessageSquare },
];

const getLinksByRole = (role) => {
    switch (role) {
        case "admin":
            return adminLinks;
        case "teacher":
            return teacherLinks;
        case "parent":
            return parentLinks;
        default:
            return studentLinks;
    }
};

export function Sidebar({ collapsed, setCollapsed }) {
    const pathname = usePathname();
    // internal state removed, using props
    const { user } = useAuthStore();
    const links = getLinksByRole(user?.role);

    return (
        <TooltipProvider delayDuration={0}>
            <motion.aside
                initial={{ width: 256 }}
                animate={{ width: collapsed ? 72 : 256 }}
                transition={{ duration: 0.2 }}
                className="fixed left-0 top-16 h-[calc(100vh-4rem)] bg-sidebar border-r border-sidebar-border z-40"
            >
                <div className="flex flex-col h-full">
                    {/* Toggle Button */}
                    <div className="flex items-center justify-between p-2">
                        {!collapsed && (
                            <Link href="/">
                                <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-primary">
                                    <Home className="h-4 w-4" />
                                    <span className="text-xs">Back to Home</span>
                                </Button>
                            </Link>
                        )}
                        {collapsed && (
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Link href="/">
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                                            <Home className="h-4 w-4" />
                                        </Button>
                                    </Link>
                                </TooltipTrigger>
                                <TooltipContent side="right">Back to Home</TooltipContent>
                            </Tooltip>
                        )}
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setCollapsed(!collapsed)}
                            className="h-8 w-8 ml-auto"
                        >
                            {collapsed ? (
                                <ChevronRight className="h-4 w-4" />
                            ) : (
                                <ChevronLeft className="h-4 w-4" />
                            )}
                        </Button>
                    </div>

                    <Separator />

                    {/* Navigation Links */}
                    <ScrollArea className="flex-1 px-2 py-4">
                        <nav className="space-y-1">
                            {links.map((link) => {
                                const isActive = pathname === link.href;
                                const Icon = link.icon;

                                const linkContent = (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={cn(
                                            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                                            isActive
                                                ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                                                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                                        )}
                                    >
                                        <Icon className="h-5 w-5 shrink-0" />
                                        <AnimatePresence>
                                            {!collapsed && (
                                                <motion.span
                                                    initial={{ opacity: 0, width: 0 }}
                                                    animate={{ opacity: 1, width: "auto" }}
                                                    exit={{ opacity: 0, width: 0 }}
                                                    className="flex-1 truncate"
                                                >
                                                    {link.label}
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                        {!collapsed && link.badge && (
                                            <Badge
                                                variant="secondary"
                                                className="h-5 min-w-5 px-1.5 text-xs"
                                            >
                                                {link.badge}
                                            </Badge>
                                        )}
                                    </Link>
                                );

                                if (collapsed) {
                                    return (
                                        <Tooltip key={link.href}>
                                            <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
                                            <TooltipContent side="right" className="flex items-center gap-2">
                                                {link.label}
                                                {link.badge && (
                                                    <Badge variant="secondary" className="h-5 min-w-5 px-1.5 text-xs">
                                                        {link.badge}
                                                    </Badge>
                                                )}
                                            </TooltipContent>
                                        </Tooltip>
                                    );
                                }

                                return linkContent;
                            })}
                        </nav>
                    </ScrollArea>

                    <Separator />

                    {/* Settings Link */}
                    <div className="p-2">
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Link
                                    href="/dashboard/settings"
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                                        pathname === "/dashboard/settings"
                                            ? "bg-sidebar-primary text-sidebar-primary-foreground"
                                            : "text-sidebar-foreground hover:bg-sidebar-accent"
                                    )}
                                >
                                    <Settings className="h-5 w-5 shrink-0" />
                                    {!collapsed && <span>Settings</span>}
                                </Link>
                            </TooltipTrigger>
                            {collapsed && (
                                <TooltipContent side="right">Settings</TooltipContent>
                            )}
                        </Tooltip>
                    </div>
                </div>
            </motion.aside>
        </TooltipProvider>
    );
}
