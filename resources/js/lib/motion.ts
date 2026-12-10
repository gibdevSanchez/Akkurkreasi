import type Lenis from 'lenis';

export interface ScrollRuntimeState {
    y: number;
    velocity: number;
    smoothVelocity: number;
    progress: number;
    direction: number;
}

export const scrollState: ScrollRuntimeState = {
    y: 0,
    velocity: 0,
    smoothVelocity: 0,
    progress: 0,
    direction: 1,
};

let activeLenis: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null): void {
    activeLenis = instance;
}

export function getLenisInstance(): Lenis | null {
    return activeLenis;
}

export function smoothScrollTo(
    target: string | number | HTMLElement,
    offset = 0,
): void {
    if (typeof window === 'undefined') {
        return;
    }

    if (activeLenis) {
        activeLenis.scrollTo(target, {
            offset,
            duration: 1.35,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        return;
    }

    if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'smooth' });
        return;
    }

    const el =
        typeof target === 'string' ? document.querySelector(target) : target;

    if (el instanceof HTMLElement) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

export function prefersReducedMotion(): boolean {
    if (typeof window === 'undefined') {
        return false;
    }

    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
