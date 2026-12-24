"use client"
import { Reveal } from "@/components/reveal";
import { useState } from "react";

// Edit these so they match how you actually work.
const steps = [
    {
        title: "Talk",
        description: "You tell me the idea, who it's for and when you need it. A rough note is enough.",
        youGet: "my questions and a yes or no on fit",
    },
    {
        title: "Plan",
        description: "I break it into pages and features, and we agree on what goes in the first version.",
        youGet: "scope, timeline and price",
    },
    {
        title: "Build",
        description: "I build in small pieces and you try them as they're ready, so changes happen early.",
        youGet: "a preview link",
    },
    {
        title: "Launch",
        description: "We test it together, fix what breaks and put it live.",
        youGet: "the live site and the code",
    },
];

export function HowIWork() {
    const [active, setActive] = useState(0);
    const step = steps[active];
    const last = steps.length - 1;

    return (
        <section id="how-i-work" className="w-full py-10 md:py-14 px-4 md:px-10 flex flex-col gap-10 border-b-3 border-b-[#141414] text-[#F3933B]">
            <div>
                <Reveal>
                    <h2 className="text-[2.2rem] md:text-[3rem] font-PixelifySans font-bold">How I work</h2>
                </Reveal>
                <p className="text-[1.2rem] md:text-[1.6rem] font-Sans-DM text-[#141414]/80">
                    From first message to launch. Pick a level.
                </p>
            </div>

            <Reveal delay={0.2}>
                <div className="relative">
                    {/* track runs between the centres of the first and last nodes */}
                    <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-5 border-t-2 border-dashed border-[#141414]/40">
                        <div
                            className="absolute -top-0.5 left-0 h-0.5 bg-[#F3933B] transition-[width] duration-500 motion-reduce:transition-none"
                            style={{ width: `${(active / last) * 100}%` }}
                        />
                    </div>

                    <ol className="relative grid grid-cols-4">
                        {steps.map((s, i) => (
                            <li key={s.title} className="flex justify-center">
                                <button
                                    type="button"
                                    onClick={() => setActive(i)}
                                    aria-current={i === active ? "step" : undefined}
                                    className="group flex flex-col items-center gap-3 cursor-pointer"
                                >
                                    <span
                                        className={`flex size-10 items-center justify-center border-2 border-[#141414] font-PixelifySans text-lg font-bold transition-all duration-200 group-hover:-translate-y-1 ${i <= active ? "bg-[#F3933B] text-[#FCF6E8]" : "bg-[#FCF6E8]"} ${i === active ? "shadow-[4px_4px_0_#141414]" : ""}`}
                                    >
                                        {i + 1}
                                    </span>
                                    <span className={`font-PixelifySans text-base md:text-xl ${i === active ? "font-bold" : "text-[#F3933B]/60"}`}>
                                        {s.title}
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ol>
                </div>

                <div aria-live="polite" className="mt-8 border-2 border-[#141414] shadow-[7px_7px_0_#141414] grid md:grid-cols-[1fr_18rem]">
                    <div className="flex flex-col gap-4 p-5 md:p-8 md:min-h-48">
                        <h3 className="font-PixelifySans text-4xl md:text-5xl font-bold">{step.title}</h3>
                        <p className="max-w-[50ch] font-Sans-DM text-lg text-[#141414] md:text-xl">{step.description}</p>
                    </div>
                    <div className="flex flex-col justify-between gap-6 bg-[#F3933B] p-5 md:p-8 font-mono text-[#FCF6E8]">
                        <div>
                            <p className="text-xs opacity-60">you get</p>
                            <p className="mt-2 text-base">{step.youGet}</p>
                        </div>
                        {active < last ? (
                            <button type="button" onClick={() => setActive(active + 1)} className="self-start cursor-pointer underline underline-offset-4 hover:no-underline">
                                next level
                            </button>
                        ) : (
                            <a href="#contact" className="self-start underline underline-offset-4 hover:no-underline">
                                start a project
                            </a>
                        )}
                    </div>
                </div>
            </Reveal>
        </section>
    );
}