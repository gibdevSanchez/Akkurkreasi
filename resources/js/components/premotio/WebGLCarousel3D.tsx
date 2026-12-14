import {
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    ExternalLink,
    X,
    ZoomIn,
    ZoomOut,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
    GLOBAL_COPY,
    SERVICES_COPY,
    TRAINING_PROGRAMS,
    type TrainingProgram,
} from '@/data/akkur';
import { prefersReducedMotion } from '@/lib/motion';

export function WebGLCarousel3D() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
    const [zoomed, setZoomed] = useState(false);

    const total = TRAINING_PROGRAMS.length;
    const selectedProgram: TrainingProgram | null =
        selectedIdx !== null ? (TRAINING_PROGRAMS[selectedIdx] ?? null) : null;

    const openModalAt = (idx: number) => {
        setSelectedIdx(idx);
        setZoomed(false);
    };

    const stepModal = (dir: -1 | 1) => {
        setSelectedIdx((prev) => {
            if (prev === null) {
                return null;
            }
            return (prev + dir + total) % total;
        });
        setZoomed(false);
    };

    useEffect(() => {
        if (selectedIdx === null || typeof window === 'undefined') {
            return;
        }

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setSelectedIdx(null);
            } else if (event.key === 'ArrowRight') {
                stepModal(1);
            } else if (event.key === 'ArrowLeft') {
                stepModal(-1);
            }
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [selectedIdx]);

    useEffect(() => {
        if (
            typeof window === 'undefined' ||
            !sectionRef.current ||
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
            if (cancelled || !sectionRef.current) {
                return;
            }
            gsap.registerPlugin(ScrollTrigger);

            const ctx = gsap.context(() => {
                gsap.fromTo(
                    '[data-program-card]',
                    { y: 24, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.65,
                        stagger: 0.04,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: '[data-program-grid]',
                            start: 'top 86%',
                            once: true,
                        },
                    },
                );
            }, sectionRef);

            cleanup = () => ctx.revert();
        })();

        return () => {
            cancelled = true;
            cleanup?.();
        };
    }, []);

    const prevProgram =
        selectedIdx !== null
            ? TRAINING_PROGRAMS[(selectedIdx - 1 + total) % total]
            : null;
    const nextProgram =
        selectedIdx !== null
            ? TRAINING_PROGRAMS[(selectedIdx + 1) % total]
            : null;

    return (
        <section
            id="program-pelatihan"
            ref={sectionRef}
            data-theme="dark"
            className="relative overflow-hidden border-t border-white/20 bg-[#39B29A] px-5 py-20 text-white md:px-10 md:py-28"
        >
            <div className="mx-auto max-w-6xl">
                {/* Editorial Section Header */}
                <div className="flex flex-col justify-between gap-4 border-b border-white/20 pb-7 sm:flex-row sm:items-end">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 py-1 font-mono text-[11px] tracking-[0.14em] text-white/90">
                            <span>
                                {String(total).padStart(2, '0')} PROGRAM
                            </span>
                            <span className="opacity-50">·</span>
                            <span>KATALOG SILABUS</span>
                        </span>
                        <h2 className="display-tight mt-4 text-[clamp(2.2rem,5vw,4.1rem)] font-medium">
                            {SERVICES_COPY.trainingProgramsHeading}
                        </h2>
                    </div>

                    <p className="font-mono text-[11px] tracking-[0.12em] text-white/80 uppercase">
                        Klik program untuk melihat silabus
                    </p>
                </div>

                {/* Clean Responsive Grid for All 14 Program Cards */}
                <div
                    data-program-grid
                    className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                >
                    {TRAINING_PROGRAMS.map((program, idx) => (
                        <button
                            key={program.id}
                            type="button"
                            data-program-card
                            onClick={() => openModalAt(idx)}
                            className="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-white/25 bg-[#2B947F]/80 px-5 py-4 text-left text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#16352F] hover:shadow-[0_18px_36px_-18px_rgba(14,72,61,0.55)]"
                        >
                            <div className="flex min-w-0 items-center gap-3.5">
                                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white/15 font-mono text-[11px] text-white transition-colors group-hover:bg-[#39B29A] group-hover:text-white">
                                    {program.index}
                                </span>
                                <span className="text-xs leading-snug font-medium tracking-[-0.01em] sm:text-[13px]">
                                    {program.title}
                                </span>
                            </div>

                            <ArrowUpRight className="size-4 shrink-0 text-white/70 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#39B29A]" />
                        </button>
                    ))}
                </div>
            </div>

            {/* Full-Focus A4 Syllabus Lightbox Modal */}
            {selectedProgram && selectedIdx !== null && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={selectedProgram.title}
                    onClick={() => setSelectedIdx(null)}
                    className="fixed inset-0 z-[80] flex items-center justify-center bg-[#122D27]/82 p-3 backdrop-blur-md sm:p-6"
                >
                    <div
                        onClick={(event) => event.stopPropagation()}
                        data-lenis-prevent
                        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[1.75rem] border border-white/25 bg-[#268471] text-white shadow-2xl"
                    >
                        {/* Top Toolbar */}
                        <div className="flex items-center justify-between gap-3 border-b border-white/18 bg-[#227866] px-4 py-3.5 sm:px-6">
                            <div className="flex min-w-0 items-center gap-3">
                                <span className="inline-flex shrink-0 items-center rounded-full border border-white/25 bg-white/12 px-2.5 py-0.5 font-mono text-[11px] text-white">
                                    {selectedProgram.index} /{' '}
                                    {String(total).padStart(2, '0')}
                                </span>
                                <h3 className="display-tight truncate text-lg font-medium sm:text-2xl">
                                    {selectedProgram.title}
                                </h3>
                            </div>

                            <div className="flex shrink-0 items-center gap-1.5">
                                <button
                                    type="button"
                                    aria-label={
                                        zoomed
                                            ? 'Perkecil tampilan silabus'
                                            : 'Perbesar tampilan silabus'
                                    }
                                    onClick={() => setZoomed((prev) => !prev)}
                                    className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#16352F]"
                                >
                                    {zoomed ? (
                                        <ZoomOut className="size-4" />
                                    ) : (
                                        <ZoomIn className="size-4" />
                                    )}
                                </button>
                                <button
                                    type="button"
                                    aria-label="Program sebelumnya"
                                    onClick={() => stepModal(-1)}
                                    className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#16352F]"
                                >
                                    <ChevronLeft className="size-4" />
                                </button>
                                <button
                                    type="button"
                                    aria-label="Program berikutnya"
                                    onClick={() => stepModal(1)}
                                    className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#16352F]"
                                >
                                    <ChevronRight className="size-4" />
                                </button>
                                <button
                                    type="button"
                                    aria-label="Tutup"
                                    onClick={() => setSelectedIdx(null)}
                                    className="ml-1 inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/15 text-white transition-colors hover:bg-white hover:text-[#16352F]"
                                >
                                    <X className="size-4" />
                                </button>
                            </div>
                        </div>

                        {/* Crisp Full-Focus A4 Course Sheet Viewer */}
                        <div className="flex flex-1 justify-center overflow-auto bg-[#1B6354] p-4 sm:p-6">
                            <button
                                type="button"
                                onClick={() => setZoomed((prev) => !prev)}
                                title={
                                    zoomed
                                        ? 'Klik untuk perkecil'
                                        : 'Klik untuk perbesar'
                                }
                                className={`cursor-zoom-in rounded-2xl bg-white p-1.5 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.45)] transition-all duration-300 ${
                                    zoomed
                                        ? 'w-full max-w-2xl cursor-zoom-out'
                                        : 'h-fit'
                                }`}
                            >
                                <img
                                    src={selectedProgram.image}
                                    alt={selectedProgram.title}
                                    className={`rounded-xl object-contain ${
                                        zoomed
                                            ? 'w-full'
                                            : 'max-h-[66vh] w-auto'
                                    }`}
                                />
                            </button>
                        </div>

                        {/* Compact Action & Prev/Next Footer */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/18 bg-[#227866] px-4 py-3.5 sm:px-6">
                            <div className="hidden items-center gap-2 text-xs text-white/80 sm:flex">
                                {prevProgram && (
                                    <button
                                        type="button"
                                        onClick={() => stepModal(-1)}
                                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-white/8 px-3 py-1.5 transition-colors hover:bg-white/20 hover:text-white"
                                    >
                                        <ChevronLeft className="size-3.5" />
                                        <span className="max-w-[110px] truncate">
                                            {prevProgram.title}
                                        </span>
                                    </button>
                                )}
                                {nextProgram && (
                                    <button
                                        type="button"
                                        onClick={() => stepModal(1)}
                                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-white/8 px-3 py-1.5 transition-colors hover:bg-white/20 hover:text-white"
                                    >
                                        <span className="max-w-[110px] truncate">
                                            {nextProgram.title}
                                        </span>
                                        <ChevronRight className="size-3.5" />
                                    </button>
                                )}
                            </div>

                            <div className="flex w-full items-center justify-end gap-2 sm:w-auto">
                                <a
                                    href={selectedProgram.image}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 text-xs font-medium text-white transition-colors hover:bg-white/20"
                                >
                                    <ExternalLink className="size-3.5" />
                                    <span>Buka Gambar</span>
                                </a>
                                <a
                                    href={`${GLOBAL_COPY.whatsappUrl}%20(${encodeURIComponent(selectedProgram.title)})`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-white px-5 text-xs font-semibold text-[#16352F] transition-colors hover:bg-[#F1FBF8] sm:text-sm"
                                >
                                    <span>Hubungi kami</span>
                                    <ArrowUpRight className="size-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
