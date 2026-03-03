import { useRef, useLayoutEffect, useEffect, useCallback, useState } from 'react';
import gsap from 'gsap';
import { useNavState } from './NavStateProvider';
import { useReducedMotion } from '../../systems/animation/useReducedMotion';
import { NAV_TIMING, GSAP_EASE } from '../../systems/animation/motion.config';
import './CardNav.css';

const SERVICE_ITEMS = [
    {
        title: 'Performance Marketing',
        description: 'Paid search, social ads, and conversion-driven campaigns.',
    },
    {
        title: 'SEO & Content',
        description: 'Organic growth through technical SEO and editorial content.',
    },
    {
        title: 'Brand Strategy',
        description: 'Positioning, identity systems, and go-to-market planning.',
    },
    {
        title: 'Web Development',
        description: 'High-performance websites built for conversion.',
    },
    {
        title: 'Analytics & Data',
        description: 'Measurement frameworks, dashboards, and attribution.',
    },
    {
        title: 'Social Media',
        description: 'Community management, content calendars, and engagement.',
    },
];

/**
 * CardNav — desktop-only mega menu panel.
 * Pushes content down (not overlay). Grid-based, no cards.
 */
export function CardNav({ isOpen, onClose }) {
    const panelRef = useRef(null);
    const contentRef = useRef(null);
    const heightRef = useRef(0);
    const tlRef = useRef(null);
    const navState = useNavState();
    const prefersReduced = useReducedMotion();

    // Measure natural height
    useLayoutEffect(() => {
        if (!panelRef.current) return;
        // Temporarily show at auto height to measure
        const panel = panelRef.current;
        panel.style.height = 'auto';
        panel.style.visibility = 'hidden';
        panel.style.position = 'absolute';
        heightRef.current = panel.offsetHeight;
        panel.style.height = '0px';
        panel.style.visibility = '';
        panel.style.position = '';
    }, []);

    // Build timeline
    useLayoutEffect(() => {
        if (!panelRef.current || !contentRef.current) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ paused: true });

            if (prefersReduced) {
                tl.to(panelRef.current, {
                    height: heightRef.current,
                    duration: 0.01,
                    ease: 'none',
                });
                tl.to(contentRef.current, { opacity: 1, duration: 0.01, ease: 'none' }, '<');
            } else {
                tl.to(panelRef.current, {
                    height: heightRef.current,
                    opacity: 1,
                    duration: NAV_TIMING.cardnavExpandDuration,
                    ease: GSAP_EASE.out,
                });
                tl.fromTo(
                    contentRef.current,
                    { opacity: 0 },
                    { opacity: 1, duration: 0.3, ease: GSAP_EASE.out },
                    '<0.15'
                );
            }

            tlRef.current = tl;
        }, panelRef);

        return () => ctx.revert();
    }, [prefersReduced]);

    // Play / reverse
    useEffect(() => {
        if (!tlRef.current) return;

        if (isOpen) {
            navState.setState('cardnav-expanding');
            tlRef.current.timeScale(1).play().then(() => {
                navState.setState('cardnav-expanded');
            });
        } else if (navState.getState().startsWith('cardnav')) {
            navState.setState('cardnav-collapsing');
            tlRef.current.timeScale(1.2).reverse().then(() => {
                navState.setState('idle');
            });
        }
    }, [isOpen]);

    // Close on Escape
    useEffect(() => {
        if (!isOpen) return;
        const handleKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleKey);
        return () => document.removeEventListener('keydown', handleKey);
    }, [isOpen, onClose]);

    return (
        <div
            ref={panelRef}
            className="cardnav"
            role="menu"
            aria-expanded={isOpen}
            style={{ height: 0, opacity: 0, overflow: 'hidden' }}
        >
            <div ref={contentRef} className="cardnav__content container" style={{ opacity: 0 }}>
                <div className="cardnav__grid">
                    {SERVICE_ITEMS.map((item) => (
                        <a key={item.title} href="/services" className="cardnav__cell" role="menuitem">
                            <h3 className="cardnav__title">{item.title}</h3>
                            <p className="cardnav__desc">{item.description}</p>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}
