import React from "react";
import { Timeline } from "@/components/ui/timeline";

export function TimelineDemo() {
    const data = [
        {
            title: "2024",
            content: (
                <div>
                    <p className="font-inter text-icyWhite text-sm md:text-base leading-relaxed mb-6 font-light">
                        Architected and launched the proprietary <strong className="text-cyberCyan font-medium">Neural Pipeline UX</strong>, transforming raw cognitive data models into frictionless, glassmorphic interfaces for enterprise clients.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                        <img
                            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=60"
                            alt="Neural Pipeline 1"
                            className="rounded-[2rem] object-cover h-24 md:h-44 lg:h-60 w-full shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-icyWhite/5 opacity-80 hover:opacity-100 transition-opacity"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=60"
                            alt="Neural Pipeline 2"
                            className="rounded-[2rem] object-cover h-24 md:h-44 lg:h-60 w-full shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-icyWhite/5 opacity-80 hover:opacity-100 transition-opacity"
                        />
                    </div>
                </div>
            ),
        },
        {
            title: "2023",
            content: (
                <div>
                    <p className="font-inter text-icyWhite text-sm md:text-base leading-relaxed mb-6 font-light">
                        Founded AE Graphix at the intersection of deep analytical logic and profound human empathy. We believed that true technological power needed a quiet, precise canvas. Not just screens—<em className="text-slateGray">intelligent systems</em>.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                        <img
                            src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=60"
                            alt="Architecture Concept 1"
                            className="rounded-[2rem] object-cover h-24 md:h-44 lg:h-60 w-full shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-icyWhite/5 opacity-80 hover:opacity-100 transition-opacity"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=60"
                            alt="Architecture Concept 2"
                            className="rounded-[2rem] object-cover h-24 md:h-44 lg:h-60 w-full shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-icyWhite/5 opacity-80 hover:opacity-100 transition-opacity"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop&q=60"
                            alt="Architecture Concept 3"
                            className="rounded-[2rem] object-cover h-24 md:h-44 lg:h-60 w-full shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-icyWhite/5 opacity-80 hover:opacity-100 transition-opacity"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=60"
                            alt="Architecture Concept 4"
                            className="rounded-[2rem] object-cover h-24 md:h-44 lg:h-60 w-full shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-icyWhite/5 opacity-80 hover:opacity-100 transition-opacity"
                        />
                    </div>
                </div>
            ),
        },
        {
            title: "2022",
            content: (
                <div>
                    <p className="font-inter text-icyWhite text-sm md:text-base leading-relaxed mb-6 font-light">
                        Early MERN stack iterations and generative visualization experiments. Building the foundations of brutalist data-presentation patterns.
                    </p>
                    <div className="mb-8 space-y-4">
                        <div className="flex gap-4 items-center font-mono text-slateGray text-xs md:text-sm">
                            <span className="text-cyberCyan">✓</span> Initialised Quantum Ledger prototypes
                        </div>
                        <div className="flex gap-4 items-center font-mono text-slateGray text-xs md:text-sm">
                            <span className="text-cyberCyan">✓</span> Developed Cursor Protocol UI systems
                        </div>
                        <div className="flex gap-4 items-center font-mono text-slateGray text-xs md:text-sm">
                            <span className="text-cyberCyan">✓</span> Established the 'Dark Canvas' aesthetic standards
                        </div>
                    </div>
                </div>
            ),
        },
    ];

    return (
        <div className="w-full relative bg-onyx">
            <Timeline data={data} />
        </div>
    );
}
