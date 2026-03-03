import React, { CSSProperties } from "react";

import { cn } from "@/lib/utils";

export interface ShimmerButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    shimmerColor?: string;
    shimmerSize?: string;
    borderRadius?: string;
    shimmerDuration?: string;
    background?: string;
    className?: string;
    children?: React.ReactNode;
}

const ShimmerButton = React.forwardRef<HTMLButtonElement, ShimmerButtonProps>(
    (
        {
            shimmerColor = "#00F0FF",
            shimmerSize = "0.05em",
            shimmerDuration = "3s",
            borderRadius = "100px",
            background = "rgba(26, 28, 35, 1)",
            className,
            children,
            ...props
        },
        ref,
    ) => {
        return (
            <button
                style={
                    {
                        "--spread": "90deg",
                        "--shimmer-color": shimmerColor,
                        "--radius": borderRadius,
                        "--speed": shimmerDuration,
                        "--cut": shimmerSize,
                        "--bg": background,
                    } as CSSProperties
                }
                className={cn(
                    "group relative z-0 flex cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap border border-icyWhite/10 px-6 py-3 text-icyWhite [background:var(--bg)] [border-radius:var(--radius)] font-mono uppercase tracking-widest text-xs",
                    "transform-gpu transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03] active:scale-[0.98] hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]",
                    "after:absolute after:inset-0 after:-z-10 after:w-[200%] after:-translate-x-[150%] after:bg-gradient-to-r after:from-transparent after:via-icyWhite/20 after:to-transparent hover:after:translate-x-[50%] after:transition-transform after:duration-[1.5s] after:ease-out",
                    className,
                )}
                ref={ref}
                {...props}
            >
                <style dangerouslySetInnerHTML={{__html: `
                    .hollow-shimmer-mask {
                        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                        -webkit-mask-composite: xor;
                        mask-composite: exclude;
                    }
                `}} />
                
                <div 
                     className="absolute inset-0 overflow-hidden pointer-events-none -z-30 [border-radius:var(--radius)] hollow-shimmer-mask"
                     style={{ padding: 'var(--cut)' }}
                >
                    <div className="absolute inset-0">
                        {/* spark animation wrapper */}
                        <div 
                             className="absolute h-[100cqh] animate-shimmer-slide [aspect-ratio:1] [border-radius:0] blur-[2px] [mask:none]"
                             style={{ inset: 'calc(-1 * var(--cut))' }}
                        >
                            {/* spark conic gradient */}
                            <div className="animate-spin-around absolute -inset-full w-auto rotate-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))] [translate:0_0]" />
                        </div>
                    </div>
                </div>

                {children}

                {/* Highlight Inner Shadow */}
                <div
                    className={cn(
                    "inset-0 absolute pointer-events-none",
                    "px-4 py-1.5 text-sm font-medium shadow-[inset_0_-8px_10px_rgba(248,249,250,0.05)]",
                    "transform-gpu transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] [border-radius:var(--radius)]",
                    "group-hover:shadow-[inset_0_-6px_10px_rgba(248,249,250,0.1)] group-hover:bg-icyWhite/5",
                    "group-active:shadow-[inset_0_-10px_10px_rgba(248,249,250,0.1)] group-active:bg-transparent",
                    )}
                />
            </button>
        );
    },
);

ShimmerButton.displayName = "ShimmerButton";

export { ShimmerButton };
