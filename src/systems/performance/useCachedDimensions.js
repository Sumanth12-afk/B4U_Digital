import { useRef, useLayoutEffect, useCallback } from 'react';

/**
 * Caches an element's dimensions (width, height, top, left).
 * Recalculates on mount and on debounced resize. No reads during scroll.
 *
 * @param {React.RefObject} elRef - ref to the element to measure
 * @returns {{ width: number, height: number, top: number, left: number }}
 */
export function useCachedDimensions(elRef) {
    const dims = useRef({ width: 0, height: 0, top: 0, left: 0 });

    const measure = useCallback(() => {
        if (elRef.current) {
            const rect = elRef.current.getBoundingClientRect();
            dims.current = {
                width: rect.width,
                height: rect.height,
                top: rect.top + window.scrollY,
                left: rect.left + window.scrollX,
            };
        }
    }, [elRef]);

    useLayoutEffect(() => {
        measure();

        let timeout;
        const onResize = () => {
            clearTimeout(timeout);
            timeout = setTimeout(measure, 200);
        };

        window.addEventListener('resize', onResize);
        return () => {
            clearTimeout(timeout);
            window.removeEventListener('resize', onResize);
        };
    }, [measure]);

    return dims;
}
