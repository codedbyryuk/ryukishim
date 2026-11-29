"use client"
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: "some" as const, margin: "0px 0px -80px 0px" };

const ENTRY_DELAY = 0.5;

type BaseProps = {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    y?: number;
};

export function Reveal({ children, className, delay = 0, y = 24 }: BaseProps) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE, delay }}
        >
            {children}
        </motion.div>
    );
}

export function RevealGroup({
    children,
    className,
    stagger = 0.08,
}: {
    children: React.ReactNode;
    className?: string;
    stagger?: number;
}) {
    return (
        <motion.div
            className={className}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
        >
            {children}
        </motion.div>
    );
}

export function RevealItem({ children, className, y = 20 }: Omit<BaseProps, "delay">) {
    return (
        <motion.div
            className={className}
            variants={{
                hidden: { opacity: 0, y },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
            }}
        >
            {children}
        </motion.div>
    );
}

export function Enter({ children, className, delay = 0, y = 20 }: BaseProps) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: delay + ENTRY_DELAY }}
        >
            {children}
        </motion.div>
    );
}

export function RiseIn({ children, className, delay = 0 }: Omit<BaseProps, "y">) {
    return (
        <div className="overflow-hidden py-[0.04em]">
            <motion.div
                className={className}
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                    y: { duration: 0.9, ease: EASE, delay: delay + ENTRY_DELAY },
                    opacity: { duration: 0.4, delay: delay + ENTRY_DELAY },
                }}
            >
                {children}
            </motion.div>
        </div>
    );
}