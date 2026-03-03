import React, { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import { TextEffect } from './ui/text-effect';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
    const containerRef = useRef(null);
    const textRef1 = useRef(null);
    const textRef2 = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax Background
            gsap.to('.parallax-bg', {
                yPercent: 30,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });

            // Split text simulation
            const splitLines1 = textRef1.current.querySelectorAll('.split-line');
            const splitLines2 = textRef2.current.querySelectorAll('.split-line');

            gsap.fromTo(splitLines1,
                { y: 30, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out',
                    scrollTrigger: {
                        trigger: textRef1.current,
                        start: 'top 80%'
                    }
                }
            );

            gsap.fromTo(splitLines2,
                { y: 50, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power3.out',
                    scrollTrigger: {
                        trigger: textRef2.current,
                        start: 'top 75%'
                    }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            id="philosophy"
            className="relative w-full py-40 overflow-hidden bg-onyx border-y border-white/5"
        >
            {/* Background Texture image */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="parallax-bg absolute -inset-[20%] w-[140%] h-[140%]">
                    <img
                        src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop"
                        alt="Organic Texture"
                        className="w-full h-full object-cover opacity-10 mix-blend-overlay grayscale"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-onyx via-transparent to-onyx"></div>
            </div>

            <div className="container relative z-10 mx-auto px-6 max-w-5xl">
                <div className="max-w-3xl mb-16" ref={textRef1}>
                    <p className="text-xl md:text-2xl text-slateGray font-medium leading-tight">
                        <span className="split-line block overflow-hidden"><span className="block italic">Most digital product development focuses on:</span></span>
                        <span className="split-line block overflow-hidden"><span className="block mt-2 font-display text-icyWhite/80">isolated components, fragmented branding,</span></span>
                        <span className="split-line block overflow-hidden"><span className="block font-display text-icyWhite/80">and shallow aesthetic trends.</span></span>
                    </p>
                </div>

                <div className="max-w-4xl" ref={textRef2}>
                    <TextEffect
                        as="h2"
                        per="line"
                        preset="slide"
                        className="text-4xl md:text-6xl lg:text-[5rem] font-display font-bold leading-[1.1] tracking-tight text-white"
                    >
                        {`I focus on:\nunified algorithmic systems.`}
                    </TextEffect>
                </div>
            </div>
        </section>
    );
}
