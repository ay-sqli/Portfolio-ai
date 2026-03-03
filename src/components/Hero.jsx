import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Staggered fade up for text components
            gsap.fromTo('.stagger-reveal',
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.2,
                    stagger: 0.15,
                    ease: 'power3.out',
                    delay: 0.2
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative h-[100dvh] w-full flex flex-col justify-end overflow-hidden pt-24 pb-16">
            {/* Background Image & Architectural Components */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
                    alt="Abstract Dark 3D Geometry"
                    className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/80 to-transparent"></div>
                {/* Glow Effects (AI Pulse) */}
                <div className="absolute top-1/4 -right-1/4 w-[500px] h-[500px] bg-cyberCyan/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-deepViolet/10 rounded-full blur-[150px]"></div>
            </div>

            {/* Grid Texture */}
            <div className="absolute inset-0 z-0 architectural-grid pointer-events-none opacity-50"></div>

            {/* Hero Content (Bottom-left aligned) */}
            <div className="container relative z-10 px-6 md:px-12 max-w-7xl mx-auto w-full">
                <div className="max-w-4xl max-md:pt-32">
                    {/* Tagline / Crosshair Element */}
                    <div className="stagger-reveal flex items-center gap-4 mb-6">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-slateGray">
                            <path d="M6 0V12M0 6H12" stroke="currentColor" strokeWidth="1" />
                        </svg>
                        <span className="text-sm font-medium text-slateGray tracking-widest uppercase">The Quiet Canvas for Loud Innovation</span>
                    </div>

                    <h1 className="stagger-reveal font-display font-bold text-5xl md:text-[5rem] leading-[1.05] tracking-tight mb-6">
                        <span className="block text-icyWhite">Architecting</span>
                        <span className="block ae-gradient-text text-glow pb-2">Intelligent Systems.</span>
                    </h1>

                    <p className="stagger-reveal text-lg md:text-xl text-slateGray max-w-2xl mb-10 leading-relaxed">
                        AE Graphix bridges machine capability and human touch through high-tier AI Engineering and frictionless UX/UI architecture.
                    </p>

                    <div className="stagger-reveal">
                        <button className="magnetic-btn relative overflow-hidden group bg-ae-gradient text-white px-8 py-4 rounded-none text-base font-semibold border border-transparent hover:border-white/20 shadow-[0_0_30px_rgba(0,240,255,0.2)]">
                            <span className="relative z-10 flex items-center gap-3">
                                Explore the Protocol
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className="group-hover:translate-x-1 transition-transform">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
