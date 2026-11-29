import { ArrowDown } from "lucide-react";

interface HeadignProps{
    heading:string;
}

export function Heading({heading}:HeadignProps){
    return(
        <div className="px-4 md:px-8 py-2 w-full border-b-2 md:border-b-3 border-b-black h-full">
            <h4 className="text-black flex items-center gap-3 md:gap-5 font-mono text-base md:text-[1.6rem]">{heading}<ArrowDown className="shrink-0 size-4 md:size-6"/></h4>
        </div>
    )
}