import { useState, useEffect } from 'react';
import { BREAKPOINTS } from './motion.config';

/**
 * Returns the current breakpoint label: 'mobile', 'tablet', or 'desktop'.
 * Updates on resize (debounced).
 */
export function useViewportBreakpoint() {
    const getBreakpoint = () => {
        const w = window.innerWidth;
        if (w <= BREAKPOINTS.mobile) return 'mobile';
        if (w <= BREAKPOINTS.tablet) return 'tablet';
        return 'desktop';
    };

    const [breakpoint, setBreakpoint] = useState(() => {
        if (typeof window === 'undefined') return 'desktop';
        return getBreakpoint();
    });

    useEffect(() => {
        let timeout;
        const onResize = () => {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                setBreakpoint(getBreakpoint());
            }, 200);
        };
        window.addEventListener('resize', onResize);
        return () => {
            clearTimeout(timeout);
            window.removeEventListener('resize', onResize);
        };
    }, []);

    return breakpoint;
}
