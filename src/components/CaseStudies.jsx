import { useEffect, useRef } from 'react';
import { ShimmerButton } from './ui/shimmer-button';
import { TextEffect } from './ui/text-effect';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

// Mini visual components for the case studies
const GeometricMotif = () => (
    <div className="absolute inset-0 flex items-center justify-center opacity-40">
        <svg className="animate-[spin_20s_linear_infinite]" width="300" height="300" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="48" stroke="url(#aeGrad)" strokeWidth="0.5" strokeDasharray="4 4" />
            <rect x="25" y="25" width="50" height="50" stroke="#00F0FF" strokeWidth="0.5" fill="none" transform="rotate(45 50 50)" />
            <circle cx="50" cy="50" r="10" fill="#7000FF" fillOpacity="0.2" stroke="#7000FF" strokeWidth="1" />
            <defs>
                <linearGradient id="aeGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00F0FF" />
                    <stop offset="1" stopColor="#7000FF" />
                </linearGradient>
            </defs>
        </svg>
    </div>
);

const LaserGrid = () => (
    <div className="absolute inset-0 flex items-center justify-center opacity-40 overflow-hidden perspective-1000">
        <div className="relative w-[300px] h-[300px] architectural-grid" style={{ transform: 'rotateX(60deg) rotateZ(-45deg)', backgroundSize: '30px 30px' }}>
            <div className="absolute top-0 left-0 w-full h-[2px] bg-cyberCyan shadow-[0_0_15px_#00F0FF] animate-[scan_4s_ease-in-out_infinite]"></div>
        </div>
        <style dangerouslySetInnerHTML={{
            __html: `
      @keyframes scan {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(300px); }
      }
    `}} />
    </div>
);

const Waveform = () => (
    <div className="absolute inset-0 flex items-center justify-center opacity-40">
        <div className="flex items-center gap-2 h-24">
            {[...Array(15)].map((_, i) => (
                <div key={i} className="w-1 bg-deepViolet rounded-full animate-pulse"
                    style={{
                        height: `${Math.random() * 100}%`,
                        animationDelay: `${i * 0.1}s`,
                        animationDuration: '1.2s'
                    }}
                ></div>
            ))}
        </div>
    </div>
);

const projects = [
    {
        year: "2025",
        title: "Neural Pipeline UX",
        desc: "A frictionless data visualization dashboard for enterprise-scale machine learning models.",
        Visual: GeometricMotif
    },
    {
        year: "2024",
        title: "Quantum Ledger UI",
        desc: "MERN stack architecture providing seamless transactions with an algorithmic layer.",
        Visual: LaserGrid
    },
    {
        year: "2023",
        title: "Synthesizer Protocol",
        desc: "High-density information architecture mapping real-time analytical nodes.",
        Visual: Waveform
    }
];

export default function CaseStudies() {
    const containerRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            cardsRef.current.forEach((card, i) => {
                if (i === 0) return; // Skip first card

                const prevCard = cardsRef.current[i - 1];

                ScrollTrigger.create({
                    trigger: card,
                    start: 'top top',
                    end: 'bottom top',
                    pin: true,
                    pinSpacing: false,
                });

                // Animate previous card
                gsap.to(prevCard, {
                    scale: 0.9,
                    opacity: 0.5,
                    filter: 'blur(20px)',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top bottom',
                        end: 'top top',
                        scrub: true,
                    }
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <>
            <section ref={containerRef} id="work" className="bg-onyx relative w-full z-10">
                {projects.map((project, i) => (
                    <div
                        key={i}
                        ref={el => cardsRef.current[i] = el}
                        className="h-[100dvh] w-full sticky top-0 flex items-center justify-center overflow-hidden bg-onyx border-t border-icyWhite/5"
                        style={{ zIndex: i }}
                    >
                        {/* Background Visual Artifact */}
                        <project.Visual />

                        {/* Card Content Wrapper */}
                        <div className="relative z-10 w-full max-w-5xl px-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
                            <div className="max-w-2xl">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false, amount: 0.3 }}
                                    transition={{ duration: 0.5 }}
                                    className="font-mono text-cyberCyan text-sm tracking-widest mb-6 border border-cyberCyan/20 px-4 py-1.5 inline-block rounded-full"
                                >
                                    [SYS_{project.year}]
                                </motion.div>
                                <motion.div
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: false, amount: 0.3 }}
                                    variants={{
                                        hidden: { opacity: 0 },
                                        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                                    }}
                                >
                                    <h3 className="font-display font-bold text-5xl md:text-7xl text-icyWhite tracking-tight mb-6">
                                        {project.title}
                                    </h3>
                                </motion.div>
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: false, amount: 0.3 }}
                                    transition={{ duration: 0.7, delay: 0.2 }}
                                    className="text-xl text-slateGray leading-relaxed max-w-xl"
                                >
                                    {project.desc}
                                </motion.p>
                            </div>

                            <ShimmerButton className="group !w-20 !h-20 !p-0 !rounded-full shadow-[0_0_20px_rgba(0,240,255,0.15)] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] shrink-0" background="rgba(26, 28, 35, 0.5)" shimmerColor="#00F0FF" shimmerSize="0.1em">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-icyWhite group-hover:text-cyberCyan transition-all group-hover:rotate-45">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </ShimmerButton>
                        </div>
                    </div>
                ))}
            </section>
            {/* Spacer to allow scrolling past pinned case studies */}
            <div style={{ height: `${projects.length * 100}vh`, pointerEvents: 'none', position: 'absolute', top: 0, left: 0, right: 0, zIndex: -1 }} />
        </>);
}
