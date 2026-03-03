import { createContext, useContext, useRef, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SCROLL } from '../animation/motion.config';

gsap.registerPlugin(ScrollTrigger);

const LenisContext = createContext(null);

export function useLenis() {
    return useContext(LenisContext);
}

/**
 * PageWrapper — initializes Lenis smooth scroll and integrates it with GSAP ScrollTrigger.
 * This is instantiated once at the app root.
 */
export function PageWrapper({ children }) {
    const lenisRef = useRef(null);

    useEffect(() => {
        const lenis = new Lenis({
            lerp: SCROLL.lenisLerp,
            duration: SCROLL.lenisDuration,
            smoothWheel: true,
        });

        lenisRef.current = lenis;

        // Connect Lenis scroll events to GSAP ScrollTrigger
        lenis.on('scroll', ScrollTrigger.update);

        // Use GSAP ticker for Lenis RAF loop — single rAF loop for everything
        const tickerCallback = (time) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(tickerCallback);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(tickerCallback);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    return (
        <LenisContext.Provider value={lenisRef}>
            {children}
        </LenisContext.Provider>
    );
}
