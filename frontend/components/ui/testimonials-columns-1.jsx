"use client";
import React from "react";
import { motion } from "framer-motion";

export const TestimonialsColumn = ({
    className = "",
    testimonials,
    duration = 10,
    reverse = false,
}) => {
    return (
        <div className={className}>
            <motion.div
                animate={{
                    translateY: reverse ? "0%" : "-50%",
                }}
                initial={{
                    translateY: reverse ? "-50%" : "0%",
                }}
                transition={{
                    duration: duration,
                    repeat: Infinity,
                    ease: "linear",
                    repeatType: "loop",
                }}
                className="flex flex-col gap-6 pb-6"
            >
                {[...new Array(2)].map((_, index) => (
                    <React.Fragment key={index}>
                        {testimonials.map(({ text, image, name, role }, i) => (
                            <div
                                className="p-8 rounded-3xl border border-primary/10 bg-card shadow-lg shadow-primary/5 max-w-xs w-full hover:border-primary/30 transition-colors"
                                key={i}
                            >
                                <div className="text-muted-foreground leading-relaxed">{text}</div>
                                <div className="flex items-center gap-3 mt-6">
                                    <img
                                        width={44}
                                        height={44}
                                        src={image}
                                        alt={name}
                                        className="h-11 w-11 rounded-full border-2 border-primary/20 object-cover"
                                    />
                                    <div className="flex flex-col">
                                        <div className="font-bold tracking-tight leading-tight text-foreground">
                                            {name}
                                        </div>
                                        <div className="text-sm text-muted-foreground leading-tight">
                                            {role}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </React.Fragment>
                ))}
            </motion.div>
        </div>
    );
};
