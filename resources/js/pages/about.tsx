import { useEffect, useRef, useState } from 'react';
import { PremotioLayout } from '@/components/premotio/PremotioLayout';
import {
    ABOUT_BUSINESS_GROUPS,
    ABOUT_COPY,
    COMPANY_ADVANTAGES,
    COMPANY_VALUES,
} from '@/data/akkur';
import { prefersReducedMotion } from '@/lib/motion';

function AboutContent({ ready }: { ready: boolean }) {
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const [hoveredValue, setHoveredValue] = useState(0);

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
                            { y: 34, opacity: 0 },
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
            {/* Editorial Hero — Tentang Kami */}
            <section
                data-theme="light"
                className="relative overflow-hidden bg-[#F3F4F6] px-5 pt-32 pb-20 text-[#16352F] md:px-10 md:pt-40 md:pb-28"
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
                            {ABOUT_COPY.heading}
                        </span>
                    </h1>

                    <p
                        className={`mt-6 max-w-3xl text-base leading-relaxed text-[#45635D] transition-all delay-150 duration-700 md:text-xl ${
                            ready
                                ? 'translate-y-0 opacity-100'
                                : 'translate-y-5 opacity-0'
                        }`}
                    >
                        {ABOUT_COPY.intro}
                    </p>

                    {/* Siapa Kami & Visi Misi */}
                    <div
                        data-reveal
                        className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12"
                    >
                        <article className="group paper-card-shadow liquid-orange rounded-[2rem] border border-[#39B29A]/20 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:border-[#F97316] md:p-10 lg:col-span-5">
                            <span className="font-mono text-[11px] tracking-[0.18em] text-[#39B29A] transition-colors duration-500 group-hover:text-white/85">
                                01
                            </span>
                            <h2 className="display-tight mt-4 text-3xl font-medium transition-colors duration-500 group-hover:text-white">
                                {ABOUT_COPY.whoWeAreHeading}
                            </h2>
                            <p className="mt-4 text-sm leading-relaxed text-[#45635D] transition-colors duration-500 group-hover:text-white/90 md:text-[15px]">
                                {ABOUT_COPY.whoWeAreDescription}
                            </p>
                        </article>

                        <article className="group paper-card-shadow liquid-orange rounded-[2rem] border border-[#39B29A] bg-[#39B29A] p-8 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#FDBA74] md:p-10 lg:col-span-7">
                            <span className="font-mono text-[11px] tracking-[0.18em] text-white/75">
                                02
                            </span>
                            <h2 className="display-tight mt-4 text-3xl font-medium">
                                {ABOUT_COPY.visionMissionHeading}
                            </h2>
                            <p className="mt-4 text-sm leading-relaxed text-white/90 md:text-[15px]">
                                {ABOUT_COPY.visionMissionDescription}
                            </p>
                        </article>
                    </div>
                </div>
            </section>

            {/* Bidang Usaha — Brand Teal Showcase */}
            <section
                data-theme="dark"
                className="bg-[#39B29A] px-5 py-20 text-white md:px-10 md:py-28"
            >
                <div className="mx-auto max-w-6xl">
                    <h2
                        data-reveal
                        className="display-tight text-[clamp(2.2rem,5vw,4.1rem)] font-medium"
                    >
                        {ABOUT_COPY.businessFieldsHeading}
                    </h2>

                    <div
                        data-reveal
                        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
                    >
                        {ABOUT_BUSINESS_GROUPS.map((group) => (
                            <div
                                key={group.index}
                                className="group liquid-orange rounded-[2rem] border border-white/25 bg-[#2B947F] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#FDBA74] md:p-10"
                            >
                                <span className="inline-block rounded-full border border-white/25 bg-white/15 px-3 py-1 font-mono text-[11px] text-white">
                                    {group.index}
                                </span>
                                <h3 className="display-tight mt-5 text-2xl font-medium md:text-3xl">
                                    {group.title}
                                </h3>
                                <ul className="mt-6 space-y-3 border-t border-white/20 pt-6">
                                    {group.items.map((item) => (
                                        <li
                                            key={item}
                                            className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white"
                                        >
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Nilai Perusahaan (A-K-K-U-R) & Keunggulan Kami */}
            <section
                data-theme="light"
                className="bg-[#F3F4F6] px-5 py-20 text-[#16352F] md:px-10 md:py-28"
            >
                <div className="mx-auto max-w-6xl">
                    {/* Nilai Perusahaan */}
                    <div data-reveal>
                        <h2 className="display-tight text-[clamp(2.2rem,5vw,4.1rem)] font-medium">
                            {ABOUT_COPY.valuesHeading}
                        </h2>

                        <div className="paper-card-shadow mt-8 overflow-hidden rounded-[2rem] border border-[#39B29A]/20 bg-white">
                            {COMPANY_VALUES.map((val, idx) => {
                                const isActive = hoveredValue === idx;
                                return (
                                    <div
                                        key={`${val.letter}-${val.word}`}
                                        onMouseEnter={() =>
                                            setHoveredValue(idx)
                                        }
                                        onClick={() => setHoveredValue(idx)}
                                        data-cursor={val.word.toUpperCase()}
                                        className={`cursor-pointer border-b border-[#39B29A]/18 px-6 py-6 transition-colors duration-500 last:border-b-0 md:px-9 md:py-7 ${
                                            isActive
                                                ? 'bg-[#39B29A] text-white'
                                                : 'bg-white text-[#16352F] hover:bg-[#F1FBF8]'
                                        }`}
                                    >
                                        <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-12">
                                            <div className="flex items-baseline gap-5 md:col-span-5">
                                                <span
                                                    className={`display-giant text-4xl font-semibold transition-transform duration-500 md:text-5xl ${
                                                        isActive
                                                            ? 'translate-x-1 text-white'
                                                            : 'text-[#39B29A]/45'
                                                    }`}
                                                >
                                                    {val.letter}
                                                </span>
                                                <h3 className="display-tight text-2xl font-medium md:text-3xl">
                                                    {val.word}
                                                </h3>
                                            </div>
                                            <p
                                                className={`text-sm leading-relaxed transition-colors md:col-span-7 md:text-[15px] ${
                                                    isActive
                                                        ? 'text-white/92'
                                                        : 'text-[#45635D]'
                                                }`}
                                            >
                                                {val.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Keunggulan Kami */}
                    <div data-reveal className="mt-20">
                        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                            <h2 className="display-tight text-[clamp(2.2rem,5vw,4rem)] font-medium">
                                {ABOUT_COPY.advantagesHeading}
                            </h2>
                            <p className="max-w-lg text-sm leading-relaxed text-[#45635D] md:text-[15px]">
                                {ABOUT_COPY.advantagesIntro}
                            </p>
                        </div>

                        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {COMPANY_ADVANTAGES.map((adv) => (
                                <article
                                    key={adv.index}
                                    className="group liquid-orange rounded-[1.75rem] border border-[#39B29A]/18 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#F97316] hover:shadow-lg"
                                >
                                    <span className="font-mono text-xs text-[#39B29A] transition-colors duration-500 group-hover:text-white/85">
                                        {adv.index}
                                    </span>
                                    <h3 className="display-tight mt-4 text-xl font-medium transition-colors duration-500 group-hover:text-white">
                                        {adv.title}
                                    </h3>
                                    <p className="mt-2.5 text-sm leading-relaxed text-[#45635D] transition-colors duration-500 group-hover:text-white/90">
                                        {adv.description}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default function About() {
    return (
        <PremotioLayout
            title={ABOUT_COPY.seoTitle}
            description={ABOUT_COPY.intro}
        >
            {(ready) => <AboutContent ready={ready} />}
        </PremotioLayout>
    );
}
