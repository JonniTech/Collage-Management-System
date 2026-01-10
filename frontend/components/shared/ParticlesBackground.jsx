"use client";

import { useEffect, useState, useMemo } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const ParticlesBackground = function ParticlesBackground({
    variant = "landing",
    className = ""
}) {
    const [init, setInit] = useState(false);

    // Initialize the particles engine once
    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    const options = useMemo(() => {
        const baseOptions = {
            fullScreen: { enable: false },
            fpsLimit: 120,
            detectRetina: true,
            background: {
                color: {
                    value: "transparent",
                },
            },
        };

        if (variant === "landing") {
            return {
                ...baseOptions,
                particles: {
                    color: { value: ["#06D6A0", "#118AB2", "#FFD166"] },
                    links: {
                        color: "#06D6A0",
                        distance: 200,
                        enable: true,
                        opacity: 0.8,
                        width: 2,
                    },
                    move: {
                        enable: true,
                        speed: 3,
                        direction: "none",
                        random: false,
                        straight: false,
                        outModes: { default: "bounce" },
                    },
                    number: { value: 60, density: { enable: true, area: 1000 } },
                    opacity: {
                        value: { min: 0.7, max: 1 },
                        animation: {
                            enable: true,
                            speed: 1,
                            sync: false
                        }
                    },
                    shape: { type: "circle" },
                    size: {
                        value: { min: 4, max: 10 },
                        animation: {
                            enable: true,
                            speed: 5,
                            sync: false,
                            startValue: "random",
                            destroy: "none"
                        }
                    },
                },
                interactivity: {
                    events: {
                        onHover: { enable: true, mode: "grab" },
                        onClick: { enable: true, mode: "push" },
                    },
                    modes: {
                        grab: { distance: 250, links: { opacity: 1 } },
                        push: { quantity: 4 },
                    },
                },
            };
        }

        if (variant === "auth") {
            return {
                ...baseOptions,
                particles: {
                    color: { value: ["#06D6A0", "#118AB2"] },
                    links: {
                        color: "#06D6A0",
                        distance: 180,
                        enable: true,
                        opacity: 0.5,
                        width: 1.5,
                    },
                    move: {
                        enable: true,
                        speed: 1,
                        direction: "none",
                        random: true,
                        straight: false,
                        outModes: { default: "out" },
                    },
                    number: { value: 80, density: { enable: true, area: 800 } },
                    opacity: { value: { min: 0.4, max: 0.8 } },
                    shape: { type: "circle" },
                    size: { value: { min: 2, max: 6 } },
                },
                interactivity: {
                    events: {
                        onHover: { enable: true, mode: "grab" },
                        onClick: { enable: true, mode: "push" },
                    },
                    modes: {
                        grab: { distance: 200, links: { opacity: 0.8 } },
                        push: { quantity: 4 },
                    },
                },
            };
        }

        return {
            ...baseOptions,
            particles: {
                color: { value: ["#06D6A0", "#118AB2"] },
                links: {
                    color: "#06D6A0",
                    distance: 180,
                    enable: true,
                    opacity: 0.4,
                    width: 1.5,
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: "none",
                    random: true,
                    straight: false,
                    outModes: { default: "out" },
                },
                number: { value: 60, density: { enable: true, area: 800 } },
                opacity: { value: { min: 0.4, max: 0.8 } },
                shape: { type: "circle" },
                size: { value: { min: 2, max: 6 } },
            },
            interactivity: {
                events: {
                    onHover: { enable: true, mode: "grab" },
                    onClick: { enable: true, mode: "push" },
                },
                modes: {
                    grab: { distance: 200, links: { opacity: 0.8 } },
                    push: { quantity: 4 },
                },
            },
        };
    }, [variant]);

    if (!init) return null;

    return (
        <Particles
            id={`tsparticles-${variant}`}
            className={`absolute inset-0 z-0 pointer-events-none ${className}`}
            width="100%"
            height="100%"
            style={{ position: "absolute" }}
            options={options}
        />
    );
};

export default ParticlesBackground;
