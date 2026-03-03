"use client"

import * as React from "react"
import {
    CardTransformed,
    CardsContainer,
    ContainerScroll,
    ReviewStars,
} from "@/components/blocks/animated-cards-stack"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TextEffect } from "@/components/ui/text-effect"

const TESTIMONIALS = [
    {
        id: "testimonial-3",
        name: "Dr. Elena Rostova",
        profession: "Lead AI Systems Engineer",
        rating: 5,
        description:
            "AE Graphix didn't just design an interface, they architected a structural environment for our neural nets to breathe. A masterclass in frictionless data visualization.",
        avatarUrl:
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=60",
    },
    {
        id: "testimonial-1",
        name: "Marcus Sterling",
        profession: "Founder, Quantum Ledger",
        rating: 4.5,
        description:
            "The dark canvas aesthetic coupled with brutally efficient algorithmic logic elevated our SaaS product from a generic tool to a premium digital instrument.",
        avatarUrl:
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&auto=format&fit=crop&q=60",
    },
    {
        id: "testimonial-2",
        name: "Sarah Chen",
        profession: "VP of Product",
        rating: 5,
        description:
            "Working with AE Graphix is like commissioning an architect. The resulting UI is incredibly robust, minimizing cognitive load while maintaining a cinematic feel.",
        avatarUrl:
            "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&auto=format&fit=crop&q=60",
    },
    {
        id: "testimonial-4",
        name: "Jameson Locke",
        profession: "CTO, Synthesizer Data",
        rating: 5,
        description:
            "Flawless execution of the MERN stack. The underlying architecture is just as beautiful as the glassmorphic interfaces layered on top of it.",
        avatarUrl:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&auto=format&fit=crop&q=60",
    },
]

export function TestimonialsVariant() {
    const theme = "dark" // Hardcoded to brand identity

    return (
        <section className="bg-onyx relative w-full pt-12 pb-32 border-t border-white/5">
            <div className="absolute inset-0 pointer-events-none architectural-grid opacity-30"></div>

            <div className="relative z-10 px-6">
                <TextEffect as="h3" per="word" preset="blur" className="text-center font-display text-4xl md:text-5xl lg:text-6xl tracking-tight font-medium text-icyWhite">
                    System Validations
                </TextEffect>
                <p className="mx-auto mt-4 max-w-lg text-center text-sm font-mono text-slateGray uppercase tracking-widest">
                    [CLIENT TELEMETRY REPORTS]
                </p>
            </div>

            <ContainerScroll className="container h-[300vh] relative z-10">
                <div className="sticky left-0 top-0 h-svh w-full py-12">
                    <CardsContainer className="mx-auto size-full h-[450px] w-[350px]">
                        {TESTIMONIALS.map((testimonial, index) => (
                            <CardTransformed
                                arrayLength={TESTIMONIALS.length}
                                key={testimonial.id}
                                variant="dark"
                                index={index + 2}
                                role="article"
                                aria-labelledby={`card-${testimonial.id}-title`}
                                aria-describedby={`card-${testimonial.id}-content`}
                            >
                                <div className="flex flex-col items-center space-y-6 text-center">
                                    <ReviewStars
                                        className="text-cyberCyan"
                                        rating={testimonial.rating}
                                    />
                                    <div className="mx-auto w-[90%] text-lg text-icyWhite leading-relaxed">
                                        <blockquote cite="#">"{testimonial.description}"</blockquote>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 mt-8 w-full border-t border-white/10 pt-6">
                                    <Avatar className="!size-12 border border-white/20">
                                        <AvatarImage
                                            src={testimonial.avatarUrl}
                                            alt={`Portrait of ${testimonial.name}`}
                                            className="filter grayscale"
                                        />
                                        <AvatarFallback className="bg-charcoal text-icyWhite font-mono">
                                            {testimonial.name
                                                .split(" ")
                                                .map((n) => n[0])
                                                .join("")}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="text-left">
                                        <span className="block text-base font-semibold tracking-tight text-icyWhite">
                                            {testimonial.name}
                                        </span>
                                        <span className="block text-xs font-mono text-cyberCyan">
                                            {testimonial.profession}
                                        </span>
                                    </div>
                                </div>
                            </CardTransformed>
                        ))}
                    </CardsContainer>
                </div>
            </ContainerScroll>
        </section>
    )
}
