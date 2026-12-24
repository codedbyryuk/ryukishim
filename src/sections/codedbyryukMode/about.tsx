import { Badge } from "@/components/ui/badge"
import { Terminal } from "./terminal";
import { Enter, Reveal } from "@/components/reveal";

const level = ["default", "outline", "secondary", "destructive"] as const;




const obsessions = [
    { obsession: "Web development", badge: "A lot", level: level[0], description: "Building interfaces that feel alive, mostly in React and Next.js." },
    { obsession: "Game development", badge: "A lot", level: level[0], description: "Small games and prototypes, usually rebuilt at least once." },
    { obsession: "UI and motion", badge: "A lot", level: level[0], description: "Hover states, easing curves, and details most people never notice." },
    { obsession: "Rewriting my code", badge: "Always", level: level[2], description: "Rewriting things I finished last week because I know I can do better." },
]

export function About() {
    return (
        <div className="w-full py-6 px-4 md:px-10 flex gap-6 md:gap-16 flex-col border-b-3 border-b-[#141414] h-full">
            <Reveal>
                <div className="flex flex-col gap-6">
                    <h3 className=" text-[1.5rem] md:text-[2.1rem] font-JetBrainsMono text-[#141414]/90">Hello, I'm Fahim.</h3>
                    <h2 className="text-[1.75rem] leading-tight md:text-[3.3rem]  font-PixelifySans font-bold text-[#F3933B]">I enjoy building software, experimenting with ideas, and turning random thoughts into actual projects.</h2>
                    <h3 className="text-[1.5rem] md:text-[2.1rem] font-JetBrainsMono text-[#141414]/90">Always learning, constantly tinkering, and probably already thinking about the next thing to build.</h3>
                </div>
            </Reveal>
            <Reveal delay={0.3}>
             <div className="flex flex-col lg:flex-row">
                <div className="border-[#141414] flex-1 border-1 p-5 → border-1 p-4 md:p-5">
                    <h3 className="text-[1.4rem] font-Sans-DM text-[#141414]/50 uppercase mb-4">current obsessions</h3>
                    <ul className="font-mono text-base md:text-lg">
                        {obsessions.map((row) => (
                            <li
                                key={row.obsession}
                                className="flex justify-between items-start gap-3 md:gap-6 border-t border-[#141414] py-4 last:border-b"
                            >
                                <div className="flex flex-col gap-2">
                                    <span className="text-[#141414] text-[1.2rem] md:text-[1.48rem] tracking-[1.8] font-PixelifySans font-bold">{row.obsession}</span>
                                    <span className="text-[#141414]/60">{row.description}</span>
                                </div>
                               
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="border-[#141414] flex-1 border-1 p-5 → border-1 p-4 md:p-5">
                    <Terminal />
                </div>

            </div>
            </Reveal>
        </div>
    )
}