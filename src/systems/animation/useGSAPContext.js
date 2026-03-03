import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Creates a GSAP context scoped to a container ref.
 * Handles cleanup automatically on unmount.
 *
 * @param {Function} callback - receives (ctx) => { gsap.to(...) }
 * @param {React.RefObject} scopeRef - container ref to scope animations to
 * @param {Array} deps - dependency array
 */
export function useGSAPContext(callback, scopeRef, deps = []) {
    const ctxRef = useRef(null);

    useLayoutEffect(() => {
        ctxRef.current = gsap.context((self) => {
            callback(self);
        }, scopeRef);

        return () => {
            if (ctxRef.current) {
                ctxRef.current.revert();
            }
        };
    }, deps); // eslint-disable-line react-hooks/exhaustive-deps

    return ctxRef;
}
