import { createContext, useContext, useRef, useCallback, useMemo } from 'react';

/**
 * Navigation state machine.
 *
 * Valid states:
 *   'idle'
 *   'staggered-opening' | 'staggered-open' | 'staggered-closing'
 *   'cardnav-expanding' | 'cardnav-expanded' | 'cardnav-collapsing'
 *
 * Transitional states (opening/closing/expanding/collapsing) block all nav triggers.
 */

const NavStateContext = createContext(null);

export function useNavState() {
    return useContext(NavStateContext);
}

export function NavStateProvider({ children }) {
    const stateRef = useRef('idle');
    const listenersRef = useRef(new Set());

    const getState = useCallback(() => stateRef.current, []);

    const setState = useCallback((newState) => {
        stateRef.current = newState;
        listenersRef.current.forEach((fn) => fn(newState));
    }, []);

    const subscribe = useCallback((fn) => {
        listenersRef.current.add(fn);
        return () => listenersRef.current.delete(fn);
    }, []);

    const isTransitioning = useCallback(() => {
        const s = stateRef.current;
        return (
            s === 'staggered-opening' ||
            s === 'staggered-closing' ||
            s === 'cardnav-expanding' ||
            s === 'cardnav-collapsing'
        );
    }, []);

    const canOpenStaggered = useCallback(() => {
        const s = stateRef.current;
        return s === 'idle';
    }, []);

    const canOpenCardNav = useCallback(() => {
        const s = stateRef.current;
        return s === 'idle';
    }, []);

    const value = useMemo(
        () => ({ getState, setState, subscribe, isTransitioning, canOpenStaggered, canOpenCardNav }),
        [getState, setState, subscribe, isTransitioning, canOpenStaggered, canOpenCardNav]
    );

    return (
        <NavStateContext.Provider value={value}>
            {children}
        </NavStateContext.Provider>
    );
}
