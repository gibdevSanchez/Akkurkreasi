import { Link, usePage } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GLOBAL_COPY, HOME_COPY } from '@/data/akkur';
import { scrollState } from '@/lib/motion';
import { about, contact, home, services } from '@/routes';
import { MagneticPill } from './MagneticPill';

export function Navbar() {
    const page = usePage();
    const currentUrl = page.url.split('?')[0] || '/';

    const [scrolled, setScrolled] = useState(false);
    const [overDark, setOverDark] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const navLinks = [
        { label: 'Beranda', href: home.url() },
        { label: 'Tentang Kami', href: about.url() },
        { label: 'Layanan', href: services.url() },
        { label: 'Kontak', href: contact.url() },
    ];

    useEffect(() => {
        if (typeof window === 'undefined') {
            return;
        }

        let rafId = 0;
        const sync = () => {
            const y = scrollState.y || window.scrollY;
            setScrolled(y > 32);

            const darkSections = document.querySelectorAll<HTMLElement>(
                '[data-theme="dark"]',
            );
            let inDark = false;
            darkSections.forEach((section) => {
                const rect = section.getBoundingClientRect();
                if (rect.top <= 72 && rect.bottom >= 72) {
                    inDark = true;
                }
            });
            setOverDark(inDark);

            rafId = window.requestAnimationFrame(sync);
        };

        rafId = window.requestAnimationFrame(sync);
        return () => window.cancelAnimationFrame(rafId);
    }, []);

    const isActive = (href: string) => {
        if (href === '/') {
            return currentUrl === '/';
        }
        return currentUrl === href || currentUrl.startsWith(`${href}/`);
    };

    return (
        <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8 md:pt-5">
            <nav
                aria-label="Navigasi utama"
                className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-500 ease-out md:px-4 ${
                    overDark
                        ? 'border-white/25 bg-[#2A8F7B]/85 text-white shadow-[0_18px_40px_-20px_rgba(14,72,61,0.45)] backdrop-blur-xl'
                        : scrolled
                          ? 'border-[#39B29A]/20 bg-white/82 text-[#16352F] shadow-[0_18px_40px_-24px_rgba(22,53,47,0.2)] backdrop-blur-xl'
                          : 'border-[#39B29A]/15 bg-white/65 text-[#16352F] backdrop-blur-md'
                }`}
            >
                <Link
                    href={home.url()}
                    data-cursor="BERANDA"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-full py-1 pr-3 pl-1.5"
                >
                    <span
                        className={`flex size-8 items-center justify-center overflow-hidden rounded-full border p-1 transition-colors ${
                            overDark
                                ? 'border-white/25 bg-white'
                                : 'border-[#39B29A]/20 bg-white'
                        }`}
                    >
                        <img
                            src="/images/akkur/logo-mark.png"
                            alt={GLOBAL_COPY.companyLegal}
                            className="size-full object-contain"
                        />
                    </span>
                    <span className="text-[14px] font-semibold tracking-[-0.03em]">
                        {GLOBAL_COPY.companyName}
                    </span>
                </Link>

                <div className="hidden items-center gap-1 lg:flex">
                    {navLinks.map((item) => {
                        const active = isActive(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                data-cursor="BUKA"
                                className={`rounded-full px-4 py-1.5 text-[13px] font-medium tracking-[-0.015em] transition-colors ${
                                    active
                                        ? overDark
                                            ? 'bg-white text-[#16352F]'
                                            : 'bg-[#39B29A] text-white'
                                        : overDark
                                          ? 'text-white/85 hover:bg-white/15 hover:text-white'
                                          : 'text-[#16352F]/75 hover:bg-[#39B29A]/12 hover:text-[#16352F]'
                                }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </div>

                <div className="flex items-center gap-2">
                    <div className="hidden sm:block">
                        <MagneticPill
                            size="sm"
                            variant={overDark ? 'light' : 'dark'}
                            href={contact.url()}
                            cursorLabel="KONTAK"
                        >
                            {HOME_COPY.heroCta}
                        </MagneticPill>
                    </div>

                    <button
                        type="button"
                        aria-label="Buka menu navigasi"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        className={`inline-flex size-9 items-center justify-center rounded-full border lg:hidden ${
                            overDark
                                ? 'border-white/25 bg-white/15 text-white'
                                : 'border-[#39B29A]/25 bg-white/85 text-[#16352F]'
                        }`}
                    >
                        {mobileOpen ? (
                            <X className="size-4" />
                        ) : (
                            <Menu className="size-4" />
                        )}
                    </button>
                </div>
            </nav>

            {mobileOpen && (
                <div
                    className={`pointer-events-auto mx-auto mt-2.5 max-w-6xl rounded-3xl border p-5 shadow-2xl backdrop-blur-2xl lg:hidden ${
                        overDark
                            ? 'border-white/25 bg-[#2A8F7B]/95 text-white'
                            : 'border-[#39B29A]/20 bg-white/95 text-[#16352F]'
                    }`}
                >
                    <div className="flex flex-col gap-1">
                        {navLinks.map((item, idx) => {
                            const active = isActive(item.href);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium tracking-[-0.02em] ${
                                        active
                                            ? overDark
                                                ? 'bg-white/20 text-white'
                                                : 'bg-[#39B29A]/15 text-[#16352F]'
                                            : overDark
                                              ? 'hover:bg-white/10'
                                              : 'hover:bg-[#39B29A]/10'
                                    }`}
                                >
                                    <span>{item.label}</span>
                                    <span className="font-mono text-xs opacity-60">
                                        0{idx + 1}
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                    <div className="mt-4 border-t border-current/15 pt-4">
                        <MagneticPill
                            className="w-full"
                            variant={overDark ? 'light' : 'dark'}
                            href={contact.url()}
                            onClick={() => setMobileOpen(false)}
                        >
                            {HOME_COPY.heroCta}
                        </MagneticPill>
                    </div>
                </div>
            )}
        </header>
    );
}
