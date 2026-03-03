"use client";

import DisplayCards from "@/components/ui/display-cards";
import { Sparkles, BrainCircuit, ShieldCheck, Zap } from "lucide-react";
import { TextEffect } from "@/components/ui/text-effect";

const defaultCards = [
    {
        icon: <BrainCircuit className="size-4 text-cyberCyan" />,
        title: "Intelligence",
        description: "Advanced model architecture",
        date: "Core System",
        iconClassName: "text-cyberCyan",
        titleClassName: "text-cyberCyan",
        className:
            "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-[2rem] before:outline-icyWhite/10 before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-onyx/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
    },
    {
        icon: <Zap className="size-4 text-deepViolet" />,
        title: "Frictionless UX",
        description: "Seamless human-AI interaction",
        date: "Interface Unit",
        iconClassName: "text-deepViolet",
        titleClassName: "text-deepViolet",
        className:
            "[grid-area:stack] translate-x-12 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-[2rem] before:outline-icyWhite/10 before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-onyx/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
    },
    {
        icon: <ShieldCheck className="size-4 text-icyWhite" />,
        title: "Scalability",
        description: "Enterprise grade infrastructure",
        date: "Backend Layer",
        iconClassName: "text-icyWhite",
        titleClassName: "text-icyWhite",
        className:
            "[grid-area:stack] translate-x-24 translate-y-20 hover:translate-y-10",
    },
];

function DisplayCardsDemo() {
    return (
        <div className="flex w-full items-center justify-center py-4">
            <div className="w-full max-w-6xl flex flex-col lg:flex-row items-center justify-between gap-16 px-4">
                {/* Left Side: Animated Title & Description */}
                <div className="flex flex-col items-start gap-6 lg:w-1/2">
                    <TextEffect
                        as="h2"
                        preset="slide"
                        per="line"
                        className="text-4xl md:text-[3.5rem] lg:text-[4rem] leading-[1.1] font-display font-bold text-icyWhite tracking-tight text-left"
                    >
                        {`Core Protocol\nArchitecture.`}
                    </TextEffect>
                    <p className="text-slateGray text-lg max-w-md text-left fade-in animate-in slide-in-from-bottom-6 duration-700 delay-500 fill-mode-backwards font-inter">
                        Explore the foundational pillars powering AE Graphix. Our intelligent systems are built on advanced model architecture, frictionless user experiences, and enterprise-grade scalability.
                    </p>
                </div>

                {/* Right Side: Display Cards */}
                <div className="lg:w-1/2 flex justify-center lg:justify-end mt-12 lg:mt-0">
                    <DisplayCards cards={defaultCards} />
                </div>
            </div>
        </div>
    );
}

export { DisplayCardsDemo };
