import { cn } from "@/lib/utils";

interface ImageSource {
    src: string;
    alt: string;
}

interface ShowImageListItemProps {
    text: string;
    images: [ImageSource, ImageSource];
}

function RevealImageListItem({ text, images }: ShowImageListItemProps) {
    // Using the original sizing ratio but scaled up slightly for impact
    const container = "absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 z-40 h-24 w-20 md:h-32 md:w-24 pointer-events-none";
    const effect =
        "relative duration-500 shadow-xl group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100 group-hover:w-full group-hover:h-full w-20 h-20 md:w-32 md:h-32 overflow-hidden transition-all rounded-[2rem]";

    return (
        <div className="group relative h-fit w-full py-4 md:py-6 cursor-pointer border-b border-border/50 flex items-center justify-between">
            <h1 className="relative z-10 text-5xl md:text-7xl lg:text-[6.5rem] font-display font-medium leading-none tracking-tight text-foreground transition-all duration-500 group-hover:text-muted-foreground">
                {text}
            </h1>
            <span className="relative z-10 font-mono text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">EXPLORE_</span>

            {/* Back Image (rotates and translates on hover) */}
            <div className={container} style={{ marginLeft: '10%' }}>
                <div className={effect}>
                    <div className="absolute inset-0 bg-cyberCyan/20 mix-blend-overlay z-10 transition-opacity group-hover:opacity-100"></div>
                    <img
                        alt={images[1].alt}
                        src={images[1].src}
                        className="h-full w-full object-cover filter contrast-125 saturate-50 border border-icyWhite/10"
                    />
                </div>
            </div>

            {/* Front Image (rotates further and translates on hover) */}
            <div
                className={cn(
                    container,
                    "translate-x-0 translate-y-[-50%] rotate-0 transition-all delay-75 duration-500 group-hover:translate-x-8 group-hover:translate-y-[-20%] group-hover:rotate-12",
                )}
                style={{ marginLeft: '10%' }}
            >
                <div className={cn(effect, "duration-200 shadow-[0_0_30px_rgba(0,240,255,0.2)]")}>
                    <div className="absolute inset-0 bg-deepViolet/20 mix-blend-overlay z-10 transition-opacity group-hover:opacity-100"></div>
                    <img
                        alt={images[0].alt}
                        src={images[0].src}
                        className="h-full w-full object-cover filter contrast-125 saturate-50 border border-icyWhite/20"
                    />
                </div>
            </div>
        </div>
    );
}

function RevealImageList() {
    const items: ShowImageListItemProps[] = [
        {
            text: "Data Pipelines",
            images: [
                {
                    src: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop",
                    alt: "Cybernetic abstract 1",
                },
                {
                    src: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2670&auto=format&fit=crop",
                    alt: "Cybernetic abstract 2",
                },
            ],
        },
        {
            text: "UI Architecture",
            images: [
                {
                    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2832&auto=format&fit=crop",
                    alt: "Abstract tech 1",
                },
                {
                    src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2668&auto=format&fit=crop",
                    alt: "Abstract tech 2",
                },
            ],
        },
        {
            text: "MERN Stack",
            images: [
                {
                    src: "https://images.unsplash.com/photo-1519389953810-195581b77cde?q=80&w=2574&auto=format&fit=crop",
                    alt: "Digital wave 1",
                },
                {
                    src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2670&auto=format&fit=crop",
                    alt: "Digital wave 2",
                },
            ],
        },
    ];
    return (
        <div className="flex flex-col gap-2 w-full max-w-5xl mx-auto px-6 py-32 bg-onyx">
            <div className="mb-8 pl-1">
                <h3 className="text-sm font-display font-medium tracking-widest uppercase text-muted-foreground">Selected Works Archive</h3>
            </div>
            {/* Tightly packed stacked item container matching image reference */}
            <div className="flex flex-col gap-2 md:gap-4 lg:gap-6 mt-4">
                {items.map((item, index) => (
                    <RevealImageListItem key={index} text={item.text} images={item.images} />
                ))}
            </div>
        </div>
    );
}

export { RevealImageList };
