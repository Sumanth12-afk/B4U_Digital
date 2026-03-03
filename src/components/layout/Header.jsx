import { useState, useCallback } from 'react';
import { useNavState } from '../nav/NavStateProvider';
import { HamburgerIcon } from '../nav/HamburgerIcon';
import { useViewportBreakpoint } from '../../systems/animation/useViewportBreakpoint';
import './Header.css';

/**
 * Fixed header — logo, inline links (desktop), hamburger.
 */
export function Header({ onMenuToggle, isMenuOpen, onCardNavToggle, isCardNavOpen }) {
    const navState = useNavState();
    const breakpoint = useViewportBreakpoint();

    const handleMenuClick = useCallback(() => {
        if (navState.isTransitioning()) return;
        onMenuToggle();
    }, [navState, onMenuToggle]);

    const handleServicesHover = useCallback(() => {
        if (navState.isTransitioning()) return;
        if (!isCardNavOpen) {
            onCardNavToggle();
        }
    }, [navState, isCardNavOpen, onCardNavToggle]);

    const handleServicesClick = useCallback(() => {
        if (navState.isTransitioning()) return;
        onCardNavToggle();
    }, [navState, onCardNavToggle]);

    return (
        <header className="header" role="banner">
            <div className="header__inner container">
                <a href="/" className="header__logo" aria-label="B4U Digital — Home">
                    B4U
                </a>

                {breakpoint !== 'mobile' && (
                    <nav className="header__nav" aria-label="Primary">
                        <a
                            href="#services"
                            className="header__link"
                            onMouseEnter={handleServicesHover}
                            onClick={(e) => {
                                e.preventDefault();
                                handleServicesClick();
                            }}
                            aria-haspopup="true"
                            aria-expanded={isCardNavOpen}
                        >
                            Services
                        </a>
                        <a
                            href="#work"
                            className="header__link"
                            onClick={(e) => {
                                e.preventDefault();
                                document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            Work
                        </a>
                        <a
                            href="#about"
                            className="header__link"
                            onClick={(e) => {
                                e.preventDefault();
                                document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            About
                        </a>
                    </nav>
                )}

                <HamburgerIcon isOpen={isMenuOpen} onClick={handleMenuClick} />
            </div>
        </header>
    );
}
