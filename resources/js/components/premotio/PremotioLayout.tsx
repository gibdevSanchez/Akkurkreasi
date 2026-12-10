import { Head } from '@inertiajs/react';
import { type ReactNode, useCallback, useEffect, useState } from 'react';
import {
    prefersReducedMotion,
    scrollState,
    setLenisInstance,
} from '@/lib/motion';
import { BigTypeFooter } from './BigTypeFooter';
import { Navbar } from './Navbar';
import { Preloader } from './Preloader';

interface PremotioLayoutProps {
    title: string;
    description?: string;
    showCtaBanner?: boolean;
    children: (ready: boolean) => ReactNode;
}

export function PremotioLayout({
    title,
    description,
    showCtaBanner = true,
    children,
}: PremotioLayoutProps) {
    const [ready, setReady] = useState(false);

    const handlePreloaderComplete = useCallback(() => {
        setReady(true);
    }, []);

    useEffect(() => {
        if (typeof window === 'undefined') {
            return;
        }

        // Reset scroll cleanly when mounting a new Inertia page
        window.scrollTo(0, 0);
        scrollState.y = 0;
        scrollState.velocity = 0;
        scrollState.smoothVelocity = 0;
        scrollState.progress = 0;

        if (prefersReducedMotion()) {
            const onScroll = () => {
                const max = Math.max(
                    1,
                    document.documentElement.scrollHeight - window.innerHeight,
                );
                scrollState.y = window.scrollY;
                scrollState.progress = window.scrollY / max;
                scrollState.velocity = 0;
                scrollState.smoothVelocity = 0;
            };
            window.addEventListener('scroll', onScroll, { passive: true });
            return () => window.removeEventListener('scroll', onScroll);
        }

        let destroyed = false;
        let cleanupFn: (() => void) | undefined;

        void (async () => {
            const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] =
                await Promise.all([
                    import('lenis'),
                    import('gsap'),
                    import('gsap/ScrollTrigger'),
                ]);

            if (destroyed) {
                return;
            }

            gsap.registerPlugin(ScrollTrigger);

            const lenis = new Lenis({
                lerp: 0.082,
                duration: 1.25,
                smoothWheel: true,
                wheelMultiplier: 0.95,
                touchMultiplier: 1.5,
                autoRaf: false,
            });

            setLenisInstance(lenis);

            lenis.on('scroll', (instance) => {
                scrollState.y = instance.scroll;
                scrollState.velocity = instance.velocity;
                scrollState.progress = instance.progress;
                scrollState.direction = instance.direction;
                ScrollTrigger.update();
            });

            const updateTick = (time: number) => {
                lenis.raf(time * 1000);
                scrollState.smoothVelocity +=
                    (scrollState.velocity - scrollState.smoothVelocity) * 0.14;
                if (Math.abs(scrollState.smoothVelocity) < 0.01) {
                    scrollState.smoothVelocity = 0;
                }
            };

            gsap.ticker.add(updateTick);
            gsap.ticker.lagSmoothing(0);
            ScrollTrigger.refresh();

            cleanupFn = () => {
                gsap.ticker.remove(updateTick);
                setLenisInstance(null);
                lenis.destroy();
            };
        })();

        return () => {
            destroyed = true;
            cleanupFn?.();
        };
    }, []);

    return (
        <>
            <Head title={title}>
                {description && (
                    <meta name="description" content={description} />
                )}
            </Head>

            <Preloader onComplete={handlePreloaderComplete} />
            <div aria-hidden="true" className="premotio-grain" />

            <Navbar />

            <main>{children(ready)}</main>

            <BigTypeFooter showCtaBanner={showCtaBanner} />
        </>
    );
}
