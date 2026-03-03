import { useRef, useEffect } from 'react';

/**
 * Returns a ref containing normalized scroll progress (0–1) for the entire page.
 * Updated via rAF, never triggers re-render.
 */
export function useScrollProgress() {
    const progress = useRef(0);

    useEffect(() => {
        let rafId;

        const update = () => {
            const scrollY = window.scrollY || window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            progress.current = docHeight > 0 ? scrollY / docHeight : 0;
            rafId = requestAnimationFrame(update);
        };

        rafId = requestAnimationFrame(update);
        return () => cancelAnimationFrame(rafId);
    }, []);

    return progress;
}
