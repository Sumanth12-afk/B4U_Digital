import { useRef, Children, cloneElement } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAPContext } from '../animation/useGSAPContext';
import { useViewportBreakpoint } from '../animation/useViewportBreakpoint';
import { useReducedMotion } from '../animation/useReducedMotion';
import { SCROLL_STACK, GSAP_EASE } from '../animation/motion.config';
import './ScrollStack.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * ScrollStack — stacked full-viewport sections with sticky positioning.
 * Desktop: sections stack with subtle scale and darkening.
 * Mobile: disabled — sections render in normal document flow with simple fade-in.
 */
export function ScrollStack({ children }) {
    const containerRef = useRef(null);
    const breakpoint = useViewportBreakpoint();
    const prefersReduced = useReducedMotion();
    const isMobile = breakpoint === 'mobile';
    const isDisabled = isMobile || prefersReduced;

    // Desktop stacking behavior
    useGSAPContext(
        () => {
            if (isDisabled || !containerRef.current) return;

            const sections = containerRef.current.querySelectorAll('.scroll-stack__section');

            sections.forEach((section, i) => {
                // Each section is sticky and gets a dark overlay when the next section covers it
                const overlay = section.querySelector('.scroll-stack__overlay');

                if (i < sections.length - 1) {
                    // This section recedes as the next one enters
                    ScrollTrigger.create({
                        trigger: section,
                        start: 'top top',
                        end: 'bottom top',
                        pin: true,
                        pinSpacing: true,
                        scrub: true,
                        onUpdate: (self) => {
                            const progress = self.progress;
                            gsap.set(section.querySelector('.scroll-stack__inner'), {
                                scale: 1 - progress * (1 - SCROLL_STACK.recessScale),
                            });
                            if (overlay) {
                                gsap.set(overlay, {
                                    opacity: progress * SCROLL_STACK.recessOverlayOpacity,
                                });
                            }
                        },
                    });
                }
            });
        },
        containerRef,
        [isDisabled]
    );

    // Mobile: simple IntersectionObserver fade-in
    useGSAPContext(
        () => {
            if (!isDisabled || !containerRef.current) return;

            const sections = containerRef.current.querySelectorAll('.scroll-stack__section');

            sections.forEach((section) => {
                const inner = section.querySelector('.scroll-stack__inner');
                gsap.set(inner, { opacity: 0, y: 24 });

                ScrollTrigger.create({
                    trigger: section,
                    start: 'top 85%',
                    once: true,
                    onEnter: () => {
                        gsap.to(inner, {
                            opacity: 1,
                            y: 0,
                            duration: 0.4,
                            ease: GSAP_EASE.out,
                        });
                    },
                });
            });
        },
        containerRef,
        [isDisabled]
    );

    return (
        <div
            ref={containerRef}
            className={`scroll-stack ${isDisabled ? 'scroll-stack--disabled' : ''}`}
        >
            {Children.map(children, (child, i) => (
                <div className="scroll-stack__section" key={i}>
                    <div className="scroll-stack__inner">
                        {child}
                    </div>
                    {!isDisabled && <div className="scroll-stack__overlay" />}
                </div>
            ))}
        </div>
    );
}
