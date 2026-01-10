"use client";

import party from "party-js";

export const celebrations = {
    // Confetti burst for success actions
    confetti: (element) => {
        if (!element) return;
        party.confetti(element, {
            count: party.variation.range(30, 50),
            size: party.variation.range(0.8, 1.2),
            spread: party.variation.range(30, 50),
        });
    },

    // Sparkles for smaller successes
    sparkles: (element) => {
        if (!element) return;
        party.sparkles(element, {
            count: party.variation.range(15, 25),
            size: party.variation.range(0.6, 1),
        });
    },

    // Big celebration for major achievements
    celebrate: (element) => {
        if (!element) return;
        party.confetti(element, {
            count: party.variation.range(60, 100),
            size: party.variation.range(1, 1.5),
            spread: party.variation.range(40, 70),
        });
        setTimeout(() => {
            party.sparkles(element, {
                count: party.variation.range(30, 40),
                size: party.variation.range(0.8, 1.2),
            });
        }, 200);
    },

    // Screen-wide celebration
    fullScreen: () => {
        party.confetti(document.body, {
            count: party.variation.range(100, 150),
            size: party.variation.range(1, 1.8),
            spread: party.variation.range(50, 80),
        });
    },
};

export function triggerCelebration(type = "confetti", elementOrRef = null) {
    const element = elementOrRef?.current || elementOrRef || document.body;

    switch (type) {
        case "confetti":
            celebrations.confetti(element);
            break;
        case "sparkles":
            celebrations.sparkles(element);
            break;
        case "celebrate":
            celebrations.celebrate(element);
            break;
        case "fullScreen":
            celebrations.fullScreen();
            break;
        default:
            celebrations.confetti(element);
    }
}
