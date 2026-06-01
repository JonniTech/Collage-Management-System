"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FiArrowLeft, FiAlertTriangle } from "react-icons/fi";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function NotFound() {
    const { theme, resolvedTheme } = useTheme();
    const [init, setInit] = useState(false);

    // Determine effective theme (account for system pref)
    const effectiveTheme = resolvedTheme || theme;
    const isDark = effectiveTheme === "dark";
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    // Prevent hydration mismatch by returning a neutral loading state or waiting for mount
    if (!mounted) return null;

    // Particle Options for Dark Mode - Star/Constellation/Neural Network effect
    const particlesDark = useMemo(() => ({
        background: {
            color: { value: "transparent" }, // Using wrapper css for bg
        },
        fpsLimit: 120,
        interactivity: {
            events: {
                onClick: { enable: true, mode: "push" },
                onHover: { enable: true, mode: "grab" },
                resize: true,
            },
            modes: {
                push: { quantity: 3 },
                grab: { distance: 180, links: { opacity: 0.8 } },
            },
        },
        particles: {
            color: { value: "#8B5CF6" }, // Primary Violet
            links: {
                color: "#6D28D9",
                distance: 150,
                enable: true,
                opacity: 0.3,
                width: 1,
            },
            move: {
                direction: "none",
                enable: true,
                outModes: { default: "bounce" },
                random: true,
                speed: 1.5, // Slightly faster for visual interest
                straight: false,
            },
            number: {
                density: { enable: true, area: 800 },
                value: 60,
            },
            opacity: {
                value: 0.6,
                animation: {
                    enable: true,
                    speed: 0.8,
                    minimumValue: 0.3,
                    sync: false
                }
            },
            shape: { type: "circle" },
            size: {
                value: { min: 1, max: 3 },
            },
        },
        detectRetina: true,
    }), []);

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: "spring", stiffness: 100, damping: 12 }
        }
    };

    const floatingVariant = {
        animate: {
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
            transition: {
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    };

    return (
        <div
            suppressHydrationWarning
            className={`relative min-h-screen flex items-center justify-center overflow-hidden transition-colors duration-500 ease-in-out font-sans 
            ${isDark ? "bg-slate-950 text-white" : "bg-gradient-to-br from-indigo-50 via-white to-purple-50 text-slate-900"}`}
        >

            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                {init && isDark && (
                    <Particles
                        key="dark-particles"
                        id="tsparticles"
                        options={particlesDark}
                        className="absolute inset-0"
                    />
                )}

                {!isDark && (
                    /* Light Mode Ambient Glows */
                    <>
                        <motion.div
                            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                            transition={{ duration: 10, repeat: Infinity }}
                            className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-400/20 rounded-full blur-[128px]"
                        />
                        <motion.div
                            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
                            transition={{ duration: 12, repeat: Infinity, delay: 2 }}
                            className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-indigo-400/20 rounded-full blur-[128px]"
                        />
                    </>
                )}
            </div>

            {/* Main Content */}
            <motion.div
                className="relative z-10 text-center px-4 max-w-2xl mx-auto"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* 404 Graphic */}
                <motion.div
                    variants={floatingVariant}
                    animate="animate"
                    className="mb-8 relative"
                >
                    <h1 className="text-[150px] sm:text-[200px] leading-none font-black tracking-tighter select-none opacity-20 dark:opacity-10 mix-blend-overlay">
                        404
                    </h1>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                            variants={itemVariants}
                            className={`p-6 rounded-3xl backdrop-blur-md border shadow-2xl ${isDark ? "bg-white/5 border-white/10" : "bg-white/40 border-white/50"}`}
                        >
                            <FiAlertTriangle className={`w-16 h-16 sm:w-20 sm:h-20 ${isDark ? "text-violet-400" : "text-violet-600"}`} />
                        </motion.div>
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="space-y-6">
                    <h2 className={`text-4xl sm:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r 
                        ${isDark ? "from-white to-white/60" : "from-slate-900 to-slate-600"}`}
                    >
                        Page Not Found
                    </h2>

                    <p className={`text-lg sm:text-xl max-w-lg mx-auto leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                        The page you are looking for has been moved, removed, or possibly never existed.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                        <Button
                            onClick={() => window.history.back()}
                            size="lg"
                            variant="outline"
                            className={`h-12 px-8 rounded-full border-2 font-semibold transition-all duration-300
                                ${isDark
                                    ? "border-slate-700 hover:border-violet-500 text-slate-300 hover:text-white hover:bg-violet-500/10"
                                    : "border-slate-200 hover:border-violet-500 text-slate-600 hover:text-violet-600 hover:bg-violet-50"}`}
                        >
                            Go Back
                        </Button>

                        <Link href="/">
                            <Button
                                size="lg"
                                className={`h-12 px-8 rounded-full shadow-lg shadow-violet-500/20 text-md font-semibold overflow-hidden group relative
                                    ${isDark
                                        ? "bg-violet-600 hover:bg-violet-500 text-white"
                                        : "bg-slate-900 hover:bg-slate-800 text-white"}`}
                            >
                                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
                                <FiArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
                                Return Home
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </motion.div>

            {/* Footer Text */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-6 left-0 right-0 text-center text-xs sm:text-sm font-medium tracking-widest uppercase opacity-30"
            >
                College Management System
            </motion.div>
        </div>
    );
}
