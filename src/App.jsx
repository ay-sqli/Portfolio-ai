import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { NavBarDemo } from '@/components/ui/tubelight-navbar-demo';
import { HeroSection, LogosSection } from '@/components/ui/hero-1';
import Expertise from './components/Expertise';
import { TestimonialsVariant } from '@/components/ui/animated-cards-demo';
import Philosophy from './components/Philosophy';
import CaseStudies from './components/CaseStudies';
import { TimelineDemo } from '@/components/ui/timeline-demo';
import { RevealImageListDemo } from '@/components/ui/reveal-images-demo';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // AE Graphix weighted feel
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-onyx text-icyWhite selection:bg-cyberCyan selection:text-onyx font-inter">
      {/* Custom Header (Tubelight + Logo/CTA) */}
      <NavBarDemo />

      <main>
        {/* Origin UI Hero Restyled + Logo Cloud */}
        <HeroSection />
        <LogosSection />

        {/* Interactive Functional Artifacts */}
        <Expertise />

        {/* System Validations (Animated Cards Stack) */}
        <TestimonialsVariant />

        {/* The Manifesto */}
        <Philosophy />

        {/* Global Journey (Timeline) */}
        <TimelineDemo />

        {/* Selected Works - Sticky Stacking Archive */}
        <CaseStudies />

        {/* Selected Works - Image Reveal Gallery */}
        <RevealImageListDemo />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

export default App;
