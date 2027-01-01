import { Terminal } from "./terminal";
import { Reveal } from "@/components/reveal";

const obsessions = [
    { name: "Web development", status: "a lot", description: "Building interfaces that feel alive, mostly in React and Next.js." },
    { name: "Game development", status: "a lot", description: "Small games and prototypes, usually rebuilt at least once." },
    { name: "UI and motion", status: "a lot", description: "Hover states, easing curves, and details most people never notice." },
    { name: "Rewriting my code", status: "always", description: "Rewriting things I finished last week because I know I can do better." },
];

export function About() {
    return (
        <section id="about" className="w-full border-b-3 border-b-[#141414] text-[#141414]">
            <Reveal>
                <div className="grid lg:grid-cols-[1.7fr_1fr]">
                    <div className="flex min-w-0 flex-col">
                        {/* intro */}
                        <div className="flex flex-1 flex-col justify-center px-4 py-8 md:px-10 md:py-12">
                            <p className="font-JetBrainsMono text-[14px] md:text-xl text-[#141414]/70">Hello, I'm Fahim.</p>
                            <h2 className="mt-3 font-PixelifySans font-bold text-[#F3933B] text-[1.63rem] sm:text-[1.75rem] leading-tight md:text-[3.3rem] ">
                                I enjoy building software, experimenting with ideas, and turning random thoughts into actual projects.
                            </h2>
                            <p className="mt-4 font-JetBrainsMono text-[14px] md:text-xl text-[#141414]/80">
                                Always learning, constantly tinkering, and probably already thinking about the next thing to build.
                            </p>
                        </div>

                        {/* obsessions */}
                        <h3 className="border-t border-[#141414] px-4 py-3 text-[14px] md:text-[16px] font-bold md:px-10 font-Sans-DM text-lg uppercase text-[#141414]/50">
                            working on
                        </h3>
                        <ul className="grid sm:grid-cols-2">
                            {obsessions.map((o) => (
                                <li key={o.name} className="border-t border-[#141414] px-4 py-5 md:px-10 sm:even:border-l">
                                    <div className="flex items-center justify-between gap-3">
                                        <h4 className="font-PixelifySans text-xl md:text-2xl font-bold">{o.name}</h4>
                                        
                                    </div>
                                    <p className="mt-2 font-mono text-sm md:text-base text-[#141414]/60">{o.description}</p>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* terminal */}
                    <div className="flex items-center justify-center border-t border-[#141414] p-4 md:p-8 lg:border-t-0 lg:border-l">
                        <div className="w-full">
                            <Terminal />
                        </div>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}