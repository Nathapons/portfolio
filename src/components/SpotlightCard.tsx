import React from "react";
import { useReducedMotion } from "framer-motion";

const TILT_DEGREES = 5;

interface SpotlightCardProps {
    children: React.ReactNode;
    className?: string;
}

const SpotlightCard: React.FC<SpotlightCardProps> = ({ children, className = "" }) => {
    const reduceMotion = useReducedMotion();

    const follow = (event: React.PointerEvent<HTMLDivElement>) => {
        if (reduceMotion || event.pointerType !== "mouse") return;
        const card = event.currentTarget;
        const { left, top, width, height } = card.getBoundingClientRect();
        const x = event.clientX - left;
        const y = event.clientY - top;
        card.style.setProperty("--spot-x", `${x}px`);
        card.style.setProperty("--spot-y", `${y}px`);
        card.style.transform = `perspective(800px) rotateX(${(0.5 - y / height) * TILT_DEGREES}deg) rotateY(${(x / width - 0.5) * TILT_DEGREES}deg)`;
    };

    const reset = (event: React.PointerEvent<HTMLDivElement>) => {
        event.currentTarget.style.removeProperty("--spot-x");
        event.currentTarget.style.removeProperty("--spot-y");
        event.currentTarget.style.transform = "";
    };

    return (
        <div
            onPointerMove={follow}
            onPointerLeave={reset}
            className={`spotlight h-full rounded-2xl border border-line bg-surface p-6 ${className}`}
        >
            {children}
        </div>
    );
};

export default SpotlightCard;
