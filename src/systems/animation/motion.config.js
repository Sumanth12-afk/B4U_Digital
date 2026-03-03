/* ============================================
   B4U Digital — Motion Configuration
   Single source of truth for all animation values
   ============================================ */

export const EASING = {
  out: 'cubic-bezier(0.22, 1, 0.36, 1)',
  inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
  in: 'cubic-bezier(0.55, 0.085, 0.68, 0.53)',
};

// GSAP-compatible easing (power equivalents)
export const GSAP_EASE = {
  out: 'power3.out',
  inOut: 'power2.inOut',
  in: 'power2.in',
};

export const DURATION = {
  micro: 0.18,
  standard: 0.45,
  macro: 0.8,
};

export const STAGGER = {
  navItems: 0.06,        // 60ms between nav items
  sectionContent: 0.08,  // 80ms between content stagger elements
};

export const SCROLL = {
  lenisLerp: 0.1,
  lenisDuration: 1.2,
};

export const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
  desktop: 1280,
};

// Maximum simultaneous animated elements
export const ANIMATION_LIMITS = {
  desktop: 16,
  mobile: 8,
};

// ScrollStack values
export const SCROLL_STACK = {
  recessScale: 0.96,
  recessOverlayOpacity: 0.3,
};

// Nav timing
export const NAV_TIMING = {
  menuOpenDuration: 0.6,
  menuCloseDuration: 0.42,    // 30% faster than open
  menuItemStagger: 0.06,
  menuItemDuration: 0.45,
  menuItemOffset: 0.2,        // delay after panel starts
  cardnavExpandDuration: 0.5,
  cardnavCollapseDuration: 0.4,
  hamburgerDuration: 0.3,
  maxNavDuration: 0.9,        // hard cap — no nav animation exceeds this
};
