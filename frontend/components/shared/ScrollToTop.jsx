"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: 20 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="fixed bottom-6 right-6 z-[60]"
                >
                    <Button
                        size="icon"
                        onClick={scrollToTop}
                        className="h-10 w-10 rounded-full shadow-2xl shadow-primary/40 bg-primary hover:bg-primary-dark relative group"
                    >
                        {/* Pulse Animation */}
                        <span className="absolute inset-0 rounded-full bg-primary/40 group-hover:bg-primary/60 animate-ping duration-1000" />

                        <ArrowUp className="h-5 w-5 text-primary-foreground relative z-10" />
                    </Button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
