import { SlidingPuzzle } from "./SlidingPuzzle";
import { Reveal } from "@/components/reveal";

const obsessions = [
  {
    name: "Software",
    status: "a lot",
    description: "Building software, games, anything that comes to my mind.",
  },
  {
    name: "Guitar",
    status: "learning",
    description:
      "Discovering music and occasionally getting stuck on one song.",
  },
  {
    name: "Drawing",
    status: "a lot",
    description: "Sketching new things and learning new styles.",
  },
  {
    name: "Reading",
    status: "free time",
    description: "Murder mystery novels.",
  },
];

export function About() {
  return (
    <section id="about" className="w-full border-b-3 border-b-black text-black">
      <Reveal>
        <div className="grid lg:grid-cols-[1.7fr_1fr]">
          <div className="flex min-w-0 flex-col">
            {/* intro */}
            <div className="flex flex-1 flex-col justify-center px-4 py-8 md:px-10 md:py-12">
              <h2 className=" font-Futura-EB mb-4 w-50% md:w-full font-bold text-[3rem] leading-[1.15] md:text-[6rem]  text-balance">
                Hello, I'm Fahim.
              </h2>
              <p className="font-mono text-[16px] md:text-[1.37rem] text-black/60">
                Into programming, guitar, drawing, and pretty much anything I
                find interesting. A bit of a perfectionist, always curious, and
                rarely satisfied with the first attempt.
              </p>
            </div>

            {/* obsessions */}
            <h3 className="border-t border-black px-4 py-3 md:px-10 md:text-[16px] font-bold font-Sans-DM text-[14px] uppercase text-black/50">
              current obsessions
            </h3>
            <ul className="grid sm:grid-cols-2">
              {obsessions.map((o) => (
                <li
                  key={o.name}
                  className="border-t border-black px-4 py-5 md:px-10 sm:even:border-l"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="font-Sans-DM text-xl md:text-2xl font-bold">
                      {o.name}
                    </h4>
                  </div>
                  <p className="mt-2 font-mono text-sm md:text-base text-black/60">
                    {o.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* puzzle */}
          <div className="flex items-center justify-center border-t border-black p-4 md:p-8 lg:border-t-0 lg:border-l">
            <div className="w-full max-w-[440px]">
              <SlidingPuzzle image="/photos/art1.jfif" />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
