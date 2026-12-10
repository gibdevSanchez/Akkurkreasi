import { Check, Copy, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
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

                {/* Verbatim Contact Details from contact.md */}
                <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <article className="paper-card-shadow flex flex-col justify-between rounded-[2rem] border border-[#39B29A]/20 bg-white p-8 md:p-10 lg:col-span-6">
                        <div>
                            <div className="flex items-center justify-between">
                                <span className="inline-flex size-11 items-center justify-center rounded-full border border-[#39B29A]/20 bg-[#F1FBF8]">
                                    <MapPin className="size-5 text-[#39B29A]" />
                                </span>
                                <button
                                    type="button"
                                    onClick={() =>
                                        copyText(
                                            'address',
                                            CONTACT_COPY.address,
                                        )
                                    }
                                    data-cursor="SALIN"
                                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#39B29A]/25 px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[#35635A] uppercase transition-colors hover:border-[#39B29A] hover:bg-[#39B29A] hover:text-white"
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
                            </div>

                            <p className="display-tight mt-8 text-2xl leading-snug font-medium md:text-3xl">
                                {CONTACT_COPY.address}
                            </p>
                        </div>
                    </article>

                    <div className="grid grid-cols-1 gap-5 lg:col-span-6">
                        <article className="paper-card-shadow flex flex-col justify-between rounded-[2rem] border border-[#39B29A] bg-[#39B29A] p-8 text-white">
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

                        <article className="paper-card-shadow flex flex-col justify-between rounded-[2rem] border border-[#39B29A]/20 bg-white p-8">
                            <div className="flex items-center justify-between">
                                <span className="inline-flex size-11 items-center justify-center rounded-full border border-[#39B29A]/20 bg-[#F1FBF8]">
                                    <Mail className="size-5 text-[#39B29A]" />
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
                                <p className="display-tight text-2xl font-medium break-all md:text-3xl">
                                    {CONTACT_COPY.email}
                                </p>
                            </div>
                        </article>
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
