import { cn } from "@/lib/utils";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { ArrowRightIcon, Crosshair, PhoneCallIcon } from "lucide-react";
import { LogoCloud } from "@/components/ui/logo-cloud-3";
import { TextEffect } from "@/components/ui/text-effect";
import { ShaderAnimation } from "@/components/ui/shader-lines";
import { DisplayCardsDemo } from "@/components/ui/display-cards-demo";
import { Variants, motion } from "framer-motion";

const heroVariants: { container: Variants; item: Variants } = {
    container: {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.04 },
        },
    },
    item: {
        hidden: { opacity: 0, y: 30, scale: 0.95, filter: 'blur(10px)' },
        visible: {
            opacity: 1, y: 0, scale: 1, filter: 'blur(0px)',
            transition: { duration: 0.5, ease: 'easeOut' },
        },
    },
};

export function HeroSection() {
    return (
        <section className="mx-auto w-full max-w-7xl pt-16 relative z-0">
            {/* Shader Background */}
            <div className="absolute inset-0 isolate overflow-hidden rounded-3xl [mask-image:radial-gradient(ellipse_at_top,black,transparent_80%)]">
                <ShaderAnimation />
            </div>

            {/* main content */}
            <div className="relative z-10 flex flex-col items-center justify-center gap-6 pt-32 pb-32 px-4">
                {/* X Content Faded Borders */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 size-full overflow-hidden pointer-events-none"
                >
                    <div className="absolute inset-y-0 left-4 w-px bg-icyWhite/10 md:left-8 [mask-image:linear-gradient(to_bottom,transparent,black_20%,transparent_100%)]" />
                    <div className="absolute inset-y-0 right-4 w-px bg-icyWhite/10 md:right-8 [mask-image:linear-gradient(to_bottom,transparent,black_20%,transparent_100%)]" />
                    <div className="absolute inset-y-0 left-8 w-px bg-icyWhite/5 md:left-12 [mask-image:linear-gradient(to_bottom,transparent,black_20%,transparent_100%)]" />
                    <div className="absolute inset-y-0 right-8 w-px bg-icyWhite/5 md:right-12 [mask-image:linear-gradient(to_bottom,transparent,black_20%,transparent_100%)]" />
                </div>

                <a
                    className={cn(
                        "group mx-auto flex w-fit items-center gap-3 rounded-full border border-icyWhite/10 bg-onyx/50 px-4 py-1.5 shadow-lg backdrop-blur-sm overflow-hidden relative",
                        "fade-in slide-in-from-bottom-10 animate-in fill-mode-backwards transition-all delay-500 duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:border-cyberCyan/50 hover:scale-[1.03] active:scale-[0.98]",
                        "after:absolute after:inset-0 after:-z-10 after:w-[200%] after:-translate-x-[150%] after:bg-gradient-to-r after:from-transparent after:via-icyWhite/10 after:to-transparent hover:after:translate-x-[50%] after:transition-transform after:duration-[1.5s] after:ease-out"
                    )}
                    href="#link"
                >
                    <Crosshair className="size-3.5 text-cyberCyan group-hover:rotate-90 transition-transform duration-500" />
                    <span className="text-xs font-mono tracking-widest uppercase text-icyWhite group-hover:-translate-x-0.5 transition-transform duration-300">The Quiet Canvas for Loud Innovation</span>
                    <span className="block h-4 border-l border-icyWhite/20" />

                    <ArrowRightIcon className="size-3.5 text-icyWhite duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:translate-x-1 group-hover:text-cyberCyan" />
                </a>

                <div className="mt-4 flex flex-col items-center justify-center">
                    <TextEffect
                        as="h1"
                        per="word"
                        variants={heroVariants}
                        className={cn(
                            "text-balance text-center text-5xl tracking-tight md:text-[5.5rem] lg:text-[6.5rem] leading-[1.05] font-display font-bold text-icyWhite mb-2",
                        )}
                    >
                        Architecting
                    </TextEffect>
                    <TextEffect
                        as="h1"
                        per="word"
                        variants={heroVariants}
                        delay={0.2}
                        className={cn(
                            "text-balance text-center text-5xl tracking-tight md:text-[5.5rem] lg:text-[6.5rem] leading-[1.05] font-display font-bold text-icyWhite pb-2",
                        )}
                    >
                        Intelligent Systems.
                    </TextEffect>
                </div>

                <p className="fade-in slide-in-from-bottom-10 mx-auto max-w-2xl animate-in fill-mode-backwards text-center text-base text-slateGray tracking-wide delay-200 duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] sm:text-lg md:text-xl font-inter mt-2">
                    AE Graphix bridges machine capability and human touch through high-tier AI Engineering and frictionless UX/UI architecture.
                </p>

                <div className="fade-in slide-in-from-bottom-10 flex animate-in flex-row flex-wrap items-center justify-center gap-6 fill-mode-backwards pt-6 delay-300 duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] z-10 w-full relative">
                    <ShimmerButton className="shadow-2xl" background="rgba(26, 28, 35, 1)" shimmerColor="rgba(255, 255, 255, 0.2)">
                        <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-icyWhite">
                            <PhoneCallIcon className="size-4 text-slateGray group-hover:rotate-12 group-hover:scale-110 transition-all duration-300" />
                            Book a Call
                        </span>
                    </ShimmerButton>
                    <ShimmerButton className="shadow-[0_0_20px_rgba(0,240,255,0.2)]" background="rgba(0, 240, 255, 0.05)" shimmerColor="#00F0FF" shimmerSize="0.1em">
                        <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyberCyan group-hover:text-icyWhite transition-colors">
                            <span className="group-hover:-translate-x-1 transition-transform duration-300">Explore the Protocol</span>
                            <ArrowRightIcon className="size-4 group-hover:translate-x-1 transition-transform duration-300" />
                        </span>
                    </ShimmerButton>
                </div>

                <div className="mt-16 w-full z-10 relative fade-in slide-in-from-bottom-10 animate-in fill-mode-backwards delay-500 duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]">
                    <DisplayCardsDemo />
                </div>
            </div>
        </section>
    );
}

export function LogosSection() {
    return (
        <section className="relative space-y-8 border-t border-icyWhite/5 bg-onyx pt-12 pb-20 overflow-hidden">
            {/* Tech Grid Background overlay for Logos */}
            <div className="absolute inset-0 architectural-grid opacity-20 pointer-events-none"></div>

            <h2 className="relative z-10 text-center font-mono text-sm text-slateGray tracking-widest uppercase mb-12">
                Trusted by <span className="text-icyWhite font-semibold">global system architectures</span>
            </h2>
            <div className="relative z-10 mx-auto max-w-5xl px-4">
                <LogoCloud logos={logos} />
            </div>
        </section>
    );
}

const logos = [
    { src: "https://storage.efferd.com/logo/nvidia-wordmark.svg", alt: "Nvidia Logo" },
    { src: "https://storage.efferd.com/logo/supabase-wordmark.svg", alt: "Supabase Logo" },
    { src: "https://storage.efferd.com/logo/openai-wordmark.svg", alt: "OpenAI Logo" },
    { src: "https://storage.efferd.com/logo/turso-wordmark.svg", alt: "Turso Logo" },
    { src: "https://storage.efferd.com/logo/vercel-wordmark.svg", alt: "Vercel Logo" },
    { src: "https://storage.efferd.com/logo/github-wordmark.svg", alt: "GitHub Logo" },
    { src: "https://storage.efferd.com/logo/claude-wordmark.svg", alt: "Claude AI Logo" },
    { src: "https://storage.efferd.com/logo/clerk-wordmark.svg", alt: "Clerk Logo" },
];
