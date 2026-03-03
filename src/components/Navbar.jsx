import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
    const navRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                start: 'top -50',
                end: 99999,
                toggleClass: {
                    className: 'nav-scrolled',
                    targets: navRef.current
                }
            });
        }, navRef);

        return () => ctx.revert();
    }, []);

    return (
        <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-5xl px-4">
            <nav
                ref={navRef}
                className="flex items-center justify-between px-6 py-4 rounded-full transition-all duration-300 border border-transparent
                  focus-within:ring-2 focus-within:ring-cyberCyan/50
                  [&.nav-scrolled]:bg-charcoal/60 [&.nav-scrolled]:backdrop-blur-xl [&.nav-scrolled]:border-white/5"
            >
                <div className="flex items-center gap-2">
                    {/* Logo Monogram & Wordmark */}
                    <svg className="w-5 h-5 text-current [&.nav-scrolled]:text-cyberCyan" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
                        <path d="M4 20h4L14 4H10z" />
                        <path d="M4 14h10" />
                        <path d="M14 4h6v4h-4v4h4v4h-6" />
                    </svg>
                    <span className="font-display font-medium text-lg leading-none tracking-tight">AE GRAPHIX</span>
                </div>

                <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-icyWhite/80">
                    <li><a href="#expertise" className="hover:text-cyberCyan hover:-translate-y-[1px] inline-block transition-transform">Expertise</a></li>
                    <li><a href="#philosophy" className="hover:text-cyberCyan hover:-translate-y-[1px] inline-block transition-transform">Philosophy</a></li>
                    <li><a href="#work" className="hover:text-cyberCyan hover:-translate-y-[1px] inline-block transition-transform">Selected Works</a></li>
                </ul>

                <button className="magnetic-btn relative overflow-hidden group bg-transparent border border-white/20 hover:border-transparent px-5 py-2 rounded-sm text-sm font-semibold">
                    <span className="relative z-10 flex items-center gap-2">
                        Initiate Protocol
                    </span>
                    <div className="absolute inset-0 bg-ae-gradient translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"></div>
                </button>
            </nav>
        </header>
    );
}
