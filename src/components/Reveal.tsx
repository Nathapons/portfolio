import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}

const Reveal: React.FC<RevealProps> = ({ children, delay = 0, className }) => {
    const reduceMotion = useReducedMotion();
    return (
        <motion.div
            className={className}
            initial={reduceMotion ? false : { opacity: 0, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay }}
        >
            {children}
        </motion.div>
    );
};

export default Reveal;
