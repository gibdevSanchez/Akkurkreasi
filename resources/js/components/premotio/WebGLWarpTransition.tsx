import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { HOME_COPY, HOME_SOLUTIONS } from '@/data/akkur';
import { prefersReducedMotion, scrollState } from '@/lib/motion';
import { services } from '@/routes';
import { MagneticPill } from './MagneticPill';

const WARP_VERTEX = /* glsl */ `
    varying vec2 vUv;
    void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
    }
`;

const WARP_FRAGMENT = /* glsl */ `
    uniform float uProgress;
    uniform float uTime;
    uniform float uVelocity;
    uniform vec2 uResolution;

    varying vec2 vUv;

    float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
        );
    }

    void main() {
        vec2 uv = vUv;
        float aspect = uResolution.x / max(uResolution.y, 1.0);
        vec2 centered = (uv - 0.5) * vec2(aspect, 1.0);

        float velBoost = clamp(abs(uVelocity) * 0.004, 0.0, 0.25);

        // Organic WebGL warp wavefront driven by scroll progress
        float wave =
            sin(centered.x * 3.8 + uTime * 0.7) * 0.065 +
            cos(centered.y * 4.2 - uTime * 0.5) * 0.055 +
            (noise(centered * 3.2 + uTime * 0.2) - 0.5) * (0.14 + velBoost);

        float radial = length(centered * vec2(0.72, 1.05));
        float threshold = mix(-0.18, 1.38, smoothstep(0.05, 0.92, uProgress));
        float edge = radial + wave - threshold;

        // Chromatic lens rim along the warp curtain boundary
        float rMask = 1.0 - smoothstep(-0.04, 0.05, edge + 0.014 + velBoost * 0.04);
        float gMask = 1.0 - smoothstep(-0.04, 0.05, edge);
        float bMask = 1.0 - smoothstep(-0.04, 0.05, edge - 0.014 - velBoost * 0.04);

        vec3 lightPaper = vec3(0.953, 0.957, 0.965); // #F3F4F6
        vec3 brandTeal = vec3(0.2235, 0.6980, 0.6039); // #39B29A

        vec3 col = vec3(
            mix(lightPaper.r, brandTeal.r, rMask),
            mix(lightPaper.g, brandTeal.g, gMask),
            mix(lightPaper.b, brandTeal.b, bMask)
        );

        // Subtle refractive rim glow along the warp frontier
        float rim = exp(-abs(edge) * 26.0) * (0.14 + velBoost * 0.35);
        col += vec3(0.88, 0.98, 0.95) * rim;

        gl_FragColor = vec4(col, 1.0);
    }
`;

export function WebGLWarpTransition() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const textWrapRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (
            typeof window === 'undefined' ||
            !sectionRef.current ||
            !canvasRef.current
        ) {
            return;
        }

        const section = sectionRef.current;
        const canvas = canvasRef.current;
        const reduced = prefersReducedMotion();

        let renderer: THREE.WebGLRenderer | null = null;
        try {
            renderer = new THREE.WebGLRenderer({
                canvas,
                alpha: false,
                antialias: true,
                powerPreference: 'high-performance',
            });
        } catch {
            return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        const geometry = new THREE.PlaneGeometry(2, 2);
        const material = new THREE.ShaderMaterial({
            vertexShader: WARP_VERTEX,
            fragmentShader: WARP_FRAGMENT,
            uniforms: {
                uProgress: { value: 0 },
                uTime: { value: 0 },
                uVelocity: { value: 0 },
                uResolution: { value: new THREE.Vector2(1, 1) },
            },
        });

        const quad = new THREE.Mesh(geometry, material);
        scene.add(quad);

        const resize = () => {
            if (!renderer) {
                return;
            }
            const rect = section.getBoundingClientRect();
            const w = Math.max(1, rect.width);
            const h = Math.max(1, rect.height);
            renderer.setSize(w, h, false);
            material.uniforms.uResolution.value.set(w, h);
        };

        resize();
        window.addEventListener('resize', resize);

        const clock = new THREE.Clock();
        let rafId = 0;
        let smoothProgress = 0;

        const tick = () => {
            const rect = section.getBoundingClientRect();
            const vh = window.innerHeight;
            const totalTravel = rect.height + vh * 0.25;
            const rawProgress = Math.max(
                0,
                Math.min(1, (vh * 0.85 - rect.top) / Math.max(1, totalTravel)),
            );

            smoothProgress += (rawProgress - smoothProgress) * 0.14;

            if (rect.bottom > -120 && rect.top < vh + 120 && renderer) {
                material.uniforms.uProgress.value = reduced
                    ? 1
                    : smoothProgress;
                material.uniforms.uTime.value = reduced
                    ? 0
                    : clock.getElapsedTime();
                material.uniforms.uVelocity.value = scrollState.smoothVelocity;
                renderer.render(scene, camera);

                if (textWrapRef.current) {
                    const reveal = Math.max(
                        0,
                        Math.min(1, (smoothProgress - 0.25) / 0.45),
                    );
                    const scale = 0.92 + reveal * 0.08;
                    const yShift = (1 - reveal) * 36;
                    textWrapRef.current.style.opacity = String(
                        reduced ? 1 : reveal,
                    );
                    textWrapRef.current.style.transform = reduced
                        ? 'none'
                        : `translate3d(0, ${yShift.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
                }
            }

            rafId = window.requestAnimationFrame(tick);
        };

        rafId = window.requestAnimationFrame(tick);

        return () => {
            window.cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
            geometry.dispose();
            material.dispose();
            renderer?.dispose();
        };
    }, []);

    return (
        <section
            id="solusi"
            ref={sectionRef}
            data-theme="dark"
            className="relative flex min-h-[92svh] items-center justify-center overflow-hidden bg-[#39B29A] px-5 py-24 text-white md:px-10 md:py-32"
        >
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
            />

            <div
                ref={textWrapRef}
                className="relative z-10 mx-auto w-full max-w-6xl will-change-transform"
            >
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="display-tight text-[clamp(2.2rem,5.4vw,4.5rem)] font-medium text-white">
                        {HOME_COPY.solutionsHeading}
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-white/90 md:text-lg">
                        {HOME_COPY.solutionsDescription}
                    </p>
                </div>

                {/* Exact 2 Solution Cards from home.md */}
                <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
                    {HOME_SOLUTIONS.map((item) => (
                        <article
                            key={item.index}
                            className="group liquid-orange flex flex-col justify-between rounded-[2rem] border border-white/25 bg-[#2B947F]/85 p-7 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-[#FDBA74] md:p-9"
                        >
                            <div>
                                <span className="inline-block rounded-full border border-white/25 bg-white/15 px-3 py-1 font-mono text-[11px] text-white transition-colors duration-300 group-hover:border-white/45 group-hover:bg-white/20">
                                    {item.index}
                                </span>
                                <h3 className="display-tight mt-5 text-2xl font-medium text-white md:text-3xl">
                                    {item.title}
                                </h3>
                                <p className="mt-4 text-sm leading-relaxed text-white/90 md:text-[15px]">
                                    {item.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-10 flex justify-center">
                    <MagneticPill
                        size="lg"
                        variant="light"
                        href={services.url()}
                        showArrow={false}
                        cursorLabel="LAYANAN"
                    >
                        {HOME_COPY.solutionsCta}
                    </MagneticPill>
                </div>
            </div>
        </section>
    );
}
