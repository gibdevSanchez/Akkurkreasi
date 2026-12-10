import { ArrowDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { HERO_PAPER_CARDS, HOME_COPY } from '@/data/akkur';
import {
    prefersReducedMotion,
    scrollState,
    smoothScrollTo,
} from '@/lib/motion';
import { contact } from '@/routes';
import { MagneticPill } from './MagneticPill';

interface WebGLPaperHeroProps {
    ready: boolean;
}

const PAPER_VERTEX_SHADER = /* glsl */ `
    uniform float uTime;
    uniform float uVelocity;
    uniform float uHover;
    uniform vec2 uMouseLocal;
    uniform float uCardSeed;

    varying vec2 vUv;
    varying float vElevation;

    void main() {
        vUv = uv;
        vec3 pos = position;

        // Organic paper float wave
        float waveA = sin(pos.x * 3.1 + uTime * 1.15 + uCardSeed) * 0.032;
        float waveB = cos(pos.y * 2.6 - uTime * 0.9 + uCardSeed * 1.7) * 0.026;

        // Velocity-driven paper sheet bend along scroll axis
        float velClamped = clamp(uVelocity * 0.012, -0.45, 0.45);
        float scrollBend = sin(uv.y * 3.14159265) * velClamped * 0.36;
        pos.y -= velClamped * (uv.x - 0.5) * 0.14;

        // Tactile mouse curl near cursor
        float dist = distance(uv, uMouseLocal);
        float influence = exp(-dist * 3.2) * uHover;
        float cornerCurl = influence * 0.14 * sin((uv.x + uv.y) * 3.14159);

        float elevation = waveA + waveB + scrollBend + cornerCurl;
        pos.z += elevation;

        vElevation = elevation;

        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
`;

const PAPER_FRAGMENT_SHADER = /* glsl */ `
    uniform sampler2D uTexture;
    uniform vec2 uImageRes;
    uniform vec2 uPlaneRes;
    uniform float uVelocity;
    uniform float uMouseSpeed;
    uniform float uHover;
    uniform float uOpacity;
    uniform vec2 uMouseLocal;

    varying vec2 vUv;
    varying float vElevation;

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
        // Rounded card mask (Premotio tactile card corners)
        vec2 centered = (vUv - 0.5) * uPlaneRes;
        float radius = min(uPlaneRes.x, uPlaneRes.y) * 0.075;
        float dist = roundedBoxSDF(centered, uPlaneRes * 0.5, radius);
        float alphaMask = 1.0 - smoothstep(-0.006, 0.008, dist);
        if (alphaMask < 0.01) discard;

        vec2 uv = coverUv(vUv, uPlaneRes, uImageRes);

        // Premotio signature: subtle kinetic chromatic aberration & motion blur
        float kinetic = clamp(abs(uVelocity) * 0.00075 + uMouseSpeed * 0.016 + uHover * 0.0035, 0.0, 0.022);
        vec2 dir = normalize(vec2(0.45, uVelocity >= 0.0 ? 1.0 : -1.0));
        vec2 shift = dir * kinetic;

        // 3-tap directional motion blur + subtle RGB split
        vec4 rTap = texture2D(uTexture, clamp(uv + shift * 1.15, 0.002, 0.998));
        vec4 gTap = (
            texture2D(uTexture, clamp(uv, 0.002, 0.998)) * 0.6 +
            texture2D(uTexture, clamp(uv + shift * 0.45, 0.002, 0.998)) * 0.2 +
            texture2D(uTexture, clamp(uv - shift * 0.45, 0.002, 0.998)) * 0.2
        );
        vec4 bTap = texture2D(uTexture, clamp(uv - shift * 1.15, 0.002, 0.998));

        vec3 color = vec3(rTap.r, gTap.g, bTap.b);

        // Subtle paper stock sheen & light catching folds
        float sheen = clamp(vElevation * 0.65, -0.06, 0.09);
        float cursorGlow = exp(-distance(vUv, uMouseLocal) * 3.8) * uHover * 0.07;
        color += vec3(sheen + cursorGlow);

        // Crisp paper hairline inner border
        float borderLine = smoothstep(-0.024, -0.006, dist) * (1.0 - smoothstep(-0.006, 0.004, dist));
        color = mix(color, vec3(1.0), borderLine * 0.45);

        gl_FragColor = vec4(color, alphaMask * uOpacity);
    }
`;

export function WebGLPaperHero({ ready }: WebGLPaperHeroProps) {
    const sectionRef = useRef<HTMLElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [webglReady, setWebglReady] = useState(false);

    useEffect(() => {
        if (typeof window === 'undefined' || !canvasRef.current) {
            return;
        }

        const canvas = canvasRef.current;
        const container = sectionRef.current;
        if (!container) {
            return;
        }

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
        const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
        camera.position.set(0, 0, 7.6);

        const textureLoader = new THREE.TextureLoader();
        const disposables: {
            geo: THREE.BufferGeometry;
            mat: THREE.ShaderMaterial;
            tex: THREE.Texture;
        }[] = [];

        interface CardRuntime {
            mesh: THREE.Mesh;
            material: THREE.ShaderMaterial;
            config: (typeof HERO_PAPER_CARDS)[number];
            baseX: number;
            baseY: number;
            baseZ: number;
            hoverCurrent: number;
            mouseLocal: THREE.Vector2;
        }

        const cards: CardRuntime[] = [];

        const getViewportUnits = () => {
            const vFov = (camera.fov * Math.PI) / 180;
            const height = 2 * Math.tan(vFov / 2) * camera.position.z;
            const width = height * camera.aspect;
            return { width, height };
        };

        HERO_PAPER_CARDS.forEach((card, idx) => {
            const geometry = new THREE.PlaneGeometry(1, 1, 24, 24);
            const fallbackData = new Uint8Array([224, 227, 232, 255]);
            const fallbackTex = new THREE.DataTexture(fallbackData, 1, 1);
            fallbackTex.needsUpdate = true;

            const material = new THREE.ShaderMaterial({
                vertexShader: PAPER_VERTEX_SHADER,
                fragmentShader: PAPER_FRAGMENT_SHADER,
                transparent: true,
                depthWrite: false,
                uniforms: {
                    uTime: { value: 0 },
                    uVelocity: { value: 0 },
                    uHover: { value: 0 },
                    uMouseSpeed: { value: 0 },
                    uMouseLocal: { value: new THREE.Vector2(0.5, 0.5) },
                    uCardSeed: { value: idx * 1.9 + 0.7 },
                    uTexture: { value: fallbackTex },
                    uImageRes: { value: new THREE.Vector2(1, 1) },
                    uPlaneRes: { value: new THREE.Vector2(1, 1) },
                    uOpacity: { value: 0 },
                },
            });

            const tex = textureLoader.load(card.image, (loaded) => {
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

            const mesh = new THREE.Mesh(geometry, material);
            scene.add(mesh);

            disposables.push({ geo: geometry, mat: material, tex });
            cards.push({
                mesh,
                material,
                config: card,
                baseX: 0,
                baseY: 0,
                baseZ: card.anchorZ,
                hoverCurrent: 0,
                mouseLocal: new THREE.Vector2(0.5, 0.5),
            });
        });

        const resize = () => {
            if (!renderer) {
                return;
            }
            const rect = container.getBoundingClientRect();
            const w = Math.max(1, rect.width);
            const h = Math.max(1, rect.height);
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();

            const view = getViewportUnits();
            const isNarrow = w < 768;
            const scaleBase = isNarrow
                ? Math.min(view.width * 0.28, 1.35)
                : Math.min(view.width * 0.165, 1.92);

            cards.forEach((item) => {
                const cardWidth = scaleBase;
                const cardHeight = cardWidth / item.config.aspect;
                item.mesh.scale.set(cardWidth, cardHeight, 1);
                item.material.uniforms.uPlaneRes.value.set(
                    cardWidth,
                    cardHeight,
                );

                const spreadX = isNarrow ? 0.56 : 0.48;
                const spreadY = isNarrow ? 0.44 : 0.45;
                item.baseX = item.config.anchorX * view.width * spreadX;
                item.baseY = item.config.anchorY * view.height * spreadY;
                item.mesh.position.set(item.baseX, item.baseY, item.baseZ);
                item.mesh.rotation.z = item.config.rotZ;
            });
        };

        resize();
        setWebglReady(true);

        const mouseNDC = new THREE.Vector2(0, 0);
        const smoothMouse = new THREE.Vector2(0, 0);
        const prevMouse = new THREE.Vector2(0, 0);
        let mouseSpeed = 0;
        const raycaster = new THREE.Raycaster();

        const handlePointerMove = (event: PointerEvent) => {
            const rect = container.getBoundingClientRect();
            mouseNDC.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            mouseNDC.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        };

        window.addEventListener('pointermove', handlePointerMove, {
            passive: true,
        });
        window.addEventListener('resize', resize);

        const clock = new THREE.Clock();
        let rafId = 0;
        let introAlpha = 0;

        const renderFrame = () => {
            const elapsed = clock.getElapsedTime();
            const dt = Math.min(0.05, clock.getDelta() || 0.016);

            smoothMouse.x += (mouseNDC.x - smoothMouse.x) * 0.085;
            smoothMouse.y += (mouseNDC.y - smoothMouse.y) * 0.085;

            const instantSpeed = Math.hypot(
                smoothMouse.x - prevMouse.x,
                smoothMouse.y - prevMouse.y,
            );
            mouseSpeed += (instantSpeed * 18 - mouseSpeed) * 0.12;
            prevMouse.copy(smoothMouse);

            const rect = container.getBoundingClientRect();
            const isVisible =
                rect.bottom > -200 && rect.top < window.innerHeight + 200;

            if (isVisible && renderer) {
                introAlpha = Math.min(1, introAlpha + dt * 1.35);

                // Normalized hero exit progress (0 at top -> 1 when scrolled past)
                const heroProgress = Math.max(
                    0,
                    Math.min(1.3, -rect.top / Math.max(1, rect.height)),
                );

                raycaster.setFromCamera(mouseNDC, camera);
                const intersects = raycaster.intersectObjects(
                    cards.map((c) => c.mesh),
                );
                const hitMap = new Map<THREE.Object3D, THREE.Vector2>();
                intersects.forEach((hit) => {
                    if (hit.uv) {
                        hitMap.set(hit.object, hit.uv);
                    }
                });

                const vel = scrollState.smoothVelocity;

                cards.forEach((item, index) => {
                    const hitUv = hitMap.get(item.mesh);
                    const targetHover = hitUv ? 1 : 0;
                    item.hoverCurrent +=
                        (targetHover - item.hoverCurrent) * 0.1;

                    if (hitUv) {
                        item.mouseLocal.lerp(hitUv, 0.16);
                    }

                    const floatX = reduced
                        ? 0
                        : Math.sin(elapsed * 0.55 + index * 1.4) * 0.09;
                    const floatY = reduced
                        ? 0
                        : Math.cos(elapsed * 0.65 + index * 1.1) * 0.11;

                    // Parallax mouse shift + scroll outward dispersion
                    const parallaxX =
                        smoothMouse.x * 0.32 * item.config.depthFactor;
                    const parallaxY =
                        smoothMouse.y * 0.24 * item.config.depthFactor;

                    const disperseX =
                        Math.sign(item.baseX || 1) *
                        heroProgress *
                        1.45 *
                        item.config.depthFactor;
                    const disperseY =
                        heroProgress * 1.65 * item.config.depthFactor;
                    const disperseZ =
                        heroProgress * 1.2 + item.hoverCurrent * 0.45;

                    item.mesh.position.set(
                        item.baseX + floatX + parallaxX + disperseX,
                        item.baseY + floatY + parallaxY + disperseY,
                        item.baseZ + disperseZ,
                    );

                    const targetRotX =
                        -smoothMouse.y * 0.18 +
                        THREE.MathUtils.clamp(vel * 0.004, -0.25, 0.25);
                    const targetRotY = smoothMouse.x * 0.22;
                    item.mesh.rotation.x +=
                        (targetRotX - item.mesh.rotation.x) * 0.08;
                    item.mesh.rotation.y +=
                        (targetRotY - item.mesh.rotation.y) * 0.08;
                    item.mesh.rotation.z =
                        item.config.rotZ +
                        Math.sin(elapsed * 0.4 + index) * 0.025 +
                        heroProgress * Math.sign(item.baseX || 1) * 0.14;

                    const u = item.material.uniforms;
                    u.uTime.value = reduced ? 0 : elapsed;
                    u.uVelocity.value = vel;
                    u.uHover.value = item.hoverCurrent;
                    u.uMouseSpeed.value = mouseSpeed;
                    u.uMouseLocal.value.copy(item.mouseLocal);
                    u.uOpacity.value =
                        introAlpha *
                        Math.max(0.15, 1 - heroProgress * 0.65) *
                        0.94;
                });

                renderer.render(scene, camera);
            }

            rafId = window.requestAnimationFrame(renderFrame);
        };

        rafId = window.requestAnimationFrame(renderFrame);

        return () => {
            window.cancelAnimationFrame(rafId);
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('resize', resize);
            disposables.forEach(({ geo, mat, tex }) => {
                geo.dispose();
                mat.dispose();
                tex.dispose();
            });
            renderer?.dispose();
        };
    }, []);

    return (
        <section
            id="hero"
            ref={sectionRef}
            data-theme="light"
            className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#F3F4F6] px-5 pt-24 pb-7 text-[#16352F] md:px-10 md:pt-26 md:pb-8"
        >
            {/* Subtle architectural grid backdrop */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.38]"
                style={{
                    backgroundImage:
                        'linear-gradient(to right, rgba(16,17,19,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,17,19,0.045) 1px, transparent 1px)',
                    backgroundSize: '96px 96px',
                    maskImage:
                        'radial-gradient(ellipse 75% 70% at 50% 48%, #000 35%, transparent 100%)',
                }}
            />

            {/* Interactive Three.js WebGL Floating Paper Cards Layer */}
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 z-10 h-full w-full transition-opacity duration-1000 ${
                    webglReady ? 'opacity-100' : 'opacity-0'
                }`}
            />

            {/* Top editorial pill — verbatim home.md eyebrow */}
            <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-center text-[11px] text-[#35635A]">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#39B29A]/25 bg-white/80 px-4 py-1.5 backdrop-blur-md">
                    <span className="size-1.5 rounded-full bg-[#39B29A]" />
                    <span className="font-mono tracking-[0.14em] uppercase">
                        {HOME_COPY.heroEyebrow}
                    </span>
                </div>
            </div>

            {/* Centerpiece Tight-Tracked Premotio Editorial Typography */}
            <div className="relative z-20 mx-auto my-auto flex max-w-5xl flex-col items-center py-5 text-center md:py-7">
                <div className="rounded-[2rem] border border-white/60 bg-[#F3F4F6]/75 px-6 py-7 shadow-[0_24px_80px_-34px_rgba(22,53,47,0.16)] backdrop-blur-[10px] md:px-12 md:py-10">
                    <h1 className="display-giant text-[clamp(2rem,4.5vw,3.95rem)] font-semibold text-balance text-[#16352F]">
                        <span className="block overflow-hidden pb-2">
                            <span
                                className={`block transition-transform duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                    ready
                                        ? 'translate-y-0'
                                        : 'translate-y-[110%]'
                                }`}
                            >
                                Solusi Terintegrasi Teknologi
                            </span>
                        </span>
                        <span className="block overflow-hidden pb-2">
                            <span
                                className={`block text-[#39B29A] transition-transform delay-100 duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                    ready
                                        ? 'translate-y-0'
                                        : 'translate-y-[110%]'
                                }`}
                            >
                                dan Pengembangan SDM
                            </span>
                        </span>
                    </h1>

                    <p
                        className={`mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed font-normal tracking-[-0.01em] text-[#45635D] transition-all delay-200 duration-700 md:text-[17px] ${
                            ready
                                ? 'translate-y-0 opacity-100'
                                : 'translate-y-5 opacity-0'
                        }`}
                    >
                        {HOME_COPY.heroDescription}
                    </p>

                    <div
                        className={`mt-8 flex flex-wrap items-center justify-center gap-3 transition-all delay-300 duration-700 ${
                            ready
                                ? 'translate-y-0 opacity-100'
                                : 'translate-y-5 opacity-0'
                        }`}
                    >
                        <MagneticPill
                            size="lg"
                            variant="dark"
                            href={contact.url()}
                            cursorLabel="KONTAK"
                        >
                            {HOME_COPY.heroCta}
                        </MagneticPill>
                    </div>
                </div>
            </div>

            {/* Bottom scroll cue */}
            <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-center border-t border-[#39B29A]/18 pt-5 text-xs text-[#45635D]">
                <button
                    type="button"
                    onClick={() => smoothScrollTo('#solusi')}
                    data-cursor="SCROLL"
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#39B29A]/25 bg-white/80 px-4 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#16352F] uppercase backdrop-blur-md transition-colors hover:border-[#39B29A] hover:bg-[#39B29A] hover:text-white"
                >
                    <span>{HOME_COPY.solutionsHeading}</span>
                    <ArrowDown className="size-3 transition-transform duration-300 group-hover:translate-y-0.5" />
                </button>
            </div>
        </section>
    );
}
