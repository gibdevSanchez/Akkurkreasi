import { useEffect, useRef, useState } from 'react';
import { GLOBAL_COPY } from '@/data/akkur';
import { prefersReducedMotion } from '@/lib/motion';

interface PreloaderProps {
    onComplete?: () => void;
}

let preloaderPlayedInSession = false;

export function Preloader({ onComplete }: PreloaderProps) {
    const [count, setCount] = useState(preloaderPlayedInSession ? 100 : 0);
    const [dismissed, setDismissed] = useState(preloaderPlayedInSession);
    const [exiting, setExiting] = useState(false);
    const completedRef = useRef(preloaderPlayedInSession);

    useEffect(() => {
        if (typeof window === 'undefined') {
            return;
        }

        if (preloaderPlayedInSession || prefersReducedMotion()) {
            preloaderPlayedInSession = true;
            setDismissed(true);
            onComplete?.();
            return;
        }

        const startTime = performance.now();
        const duration = 880;
        let rafId = 0;

        const tick = (now: number) => {
            const raw = Math.min(1, (now - startTime) / duration);
            const eased = raw === 1 ? 1 : 1 - Math.pow(2, -9 * raw);
            setCount(Math.round(eased * 100));

            if (raw < 1) {
                rafId = window.requestAnimationFrame(tick);
            } else if (!completedRef.current) {
                completedRef.current = true;
                preloaderPlayedInSession = true;
                setExiting(true);
                window.setTimeout(() => {
                    setDismissed(true);
                    onComplete?.();
                }, 620);
            }
        };

        rafId = window.requestAnimationFrame(tick);

        return () => {
            window.cancelAnimationFrame(rafId);
        };
    }, [onComplete]);

    if (dismissed) {
        return null;
    }

    return (
        <div
            aria-hidden={exiting}
            className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#39B29A] px-6 py-8 text-white transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] md:px-12 md:py-10 ${
                exiting
                    ? 'pointer-events-none -translate-y-full rounded-b-[40px] opacity-95'
                    : 'translate-y-0 opacity-100'
            }`}
        >
            <div className="flex items-center justify-between text-[11px] tracking-[0.18em] text-white/80 uppercase">
                <span className="font-mono">{GLOBAL_COPY.companyLegal}</span>
                <span className="hidden font-mono sm:inline">
                    {GLOBAL_COPY.footerTagline}
                </span>
            </div>

            <div className="my-auto flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
                <div className="overflow-hidden">
                    <h2 className="display-giant text-[clamp(2.75rem,8vw,7rem)] font-medium text-white">
                        Akkur Kreasi
                    </h2>
                </div>

                <div className="flex items-baseline gap-2 font-mono">
                    <span className="display-giant text-[clamp(3.25rem,8vw,6.75rem)] font-light tabular-nums">
                        {String(count).padStart(3, '0')}
                    </span>
                    <span className="text-sm text-white/80">%</span>
                </div>
            </div>

            <div className="space-y-3">
                <div className="h-[1px] w-full overflow-hidden bg-white/30">
                    <div
                        className="h-full origin-left bg-white transition-transform duration-100 ease-out"
                        style={{ transform: `scaleX(${count / 100})` }}
                    />
                </div>
                <div className="flex items-center justify-between font-mono text-[11px] text-white/85">
                    <span>{GLOBAL_COPY.companyName}</span>
                    <span>{GLOBAL_COPY.emailDisplay}</span>
                </div>
            </div>
        </div>
    );
}
