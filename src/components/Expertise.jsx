import React, { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import { TextEffect } from './ui/text-effect';

gsap.registerPlugin(ScrollTrigger);

// Card 1: Diagnostic Shuffler (Intelligent Data Pipelines)
const DiagnosticShuffler = () => {
    const [items, setItems] = useState(['Pipeline Active', 'Ingesting Nodes', 'Sanitizing JSON']);

    useEffect(() => {
        const interval = setInterval(() => {
            setItems(prev => {
                const newArr = [...prev];
                const last = newArr.pop();
                newArr.unshift(last);
                return newArr;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative h-48 w-full flex items-center justify-center overflow-hidden">
            {items.map((item, i) => (
                <div
                    key={item}
                    className="absolute glass-panel p-4 w-3/4 rounded-[2rem] flex items-center justify-between"
                    style={{
                        transform: `translateY(${i === 0 ? 0 : i === 1 ? -15 : 15}px) scale(${1 - i * 0.05})`,
                        opacity: 1 - i * 0.3,
                        zIndex: 10 - i,
                        transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
                    }}
                >
                    <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-cyberCyan' : 'bg-slateGray'}`}></div>
                        <span className="font-mono text-sm">{item}</span>
                    </div>
                    <span className="font-mono text-xs text-slateGray">[(+)]</span>
                </div>
            ))}
        </div>
    );
};

// Card 2: Telemetry Typewriter (Frictionless UI Design)
const TelemetryTypewriter = () => {
    const [text, setText] = useState('');
    const fullText = "Initializing Interface...\nRendering Canvas...\nApplying Physics...\nFriction = 0;\nUser Flow Optimized.";

    useEffect(() => {
        let currentIdx = 0;
        const interval = setInterval(() => {
            setText(fullText.slice(0, currentIdx));
            currentIdx++;
            if (currentIdx > fullText.length) {
                currentIdx = 0;
                setText('');
            } // Reset loop
        }, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-48 w-full glass-panel rounded-[2rem] p-4 flex flex-col font-mono text-sm">
            <div className="flex items-center gap-2 mb-4 border-b border-icyWhite/10 pb-2">
                <div className="w-2 h-2 bg-ae-gradient rounded-full animate-pulse"></div>
                <span className="text-xs text-slateGray tracking-widest uppercase">Live Feed</span>
            </div>
            <div className="text-icyWhite whitespace-pre-line leading-relaxed">
                {text}<span className="inline-block w-2 bg-cyberCyan animate-pulse">_</span>
            </div>
        </div>
    );
};

// Card 3: Cursor Protocol Scheduler (MERN Stack Architecture)
const CursorProtocol = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
            tl.to('.fake-cursor', { x: 80, y: 40, duration: 1, ease: 'power2.inOut' })
                .to('.fake-cursor', { scale: 0.9, duration: 0.1 })
                .to('.fake-cursor', { scale: 1, duration: 0.1 })
                .to('.grid-cell-target', { backgroundColor: '#00F0FF', color: '#0F1115', duration: 0.2 }, "-=0.2")
                .to('.fake-cursor', { x: 160, y: 120, duration: 1, ease: 'power2.inOut', delay: 0.5 })
                .to('.fake-cursor', { scale: 0.9, duration: 0.1 })
                .to('.fake-cursor', { scale: 1, duration: 0.1 })
                .to('.fake-deploy', { backgroundColor: '#7000FF', color: 'white', duration: 0.2 }, "-=0.2")
                .to('.fake-cursor', { opacity: 0, duration: 0.3 })
                .set('.grid-cell-target', { backgroundColor: 'transparent', color: '#8B949E' })
                .set('.fake-deploy', { backgroundColor: 'transparent', color: '#8B949E' })
                .set('.fake-cursor', { x: 0, y: 0, opacity: 1 });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="relative h-48 w-full glass-panel rounded-[2rem] p-4 overflow-hidden">
            <div className="grid grid-cols-4 gap-2 h-full">
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className={`border border-icyWhite/5 rounded flex items-center justify-center text-xs font-mono text-slateGray transition-colors ${i === 2 ? 'grid-cell-target' : ''}`}>
                        Node {i}
                    </div>
                ))}
                <div className="col-span-4 mt-2 border border-icyWhite/5 rounded flex items-center justify-center text-xs font-mono text-slateGray fake-deploy transition-colors">
                    Deploy Architecture
                </div>
            </div>
            {/* SVG Cursor */}
            <div className="fake-cursor absolute top-4 left-4 z-20" style={{ filter: 'drop-shadow(0 4px 4px rgba(0,0,0,0.5))' }}>
                <svg width="24" height="36" viewBox="0 0 24 36" fill="none">
                    <path d="M1 1L10 34L14 20L23 15L1 1Z" fill="white" stroke="black" strokeWidth="2" strokeLinejoin="round" />
                </svg>
            </div>
        </div>
    );
};

export default function Expertise() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.expertise-card',
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 70%',
                    }
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="expertise" className="py-32 px-6 max-w-7xl mx-auto w-full relative z-10">
            <div className="mb-16">
                <TextEffect as="h2" per="word" preset="blur" className="font-display font-medium text-4xl text-icyWhite tracking-tight mb-4">
                    Interactive Functional Artifacts
                </TextEffect>
                <p className="text-slateGray max-w-2xl text-lg">
                    We do not just design screens; we architect intelligent systems. These are the core primitives of our execution.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Card 1 */}
                <div className="expertise-card bg-charcoal rounded-[2rem] p-8 border border-icyWhite/5 shadow-2xl flex flex-col justify-between group">
                    <div className="mb-12">
                        <h3 className="font-display font-bold text-2xl text-icyWhite mb-2 group-hover:text-cyberCyan transition-colors">Intelligent Data Pipelines</h3>
                        <p className="text-slateGray text-sm leading-relaxed">Systematic ingestion and sanitization of unstructured data sources.</p>
                    </div>
                    <DiagnosticShuffler />
                </div>

                {/* Card 2 */}
                <div className="expertise-card bg-charcoal rounded-[2rem] p-8 border border-icyWhite/5 shadow-2xl flex flex-col justify-between group">
                    <div className="mb-12">
                        <h3 className="font-display font-bold text-2xl text-icyWhite mb-2 group-hover:text-deepViolet transition-colors">Frictionless UI Design</h3>
                        <p className="text-slateGray text-sm leading-relaxed">Interfaces engineered for minimum cognitive load and maximum conversion.</p>
                    </div>
                    <TelemetryTypewriter />
                </div>

                {/* Card 3 */}
                <div className="expertise-card bg-charcoal rounded-[2rem] p-8 border border-icyWhite/5 shadow-2xl flex flex-col justify-between group">
                    <div className="mb-12">
                        <h3 className="font-display font-bold text-2xl text-icyWhite mb-2 ae-gradient-text">MERN Stack Architecture</h3>
                        <p className="text-slateGray text-sm leading-relaxed">Full-stack deployment logic with modular, robust component foundations.</p>
                    </div>
                    <CursorProtocol />
                </div>
            </div>
        </section>
    );
}
