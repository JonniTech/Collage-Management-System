"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function PremiumCard({
    children,
    title,
    description,
    icon: Icon,
    className,
    headerClassName,
    contentClassName,
    glowColor = "primary",
    pulse = false,
    delay = 0,
}) {
    const glowColors = {
        primary: "shadow-[0_0_20px_-5px_rgba(var(--primary-rgb),0.3)]",
        blue: "shadow-[0_0_20px_-5px_rgba(59,130,246,0.3)]",
        green: "shadow-[0_0_20px_-5px_rgba(34,197,94,0.3)]",
        orange: "shadow-[0_0_20px_-5px_rgba(249,115,22,0.3)]",
        purple: "shadow-[0_0_20px_-5px_rgba(168,85,247,0.3)]",
        rose: "shadow-[0_0_20px_-5px_rgba(244,63,94,0.3)]",
    };

    const gradientBorder = "before:absolute before:inset-0 before:p-[1px] before:rounded-[inherit] before:bg-gradient-to-br before:from-primary/20 before:via-transparent before:to-primary/10 before:-z-10";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className={cn(
                "group relative overflow-hidden transition-all duration-300",
                "bg-white/40 dark:bg-black/40 backdrop-blur-xl",
                "border border-white/20 dark:border-white/10",
                "rounded-3xl",
                glowColors[glowColor] || glowColors.primary,
                pulse && "animate-[pulse-subtle_3s_ease-in-out_infinite]",
                className
            )}
        >
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {(title || Icon) && (
                <CardHeader className={cn("relative z-10", headerClassName)}>
                    <div className="flex items-center justify-between">
                        {Icon && (
                            <div className={cn(
                                "p-3 rounded-2xl bg-white/50 dark:bg-white/5 border border-white/20 dark:border-white/10",
                                "text-primary shadow-sm group-hover:scale-110 transition-transform duration-300"
                            )}>
                                <Icon className="h-6 w-6" />
                            </div>
                        )}
                        {pulse && (
                            <div className="flex h-2 w-2 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </div>
                        )}
                    </div>
                    {title && (
                        <CardTitle className="mt-4 text-xl font-bold tracking-tight">
                            {title}
                        </CardTitle>
                    )}
                    {description && (
                        <CardDescription className="text-muted-foreground/80">
                            {description}
                        </CardDescription>
                    )}
                </CardHeader>
            )}
            <CardContent className={cn("relative z-10", contentClassName)}>
                {children}
            </CardContent>

            {/* Glass highlight effect */}
            <div className="absolute -top-[150%] -left-[150%] w-[300%] h-[300%] bg-gradient-to-br from-white/10 via-transparent to-transparent rotate-45 pointer-events-none group-hover:animate-[glass-shine_1.5s_ease-in-out]" />
        </motion.div>
    );
}
