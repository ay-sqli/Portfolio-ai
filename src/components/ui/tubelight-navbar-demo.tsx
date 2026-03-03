import { Home, User, Briefcase, FileText } from 'lucide-react'
import { NavBar } from "@/components/ui/tubelight-navbar"
import { ShimmerButton } from "@/components/ui/shimmer-button"

export function NavBarDemo() {
    const navItems = [
        { name: 'Home', url: '#', icon: Home },
        { name: 'Expertise', url: '#expertise', icon: User },
        { name: 'Philosophy', url: '#philosophy', icon: FileText },
        { name: 'Projects', url: '#work', icon: Briefcase }
    ]

    return (
        <header className="fixed top-0 left-0 w-full z-50 pointer-events-none">
            {/* Logo - Top Left */}
            <div className="absolute top-6 left-6 md:top-8 md:left-8 pointer-events-auto">
                <a href="#" className="font-display font-bold text-xl md:text-2xl tracking-tighter text-icyWhite hover:text-cyberCyan transition-colors duration-300">
                    AE GRAPHIX<span className="text-cyberCyan">.</span>
                </a>
            </div>

            {/* Navbar - Centered (the component itself enforces fixed left-1/2) */}
            <div className="pointer-events-auto">
                <NavBar items={navItems} />
            </div>

            {/* CTA - Top Right */}
            <div className="absolute top-6 right-6 md:top-8 md:right-8 pointer-events-auto hidden md:block">
                <ShimmerButton className="shadow-lg scale-90 origin-top-right !px-5 !py-2.5" background="rgba(26, 28, 35, 0.8)" shimmerColor="#00F0FF" shimmerSize="0.05em">
                    <span className="flex items-center gap-2 font-mono text-[10px] md:text-xs uppercase tracking-widest text-slateGray group-hover:text-icyWhite transition-colors">
                        Book a Call
                        <svg className="w-4 h-4 text-cyberCyan group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </span>
                </ShimmerButton>
            </div>
        </header>
    )
}
