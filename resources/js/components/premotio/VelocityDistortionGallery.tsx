import { Expand, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { type GalleryPhoto } from '@/data/akkur';
import { prefersReducedMotion, scrollState } from '@/lib/motion';

interface VelocityDistortionGalleryProps {
    id?: string;
    heading: string;
    description?: string;
    photos: GalleryPhoto[];
    captionBelow?: string;
}

export function VelocityDistortionGallery({
    id,
    heading,
    description,
    photos,
    captionBelow,
}: VelocityDistortionGalleryProps) {
    const sectionRef = useRef<HTMLElement | null>(null);
    const gridRef = useRef<HTMLDivElement | null>(null);
    const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

    useEffect(() => {
        if (
            typeof window === 'undefined' ||
            !sectionRef.current ||
            prefersReducedMotion()
        ) {
            return;
        }

        let rafId = 0;
        let smoothSkew = 0;

        const tick = () => {
            const section = sectionRef.current;
            if (section) {
                const rect = section.getBoundingClientRect();
                const isVisible =
                    rect.bottom > -200 && rect.top < window.innerHeight + 200;

                if (isVisible) {
                    const targetSkew = Math.max(
                        -5.5,
                        Math.min(5.5, scrollState.smoothVelocity * 0.075),
                    );
                    smoothSkew += (targetSkew - smoothSkew) * 0.12;

                    if (gridRef.current) {
                        gridRef.current.style.transform = `skewX(${smoothSkew.toFixed(2)}deg)`;
                    }
                }
            }

            rafId = window.requestAnimationFrame(tick);
        };

        rafId = window.requestAnimationFrame(tick);
        return () => window.cancelAnimationFrame(rafId);
    }, []);

    const gridCols =
        photos.length === 3
            ? 'sm:grid-cols-2 lg:grid-cols-3'
            : 'sm:grid-cols-2 lg:grid-cols-4';

    return (
        <section
            id={id}
            ref={sectionRef}
            data-theme="light"
            className="overflow-hidden border-t border-[#39B29A]/18 bg-[#F3F4F6] px-5 py-20 text-[#16352F] md:px-10 md:py-28"
        >
            <div className="mx-auto max-w-6xl">
                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <h2 className="display-tight text-[clamp(2.2rem,5vw,4rem)] font-medium">
                        {heading}
                    </h2>

                    {description && (
                        <p className="max-w-lg text-sm leading-relaxed text-[#45635D] md:text-[15px]">
                            {description}
                        </p>
                    )}
                </div>

                <div
                    ref={gridRef}
                    className={`mt-10 grid grid-cols-1 gap-5 will-change-transform ${gridCols}`}
                >
                    {photos.map((photo) => (
                        <button
                            key={photo.id}
                            type="button"
                            onClick={() => setActivePhoto(photo)}
                            data-cursor="ZOOM"
                            className="group paper-card-shadow liquid-orange relative cursor-pointer overflow-hidden rounded-[1.75rem] border border-[#39B29A]/18 bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]"
                        >
                            <div className="aspect-[4/3] overflow-hidden bg-[#E5F2EE]">
                                <img
                                    src={photo.image}
                                    alt={photo.alt}
                                    loading="lazy"
                                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                                />
                            </div>
                            <div className="flex items-center justify-between gap-2 p-4">
                                <span className="truncate text-sm font-medium tracking-[-0.015em] transition-colors duration-500 group-hover:text-white">
                                    {photo.title}
                                </span>
                                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#39B29A]/25 text-[#39B29A] transition-colors duration-500 group-hover:border-white group-hover:bg-white group-hover:text-[#EA580C]">
                                    <Expand className="size-3.5" />
                                </span>
                            </div>
                        </button>
                    ))}
                </div>

                {captionBelow && (
                    <p className="mt-6 text-center text-sm font-medium text-[#45635D]">
                        {captionBelow}
                    </p>
                )}
            </div>

            {activePhoto && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={activePhoto.title}
                    onClick={() => setActivePhoto(null)}
                    className="fixed inset-0 z-[80] flex items-center justify-center bg-[#16352F]/80 p-4 backdrop-blur-md md:p-10"
                >
                    <div
                        onClick={(event) => event.stopPropagation()}
                        className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/25 bg-[#39B29A] text-white shadow-2xl"
                    >
                        <button
                            type="button"
                            aria-label="Tutup"
                            onClick={() => setActivePhoto(null)}
                            className="absolute top-4 right-4 z-10 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-[#247D6B]/85 text-white hover:bg-white hover:text-[#16352F]"
                        >
                            <X className="size-4" />
                        </button>
                        <img
                            src={activePhoto.image}
                            alt={activePhoto.alt}
                            className="max-h-[75vh] w-full bg-[#247D6B] object-contain"
                        />
                        <div className="p-5">
                            <h3 className="display-tight text-lg font-medium">
                                {activePhoto.title}
                            </h3>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
