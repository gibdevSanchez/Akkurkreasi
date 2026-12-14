import { Link } from '@inertiajs/react';
import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { CTA_BANNER_COPY, GLOBAL_COPY } from '@/data/akkur';
import { prefersReducedMotion, smoothScrollTo } from '@/lib/motion';
import { about, contact, home, services } from '@/routes';
import { MagneticPill } from './MagneticPill';

interface BigTypeFooterProps {
    showCtaBanner?: boolean;
}

const BIG_WORDMARK = 'AKKUR KREASI';

export function BigTypeFooter({ showCtaBanner = true }: BigTypeFooterProps) {
    const footerRef = useRef<HTMLElement | null>(null);

    const companyLinks = [
        { label: 'Beranda', href: home.url() },
        { label: 'Tentang Kami', href: about.url() },
        { label: 'Layanan', href: services.url() },
        { label: 'Kontak', href: contact.url() },
    ];

    useEffect(() => {
        if (
            typeof window === 'undefined' ||
            !footerRef.current ||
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
            if (cancelled || !footerRef.current) {
                return;
            }
            gsap.registerPlugin(ScrollTrigger);

            const ctx = gsap.context(() => {
                gsap.fromTo(
                    '[data-big-char]',
                    { yPercent: 108, opacity: 0.2 },
                    {
                        yPercent: 0,
                        opacity: 1,
                        stagger: 0.032,
                        duration: 0.9,
                        ease: 'power4.out',
                        scrollTrigger: {
                            trigger: '[data-big-type-wrap]',
                            start: 'top 94%',
                            once: true,
                        },
                    },
                );
            }, footerRef);

            cleanup = () => ctx.revert();
        })();

        return () => {
            cancelled = true;
            cleanup?.();
        };
    }, []);

    return (
        <footer
            ref={footerRef}
            data-theme="dark"
            className="relative overflow-hidden bg-[#39B29A] px-5 pt-20 pb-8 text-white md:px-10 md:pt-28 md:pb-10"
        >
            <div className="mx-auto max-w-6xl">
                {showCtaBanner && (
                    <div className="mb-16 rounded-[2.25rem] border border-white/25 bg-[#2B947F] p-8 md:p-14">
                        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                            <div className="max-w-2xl">
                                <h2 className="display-tight text-[clamp(2rem,4.8vw,4rem)] font-medium">
                                    {CTA_BANNER_COPY.heading}
                                </h2>
                                <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/90 md:text-base">
                                    {CTA_BANNER_COPY.description}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <MagneticPill
                                    size="lg"
                                    variant="light"
                                    href={contact.url()}
                                    cursorLabel="KONTAK"
                                >
                                    {CTA_BANNER_COPY.buttonLabel}
                                </MagneticPill>
                            </div>
                        </div>
                    </div>
                )}

                {/* Global Footer Columns (100% verbatim _global.md) */}
                <div className="grid grid-cols-1 gap-10 border-b border-white/20 pb-14 md:grid-cols-12">
                    <div className="md:col-span-4">
                        <Link
                            href={home.url()}
                            className="inline-flex flex-col items-start gap-4"
                        >
                            <div className="rounded-2xl bg-white px-4 py-2.5">
                                <img
                                    src="/images/akkur/logo-full.png"
                                    alt={GLOBAL_COPY.companyLegal}
                                    className="h-9 w-auto object-contain"
                                />
                            </div>
                            <p className="text-sm leading-relaxed text-white/90">
                                {GLOBAL_COPY.footerTagline}
                            </p>
                        </Link>

                        {/* Footer Social Icons */}
                        <div className="mt-6 flex items-center gap-2.5">
                            <a
                                href={GLOBAL_COPY.whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="WhatsApp"
                                data-cursor="WA"
                                className="liquid-orange inline-flex size-10 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white transition-colors hover:border-[#FDBA74]"
                            >
                                <MessageCircle className="size-4" />
                            </a>
                            <a
                                href={GLOBAL_COPY.emailMailto}
                                aria-label="Gmail"
                                data-cursor="EMAIL"
                                className="liquid-orange inline-flex size-10 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white transition-colors hover:border-[#FDBA74]"
                            >
                                <Mail className="size-4" />
                            </a>
                            <span
                                aria-label="LinkedIn"
                                title="LinkedIn"
                                className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/60"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.75"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="size-4"
                                    aria-hidden="true"
                                >
                                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                                    <rect width="4" height="12" x="2" y="9" />
                                    <circle cx="4" cy="4" r="2" />
                                </svg>
                            </span>
                            <span
                                aria-label="Instagram"
                                title="Instagram"
                                className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/60"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.75"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="size-4"
                                    aria-hidden="true"
                                >
                                    <rect
                                        width="20"
                                        height="20"
                                        x="2"
                                        y="2"
                                        rx="5"
                                        ry="5"
                                    />
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                    <line
                                        x1="17.5"
                                        x2="17.51"
                                        y1="6.5"
                                        y2="6.5"
                                    />
                                </svg>
                            </span>
                        </div>
                    </div>

                    <div className="md:col-span-3">
                        <h3 className="mb-4 font-mono text-[11px] tracking-[0.18em] text-white/75 uppercase">
                            {GLOBAL_COPY.footerCompanyHeading}
                        </h3>
                        <ul className="space-y-2.5 text-sm text-white/90">
                            {companyLinks.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="transition-colors hover:text-white hover:underline"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-3 text-sm text-white/90 md:col-span-5">
                        <h3 className="mb-4 font-mono text-[11px] tracking-[0.18em] text-white/75 uppercase">
                            {GLOBAL_COPY.footerContactHeading}
                        </h3>
                        <div className="flex items-start gap-3">
                            <MapPin className="mt-0.5 size-4 shrink-0 text-white/80" />
                            <p className="leading-relaxed">
                                {GLOBAL_COPY.footerAddress}
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <Mail className="size-4 shrink-0 text-white/80" />
                            <a
                                href={`mailto:${GLOBAL_COPY.emailDisplay}`}
                                className="transition-colors hover:text-white hover:underline"
                            >
                                {GLOBAL_COPY.emailDisplay}
                            </a>
                        </div>
                        <div className="flex flex-wrap items-center gap-5">
                            <a
                                href={`tel:${GLOBAL_COPY.phoneOffice.replace(/\s+/g, '')}`}
                                className="inline-flex items-center gap-2 transition-colors hover:text-white hover:underline"
                            >
                                <Phone className="size-4 text-white/80" />
                                <span>{GLOBAL_COPY.phoneOffice}</span>
                            </a>
                            <a
                                href={GLOBAL_COPY.whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 transition-colors hover:text-white hover:underline"
                            >
                                <MessageCircle className="size-4 text-white/80" />
                                <span>{GLOBAL_COPY.phoneMobile}</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright + Back to top */}
                <div className="mt-7 flex flex-col items-center justify-between gap-4 text-xs text-white/85 sm:flex-row">
                    <p>{GLOBAL_COPY.copyright}</p>
                    <button
                        type="button"
                        onClick={() => smoothScrollTo(0)}
                        data-cursor="TOP"
                        className="liquid-orange inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-white uppercase transition-colors hover:border-[#FDBA74]"
                    >
                        <span>Kembali ke Atas</span>
                        <ArrowUp className="size-3.5" />
                    </button>
                </div>
            </div>

            {/* Premotio Signature Monumental Edge-to-Edge Big Type */}
            <div
                data-big-type-wrap
                aria-hidden="true"
                className="mx-auto mt-10 max-w-[1440px] overflow-hidden pt-2 text-center select-none"
            >
                <div className="display-giant inline-flex flex-wrap justify-center text-[clamp(3.1rem,13.6vw,14.5rem)] leading-[0.9] font-semibold whitespace-nowrap text-white/95">
                    {BIG_WORDMARK.split('').map((char, idx) => (
                        <span
                            key={`${char}-${idx}`}
                            className="inline-block overflow-hidden"
                        >
                            <span data-big-char className="inline-block">
                                {char === ' ' ? '\u00A0' : char}
                            </span>
                        </span>
                    ))}
                </div>
            </div>
        </footer>
    );
}
