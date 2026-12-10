import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { PremotioLayout } from '@/components/premotio/PremotioLayout';
import { VelocityDistortionGallery } from '@/components/premotio/VelocityDistortionGallery';
import { WebGLCarousel3D } from '@/components/premotio/WebGLCarousel3D';
import {
    SERVICE_BUSINESS_ITEMS,
    SERVICES_COPY,
    TRAINING_ROOM_PHOTOS,
} from '@/data/akkur';
import { prefersReducedMotion } from '@/lib/motion';

function ServicesContent({ ready }: { ready: boolean }) {
    const wrapperRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (
            typeof window === 'undefined' ||
            !wrapperRef.current ||
            prefersReducedMotion()
        ) {
            return;
        }

        let cancelled = false;
        let cleanup: (() => void) | undefined;

        void (async () => {
            const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
                import('gsap'),
                import('gsap/ScrollTrigger'),
            ]);
            if (cancelled || !wrapperRef.current) {
                return;
            }
            gsap.registerPlugin(ScrollTrigger);

            const ctx = gsap.context(() => {
                gsap.utils
                    .toArray<HTMLElement>('[data-reveal]')
                    .forEach((el) => {
                        gsap.fromTo(
                            el,
                            { y: 32, opacity: 0 },
                            {
                                y: 0,
                                opacity: 1,
                                duration: 0.85,
                                ease: 'power3.out',
                                scrollTrigger: {
                                    trigger: el,
                                    start: 'top 88%',
                                    once: true,
                                },
                            },
                        );
                    });
            }, wrapperRef);

            cleanup = () => ctx.revert();
        })();

        return () => {
            cancelled = true;
            cleanup?.();
        };
    }, []);

    return (
        <div ref={wrapperRef}>
            {/* Editorial Hero — Layanan Kami */}
            <section
                data-theme="light"
                className="relative overflow-hidden bg-[#F3F4F6] px-5 pt-32 pb-20 text-[#16352F] md:px-10 md:pt-40 md:pb-24"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.35]"
                    style={{
                        backgroundImage:
                            'linear-gradient(to right, rgba(57,178,154,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(57,178,154,0.08) 1px, transparent 1px)',
                        backgroundSize: '96px 96px',
                        maskImage:
                            'radial-gradient(ellipse 80% 70% at 50% 35%, #000 35%, transparent 100%)',
                    }}
                />

                <div className="relative z-10 mx-auto max-w-6xl">
                    <h1 className="display-giant overflow-hidden pb-2 text-[clamp(2.8rem,7.2vw,6.2rem)] font-semibold">
                        <span
                            className={`block transition-transform duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                ready ? 'translate-y-0' : 'translate-y-[110%]'
                            }`}
                        >
                            {SERVICES_COPY.heading}
                        </span>
                    </h1>

                    <p
                        className={`mt-6 max-w-3xl text-base leading-relaxed text-[#45635D] transition-all delay-150 duration-700 md:text-xl ${
                            ready
                                ? 'translate-y-0 opacity-100'
                                : 'translate-y-5 opacity-0'
                        }`}
                    >
                        {SERVICES_COPY.intro}
                    </p>

                    {/* Bidang Usaha — Exact 8 Services from services.md */}
                    <div data-reveal className="mt-16">
                        <div className="mb-8 border-b border-[#39B29A]/20 pb-5">
                            <h2 className="display-tight text-[clamp(2rem,4.5vw,3.5rem)] font-medium">
                                {SERVICES_COPY.businessFieldsHeading}
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {SERVICE_BUSINESS_ITEMS.map((item) => (
                                <article
                                    key={item.index}
                                    data-cursor="LAYANAN"
                                    className="group flex flex-col justify-between rounded-[1.75rem] border border-[#39B29A]/18 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#39B29A]/45 hover:shadow-[0_24px_48px_-28px_rgba(22,53,47,0.22)]"
                                >
                                    <div>
                                        <div className="flex items-center justify-between">
                                            <span className="rounded-full border border-[#39B29A]/20 bg-[#F1FBF8] px-3 py-1 font-mono text-[11px] text-[#39B29A]">
                                                {item.index}
                                            </span>
                                            <span className="flex size-8 items-center justify-center rounded-full border border-[#39B29A]/25 text-[#39B29A] transition-all duration-300 group-hover:border-[#39B29A] group-hover:bg-[#39B29A] group-hover:text-white">
                                                <ArrowUpRight className="size-3.5" />
                                            </span>
                                        </div>
                                        <h3 className="display-tight mt-6 text-2xl font-medium">
                                            {item.title}
                                        </h3>
                                        <p className="mt-3 text-sm leading-relaxed text-[#45635D] md:text-[15px]">
                                            {item.description}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Program Pelatihan — Interactive 3D Carousel + All 14 Popup Posters + Keterangan */}
            <WebGLCarousel3D />

            {/* Ruang Pelatihan — Exact 4 Photos with Velocity Skew */}
            <VelocityDistortionGallery
                id="ruang-pelatihan"
                heading={SERVICES_COPY.trainingRoomsHeading}
                photos={TRAINING_ROOM_PHOTOS}
            />
        </div>
    );
}

export default function Services() {
    return (
        <PremotioLayout
            title={SERVICES_COPY.seoTitle}
            description={SERVICES_COPY.intro}
        >
            {(ready) => <ServicesContent ready={ready} />}
        </PremotioLayout>
    );
}
