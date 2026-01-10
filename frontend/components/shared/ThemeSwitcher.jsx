"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sun, Moon, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ThemeSwitcher({ variant = "dropdown" }) {
    const { theme, setTheme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <Button variant="ghost" size="icon" className="h-9 w-9">
                <div className="h-4 w-4 animate-pulse rounded-full bg-muted" />
            </Button>
        );
    }

    if (variant === "toggle") {
        return (
            <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 relative overflow-hidden"
                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            >
                <motion.div
                    initial={false}
                    animate={{
                        y: resolvedTheme === "dark" ? 0 : -30,
                        opacity: resolvedTheme === "dark" ? 1 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                    className="absolute"
                >
                    <Moon className="h-4 w-4" />
                </motion.div>
                <motion.div
                    initial={false}
                    animate={{
                        y: resolvedTheme === "light" ? 0 : 30,
                        opacity: resolvedTheme === "light" ? 1 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                    className="absolute"
                >
                    <Sun className="h-4 w-4" />
                </motion.div>
                <span className="sr-only">Toggle theme</span>
            </Button>
        );
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                    <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    <span className="sr-only">Toggle theme</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                    <Sun className="mr-2 h-4 w-4" />
                    Light
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                    <Moon className="mr-2 h-4 w-4" />
                    Dark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                    <Monitor className="mr-2 h-4 w-4" />
                    System
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
