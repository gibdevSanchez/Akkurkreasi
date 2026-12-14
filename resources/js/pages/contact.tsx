import {
    Check,
    Copy,
    ExternalLink,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
} from 'lucide-react';
import { useState } from 'react';
import { MagneticPill } from '@/components/premotio/MagneticPill';
import { PremotioLayout } from '@/components/premotio/PremotioLayout';
import { CONTACT_COPY, GLOBAL_COPY } from '@/data/akkur';

function ContactContent({ ready }: { ready: boolean }) {
    const [copiedField, setCopiedField] = useState<string | null>(null);

    const copyText = (field: string, value: string) => {
        if (typeof navigator === 'undefined' || !navigator.clipboard) {
            return;
        }
        void navigator.clipboard.writeText(value).then(() => {
            setCopiedField(field);
            window.setTimeout(() => setCopiedField(null), 1800);
        });
    };

    return (
        <section
            data-theme="light"
            className="relative min-h-[82svh] overflow-hidden bg-[#F3F4F6] px-5 pt-32 pb-24 text-[#16352F] md:px-10 md:pt-40 md:pb-32"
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
                        {CONTACT_COPY.heading}
                    </span>
                </h1>

                <p
                    className={`mt-6 max-w-3xl text-base leading-relaxed text-[#45635D] transition-all delay-150 duration-700 md:text-xl ${
                        ready
                            ? 'translate-y-0 opacity-100'
                            : 'translate-y-5 opacity-0'
                    }`}
                >
                    {CONTACT_COPY.intro}
                </p>

                {/* Primary Contact Channels */}
                <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <article className="group/card paper-card-shadow liquid-orange flex flex-col justify-between rounded-[2rem] border border-[#39B29A]/20 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316] md:p-10 lg:col-span-6">
                        <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="inline-flex size-11 items-center justify-center rounded-full border border-[#39B29A]/20 bg-[#F1FBF8] transition-colors duration-500 group-hover/card:border-white/35 group-hover/card:bg-white/20">
                                    <MapPin className="size-5 text-[#39B29A] transition-colors duration-500 group-hover/card:text-white" />
                                </span>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            copyText(
                                                'address',
                                                CONTACT_COPY.address,
                                            )
                                        }
                                        data-cursor="SALIN"
                                        className="liquid-orange inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#39B29A]/25 bg-white/95 px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[#35635A] uppercase transition-colors hover:border-white hover:text-white"
                                    >
                                        {copiedField === 'address' ? (
                                            <>
                                                <Check className="size-3" />
                                                <span>Disalin</span>
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="size-3" />
                                                <span>Salin</span>
                                            </>
                                        )}
                                    </button>
                                    <a
                                        href={CONTACT_COPY.mapExternalUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        data-cursor="MAPS"
                                        className="liquid-orange inline-flex items-center gap-1.5 rounded-full border border-[#39B29A]/25 bg-white/95 px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[#16352F] uppercase transition-colors hover:border-white hover:text-white"
                                    >
                                        <span>Maps</span>
                                        <ExternalLink className="size-3" />
                                    </a>
                                </div>
                            </div>

                            <p className="display-tight mt-8 text-xl leading-snug font-medium transition-colors duration-500 group-hover/card:text-white md:text-2xl">
                                {CONTACT_COPY.address}
                            </p>
                        </div>
                    </article>

                    <div className="grid grid-cols-1 gap-5 lg:col-span-6">
                        <article className="group/card paper-card-shadow liquid-orange flex flex-col justify-between rounded-[2rem] border border-[#39B29A] bg-[#39B29A] p-8 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#FDBA74]">
                            <div className="flex items-center justify-between">
                                <span className="inline-flex size-11 items-center justify-center rounded-full border border-white/25 bg-white/15">
                                    <Phone className="size-5 text-white" />
                                </span>
                                <MagneticPill
                                    size="sm"
                                    variant="light"
                                    href={GLOBAL_COPY.whatsappUrl}
                                    external
                                    icon={
                                        <MessageCircle className="size-3.5" />
                                    }
                                    cursorLabel="WA"
                                >
                                    WhatsApp
                                </MagneticPill>
                            </div>
                            <div className="mt-7">
                                <p className="display-tight text-3xl font-medium md:text-4xl">
                                    {CONTACT_COPY.phone}
                                </p>
                            </div>
                        </article>

                        <article className="group/card paper-card-shadow liquid-orange flex flex-col justify-between rounded-[2rem] border border-[#39B29A]/20 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]">
                            <div className="flex items-center justify-between">
                                <span className="inline-flex size-11 items-center justify-center rounded-full border border-[#39B29A]/20 bg-[#F1FBF8] transition-colors duration-500 group-hover/card:border-white/35 group-hover/card:bg-white/20">
                                    <Mail className="size-5 text-[#39B29A] transition-colors duration-500 group-hover/card:text-white" />
                                </span>
                                <MagneticPill
                                    size="sm"
                                    variant="dark"
                                    href={GLOBAL_COPY.emailMailto}
                                    cursorLabel="EMAIL"
                                >
                                    Kirim Email
                                </MagneticPill>
                            </div>
                            <div className="mt-7">
                                <p className="display-tight text-2xl font-medium break-all transition-colors duration-500 group-hover/card:text-white md:text-3xl">
                                    {CONTACT_COPY.email}
                                </p>
                            </div>
                        </article>
                    </div>
                </div>

                {/* Live Google Maps Card */}
                <div className="paper-card-shadow mt-6 overflow-hidden rounded-[2rem] border border-[#39B29A]/20 bg-white">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#39B29A]/15 px-6 py-4 md:px-8">
                        <div>
                            <span className="font-mono text-[10px] tracking-[0.14em] text-[#39B29A] uppercase">
                                Live Google Maps
                            </span>
                            <h2 className="display-tight text-lg font-medium md:text-xl">
                                Gedung Arva Gondangdia
                            </h2>
                        </div>
                        <a
                            href={CONTACT_COPY.mapExternalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="MAPS"
                            className="liquid-orange inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#39B29A]/25 bg-[#F1FBF8] px-4 py-2 font-mono text-[10px] tracking-[0.12em] text-[#16352F] uppercase transition-colors hover:border-[#F97316] hover:text-white"
                        >
                            <span>Buka di Google Maps</span>
                            <ExternalLink className="size-3" />
                        </a>
                    </div>

                    <iframe
                        title={CONTACT_COPY.mapTitle}
                        src={CONTACT_COPY.mapEmbedUrl}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                        className="h-96 w-full border-0 md:h-[440px]"
                    />

                    <div className="border-t border-[#39B29A]/15 bg-[#F8FBFA] px-6 py-4 text-xs leading-relaxed text-[#45635D] md:px-8">
                        {CONTACT_COPY.address}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default function Contact() {
    return (
        <PremotioLayout
            title={CONTACT_COPY.seoTitle}
            description={CONTACT_COPY.intro}
            showCtaBanner={false}
        >
            {(ready) => <ContactContent ready={ready} />}
        </PremotioLayout>
    );
}
