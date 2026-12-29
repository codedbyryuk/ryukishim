"use client"
import { useEffect, useRef, useState } from "react";
import {
    motion,
    useMotionValue,
    useMotionTemplate,
    useSpring,
    useTransform,
    useReducedMotion,
} from "framer-motion";
import { RiseIn, Enter } from "@/components/reveal";
import { SquareArrowUpRightExit } from "lucide-react";
import { FaDev, FaInstagram, FaReddit, FaRedditAlien, FaTwitter } from "react-icons/fa";
import { FaX, FaXTwitter } from "react-icons/fa6";


const works = [
    { title: 'Golden hour', year: '2026', image: '/projects/clicraft.png' },
    { title: 'Canola field', year: '2026', image: '/projects/pokemonbidwars.png' },
    { title: 'The pier', year: '2025', image: '/photos/art3.jfif' },
    { title: 'Pink drift', year: '2025', image: '/photos/art4.jfif' },
    { title: 'd drift', year: '2025', image: '/photos/art5.jfif' },
];


const currently = [
    { label: 'building', value: 'Linetty' },
    { label: 'Trying', value: 'Tauri' },
    { label: 'learning', value: 'Rust' },
];

const shots = [
    { title: "Grydle", image: "/projects/grydle.png" },
    { title: "PaperConfigs", image: "/projects/paperconfigs_mockup.png" },
    { title: "FireSideTalks", image: "/projects/firesidetalk.png" },
    { title: "Pokemon Bid Wars", image: "/projects/pokemonbidwars.png" },
    { title: "StashKit", image: "/projects/stashkit_mockup.png" },
    { title: "CLI-Craft", image: "/projects/clicraft_mockup.png" },
];

const spots = [
    "left-0 top-0 -rotate-3",
    "right-0 top-[13.8%] rotate-2",
    "left-[3%] top-[27.6%] rotate-1",
    "right-[2%] top-[41.4%] -rotate-2",
    "left-0 top-[55.2%] -rotate-1",
    "right-0 top-[69%] rotate-3",
];

const tools = ['Python', 'Javascipt', 'Typescipt', 'Java', 'Next.Js', 'React Native', 'GO', 'C/C++'];

const REVEAL_RADIUS = 180;

function Sticker({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return (
        <motion.div
            drag
            dragSnapToOrigin
            dragElastic={0.25}
            dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
            whileHover={{ rotate: -5 }}
            whileDrag={{ scale: 1.12, rotate: 6 }}
            className={`absolute z-20 touch-none cursor-grab active:cursor-grabbing text-[#141414] ${className}`}
        >
            {children}
        </motion.div>
    );
}

const svgProps = {
    fill: "none",
    stroke: "#141414",
    strokeWidth: 3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "pointer-events-none w-full h-full ",
};

function Star() {
    return (
        <svg viewBox="0 0 80 80" {...svgProps}>
            <path d="M40 6 L48 31 L75 33 L54 49 L62 75 L40 60 L18 75 L26 50 L5 34 L32 32 Z" />
        </svg>
    );
}

function Scribble() {
    return (
        <svg viewBox="0 0 100 100" {...svgProps}>
            <path
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M50 5C25.1 5 5 25.1 5 50c0 19.9 12.9 36.8 30.8 42.8 2.3.4 3.1-1 3.1-2.2v-8.4c-12.5 2.7-15.1-5.3-15.1-5.3-2.1-5.2-5-6.6-5-6.6-4.1-2.8.3-2.7.3-2.7 4.6.3 7 4.7 7 4.7 4.1 7 10.8 5 13.4 3.8.4-2.9 1.6-5 2.9-6.2-10-1.1-20.5-5-20.5-22.2 0-4.9 1.8-8.9 4.7-12.1-.5-1.1-2-5.7.4-11.9 0 0 3.8-1.2 12.4 4.6a43 43 0 0 1 22.6 0c8.6-5.8 12.4-4.6 12.4-4.6 2.4 6.2.9 10.8.4 11.9 2.9 3.2 4.7 7.2 4.7 12.1 0 17.3-10.5 21.1-20.6 22.2 1.6 1.4 3.1 4.1 3.1 8.3v12.3c0 1.2.8 2.6 3.1 2.2C82.1 86.8 95 69.9 95 50 95 25.1 74.9 5 50 5Z"
            />
        </svg>
    );
}

function Pin() {
    return (
        <svg viewBox="0 0 100 100" {...svgProps}>
            <path
                d="M50 8
                   C65 8 76 19 76 34
                   C76 43 71 50 64 55
                   L64 68
                   L36 68
                   L36 55
                   C29 50 24 43 24 34
                   C24 19 35 8 50 8 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeLinecap="round"
            />
            <path
                d="M50 68 L50 96"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
            />
        </svg>
    );
}


function CurrentlyBlock() {
    return (
        <div className="p-6 md:p-8 flex flex-col">
            <p className="font-mono text-sm sm:text-[16px] text-[#141414]/50 mb-6">currently</p>
            <ul className="font-mono text-base md:text-lg">
                {currently.map((row) => (
                    <li
                        key={row.label}
                        className="flex justify-between gap-6 border-t border-[#141414]/30 py-4 last:border-b"
                    >
                        <span className="text-[#141414]/70">{row.label}</span>
                        <span className="text-right text-[#141414]">{row.value}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
function CodeBlock() {
    return (
        <div className="p-6 md:p-8 flex items-center justify-center">
            <div className="relative aspect-[4/5] w-full max-w-[400px]">
                {shots.map((s, i) => (
                    <a
                        key={s.title}
                        href="#projects"
                        aria-label={`${s.title}, see projects`}
                        className={`group absolute w-[64%] border-2 border-[#141414] bg-[#F3933B] p-1.5 shadow-[5px_5px_0_#141414] transition duration-200 hover:z-10 hover:rotate-0 hover:scale-110 focus-visible:z-10 focus-visible:rotate-0 focus-visible:scale-110 motion-reduce:transition-none ${spots[i]}`}
                    >
                        <img
                            src={s.image}
                            alt=""
                            draggable={false}
                            className="block aspect-[16/10] w-full object-cover object-top bg-white"
                        />
                        <span className="absolute bottom-3 left-3 bg-[#141414] px-2 py-0.5 font-mono text-[16px] text-[#DDF5F2] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                            {s.title}
                        </span>
                    </a>
                ))}
            </div>
        </div>
    );
}

function ToolsBlock() {
    return (
        <div className="px-4 py-6 md:p-8 flex flex-col">
            <p className="font-mono text-sm md:text-[16px] text-[#141414]/50 mb-3 md:mb-6">Open-Source Corner</p>
            <div className="flex flex-col h-full">
                <div className="border-t border-[#141414]/30">
                    <a href="https://github.com/codeitthru" target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-1.5 md:gap-3 py-4 border-b border-[#141414]/30 active:bg-[#F3933B]/10">
                        <span className="text-[#141414] flex items-center justify-between gap-3 text-lg md:text-[1.4rem] font-mono font-bold group-hover:text-[#F3933B]">CodeItThru <SquareArrowUpRightExit size={16} className="shrink-0" /></span>
                        <span className="text-sm md:text-base text-[#141414]/70">An open-source collective. Built around learning and creating together.</span>
                    </a>
                    <a href="https://github.com/codedbyryuk" target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-1.5 md:gap-3 py-4 border-b border-[#141414]/30 active:bg-[#F3933B]/10">
                        <span className="text-[#141414] flex items-center justify-between gap-3 text-lg md:text-[1.4rem] font-mono font-bold group-hover:text-[#F3933B]">GitHub Profile <SquareArrowUpRightExit size={16} className="shrink-0" /></span>
                        <span className="text-sm md:text-base text-[#141414]/70">Where I develop, document, and share my work.</span>
                    </a>
                </div>

                <div className="mt-6 md:mt-auto md:pt-6">
                    <p className="mb-3 text-[#141414] text-lg md:text-[1.4rem] font-mono font-bold">Elsewhere</p>
                    <div className="grid grid-cols-4 border border-[#141414]/30 divide-x divide-[#141414]/30">
                        <a href="https://instagram.com/codedbyryuk" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex justify-center py-4 text-[#141414] hover:text-[#F3933B]">
                            <FaInstagram className="size-6 md:size-8" />
                        </a>
                        <a href="https://reddit.com/u/RyukUsesArchBtw" target="_blank" rel="noopener noreferrer" aria-label="Reddit" className="flex justify-center py-4 text-[#141414] hover:text-[#F3933B]">
                            <FaRedditAlien className="size-6 md:size-8" />
                        </a>
                        <a href="https://x.com/codedbyryuk" target="_blank" rel="noopener noreferrer" aria-label="X" className="flex justify-center py-4 text-[#141414] hover:text-[#F3933B]">
                            <FaXTwitter className="size-6 md:size-8" />
                        </a>
                        <a href="https://dev.to/codedbyryuk" target="_blank" rel="noopener noreferrer" aria-label="DEV" className="flex justify-center py-4 text-[#141414] hover:text-[#F3933B]">
                            <FaDev className="size-6 md:size-8" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}



export function LandingHero() {
    const ref = useRef<HTMLSpanElement>(null);


    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);


    const x = useSpring(rawX, { stiffness: 220, damping: 28, mass: 0.6 });
    const y = useSpring(rawY, { stiffness: 220, damping: 28, mass: 0.6 });


    const rawSize = useMotionValue(0);
    const size = useSpring(rawSize, { stiffness: 180, damping: 26 });
    const r = useTransform(size, (s) => Math.max(s, 0.01));


    const revealMask = useMotionTemplate`radial-gradient(circle ${r}px at ${x}px ${y}px, black 100%, transparent 100%)`;

    const baseMask = useMotionTemplate`radial-gradient(circle ${r}px at ${x}px ${y}px, transparent 94%, #F3933B 100%)`;

    const move = (e: React.PointerEvent<HTMLSpanElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        rawX.set(e.clientX - rect.left);
        rawY.set(e.clientY - rect.top);
    };

    const enter = (e: React.PointerEvent<HTMLSpanElement>) => {

        const rect = e.currentTarget.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        rawX.set(px); rawY.set(py);
        x.jump(px); y.jump(py);
        rawSize.set(REVEAL_RADIUS);
    };

    return (
        <main className="w-full border-b-3 border-b-[#141414] h-full overflow-x-clip">
            <div className="flex flex-col w-full items-center">
                <div className="flex flex-col items-center justify-center pt-4 pb-14 md:pb-16">
                    <RiseIn>
                        <h1
                            aria-label="CODEDBYRYUK"
                            className="font-Player2 text-[clamp(3.2rem,7.5vw,4rem)] tracking-[2px] md:text-[clamp(4rem,10vw,15rem)] md:tracking-[18px] text-center text-[#F3933B] leading-none"
                        >
                            <motion.span
                                ref={ref}
                                className="relative inline-block cursor-pointer select-none"
                                onPointerEnter={enter}
                                onPointerMove={move}
                                onPointerLeave={() => rawSize.set(0)}
                            >

                                <motion.span
                                    aria-hidden
                                    className="block whitespace-nowrap"
                                    style={{ maskImage: baseMask, WebkitMaskImage: baseMask }}
                                >
                                    CODEDBYRYUK
                                </motion.span>


                                <motion.span
                                    aria-hidden
                                    className="absolute inset-0 flex items-center justify-center whitespace-nowrap pointer-events-none"
                                    style={{ maskImage: revealMask, WebkitMaskImage: revealMask, color: "#FCF6E8", backgroundColor: "#F3933B" }}
                                >
                                    FAHIM
                                </motion.span>
                            </motion.span>
                        </h1>
                    </RiseIn>
                    <Enter delay={0.4}>
                        <p className="text-[#141414] font-mono text-xs md:text-[1.4rem] text-center px-4">- Things I build, break, and fix -</p>
                    </Enter>
                </div>

                <Enter delay={0.5} y={40} className="w-full">
                    <section className="relative w-full border-t-2 border-[#141414]">
                        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.25fr_1fr] [&>*]:border-[#141414] [&>*]:border-b-2 md:[&>*]:border-b-0 md:[&>*]:border-r-2 [&>*:last-child]:border-b-0 md:[&>*:last-child]:border-r-0">
                            <CurrentlyBlock />
                            <CodeBlock />
                            <ToolsBlock />
                        </div>


                        <Sticker className="w-12 h-12 md:w-[72px] md:h-[72px] -top-6 md:-top-9 left-[6%] -rotate-12">
                            <Star />
                        </Sticker>
                        <Sticker className="w-16 h-12 md:w-24 md:h-[72px] -top-6 md:-top-9 right-[8%] rotate-6">
                            <Scribble />
                        </Sticker>
                        <Sticker className="hidden md:block w-24 h-16 -top-8 left-[46%] -rotate-3">
                            <Pin />
                        </Sticker>
                    </section>
                </Enter>
            </div>
        </main>
    )
}