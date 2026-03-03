import { useRef } from 'react';
import { NAV_TIMING, GSAP_EASE } from '../../systems/animation/motion.config';
import './HamburgerIcon.css';

/**
 * Animated hamburger icon — two lines morphing to X.
 * Pure CSS transition, no GSAP needed for this micro-interaction.
 */
export function HamburgerIcon({ isOpen, onClick }) {
    const btnRef = useRef(null);

    return (
        <button
            ref={btnRef}
            className={`hamburger ${isOpen ? 'hamburger--open' : ''}`}
            onClick={onClick}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
        >
            <span className="hamburger__line hamburger__line--top" />
            <span className="hamburger__line hamburger__line--bottom" />
        </button>
    );
}
