"use client";
import {
    useScroll,
    useTransform,
    motion,
} from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import { TextEffect } from "./text-effect";

interface TimelineEntry {
    title: string;
    content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
    const ref = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState(0);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        if (ref.current) {
            const rect = ref.current.getBoundingClientRect();
            setHeight(rect.height);
        }
    }, [ref]);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 10%", "end 50%"],
    });

    const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
    const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

    return (
        <div
            className="w-full bg-onyx font-inter md:px-10 border-t border-white/5 relative"
            ref={containerRef}
        >
            <div className="absolute inset-0 pointer-events-none architectural-grid opacity-30"></div>

            <div className="max-w-7xl mx-auto py-20 px-4 md:px-8 lg:px-10 relative z-10">
                <TextEffect as="h2" per="char" preset="shake" className="text-4xl md:text-5xl lg:text-6xl mb-4 font-display font-medium tracking-tight text-icyWhite max-w-4xl">
                    Protocol Evolution
                </TextEffect>
                <p className="font-mono text-slateGray text-xs md:text-sm uppercase tracking-widest max-w-sm">
                    [ARCHITECTURAL MILESTONES & ITERATIONS]
                </p>
            </div>

            <div ref={ref} className="relative max-w-7xl mx-auto pb-20 z-10">
                {data.map((item, index) => (
                    <motion.div
                        key={index}
                        onViewportEnter={() => setActiveIndex(index)}
                        viewport={{ once: false, amount: "some", margin: "-20% 0px -20% 0px" }}
                        initial={false}
                        animate={activeIndex === index ? "active" : "inactive"}
                        className="flex justify-start pt-10 md:pt-40 md:gap-10"
                    >
                        <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
                            <div className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-onyx flex items-center justify-center">
                                <motion.div 
                                    variants={{
                                        inactive: { borderColor: "rgba(248, 249, 250, 0.1)", backgroundColor: "#1A1C23", scale: 1 },
                                        active: { borderColor: "#00F0FF", backgroundColor: "rgba(0, 240, 255, 0.2)", scale: 1.2 }
                                    }}
                                    transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                                    className="h-4 w-4 rounded-full border p-2" 
                                />
                            </div>
                            <motion.h3 
                                variants={{
                                    inactive: { color: "rgba(139, 148, 158, 0.5)", textShadow: "0px 0px 0px rgba(0,0,0,0)" },
                                    active: { color: "#00F0FF", textShadow: "0px 0px 15px rgba(0, 240, 255, 0.5)" }
                                }}
                                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                                className="hidden md:block text-xl md:pl-20 md:text-6xl font-display font-bold"
                            >
                                {item.title}
                            </motion.h3>
                        </div>

                        <div className="relative pl-20 pr-4 md:pl-4 w-full">
                            <motion.h3 
                                variants={{
                                    inactive: { color: "rgba(139, 148, 158, 0.5)" },
                                    active: { color: "#00F0FF" }
                                }}
                                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                                className="md:hidden block text-3xl mb-4 text-left font-display font-bold"
                            >
                                {item.title}
                            </motion.h3>
                            {item.content}{" "}
                        </div>
                    </motion.div>
                ))}
                <div
                    style={{
                        height: height + "px",
                    }}
                    className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-white/10 to-transparent to-[99%]  [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] "
                >
                    <motion.div
                        style={{
                            height: heightTransform,
                            opacity: opacityTransform,
                        }}
                        className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-deepViolet via-cyberCyan to-transparent from-[0%] via-[10%] rounded-full shadow-[0_0_15px_rgba(0,240,255,0.5)]"
                    />
                </div>
            </div>
        </div>
    );
};
