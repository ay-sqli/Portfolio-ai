import { ShimmerButton } from "./ui/shimmer-button";

export default function Footer() {
    return (
        <footer className="relative bg-charcoal rounded-t-[4rem] text-icyWhite pt-24 pb-12 px-6 overflow-hidden border-t border-white/5 mt-[-2rem] z-20">
            {/* Background structural lines */}
            <div className="absolute inset-0 pointer-events-none architectural-grid opacity-10"></div>

            <div className="container max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-24">

                    <div className="col-span-1 md:col-span-6 flex flex-col justify-between">
                        <div>
                            <h2 className="font-display font-medium text-4xl mb-6">AE GRAPHIX</h2>
                            <p className="text-slateGray max-w-sm mb-12">
                                The Architect of the Future. Engineering the intersection between complex algorithmic power and human-centric design.
                            </p>
                        </div>

                        <ShimmerButton className="self-start shadow-xl" background="rgba(26, 28, 35, 1)" shimmerColor="#7000FF">
                            <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-icyWhite">
                                Initiate Protocol
                            </span>
                        </ShimmerButton>
                    </div>

                    <div className="col-span-1 md:col-span-3">
                        <h4 className="font-mono text-sm text-slateGray mb-6 uppercase tracking-widest">Navigation</h4>
                        <ul className="space-y-4 text-base">
                            <li><a href="#expertise" className="hover:text-cyberCyan transition-colors">Functional Artifacts</a></li>
                            <li><a href="#philosophy" className="hover:text-cyberCyan transition-colors">Manifesto</a></li>
                            <li><a href="#work" className="hover:text-cyberCyan transition-colors">Selected Works</a></li>
                        </ul>
                    </div>

                    <div className="col-span-1 md:col-span-3">
                        <h4 className="font-mono text-sm text-slateGray mb-6 uppercase tracking-widest">External Nodes</h4>
                        <ul className="space-y-4 text-base">
                            <li><a href="#" className="hover:text-cyberCyan transition-colors flex justify-between group"><span>GitHub</span><span className="opacity-0 group-hover:opacity-100 font-mono text-xs text-cyberCyan">_&gt;</span></a></li>
                            <li><a href="#" className="hover:text-cyberCyan transition-colors flex justify-between group"><span>LinkedIn</span><span className="opacity-0 group-hover:opacity-100 font-mono text-xs text-cyberCyan">_&gt;</span></a></li>
                            <li><a href="#" className="hover:text-cyberCyan transition-colors flex justify-between group"><span>CodePen</span><span className="opacity-0 group-hover:opacity-100 font-mono text-xs text-cyberCyan">_&gt;</span></a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-slateGray text-sm">© {new Date().getFullYear()} AE Graphix. All nodes active.</p>

                    {/* System Operational Indicator */}
                    <div className="flex items-center gap-2 border border-white/10 rounded-full px-4 py-1.5 bg-onyx/50 backdrop-blur">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
                        <span className="font-mono text-xs text-slateGray uppercase tracking-widest">System Operational</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
