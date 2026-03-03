import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAPContext } from '../../systems/animation/useGSAPContext';
import { useReducedMotion } from '../../systems/animation/useReducedMotion';
import { GSAP_EASE, DURATION } from '../../systems/animation/motion.config';
import ScrollReveal from '../ui/ScrollReveal';

/**
 * Hero section — cinematic entrance with full-bleed background image.
 */
export function Hero() {
    const sectionRef = useRef(null);
    const prefersReduced = useReducedMotion();

    useGSAPContext(
        () => {
            if (prefersReduced || !sectionRef.current) return;

            const sub = sectionRef.current.querySelector('.hero__sub');
            const cta = sectionRef.current.querySelector('.hero__cta');
            const overline = sectionRef.current.querySelector('.hero__overline');

            const tl = gsap.timeline({ delay: 0.3 });

            tl.fromTo(
                overline,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: DURATION.standard, ease: GSAP_EASE.out }
            );

            tl.fromTo(
                sub,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: DURATION.standard, ease: GSAP_EASE.out },
                '-=0.2'
            );

            tl.fromTo(
                cta,
                { opacity: 0 },
                { opacity: 1, duration: DURATION.standard, ease: GSAP_EASE.out },
                '-=0.1'
            );
        },
        sectionRef,
        [prefersReduced]
    );

    return (
        <section ref={sectionRef} className="section section--hero section--dark hero" id="hero">
            <div className="hero__bg">
                <img src="/images/hero-bg.png" alt="" className="hero__bg-img" />
                <div className="hero__bg-overlay" />
            </div>
            <div className="container hero__content">
                <p className="overline hero__overline">Digital Marketing Agency</p>
                <ScrollReveal
                    baseOpacity={0.15}
                    enableBlur
                    baseRotation={2}
                    blurStrength={3}
                    containerClassName="hero__headline-wrap"
                    textClassName="hero__headline"
                >
                    We build brands that perform and endure.
                </ScrollReveal>
                <p className="hero__sub">
                    Performance marketing, brand strategy, and technology for growth-stage
                    companies across the US and India.
                </p>
                <div className="hero__cta">
                    <a href="/contact" className="btn btn--primary">Start a project</a>
                    <a href="/work" className="btn btn--outline">View our work</a>
                </div>
            </div>
        </section>
    );
}
