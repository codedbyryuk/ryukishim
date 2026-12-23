"use client"
import { Reveal } from "@/components/reveal";
import { useMemo, useState } from "react";

type Level = "daily" | "comfortable" | "learning";

const stack: { group: string; items: { name: string; level: Level }[] }[] = [
    {
        group: "languages",
        items: [
            { name: "TypeScript", level: "daily" },
            { name: "JavaScript", level: "daily" },
            { name: "Python", level: "comfortable" },
            { name: "C/C++", level: "comfortable" },
            { name: "GO", level: "learning" },
        ],
    },
    {
        group: "frontend",
        items: [
            { name: "React", level: "daily" },
            { name: "Next.js", level: "daily" },
            { name: "Tailwind CSS", level: "daily" },
            { name: "Framer Motion", level: "comfortable" },
        ],
    },
    {
        group: "backend",
        items: [
            { name: "Node.js", level: "comfortable" },
            { name: "websocket", level: "comfortable" },
            { name: "REST APIs", level: "learning" },
        ],
    },
    {
        group: "tools",
        items: [
            { name: "Git", level: "daily" },
            { name: "VS Code", level: "daily" },
            { name: "Linux", level: "comfortable" },
            { name: "Docker", level: "learning" },
        ],
    },
];

const filters: ("all" | Level)[] = ["all", "daily", "comfortable", "learning"];

const LEVEL_COUNT: Record<Level, number> = { learning: 1, comfortable: 2, daily: 3 };

const offers = [
    {
        title: "Web apps",
        description: "Fast, polished interfaces with auth, databases and realtime where it's needed.",
        stack: ["Next.js", "React", "Tailwind", "Firebase"],
        example: "Grydle, FireSideTalks",
    },
    {
        title: "Games & realtime",
        description: "Multiplayer and browser games, from the first prototype to something people can actually play.",
        stack: ["React", "websocket", "Firebase"],
        example: "Pokemon Bid Wars",
    },
    {
        title: "CLI tools & automation",
        description: "Small tools that remove boring, repetitive work from your day.",
        stack: ["Python", "Go"],
        example: "StashKit, CLI-Craft",
    },
    {
        title: "Desktop apps",
        description: "Lightweight native apps with a simple interface.",
        stack: ["Go", "Fyne"],
        example: "Vaultic",
    },
];

// Edit this line to whatever is true for you right now.
const AVAILABILITY = "open to freelance work and internships";

const box = "border-[#25234F] flex-1 border-1 p-4 md:p-5";
const heading = "text-[1.1rem] md:text-[1.4rem] font-Sans-DM text-[#25234F]/50 uppercase mb-4";
const btn =
    "border border-[#25234F] px-3 py-1 font-mono text-[18px] text-[#25234F] cursor-pointer select-none transition-colors duration-150 hover:bg-[#25234F] hover:text-[#DDF5F2]";

function Level({ level }: { level: Level }) {
    return (
        <span className="flex gap-0.5" aria-hidden>
            {[0, 1, 2].map((i) => (
                <span
                    key={i}
                    className={`size-1.5 border border-current ${i < LEVEL_COUNT[level] ? "bg-current" : "bg-transparent"}`}
                />
            ))}
        </span>
    );
}

export function Stack() {
    const [filter, setFilter] = useState<"all" | Level>("all");
    const [open, setOpen] = useState<number | null>(0);

    const groups = useMemo(
        () =>
            stack
                .map((g) => ({ ...g, items: g.items.filter((i) => filter === "all" || i.level === filter) }))
                .filter((g) => g.items.length > 0),
        [filter]
    );

    return (
        <section id="stack" className="w-full py-6 px-4 md:px-10 flex flex-col gap-8 border-b-3 border-b-[#25234F]">
            <div>
                <Reveal>
                    <h2 className="text-[2.2rem] md:text-[3rem] font-PixelifySans font-bold text-[#25234F]">Stack</h2>
                </Reveal>
                <h3 className="text-[1.2rem] md:text-[1.6rem] font-Sans-DM text-[#25234F]/80">
                    What I build with, and what I can build for you.
                </h3>
            </div>
            <Reveal delay={0.3}>
                <div className="flex flex-col lg:flex-row">
                    <div className={box}>
                        <h3 className={heading}>toolbox</h3>

                        <div className="mb-2 flex flex-wrap gap-2">
                            {filters.map((f) => (
                                <button
                                    key={f}
                                    type="button"
                                    onClick={() => setFilter(f)}
                                    className={`${btn} ${f === filter ? "bg-[#25234F] !text-[#DDF5F2]" : ""}`}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>
                        <p className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[16px] text-[#25234F]/60">
                            <span className="flex items-center gap-2"><Level level="daily" /> daily</span>
                            <span className="flex items-center gap-2"><Level level="comfortable" /> comfortable</span>
                            <span className="flex items-center gap-2"><Level level="learning" /> learning</span>
                        </p>

                        <div className="flex flex-col gap-5 font-mono text-base">
                            {groups.map((g) => (
                                <div key={g.group} className="border-t border-[#25234F] pt-3">
                                    <p className="mb-2 text-[18px] text-[#25234F]/60">{g.group}</p>
                                    <ul className="flex flex-wrap gap-2">
                                        {g.items.map((item) => (
                                            <li
                                                key={item.name}
                                                title={item.level}
                                                aria-label={`${item.name}, ${item.level}`}
                                                className="flex items-center gap-2 border border-[#25234F] px-2.5 py-1.5 text-[18px] text-[#25234F] cursor-default transition-colors duration-150 hover:bg-[#25234F] hover:text-[#DDF5F2]"
                                            >
                                                <span>{item.name}</span>
                                                <Level level={item.level} />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={`${box} flex flex-col`}>
                        <h3 className={heading}>what I can build for you</h3>

                        <ul className="border-b border-[#25234F] font-mono text-[#25234F]">
                            {offers.map((o, i) => {
                                const isOpen = open === i;
                                return (
                                    <li key={o.title} className="border-t border-[#25234F]">
                                        <button
                                            type="button"
                                            aria-expanded={isOpen}
                                            onClick={() => setOpen(isOpen ? null : i)}
                                            className={`flex w-full items-center justify-between gap-4 px-1 py-3 text-left cursor-pointer outline-none transition-[padding,background-color,color] duration-150 hover:bg-[#25234F] hover:text-[#DDF5F2] hover:px-3 focus-visible:bg-[#25234F] focus-visible:text-[#DDF5F2] focus-visible:px-3 ${isOpen ? "bg-[#25234F] text-[#DDF5F2] px-3" : ""}`}
                                        >
                                            <span className="text-base md:text-lg font-bold">{o.title}</span>
                                            <span aria-hidden className="shrink-0">{isOpen ? "−" : "+"}</span>
                                        </button>

                                        {isOpen && (
                                            <div className="flex flex-col gap-3 px-1 pb-4 pt-3">
                                                <p className="text-[18px] text-[#25234F]/80">{o.description}</p>
                                                <div className="flex flex-wrap gap-1.5">
                                                    {o.stack.map((s) => (
                                                        <span
                                                            key={s}
                                                            className="border border-[#25234F] px-1.5 py-0.5 text-[0.7rem] leading-none"
                                                        >
                                                            {s}
                                                        </span>
                                                    ))}
                                                </div>
                                                <p className="text-[16px] text-[#25234F]/60">built before: {o.example}</p>
                                            </div>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>

                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5 font-mono text-[18px] text-[#25234F]">
                            <span className="flex items-center gap-2">
                                <span aria-hidden className="size-2 bg-[#25234F]" />
                                {AVAILABILITY}
                            </span>
                            <a
                                href="#contact"
                                className="underline underline-offset-4 hover:no-underline"
                            >
                                say hi ↓
                            </a>
                        </div>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}