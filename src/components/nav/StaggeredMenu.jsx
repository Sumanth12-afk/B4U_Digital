import { useRef, useLayoutEffect, useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { useNavState } from './NavStateProvider';
import { useLenis } from '../../systems/scroll/PageWrapper';
import { useReducedMotion } from '../../systems/animation/useReducedMotion';
import { useDeviceCapability } from '../../systems/performance/useDeviceCapability';
import { NAV_TIMING, GSAP_EASE } from '../../systems/animation/motion.config';
import './StaggeredMenu.css';

const NAV_ITEMS = [
    { label: 'Home', href: '#hero' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
];

/**
 * Full-screen overlay navigation with staggered item reveal.
 * Cinematic, restrained, accessible.
 */
export function StaggeredMenu({ isOpen, onClose }) {
    const containerRef = useRef(null);
    const tlRef = useRef(null);
    const navState = useNavState();
    const lenisRef = useLenis();
    const prefersReduced = useReducedMotion();
    const capability = useDeviceCapability();
    const scrollYRef = useRef(0);
    const hasOpenedRef = useRef(false);
    const pendingScrollRef = useRef(null);

    // Build timeline once
    useLayoutEffect(() => {
        if (!containerRef.current) return;

        const backdrop = containerRef.current.querySelector('.staggered-menu__backdrop');
        const panel = containerRef.current.querySelector('.staggered-menu__panel');
        const items = containerRef.current.querySelectorAll('.staggered-menu__item');
        const secondary = containerRef.current.querySelector('.staggered-menu__secondary');

        if (!backdrop || !panel || items.length === 0) return;

        // Set initial states via GSAP (not CSS) to avoid conflicts
        gsap.set(backdrop, { opacity: 0 });
        gsap.set(panel, { xPercent: 100, visibility: 'visible' });
        gsap.set(items, { y: 40, opacity: 0 });
        if (secondary) gsap.set(secondary, { opacity: 0 });

        const tl = gsap.timeline({ paused: true });

        if (prefersReduced || capability === 'low') {
            tl.to(backdrop, { opacity: 1, duration: 0.2, ease: 'none' });
            tl.to(panel, { xPercent: 0, duration: 0.2, ease: 'none' }, '<');
            tl.to(items, { opacity: 1, y: 0, duration: 0.15, ease: 'none', stagger: 0 }, '<0.1');
            if (secondary) {
                tl.to(secondary, { opacity: 1, duration: 0.15, ease: 'none' }, '<');
            }
        } else {
            tl.to(backdrop, { opacity: 1, duration: 0.4, ease: GSAP_EASE.inOut });
            tl.to(panel, { xPercent: 0, duration: NAV_TIMING.menuOpenDuration, ease: GSAP_EASE.out }, '<');
            tl.to(
                items,
                {
                    y: 0,
                    opacity: 1,
                    duration: NAV_TIMING.menuItemDuration,
                    ease: GSAP_EASE.out,
                    stagger: NAV_TIMING.menuItemStagger,
                },
                `<${NAV_TIMING.menuItemOffset}`
            );
            if (secondary) {
                tl.to(secondary, { opacity: 1, duration: 0.3, ease: GSAP_EASE.out }, '>');
            }
        }

        tlRef.current = tl;

        return () => {
            tl.kill();
            // Reset inline styles
            gsap.set([backdrop, panel, ...items], { clearProps: 'all' });
            if (secondary) gsap.set(secondary, { clearProps: 'all' });
        };
    }, [prefersReduced, capability]);

    // Play / reverse based on isOpen
    useEffect(() => {
        if (!tlRef.current) return;

        if (isOpen) {
            hasOpenedRef.current = true;

            // Lock scroll
            scrollYRef.current = window.scrollY;
            document.body.style.top = `-${scrollYRef.current}px`;
            document.body.classList.add('scroll-locked');
            if (lenisRef?.current) lenisRef.current.stop();

            navState.setState('staggered-opening');
            tlRef.current.timeScale(1).play().then(() => {
                navState.setState('staggered-open');
            });
        } else if (hasOpenedRef.current) {
            // Only reverse if the menu has been opened at least once
            navState.setState('staggered-closing');
            tlRef.current.timeScale(1.4).reverse().then(() => {
                // Unlock scroll
                document.body.classList.remove('scroll-locked');
                document.body.style.top = '';
                window.scrollTo(0, scrollYRef.current);
                if (lenisRef?.current) lenisRef.current.start();

                navState.setState('idle');

                // Scroll to pending target after unlock
                if (pendingScrollRef.current) {
                    const target = document.querySelector(pendingScrollRef.current);
                    pendingScrollRef.current = null;
                    if (target) {
                        setTimeout(() => {
                            target.scrollIntoView({ behavior: 'smooth' });
                        }, 50);
                    }
                }
            });
        }
    }, [isOpen]);

    // Focus trap
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose();
                return;
            }

            if (e.key === 'Tab') {
                const focusable = containerRef.current?.querySelectorAll(
                    'a[href], button:not([disabled])'
                );
                if (!focusable || focusable.length === 0) return;

                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    return createPortal(
        <div
            ref={containerRef}
            className="staggered-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            style={{ pointerEvents: isOpen ? 'auto' : 'none' }}
        >
            <div className="staggered-menu__backdrop" onClick={onClose} />
            <nav className="staggered-menu__panel">
                <ul className="staggered-menu__list">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.href} className="staggered-menu__item">
                            <a
                                href={item.href}
                                className="staggered-menu__link"
                                onClick={(e) => {
                                    e.preventDefault();
                                    pendingScrollRef.current = item.href;
                                    onClose();
                                }}
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="staggered-menu__secondary">
                    <div className="staggered-menu__contact">
                        <p className="overline">Get in touch</p>
                        <a href="mailto:hello@b4udigital.com" className="staggered-menu__email">
                            hello@b4udigital.com
                        </a>
                    </div>
                </div>
            </nav>
        </div>,
        document.body
    );
}
