"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RefreshCcw, ChevronDown } from "lucide-react";

const sections = [
    { name: "About", id: "about" },
    { name: "Drawings", id: "drawings" },
    { name: "Music", id: "music" },
    { name: "Bookshelf", id: "bookshelf" },
    { name: "Contact", id: "contact" },
];
const sections2 = [
    { name: "About", id: "about" },
    { name: "Projects", id: "projects" },
    { name: "How I work", id: "how-i-work" },
    { name: "Stack", id: "stack" },
    { name: "Contact", id: "contact" },
];

const themes = {
    personal: {
        nav: "bg-[#e9ecef] text-black border-black",
        link: "text-black/60 hover:text-black",
    },
    developer: {
        nav: "bg-[#FCF6E8] text-[#25234F] border-[#060606]",
        link: "text-[#060606]/60 hover:text-[#060606]",
    },
};

interface NavProps {
    mode: string;
    onSwitch: () => void;
}

export function Navbar({ mode, onSwitch }: NavProps) {
    const [isOpen, setIsOpen] = useState(false);
    const theme = mode === "personal" ? themes.personal : themes.developer;
    const links = mode === "personal" ? sections : sections2;

    return (
        <nav
            className={`w-full sticky top-0 z-50 px-3 md:px-5 border-b-3 py-3 md:py-5 transition-colors duration-300 ${theme.nav}`}
        >
            {/* three equal columns keep the logo exactly in the middle */}
            <ul className="grid grid-cols-3 items-center justify-items-center text-sm md:text-base">
                <li>
                    <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex items-center gap-1.5 md:gap-2 py-2 cursor-pointer"
                    >
                        Explore
                        <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <ChevronDown size={16} />
                        </motion.span>
                    </button>
                </li>

                <li>
                    <img
                        src={mode === "personal" ? "/perMode.png" : "/devMode.png"}
                        alt=""
                        className="w-10 md:w-[50px] h-auto"
                    />
                </li>

                <li>
                    <button
                        type="button"
                        onClick={onSwitch}
                        className="flex items-center gap-1.5 md:gap-2 py-2 cursor-pointer"
                    >
                        {mode === "personal" ? "Developer" : "Personal"}
                        <RefreshCcw className="size-4 md:size-6" />
                    </button>
                </li>
            </ul>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <div className="flex flex-col items-center gap-1 pt-4 sm:flex-row sm:justify-center sm:gap-6 md:gap-10 md:pt-6 pb-2">
                            {links.map((section, index) => (
                                <motion.a
                                    key={section.id}
                                    href={`#${section.id}`}
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.2, delay: index * 0.06 }}
                                    onClick={() => setIsOpen(false)}
                                    className={`w-full py-2 text-center transition-colors sm:w-auto sm:py-0 ${theme.link}`}
                                >
                                    {section.name}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}