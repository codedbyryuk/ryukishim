"use client"
import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";

type Mode = "personal" | "developer";

const THEMES = {
    developer: {
        bg: "#F3933B",
        fg: "#FCF6E8",
        title: "CODEDBYRYUK",
        style:"tracking-[2px] md:text-[clamp(4rem,15vw,15rem)] md:tracking-[18px]",
        font: "font-Player2 tracking-[2px] md:text-[clamp(4rem,15vw,15rem)] md:tracking-[18px]",
        label: "booting",
        lines: [
            "$ switch --mode developer",
            "loading components ........ ok",
            "compiling the other half .. ok",
            "mounting codedbyryuk ...... ok",
        ],
    },
    personal: {
        bg: "#e9ecef",
        fg: "#000000",
        title: "RYUKISHIM",
        font: "font-Futura-EB",
        label: "turning the page",
        lines: [
            "sketching the page ........ done",
            "tuning the guitar ......... done",
            "opening the notebook ...... done",
            "welcome back",
        ],
    },
};

const COVERED_AT = 1850;
const OUT_AT = 1950;
const DONE_AT = 2600;

export function ModeTransition({
    to,
    onCovered,
    onDone,
    reduced = false,
}: {
    to: Mode;
    onCovered: () => void;
    onDone: () => void;
    reduced?: boolean;
}) {
    const t = THEMES[to];
    const [phase, setPhase] = useState<"in" | "out">("in");
    const count = useMotionValue(0);
    const label = useTransform(count, (v) => `${Math.round(v)}%`);
    const progress = useTransform(count, (v) => v / 100);
    const callbacks = useRef({ onCovered, onDone });
    callbacks.current = { onCovered, onDone };

    useEffect(() => {
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const controls = animate(count, 100, { duration: 1.15, delay: 0.5, ease: [0.65, 0, 0.35, 1] });
        const t1 = setTimeout(() => callbacks.current.onCovered(), COVERED_AT);
        const t2 = setTimeout(() => setPhase("out"), OUT_AT);
        const t3 = setTimeout(() => callbacks.current.onDone(), DONE_AT);

        return () => {
            controls.stop();
            clearTimeout(t1);
            clearTimeout(t2);
            clearTimeout(t3);
            document.body.style.overflow = prevOverflow;
        };
    }, [count]);

    return (
        <motion.div
            role="status"
            aria-live="polite"
            className="fixed inset-0 z-[100] flex flex-col justify-between p-6 md:p-10 font-mono text-sm md:text-base"
            style={{ backgroundColor: t.bg, color: t.fg }}
            initial={reduced ? { opacity: 0 } : { clipPath: "inset(100% 0% 0% 0%)" }}
            animate={
                reduced
                    ? { opacity: phase === "in" ? 1 : 0 }
                    : { clipPath: phase === "in" ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" }
            }
            transition={{ duration: reduced ? 0.35 : phase === "in" ? 0.5 : 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
            <div className="flex flex-col gap-1">
                {t.lines.map((line, i) => (
                    <motion.p
                        key={line}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.55 + i * 0.2, duration: 0.3 }}
                    >
                        {line}
                    </motion.p>
                ))}
                <span className="sr-only">Switching to {t.title}</span>
            </div>

            <div className="overflow-hidden py-[0.04em]">
                <motion.h2
                    className={`${t.font} text-[clamp(3rem,13vw,13rem)] leading-none text-center`}
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                        y: { delay: 0.7, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                        opacity: { delay: 0.7, duration: 0.4 },
                    }}
                >
                    {t.title}
                </motion.h2>
            </div>

            <div>
                <div className="mb-3 flex items-end justify-between">
                    <span className="opacity-60">{t.label}</span>
                    <motion.span className="text-4xl md:text-6xl font-bold leading-none tabular-nums">{label}</motion.span>
                </div>
                <div className="h-2 w-full border border-current">
                    <motion.div className="h-full origin-left bg-current" style={{ scaleX: progress }} />
                </div>
            </div>
        </motion.div>
    );
}