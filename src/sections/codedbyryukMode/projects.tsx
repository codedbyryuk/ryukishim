"use client"
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";

type Project = {
    title: string;
    year: string;
    type: string;
    stack: string[];
    description: string;
    role?: string;
    src?: string;
    live?: string;
    repo?: string;
};

const projects: Project[] = [
    {
        title: "PaperConfigs",
        year: "2026",
        type: "Web",
        stack: ["NextJs", "supabse","upstash"],
        description: "A showcase of Paper Launcher setups and JSON configs shared by r/PaperLauncher.",
        role: "solo",
        src: "/projects/paperconfigs.png",
        live: "https://paperconfigs.vercel.app",
        repo: "https://github.com/codedbyryuk/paperconfigs",
    },
    {
        title: "CLI-Craft Launcher",
        year: "2026",
        type: "game",
        stack: ["Python", "minecraft_lib"],
        description: "CLI based minecraft launcher.",
        role: "solo",
        src: "/projects/clicraft.png",
        live: "https://clicraft.pages.dev",
        repo: "https://github.com/codedbyryuk/CLI-Craft",
    },
    {
        title: "Pokemon Bid Wars",
        year: "2025",
        type: "game",
        stack: ["react", "firebase", "websocket"],
        description: "A pokemon game where two player bids on a random pokemon, and then they fight with the team on pokemon showdown.",
        role: "solo",
        src: "/projects/pokemonbidwars.png",
        live: "https://pokemonbidwars.pages.dev",

    },
    {
        title: "FireSideTalks",
        year: "2025",
        role: "solo",
        src: "/projects/firesidetalk.png",
        type: "web",
        stack: ["firebase", "cloudflare", "Node.js", "SQL"],
        description: "A chatting website where anyone can talk with anyone.",
        live: "https://firesidetalk.pages.dev"
    },
    {
        title: "StashKit",
        year: "2026",
        type: "tool",
        stack: ["Python", "CLI"],
        description: "Stash is a Python CLI tool designed to eliminate boring and repetitive tasks. From organizing directories and finding duplicate files to automating project setups and managing your projects, Stash helps streamline your development workflow.",
        role: "solo",
        src: "/projects/stashkit.png",
        live: "https://pypi.org/project/stashkit/",
        repo: "https://github.com/codedbyryuk/stash",
    },
    {
        title: "Vaultic",
        year: "2026",
        type: "software",
        stack: ["Go", "Fyne"],
        description: "Stash is a Python CLI tool designed to eliminate boring and repetitive tasks. From organizing directories and finding duplicate files to automating project setups and managing your projects, Stash helps streamline your development workflow.",
        role: "solo",
        src: "/projects/vaultic.png",
        repo: "https://github.com/codedbyryuk/vaultic",
    },
    {
        title: "Grydle",
        year: "In Development",
        src: "/projects/grydle.png",
        type: "web",
        stack: ["Next.js", "firebase", "typescript"],
        description: "Grydle is a personal page builder that lets anyone turn their identity, interests, and work into a beautiful, customizable bento-grid profile.",
        live: "https://grydle.pages.dev",
    },
];

const btn =
    "border border-[#25234F] px-3 py-1 font-mono text-[18px] text-[#25234F] cursor-pointer select-none transition-colors duration-150 hover:bg-[#25234F] hover:text-[#DDF5F2]";

const numbered = projects.map((p, i) => ({
    ...p,
    no: String(projects.length - i).padStart(3, "0"),
}));

type Entry = (typeof numbered)[number];

const types = ["all", ...Array.from(new Set(projects.map((p) => p.type)))];

function Shot({ project, large = false }: { project: Entry; large?: boolean }) {
    const [failed, setFailed] = useState(false);

    if (!project.src || failed) {
        return (
            <div className="flex aspect-[16/10] w-full flex-col justify-between bg-[#25234F] p-4 font-mono text-[#DDF5F2]">
                <span className="text-[16px] opacity-60">[ no preview ]</span>
                <div>
                    <p className={`${large ? "text-2xl" : "text-lg"} font-bold leading-tight`}>{project.title}</p>
                    <p className="mt-1 text-[16px] opacity-70">{project.stack.join(" · ")}</p>
                </div>
            </div>
        );
    }

    return (
        <img
            src={project.src}
            alt={`${project.title} screenshot`}
            loading={large ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            onError={() => setFailed(true)}
            className={
                large
                    ? "block w-full h-auto max-h-[62dvh] md:max-h-[80dvh] object-contain bg-white select-none"
                    : "block aspect-[16/10] w-full object-cover object-top bg-white"
            }
        />
    );
}

function Tag({ children }: { children: React.ReactNode }) {
    return <span className="border border-current px-1.5 py-0.5 font-mono text-[0.99rem] leading-none">{children}</span>;
}

export function Projects() {
    const [filter, setFilter] = useState("all");
    const [selected, setSelected] = useState(0);
    const [open, setOpen] = useState<number | null>(null);

    const filtered = useMemo(
        () => (filter === "all" ? numbered : numbered.filter((p) => p.type === filter)),
        [filter]
    );

    const close = useCallback(() => setOpen(null), []);

    const step = useCallback(
        (dir: number) =>
            setOpen((i) => (i === null ? null : (i + dir + filtered.length) % filtered.length)),
        [filtered.length]
    );

    useEffect(() => {
        if (open === null) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
        };
        window.addEventListener("keydown", onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [open, close, step]);

    const changeFilter = (t: string) => {
        setFilter(t);
        setSelected(0);
        setOpen(null);
    };

    const openRandom = () => {
        if (filtered.length === 0) return;
        setOpen(Math.floor(Math.random() * filtered.length));
    };

    const current = open !== null ? filtered[open] : null;
    const picked = filtered[selected] ?? filtered[0];

    return (
        <section id="projects" className="w-full py-10 md:py-14 px-4 md:px-10 flex flex-col gap-8 border-b-3 border-b-[#25234F]">
            <div className="flex flex-col gap-6">
                <div>
                    <Reveal>
                        <h2 className="text-[2.2rem] md:text-[3rem] font-PixelifySans font-bold text-[#25234F]">Projects</h2>
                    </Reveal>
                    <p className="text-[1.2rem] md:text-[1.6rem] font-Sans-DM text-[#25234F]/80">Things I have built.</p>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#25234F]/30 pb-3 font-mono text-[18px] text-[#25234F]">
                    {types.map((t) => (
                        <button
                            key={t}
                            type="button"
                            aria-pressed={t === filter}
                            onClick={() => changeFilter(t)}
                            className={`cursor-pointer underline-offset-8 hover:underline ${t === filter ? "underline decoration-2" : "text-[#25234F]/60"}`}
                        >
                            {t}
                        </button>
                    ))}
                    <button type="button" onClick={openRandom} className="ml-auto cursor-pointer underline-offset-8 hover:underline">
                        random project
                    </button>
                </div>
            </div>

            <Reveal className="grid border-2 border-[#25234F] shadow-[7px_7px_0_#000] lg:grid-cols-[1fr_22rem]">
                <div className="flex min-w-0 flex-col">
                    <button
                        type="button"
                        onClick={() => setOpen(selected)}
                        aria-label={`open ${picked.title}`}
                        className="group relative block w-full cursor-pointer border-b-2 border-[#25234F]"
                    >
                        <Shot key={picked.title} project={picked} />
                        <span className="absolute bottom-3 right-3 bg-[#25234F] px-3 py-1 font-mono text-[18px] text-[#DDF5F2] group-hover:underline">
                            view details
                        </span>
                    </button>
                    <div aria-live="polite" className="flex flex-1 flex-col gap-3 p-4 md:p-6 text-[#25234F]">
                        <h3 className="font-PixelifySans text-3xl md:text-4xl font-bold">{picked.title}</h3>
                        <p className="max-w-[60ch] text-[1.3rem] font-Sans-DM line-clamp-3">{picked.description}</p>
                        <div className="flex flex-wrap gap-1.5">
                            {picked.stack.map((t) => (
                                <Tag key={t}>{t}</Tag>
                            ))}
                        </div>
                    </div>
                </div>

                <ul className="order-first flex overflow-x-auto border-b-2 border-[#25234F] lg:order-none lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-l-2">
                    {filtered.map((p, i) => (
                        <li key={p.title} className="shrink-0 border-r border-[#25234F] lg:flex-1 lg:border-r-0 lg:border-b lg:last:border-b-0">
                            <button
                                type="button"
                                aria-pressed={p.title === picked.title}
                                onClick={() => setSelected(i)}
                                className={`flex h-full w-full items-center justify-between gap-4 px-4 py-3 text-left cursor-pointer transition-colors duration-150 ${p.title === picked.title ? "bg-[#25234F] text-[#DDF5F2]" : "text-[#25234F] hover:bg-[#25234F]/10"}`}
                            >
                                <span className="whitespace-nowrap font-PixelifySans text-2xl font-bold">{p.title}</span>
                                <span className="hidden font-mono text-[16px] opacity-60 lg:block">{p.year}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </Reveal>

            <AnimatePresence>
                {current && (
                    <motion.div
                        key="project-panel"
                        role="dialog"
                        aria-modal="true"
                        aria-label={current.title}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        onClick={close}
                        className="fixed inset-0 z-50 overflow-y-auto bg-[#DDF5F2]/95"
                    >
                        <div className="min-h-full flex items-center justify-center p-4 md:p-8">
                            <div
                                onClick={(e) => e.stopPropagation()}
                                className="w-full max-w-6xl flex flex-col md:flex-row gap-4 md:gap-8 items-center md:items-stretch"
                            >
                                <motion.div
                                    key={current.title}
                                    drag="x"
                                    dragConstraints={{ left: 0, right: 0 }}
                                    dragElastic={0.2}
                                    onDragEnd={(_, info) => {
                                        if (info.offset.x < -80) step(1);
                                        else if (info.offset.x > 80) step(-1);
                                    }}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.2 }}
                                    className="flex-1 min-w-0 self-center border-2 border-[#25234F] shadow-[7px_7px_0_#000]"
                                >
                                    <Shot key={current.title} project={current} large />
                                </motion.div>

                                <aside className="w-full md:w-[300px] shrink-0 flex flex-col border-2 border-[#25234F] font-mono text-[18px] text-[#25234F]">
                                    <div className="p-4 border-b border-[#25234F]">
                                        <p className="text-[#25234F]/60">{current.no}</p>
                                        <h3 className="mt-1 font-Sans-DM font-bold text-[1.3rem] md:text-[1.6rem] leading-tight">{current.title}</h3>
                                    </div>
                                    <p className="px-4 py-3 border-b border-[#25234F]">{current.description}</p>
                                    <div className="flex flex-wrap text-[16px] gap-1.5 px-4 py-3 border-b border-[#25234F]">
                                        {current.stack.map((s) => (
                                            <Tag key={s}>{s}</Tag>
                                        ))}
                                    </div>
                                    <div className="flex justify-between px-4 py-3 border-b border-[#25234F]">
                                        <span className="text-[#25234F]/60">year</span>
                                        <span>{current.year}</span>
                                    </div>
                                    <div className="flex justify-between px-4 py-3 border-b border-[#25234F]">
                                        <span className="text-[#25234F]/60">type</span>
                                        <span>{current.type}</span>
                                    </div>
                                    {current.role && (
                                        <div className="flex justify-between px-4 py-3 border-b border-[#25234F]">
                                            <span className="text-[#25234F]/60">role</span>
                                            <span>{current.role}</span>
                                        </div>
                                    )}
                                    {(current.live || current.repo) && (
                                        <div className="flex flex-wrap gap-2 px-4 py-3 border-b border-black">
                                            {current.live && (
                                                <a href={current.live} target="_blank" rel="noopener noreferrer" className={btn}>
                                                    live ↗
                                                </a>
                                            )}
                                            {current.repo && (
                                                <a href={current.repo} target="_blank" rel="noopener noreferrer" className={btn}>
                                                    repo ↗
                                                </a>
                                            )}
                                        </div>
                                    )}

                                    <div className="mt-auto p-4 flex flex-col gap-3">
                                        <span className="text-[#25234F]/60">{(open ?? 0) + 1} / {filtered.length}</span>
                                        <div className="flex gap-2">
                                            <button type="button" className={btn} onClick={() => step(-1)} aria-label="previous project">
                                                prev
                                            </button>
                                            <button type="button" className={btn} onClick={() => step(1)} aria-label="next project">
                                                next
                                            </button>
                                            <button type="button" className={`${btn} ml-auto`} onClick={close}>
                                                close
                                            </button>
                                        </div>
                                    </div>
                                </aside>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}