import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { FOCUS_SERVICES, HOME_COPY } from '@/data/akkur';
import {
    prefersReducedMotion,
    scrollState,
    smoothScrollTo,
} from '@/lib/motion';
import { about } from '@/routes';
import { MagneticPill } from './MagneticPill';

const DECK_VERTEX = /* glsl */ `
    uniform float uBend;
    uniform float uTime;
    varying vec2 vUv;

    void main() {
        vUv = uv;
        vec3 pos = position;
        float curve = sin(uv.y * 3.14159265) * uBend * 0.24;
        float subtleBreath = sin(uv.x * 2.5 + uTime * 1.1) * 0.015;
        pos.z += curve + subtleBreath;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
`;

const DECK_FRAGMENT = /* glsl */ `
    uniform sampler2D uTexture;
    uniform vec2 uImageRes;
    uniform vec2 uPlaneRes;
    uniform float uOpacity;
    uniform float uChromatic;
    uniform float uDim;

    varying vec2 vUv;

    vec2 coverUv(vec2 uv, vec2 planeRes, vec2 imgRes) {
        float planeAspect = planeRes.x / max(planeRes.y, 0.001);
        float imgAspect = imgRes.x / max(imgRes.y, 0.001);
        vec2 ratio = vec2(
            min(planeAspect / imgAspect, 1.0),
            min(imgAspect / planeAspect, 1.0)
        );
        return vec2(
            uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
            uv.y * ratio.y + (1.0 - ratio.y) * 0.5
        );
    }

    float roundedBoxSDF(vec2 centerPos, vec2 size, float radius) {
        return length(max(abs(centerPos) - size + radius, 0.0)) - radius;
    }

    void main() {
        vec2 centered = (vUv - 0.5) * uPlaneRes;
        float radius = min(uPlaneRes.x, uPlaneRes.y) * 0.065;
        float dist = roundedBoxSDF(centered, uPlaneRes * 0.5, radius);
        float mask = 1.0 - smoothstep(-0.005, 0.007, dist);
        if (mask < 0.01) discard;

        vec2 uv = coverUv(vUv, uPlaneRes, uImageRes);
        float shift = clamp(uChromatic, 0.0, 0.025);

        float r = texture2D(uTexture, clamp(uv + vec2(shift, shift * 0.4), 0.002, 0.998)).r;
        float g = texture2D(uTexture, clamp(uv, 0.002, 0.998)).g;
        float b = texture2D(uTexture, clamp(uv - vec2(shift, shift * 0.4), 0.002, 0.998)).b;

        vec3 col = vec3(r, g, b) * uDim;

        float rim = smoothstep(-0.022, -0.005, dist) * (1.0 - smoothstep(-0.005, 0.004, dist));
        col = mix(col, vec3(0.95), rim * 0.28);

        gl_FragColor = vec4(col, mask * uOpacity);
    }
`;

export function PinnedStoryShowcase() {
    const trackRef = useRef<HTMLDivElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const activeIndexRef = useRef(0);
    const [activeIndex, setActiveIndex] = useState(0);
    const [displayProgress, setDisplayProgress] = useState(0);

    const touchStartXRef = useRef<number | null>(null);

    const selectMobileChapter = (idx: number) => {
        const clamped = Math.max(0, Math.min(FOCUS_SERVICES.length - 1, idx));
        activeIndexRef.current = clamped;
        setActiveIndex(clamped);
        setDisplayProgress(clamped / Math.max(1, FOCUS_SERVICES.length - 1));
    };

    useEffect(() => {
        if (
            typeof window === 'undefined' ||
            !trackRef.current ||
            !canvasRef.current
        ) {
            return;
        }

        const track = trackRef.current;
        const canvas = canvasRef.current;
        const reduced = prefersReducedMotion();

        let renderer: THREE.WebGLRenderer | null = null;
        try {
            renderer = new THREE.WebGLRenderer({
                canvas,
                alpha: true,
                antialias: true,
                powerPreference: 'high-performance',
            });
        } catch {
            return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 30);
        camera.position.set(0, 0, 5.15);

        const loader = new THREE.TextureLoader();
        const meshes: {
            mesh: THREE.Mesh;
            material: THREE.ShaderMaterial;
            geo: THREE.BufferGeometry;
            tex: THREE.Texture;
        }[] = [];

        const planeW = 2.85;
        const planeH = 2.08;

        FOCUS_SERVICES.forEach((item) => {
            const geo = new THREE.PlaneGeometry(planeW, planeH, 24, 24);
            const fallback = new THREE.DataTexture(
                new Uint8Array([38, 138, 118, 255]),
                1,
                1,
            );
            fallback.needsUpdate = true;

            const material = new THREE.ShaderMaterial({
                vertexShader: DECK_VERTEX,
                fragmentShader: DECK_FRAGMENT,
                transparent: true,
                depthWrite: false,
                uniforms: {
                    uTexture: { value: fallback },
                    uImageRes: { value: new THREE.Vector2(4, 3) },
                    uPlaneRes: { value: new THREE.Vector2(planeW, planeH) },
                    uOpacity: { value: 1 },
                    uChromatic: { value: 0 },
                    uDim: { value: 1 },
                    uBend: { value: 0 },
                    uTime: { value: 0 },
                },
            });

            const tex = loader.load(item.image, (loaded) => {
                loaded.colorSpace = THREE.SRGBColorSpace;
                loaded.minFilter = THREE.LinearFilter;
                loaded.magFilter = THREE.LinearFilter;
                const img = loaded.image as HTMLImageElement | undefined;
                if (img && img.width && img.height) {
                    material.uniforms.uImageRes.value.set(
                        img.width,
                        img.height,
                    );
                }
                material.uniforms.uTexture.value = loaded;
            });

            const mesh = new THREE.Mesh(geo, material);
            scene.add(mesh);
            meshes.push({ mesh, material, geo, tex });
        });

        const resize = () => {
            if (!renderer || !canvas.parentElement) {
                return;
            }
            const rect = canvas.parentElement.getBoundingClientRect();
            const w = Math.max(1, rect.width);
            const h = Math.max(1, rect.height);
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            // Keep card cleanly framed above bottom caption pill on mobile & desktop
            camera.position.z =
                camera.aspect < 1.25 ? 6.4 : camera.aspect > 1.75 ? 5.15 : 5.45;
            camera.updateProjectionMatrix();
        };

        resize();
        window.addEventListener('resize', resize);

        const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
        const onPointer = (event: PointerEvent) => {
            mouse.x = (event.clientX / window.innerWidth - 0.5) * 2;
            mouse.y = -(event.clientY / window.innerHeight - 0.5) * 2;
        };
        window.addEventListener('pointermove', onPointer, { passive: true });

        const clock = new THREE.Clock();
        let rafId = 0;
        let smoothStage = 0;
        let lastReportedIdx = 0;
        let lastProgressUi = 0;

        const animate = () => {
            const rect = track.getBoundingClientRect();
            const isDesktop = window.innerWidth >= 1024;
            const maxIdx = FOCUS_SERVICES.length - 1;

            let rawProgress = 0;
            if (isDesktop) {
                const scrollable = Math.max(
                    1,
                    rect.height - window.innerHeight,
                );
                const rawLinear = Math.max(
                    0,
                    Math.min(1, -rect.top / scrollable),
                );
                // Reserve hold room at start (01) and end (04) while fully pinned
                rawProgress = Math.max(
                    0,
                    Math.min(1, (rawLinear - 0.04) / 0.84),
                );
            } else {
                rawProgress = activeIndexRef.current / Math.max(1, maxIdx);
            }

            const targetStage = rawProgress * maxIdx;
            smoothStage += (targetStage - smoothStage) * 0.12;

            if (isDesktop) {
                const nearestIdx = Math.min(
                    maxIdx,
                    Math.max(0, Math.round(smoothStage)),
                );
                if (nearestIdx !== lastReportedIdx) {
                    lastReportedIdx = nearestIdx;
                    activeIndexRef.current = nearestIdx;
                    setActiveIndex(nearestIdx);
                }

                if (Math.abs(rawProgress - lastProgressUi) > 0.008) {
                    lastProgressUi = rawProgress;
                    setDisplayProgress(rawProgress);
                }
            }

            mouse.sx += (mouse.x - mouse.sx) * 0.08;
            mouse.sy += (mouse.y - mouse.sy) * 0.08;

            const isVisible =
                rect.bottom > -200 && rect.top < window.innerHeight + 200;

            if (isVisible && renderer) {
                const elapsed = clock.getElapsedTime();
                const vel = scrollState.smoothVelocity;
                const stageDelta = Math.abs(targetStage - smoothStage);

                meshes.forEach((entry, idx) => {
                    const offset = idx - smoothStage;
                    const { mesh, material } = entry;

                    if (offset < 0) {
                        const t = Math.min(1.4, -offset);
                        mesh.position.set(
                            -t * 1.1 + mouse.sx * 0.14,
                            t * 2.7 + mouse.sy * 0.1,
                            0.35 + t * 1.15,
                        );
                        mesh.rotation.set(
                            -t * 0.45 + mouse.sy * 0.08,
                            t * 0.25 + mouse.sx * 0.12,
                            t * 0.18,
                        );
                        mesh.scale.setScalar(1 + t * 0.05);
                        material.uniforms.uOpacity.value = Math.max(
                            0,
                            1 - t * 1.25,
                        );
                        material.uniforms.uDim.value = 1;
                        material.uniforms.uBend.value = -t * 1.35 + vel * 0.008;
                        material.uniforms.uChromatic.value =
                            0.003 + t * 0.018 + stageDelta * 0.014;
                    } else {
                        const depth = Math.min(3, offset);
                        const stackScale = Math.max(0.76, 1 - depth * 0.075);
                        mesh.position.set(
                            depth * 0.22 + mouse.sx * 0.14 * (1 - depth * 0.2),
                            0.34 -
                                depth * 0.18 +
                                mouse.sy * 0.09 * (1 - depth * 0.2),
                            -depth * 0.7,
                        );
                        mesh.rotation.set(
                            mouse.sy * 0.08 + depth * 0.04,
                            mouse.sx * 0.11 - depth * 0.06,
                            -depth * 0.04,
                        );
                        mesh.scale.setScalar(stackScale);
                        material.uniforms.uOpacity.value = Math.max(
                            0,
                            1 - depth * 0.24,
                        );
                        material.uniforms.uDim.value = Math.max(
                            0.42,
                            1 - depth * 0.22,
                        );
                        material.uniforms.uBend.value =
                            (reduced ? 0 : vel * 0.006) + stageDelta * 0.35;
                        material.uniforms.uChromatic.value =
                            stageDelta * 0.016 + Math.abs(vel) * 0.0005;
                    }

                    material.uniforms.uTime.value = reduced ? 0 : elapsed;
                });

                renderer.render(scene, camera);
            }

            rafId = window.requestAnimationFrame(animate);
        };

        rafId = window.requestAnimationFrame(animate);

        return () => {
            window.cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
            window.removeEventListener('pointermove', onPointer);
            meshes.forEach(({ geo, material, tex }) => {
                geo.dispose();
                material.dispose();
                tex.dispose();
            });
            renderer?.dispose();
        };
    }, []);

    const jumpToChapter = (idx: number) => {
        if (typeof window !== 'undefined' && window.innerWidth < 1024) {
            selectMobileChapter(idx);
            return;
        }
        const track = trackRef.current;
        if (!track) {
            return;
        }
        const rect = track.getBoundingClientRect();
        const trackTop = rect.top + window.scrollY;
        const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
        const chapterRatio = idx / (FOCUS_SERVICES.length - 1);
        const linearRatio = 0.04 + chapterRatio * 0.84;
        const targetY = trackTop + linearRatio * scrollable;
        smoothScrollTo(targetY);
    };

    const current = FOCUS_SERVICES[activeIndex] ?? FOCUS_SERVICES[0];

    return (
        <section
            id="fokus"
            data-theme="dark"
            className="relative border-t border-white/20 bg-[#39B29A] text-white"
        >
            {/* Dedicated Editorial Section Header — never competes with pinned deck */}
            <div className="mx-auto max-w-6xl px-5 pt-20 pb-8 md:px-10 md:pt-24 md:pb-10">
                <div className="flex flex-col justify-between gap-5 border-b border-white/20 pb-8 lg:flex-row lg:items-end">
                    <h2 className="display-tight text-[clamp(2.2rem,5vw,4rem)] font-medium text-white">
                        {HOME_COPY.focusHeading}
                    </h2>
                    <p className="max-w-xl text-sm leading-relaxed text-white/90 md:text-[15px]">
                        {HOME_COPY.focusDescription}
                    </p>
                </div>
            </div>

            {/* Pinned Scroll-Storytelling Track on desktop; interactive tap/swipe on mobile */}
            <div ref={trackRef} className="relative lg:h-[300vh]">
                <div className="flex flex-col justify-center px-5 pb-14 lg:sticky lg:top-0 lg:h-[100svh] lg:px-10 lg:pt-24 lg:pb-8">
                    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
                        {/* Compact chapter selector rail (always cleanly below fixed Navbar) */}
                        <div className="flex items-center justify-between gap-4 border-b border-white/20 pb-3">
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-xs text-white tabular-nums">
                                    {current.index} / 04
                                </span>
                                <div className="hidden h-[2px] w-28 overflow-hidden rounded-full bg-white/25 sm:block">
                                    <div
                                        className="h-full origin-left bg-white transition-transform duration-150"
                                        style={{
                                            transform: `scaleX(${Math.max(0.08, displayProgress)})`,
                                        }}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-1.5 sm:gap-2">
                                {FOCUS_SERVICES.map((item, idx) => (
                                    <button
                                        key={item.index}
                                        type="button"
                                        onClick={() => jumpToChapter(idx)}
                                        data-cursor={item.index}
                                        className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] transition-all duration-300 ${
                                            idx === activeIndex
                                                ? 'bg-white text-[#16352F]'
                                                : 'border border-white/25 bg-white/12 text-white/85 hover:border-white/55 hover:text-white'
                                        }`}
                                    >
                                        {item.index}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Split Narrative + WebGL 3D Deck — guaranteed fit on any viewport */}
                        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                            <div className="flex flex-col justify-center lg:col-span-5">
                                <div
                                    key={current.index}
                                    className="animate-in duration-500 fade-in slide-in-from-bottom-3"
                                >
                                    <span className="display-giant block text-4xl font-light text-white/55 tabular-nums md:text-5xl">
                                        {current.index}
                                    </span>
                                    <h3 className="display-tight mt-2 text-[clamp(1.75rem,3.1vw,2.9rem)] font-medium text-white">
                                        {current.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-white/90 md:text-[15px]">
                                        {current.description}
                                    </p>

                                    <div className="mt-6">
                                        <MagneticPill
                                            size="md"
                                            variant="light"
                                            href={about.url()}
                                            cursorLabel="TENTANG"
                                        >
                                            {HOME_COPY.focusCta}
                                        </MagneticPill>
                                    </div>
                                </div>
                            </div>

                            <div
                                data-cursor="SCROLL"
                                onTouchStart={(event) => {
                                    touchStartXRef.current =
                                        event.touches[0]?.clientX ?? null;
                                }}
                                onTouchEnd={(event) => {
                                    if (
                                        touchStartXRef.current === null ||
                                        window.innerWidth >= 1024
                                    ) {
                                        return;
                                    }
                                    const endX =
                                        event.changedTouches[0]?.clientX ??
                                        touchStartXRef.current;
                                    const dx = endX - touchStartXRef.current;
                                    touchStartXRef.current = null;
                                    if (Math.abs(dx) > 36) {
                                        const next =
                                            dx < 0
                                                ? Math.min(
                                                      FOCUS_SERVICES.length - 1,
                                                      activeIndex + 1,
                                                  )
                                                : Math.max(0, activeIndex - 1);
                                        selectMobileChapter(next);
                                    }
                                }}
                                className="relative h-[290px] w-full overflow-hidden rounded-[1.75rem] border border-white/25 bg-[#2B947F] sm:h-[340px] lg:col-span-7 lg:h-[clamp(290px,54svh,440px)] lg:rounded-[2rem]"
                            >
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0"
                                    style={{
                                        background:
                                            'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.16), transparent 68%)',
                                    }}
                                />
                                <canvas
                                    ref={canvasRef}
                                    className="h-full w-full"
                                    aria-label={current.title}
                                />

                                <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-full border border-white/25 bg-[#247D6B]/85 px-4 py-2 font-mono text-[11px] text-white backdrop-blur-md">
                                    <span className="truncate">
                                        {current.index} — {current.title}
                                    </span>
                                    <span className="text-white/75">
                                        {current.index} / 04
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Clean teal tail buffer so chapter 04 never collides visually with the light section below */}
            <div className="h-8 md:h-12" aria-hidden="true" />
        </section>
    );
}
