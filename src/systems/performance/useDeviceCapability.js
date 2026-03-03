import { useMemo } from 'react';

/**
 * Detects device capability level for animation decisions.
 * Returns 'low' | 'standard' | 'high'.
 *
 * low: ≤4 cores or ≤4GB memory — simplify all animations
 * standard: typical devices — full animations
 * high: powerful devices — optional enhancements
 */
export function useDeviceCapability() {
    return useMemo(() => {
        if (typeof navigator === 'undefined') return 'standard';

        const cores = navigator.hardwareConcurrency || 4;
        const memory = navigator.deviceMemory || 4; // deviceMemory is Chrome-only

        if (cores <= 4 || memory <= 4) return 'low';
        if (cores >= 8 && memory >= 8) return 'high';
        return 'standard';
    }, []);
}
